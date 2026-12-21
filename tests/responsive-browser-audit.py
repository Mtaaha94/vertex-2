"""Audit rendered route widths in an already running Chrome DevTools session."""

import asyncio
import base64
import json
import os
import re
import sys
from pathlib import Path
from urllib.request import urlopen

import websockets


BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4173"
CDP_PORT = os.environ.get("CDP_PORT", "9222")
HEIGHT = int(os.environ.get("AUDIT_HEIGHT", "900"))
MOBILE = os.environ.get("AUDIT_MOBILE") == "1"
WIDTHS = [320, 360, 375, 390, 414, 430, 480, 600, 640, 768, 820, 912, 1024,
          1280, 1366, 1440, 1536, 1600, 1920, 2560, 3440]
ROUTES = [
    "/", "/about", "/services", "/services/web-development", "/technology",
    "/industries", "/industries/healthcare", "/solutions", "/projects",
    "/projects/agritrade", "/team", "/testimonials", "/pricing", "/faq",
    "/insights", "/insights/dedicated-development-team-vs-fixed-scope-agency",
    "/contact", "/start-a-project", "/privacy-policy", "/terms-and-conditions",
    "/admin", "/404",
]
if len(sys.argv) > 2:
    ROUTES = sys.argv[2].split(",")
else:
    for prefix, filename in (("services", "services"), ("projects", "projects"),
                             ("industries", "industries"), ("insights", "insights")):
        source = Path(f"src/data/{filename}.ts").read_text(encoding="utf-8")
        ROUTES.extend(f"/{prefix}/{slug}" for slug in re.findall(r"slug:\s*'([^']+)'", source))
    ROUTES = list(dict.fromkeys(ROUTES))
if len(sys.argv) > 3:
    WIDTHS = [int(width) for width in sys.argv[3].split(",")]


async def main():
    targets = json.load(urlopen(f"http://127.0.0.1:{CDP_PORT}/json/list"))
    ws_url = next(item["webSocketDebuggerUrl"] for item in targets if item["type"] == "page")
    next_id = 0
    errors = []
    async with websockets.connect(ws_url, max_size=8_000_000) as ws:
        async def call(method, params=None):
            nonlocal next_id
            next_id += 1
            call_id = next_id
            await ws.send(json.dumps({"id": call_id, "method": method, "params": params or {}}))
            while True:
                reply = json.loads(await ws.recv())
                if reply.get("method") == "Runtime.exceptionThrown":
                    errors.append(reply.get("params", {}).get("exceptionDetails", {}).get("text", "JavaScript exception"))
                if reply.get("id") == call_id:
                    if "error" in reply:
                        raise RuntimeError(reply["error"])
                    return reply.get("result", {})

        async def evaluate(expression):
            result = await call("Runtime.evaluate", {
                "expression": expression, "returnByValue": True, "awaitPromise": True,
            })
            if "exceptionDetails" in result:
                raise RuntimeError(result["exceptionDetails"])
            return result["result"].get("value")

        await call("Page.enable")
        await call("Runtime.enable")
        if MOBILE:
            await call("Emulation.setTouchEmulationEnabled", {"enabled": True, "maxTouchPoints": 1})
        results = []
        hero_positions = []
        interactions = {}
        small_targets = []
        for route in ROUTES:
            await call("Emulation.setDeviceMetricsOverride", {
                "width": WIDTHS[0], "height": HEIGHT, "deviceScaleFactor": 2 if MOBILE else 1, "mobile": MOBILE,
            })
            await call("Page.navigate", {"url": BASE + route})
            await evaluate("new Promise(resolve => { if (document.readyState === 'complete') setTimeout(resolve, 150); else addEventListener('load', () => setTimeout(resolve, 150), {once:true}); })")
            for width in WIDTHS:
                await call("Emulation.setDeviceMetricsOverride", {
                    "width": width, "height": HEIGHT, "deviceScaleFactor": 2 if MOBILE else 1, "mobile": MOBILE,
                })
                result = await evaluate("""(() => ({
                    title: document.title,
                    path: location.pathname,
                    viewport: document.documentElement.clientWidth,
                    document: document.documentElement.scrollWidth,
                    body: document.body.scrollWidth,
                    rightmost: [...document.querySelectorAll('body *')]
                      .filter(e => {
                        const r=e.getBoundingClientRect();
                        if (r.width <= 0 || r.height <= 0 || r.right <= innerWidth + 2 || ['absolute', 'fixed'].includes(getComputedStyle(e).position)) return false;
                        for (let a=e.parentElement; a && a !== document.body; a=a.parentElement) {
                          const overflow=getComputedStyle(a).overflowX;
                          if (['hidden','clip','auto','scroll'].includes(overflow) && a.getBoundingClientRect().right <= innerWidth + 2) return false;
                        }
                        return true;
                      })
                      .slice(0, 20).map(e => ({tag:e.tagName, cls:String(e.className).slice(0,100), right:Math.round(e.getBoundingClientRect().right)}))
                }))()""")
                if result["document"] > result["viewport"] + 2 or result["body"] > result["viewport"] + 2:
                    results.append({"route": route, "width": width, **result})
                if route == "/" and os.environ.get("AUDIT_HERO") == "1":
                    hero = await evaluate("""(() => { const h=document.querySelector('h1'); const p=h?.querySelector('.ed-hero-gradient-text'); const c=h?.nextElementSibling; return p&&c?{products:Math.round(p.getBoundingClientRect().left),copy:Math.round(c.getBoundingClientRect().left)}:null })()""")
                    hero_positions.append({"width": width, **hero})
                if width == 320 and os.environ.get("AUDIT_TOUCH") == "1":
                    targets = await evaluate("""[...document.querySelectorAll('a,button,input,select,textarea')].filter(e => { const r=e.getBoundingClientRect(); return r.width>0 && r.height>0 && getComputedStyle(e).visibility==='visible' && (r.width<44 || r.height<44) }).slice(0,20).map(e=>({tag:e.tagName,label:(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,40),width:Math.round(e.getBoundingClientRect().width),height:Math.round(e.getBoundingClientRect().height)}))""")
                    if targets:
                        small_targets.append({"route": route, "targets": targets})
                if os.environ.get("AUDIT_SHOTS") == "1" and route in ("/", "/pricing", "/contact") and width in (320, 640, 768, 1440, 3440):
                    shot = await call("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": False})
                    path = Path("docs/responsive-audit/screenshots")
                    path.mkdir(parents=True, exist_ok=True)
                    (path / f"{route.strip('/') or 'home'}-{width}x{HEIGHT}.png").write_bytes(base64.b64decode(shot["data"]))
            if os.environ.get("AUDIT_INTERACTIONS") == "1":
                await call("Emulation.setDeviceMetricsOverride", {"width": 320, "height": HEIGHT, "deviceScaleFactor": 2 if MOBILE else 1, "mobile": MOBILE})
            if os.environ.get("AUDIT_INTERACTIONS") == "1" and route == "/":
                await call("Emulation.setDeviceMetricsOverride", {"width": 320, "height": HEIGHT, "deviceScaleFactor": 2 if MOBILE else 1, "mobile": MOBILE})
                interactions["mobile_menu_open"] = await evaluate("""new Promise(resolve => { document.querySelector('[aria-label="Open navigation menu"]').click(); setTimeout(() => resolve(!!document.querySelector('nav[aria-label="Mobile Navigation"]')), 30) })""")
                interactions["mobile_services_expand"] = await evaluate("""new Promise(resolve => { const nav=document.querySelector('nav[aria-label="Mobile Navigation"]'); [...nav.querySelectorAll('button')].find(b=>b.textContent.trim()==='Services').click(); setTimeout(() => resolve([...nav.querySelectorAll('a')].some(a=>a.textContent.trim()==='All Services')), 30) })""")
                interactions["mobile_search_open"] = await evaluate("""new Promise(resolve => { document.querySelector('[aria-label="Open search"]').click(); setTimeout(() => resolve(!!document.querySelector('[role="dialog"][aria-label^="Search"]')), 30) })""")
                interactions["escape_closes_search"] = await evaluate("""new Promise(resolve => { window.dispatchEvent(new KeyboardEvent('keydown', {key:'Escape'})); setTimeout(() => resolve(!document.querySelector('[role="dialog"][aria-label^="Search"]')), 20) })""")
                await call("Emulation.setDeviceMetricsOverride", {"width": 1440, "height": HEIGHT, "deviceScaleFactor": 2 if MOBILE else 1, "mobile": MOBILE})
                interactions["desktop_mega_menu"] = await evaluate("""new Promise(resolve => { const b=[...document.querySelectorAll('nav[aria-label="Primary"] button')].find(b=>b.textContent.includes('What We Do')); b.click(); setTimeout(() => resolve(b.getAttribute('aria-expanded')==='true'), 30) })""")
            if os.environ.get("AUDIT_INTERACTIONS") == "1" and route == "/pricing":
                await call("Emulation.setDeviceMetricsOverride", {"width": 320, "height": HEIGHT, "deviceScaleFactor": 2 if MOBILE else 1, "mobile": MOBILE})
                interactions["pricing_table_scrolls"] = await evaluate("""(() => { const t=document.querySelector('table'); const c=t?.parentElement; return !!c && c.scrollWidth>c.clientWidth && getComputedStyle(c).overflowX==='auto' })()""")
            if os.environ.get("AUDIT_INTERACTIONS") == "1" and route == "/faq":
                interactions["faq_accordion"] = await evaluate("""new Promise(resolve => { const b=document.querySelector('button[id^="faq-trigger-"]'); const before=b.getAttribute('aria-expanded'); b.click(); setTimeout(() => resolve(b.getAttribute('aria-expanded')!==before && (b.getAttribute('aria-expanded')==='true')===!!document.getElementById(b.getAttribute('aria-controls'))), 30) })""")
            if os.environ.get("AUDIT_INTERACTIONS") == "1" and route == "/services":
                interactions["services_filter"] = await evaluate("""new Promise(resolve => { const before=document.querySelectorAll('section article').length; [...document.querySelectorAll('section button')].find(b=>b.textContent.trim()==='Product Engineering').click(); setTimeout(() => { const after=document.querySelectorAll('section article').length; resolve(after>0 && after<before) }, 30) })""")
            if os.environ.get("AUDIT_INTERACTIONS") == "1" and route == "/projects":
                interactions["projects_filter"] = await evaluate("""new Promise(resolve => { const before=document.querySelectorAll('section article').length; [...document.querySelectorAll('section button')].find(b=>b.textContent.trim()==='Logistics & Telematics').click(); setTimeout(() => { const after=document.querySelectorAll('section article').length; resolve(after>0 && after<before) }, 30) })""")
            if os.environ.get("AUDIT_INTERACTIONS") == "1" and route == "/insights":
                interactions["insights_pagination"] = await evaluate("""new Promise(resolve => { const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='2'); if(!b) return resolve(false); b.click(); setTimeout(() => resolve(b.getAttribute('aria-current')==='page'), 30) })""")
            if os.environ.get("AUDIT_INTERACTIONS") == "1" and route == "/contact":
                interactions["contact_form_fields_fit"] = await evaluate("""(() => { const f=document.querySelector('form'); const w=document.documentElement.clientWidth; return !!f && [...f.querySelectorAll('input,select,textarea')].every(e=>e.getBoundingClientRect().right<=w+2) })()""")
            if os.environ.get("AUDIT_INTERACTIONS") == "1" and route == "/start-a-project":
                interactions["rfp_step_validation"] = await evaluate("""new Promise(resolve => { const b=[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Continue to Scope')); b.click(); setTimeout(() => resolve(document.body.textContent.includes('Please select at least one engineering capability')), 30) })""")
            print(f"{route}: {sum(item['route'] == route for item in results)} overflowing widths", flush=True)
        print(json.dumps({"routes": len(ROUTES), "widths": WIDTHS, "overflows": results, "hero_positions": hero_positions, "interactions": interactions, "javascript_errors": errors, "small_targets": small_targets}, indent=2))


asyncio.run(main())
