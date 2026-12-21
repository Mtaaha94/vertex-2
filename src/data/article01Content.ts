// Generated from docs/seo/drafts/ARTICLE-01-CANONICAL-DRAFT.md.
// Run node scripts/generate-article01.mjs after approved editorial changes.
import type { InsightArticle } from './insights.ts';
export const ARTICLE_01_CONTENT = {
  "directAnswer": "Choose a fixed-scope software engagement when the work can be described, estimated, and accepted against clear requirements before development begins. Choose a dedicated development team when your product will evolve through ongoing releases and someone in your business can actively set priorities. If important requirements are still unknown, start with a bounded discovery phase before choosing either model.",
  "directAnswerMarkdown": "Choose a **fixed-scope software engagement** when the work can be described, estimated, and accepted against clear requirements before development begins. Choose a **dedicated development team** when your product will evolve through ongoing releases and someone in your business can actively set priorities. If important requirements are still unknown, start with a bounded discovery phase before choosing either model.",
  "leadParagraph": "The terms describe different parts of a working arrangement. A **dedicated team** describes how people and capacity are assigned; **fixed scope** describes an agreement to deliver defined work. They are not mutually exclusive: a dedicated team can work to agreed budgets and milestones, and a fixed-scope project can be delivered in short iterations. The practical choice is which commitments to define upfront, who sets priorities, and how changes are approved.",
  "articleTakeaways": [
    "Fixed scope buys delivery against an agreed set of outputs; dedicated capacity buys access to a team for a period of time.",
    "Budget predictability means different things in each model: an agreed price for defined work versus a recurring cost for agreed capacity.",
    "The client must make timely decisions in both models. A dedicated team usually needs more frequent product direction.",
    "Changes to requirements are possible in either model, but their cost, timing, and approval process differ.",
    "Discovery can expose integration, data, and acceptance risks before either commercial commitment becomes large."
  ],
  "bodyMarkdown": "## What is a dedicated development team?\n\nA dedicated development team is an ongoing staffing and capacity arrangement: engineers and other specialists are assigned to a product or program. The client typically funds agreed capacity over a recurring period, maintains a prioritized backlog, and works with the team to decide what to build next. The exact arrangement may include a delivery lead, designer, quality engineer, cloud specialist, or architect, depending on the work and the contract.\n\nThis model fits a product whose next several releases cannot be specified with confidence today. A team might improve an existing platform, add integrations, resolve defects, and respond to user feedback within one continuing roadmap. The work still needs goals, acceptance criteria, and a delivery cadence; flexibility is not the same as an absence of planning.\n\nThe client usually owns the product direction: which outcomes matter, what takes priority, and when trade-offs are acceptable. The engineering partner coordinates its specialists and delivery practices. Before signing, both sides should agree on who acts as product owner, who approves architecture and releases, which tools are shared, and how performance will be reviewed. The word *dedicated* should also be defined in the agreement: availability, allocation, replacement, leave coverage, and specialist access can vary.\n\n## What is a fixed-scope software agency engagement?\n\nIn a fixed-scope engagement, the client and agency make a commercial and delivery agreement around defined deliverables before the main build begins. A statement of work normally records the features or workflows, assumptions, dependencies, milestones, acceptance criteria, change process, and commercial terms. The agency then plans and coordinates delivery against that agreed boundary, often through iterative releases and reviews.\n\nFixed scope works best when the problem is well understood. For example, a business may need a specific internal portal with known user roles, approved designs, documented data sources, and measurable acceptance tests. The agency can estimate that bounded [custom software development](/services/custom-software) job and manage its execution. The client still needs to supply access, answer domain questions, review demonstrations, and accept or reject deliverables on time.\n\n“Fixed scope” does not automatically mean every cost or date is guaranteed. Exclusions, unavailable third-party systems, inaccurate legacy documentation, delayed approvals, and new requests can change the schedule or price under the contract. A useful proposal states those assumptions explicitly and explains how disputed or newly discovered work will be handled.\n\n## Dedicated team vs fixed scope: detailed comparison\n\n| Decision factor | Dedicated development team | Fixed-scope engagement |\n| --- | --- | --- |\n| What you buy | Agreed team capacity and continuity for a period | Agreed deliverables within a defined scope |\n| Best starting point | A product vision and prioritized near-term backlog | A detailed specification and testable acceptance criteria |\n| Budget control | Recurring spend is relatively clear; total cost depends on duration and team size | Price is clearer for the agreed work; additions and changed assumptions may cost extra |\n| Scope changes | Reprioritize future work within available capacity, subject to technical dependencies | Assess the change, then approve its impact on price, schedule, and deliverables |\n| Day-to-day direction | Client product leadership steers priorities frequently | Agency manages execution; client reviews decisions and milestone outputs |\n| Success measures | Useful releases, progress toward product goals, quality, and sustainable pace | Acceptance of specified outputs, quality gates, and milestone completion |\n| Team continuity | Typically central to the model; confirm actual allocation and substitution terms | Staffing may change across phases; confirm named roles and handoff requirements |\n| Scaling | Adjust roles or capacity as the roadmap changes, subject to availability and onboarding | Additions usually require a revised scope or a separate phase |\n| Main failure risk | Capacity is paid for while priorities or decisions remain unclear | An incomplete specification causes rework, change requests, or a poor-fit result |\n| Natural endpoint | Review, renew, resize, or transition ongoing work | Accept deliverables, complete handoff, and agree any support phase |\n\nThese are common patterns; staffing and scope can be combined in one agreement.\n\n## Cost and budgeting: compare total commitment, not just the quote\n\nA fixed-scope quote is attractive because it maps an approved budget to a described output. That can help when procurement requires a purchase order, finance needs a spending ceiling, or a grant is tied to a defined deliverable. But the meaningful number is the cost of *the complete usable release*. Check whether discovery, design revisions, data migration, integrations, security work, testing, deployment, training, and post-launch support are included. A lower quote with broad exclusions may be harder to budget than a more detailed one.\n\nDedicated teams are commonly budgeted by capacity over time. If the team costs a set amount per month, the next month's outlay may be easy to forecast. The total cost of reaching a product outcome remains uncertain because the backlog can change. Budget discipline therefore comes from setting a spending horizon, ranking work by value, reviewing progress at regular intervals, and deciding when to continue, resize, or stop. Ask for visibility into roles, allocation, onboarding time, specialist availability, and notice periods.\n\nFor either model, include your own costs. Internal product management, stakeholder reviews, access to systems, user testing, and approvals consume staff time. Also budget for work after launch: maintenance, monitoring, dependency updates, and changes driven by real usage. If a proposal leaves these responsibilities unclear, ask for a revised breakdown before comparing prices.\n\n## Flexibility and change management\n\nThe biggest practical difference appears when a new requirement arrives. With a dedicated team, the product owner can normally put it into the backlog and trade it against other work. The team should still estimate its effect, identify dependencies, and document why priorities changed. Capacity is finite: adding a feature may delay another feature even when no formal change order is needed.\n\nIn fixed-scope work, a meaningful change should be assessed against the approved specification. The agency can describe the effect on price, milestone dates, testing, and other deliverables. The client can then accept, defer, swap, or reject it. This process protects both parties, but frequent changes add review time and can undermine the original plan.\n\nChange control should not become a way to avoid necessary learning. During discovery or early demonstrations, the team may find that a workflow is more complex than expected or an external API behaves differently from its documentation. Agree in advance how such findings are reported and who can authorize a revised plan. If uncertainty is high at the outset, a short discovery engagement may be cheaper than embedding guesses in a full fixed-scope contract.\n\n## Project ownership and communication\n\nUnder either model, product ownership stays with the business. A partner can advise on architecture and implementation, but it cannot decide which customer problem is most valuable without your input. Name a decision-maker who can resolve competing stakeholder requests, approve priorities, and respond within an agreed time.\n\nA dedicated team typically works through a shared backlog, recurring planning, demonstrations, and direct access to relevant client leads. That can shorten feedback loops, provided the team knows which decisions it can make independently. Agree on overlap hours, response expectations, reporting, repository access, and an escalation path. A weekly list of completed tasks is less useful than visible working software, open risks, and upcoming decisions.\n\nFixed-scope communication is usually organized around specification approval, milestone reviews, demonstrations, acceptance testing, and change requests. Regular contact still matters. Waiting until final acceptance to discover a mismatch can be expensive. Define how feedback is submitted, how long reviewers have to respond, and what evidence proves that a deliverable meets its criteria.\n\nSource code and intellectual property need explicit terms in either arrangement. Clarify repository access, the agreed custom deliverables, documentation, deployment credentials, and handoff. The Apps Vertex's [engineering FAQ](/faq) says ownership is defined by the signed agreement and that agreed custom deliverables are assigned upon milestone settlement. Pre-existing tools, reusable libraries, open-source dependencies, and third-party software remain subject to their licenses or agreement terms. The [engagement models page](/pricing) explains the available ways to structure work.\n\n## Team composition and scaling\n\nA dedicated team should match the current bottleneck, not an idealized organization chart. A product with a mature design system may need more backend and quality capacity than design capacity. An integration-heavy program may need an architect or data specialist early, then a different mix once the core interfaces are stable. Ask who is assigned, how many hours are reserved, who reviews technical decisions, and how new specialists are onboarded. Adding people can initially slow work while they learn the system.\n\nFor fixed-scope work, the agency may vary its staffing across discovery, design, build, testing, and launch. That can be efficient for a bounded project, but knowledge must survive each handoff. Ask for a named delivery contact, documented decisions, quality ownership, and a plan for warranty or support after acceptance. If you expect to extend the product immediately after launch, discuss the transition before the first contract is signed.\n\n## Advantages and disadvantages of each model\n\n**A dedicated team offers** continuity, faster reprioritization, and room to learn from users as the product develops. It is especially useful when releases continue beyond a single launch. **Its drawbacks** are an ongoing financial commitment and the need for active product leadership. Without clear goals and regular review, the team can remain busy without moving the business forward.\n\n**A fixed-scope engagement offers** defined outputs, milestone-based accountability, and a clearer initial spending boundary for known work. It can reduce the client's daily coordination load when requirements are stable. **Its drawbacks** are the effort needed to specify the work upfront and the friction of changing it later. A detailed contract cannot compensate for incorrect assumptions about users, data, or integrations.\n\nNeither model guarantees speed or quality. Good results depend on realistic scoping, capable people, access to decision-makers, testable acceptance standards, and honest reporting of risk.\n\n## A practical decision framework\n\nUse these questions in a planning meeting before requesting proposals:\n\n1. **How stable are the requirements?** If workflows, integrations, and acceptance criteria are documented and unlikely to change, fixed scope is a strong candidate. If the next release depends on user feedback, dedicated capacity is usually easier to steer.\n2. **Who can own the backlog?** If a product or technical lead can make decisions regularly, a dedicated team has the guidance it needs. If that capacity is limited, a bounded project with scheduled approvals may be more realistic.\n3. **What does finance need to approve?** If approval depends on a defined deliverable and capped initial commitment, shape the work into a fixed-scope phase. If the business can fund an evolving roadmap, set a time-bound budget and review point for a team.\n4. **Where are the unknowns?** Unclear data quality, legacy dependencies, or untested user flows are reasons to investigate before making a large build commitment.\n5. **What happens after launch?** A one-off internal tool may suit a milestone and handoff. A product with regular releases and operational ownership may benefit from continuing capacity.\n\nFor example, imagine a company replacing a known approval workflow. Its users, permissions, data sources, and acceptance tests are already documented. A fixed-scope build could be estimated against that boundary. Now imagine an existing software product testing new features with customers every month. A dedicated team can shift its next sprint as evidence changes. These are illustrative situations, not accounts of client engagements.\n\nWhen neither example fits, use a hybrid sequence: commission focused discovery, agree on a first release with explicit acceptance criteria, then decide whether later releases need a dedicated team. Another option is to fix a budget and decision date while allowing lower-priority features to move out of the release; that is a different agreement from fixed scope. A small core team can also work alongside bounded specialist packages. Define the interfaces and decision rights in either case.\n\n## Frequently asked questions\n\n### Is a dedicated development team always more expensive?\n\nNo. A dedicated team may cost more over a long period because the business continues to fund capacity, but a fixed-scope project can become costly if many changes or excluded tasks are required. Compare the cost of the same usable outcome and its post-launch needs.\n\n### Can a fixed-scope project use an agile delivery process?\n\nYes. The agency can deliver in short iterations, demonstrate working software, and collect feedback while keeping a contractual scope boundary. Changes beyond that boundary still need an agreed process.\n\n### Who manages a dedicated team?\n\nTypically the client sets product priorities while the engineering partner manages its people and technical delivery. The agreement should name the decision-makers and spell out how the team reports progress and escalates risks.\n\n### What if we cannot define the scope yet?\n\nStart with discovery. Map workflows, users, dependencies, constraints, and acceptance criteria. Use those findings to estimate a bounded first phase or establish a realistic team roadmap.\n\n### Can we switch models later?\n\nYes, if the contracts and handoff are planned for it. A fixed-scope first release can lead to a dedicated team for ongoing improvement; a dedicated team can also produce a specification for a bounded work package. Preserve documentation and code access so the transition is practical.\n\n## Choose the model around the work\n\nThe right arrangement is the one that matches your scope certainty, decision-making capacity, and funding constraints. Fixed scope is useful when you know what must be delivered and how to accept it. A dedicated team is useful when the product will keep changing and you can guide those changes. If the answer is unclear, define the unknowns before committing to a full build.\n\nThe Apps Vertex offers [discovery, fixed-scope projects, and dedicated engineering teams](/pricing) as ways to structure software work. If you have a product brief or a defined business problem, [start a project conversation](/start-a-project) with your goals, constraints, and current level of scope detail. That information is enough to discuss a suitable next step without pretending every project needs the same model.",
  "sections": [
    {
      "id": "what-is-a-dedicated-development-team",
      "heading": "What is a dedicated development team?",
      "paragraphs": []
    },
    {
      "id": "what-is-a-fixed-scope-software-agency-engagement",
      "heading": "What is a fixed-scope software agency engagement?",
      "paragraphs": []
    },
    {
      "id": "dedicated-team-vs-fixed-scope-detailed-comparison",
      "heading": "Dedicated team vs fixed scope: detailed comparison",
      "paragraphs": [],
      "comparisonTable": {
        "caption": "Dedicated team vs fixed scope: detailed comparison",
        "columns": [
          "Decision factor",
          "Dedicated development team",
          "Fixed-scope engagement"
        ],
        "rows": [
          [
            "What you buy",
            "Agreed team capacity and continuity for a period",
            "Agreed deliverables within a defined scope"
          ],
          [
            "Best starting point",
            "A product vision and prioritized near-term backlog",
            "A detailed specification and testable acceptance criteria"
          ],
          [
            "Budget control",
            "Recurring spend is relatively clear; total cost depends on duration and team size",
            "Price is clearer for the agreed work; additions and changed assumptions may cost extra"
          ],
          [
            "Scope changes",
            "Reprioritize future work within available capacity, subject to technical dependencies",
            "Assess the change, then approve its impact on price, schedule, and deliverables"
          ],
          [
            "Day-to-day direction",
            "Client product leadership steers priorities frequently",
            "Agency manages execution; client reviews decisions and milestone outputs"
          ],
          [
            "Success measures",
            "Useful releases, progress toward product goals, quality, and sustainable pace",
            "Acceptance of specified outputs, quality gates, and milestone completion"
          ],
          [
            "Team continuity",
            "Typically central to the model; confirm actual allocation and substitution terms",
            "Staffing may change across phases; confirm named roles and handoff requirements"
          ],
          [
            "Scaling",
            "Adjust roles or capacity as the roadmap changes, subject to availability and onboarding",
            "Additions usually require a revised scope or a separate phase"
          ],
          [
            "Main failure risk",
            "Capacity is paid for while priorities or decisions remain unclear",
            "An incomplete specification causes rework, change requests, or a poor-fit result"
          ],
          [
            "Natural endpoint",
            "Review, renew, resize, or transition ongoing work",
            "Accept deliverables, complete handoff, and agree any support phase"
          ]
        ]
      }
    },
    {
      "id": "cost-and-budgeting-compare-total-commitment-not-just-the-quote",
      "heading": "Cost and budgeting: compare total commitment, not just the quote",
      "paragraphs": []
    },
    {
      "id": "flexibility-and-change-management",
      "heading": "Flexibility and change management",
      "paragraphs": []
    },
    {
      "id": "project-ownership-and-communication",
      "heading": "Project ownership and communication",
      "paragraphs": []
    },
    {
      "id": "team-composition-and-scaling",
      "heading": "Team composition and scaling",
      "paragraphs": []
    },
    {
      "id": "advantages-and-disadvantages-of-each-model",
      "heading": "Advantages and disadvantages of each model",
      "paragraphs": []
    },
    {
      "id": "a-practical-decision-framework",
      "heading": "A practical decision framework",
      "paragraphs": []
    },
    {
      "id": "frequently-asked-questions",
      "heading": "Frequently asked questions",
      "paragraphs": []
    },
    {
      "id": "choose-the-model-around-the-work",
      "heading": "Choose the model around the work",
      "paragraphs": []
    }
  ],
  "faqs": [
    {
      "question": "Is a dedicated development team always more expensive?",
      "answer": "No. A dedicated team may cost more over a long period because the business continues to fund capacity, but a fixed-scope project can become costly if many changes or excluded tasks are required. Compare the cost of the same usable outcome and its post-launch needs."
    },
    {
      "question": "Can a fixed-scope project use an agile delivery process?",
      "answer": "Yes. The agency can deliver in short iterations, demonstrate working software, and collect feedback while keeping a contractual scope boundary. Changes beyond that boundary still need an agreed process."
    },
    {
      "question": "Who manages a dedicated team?",
      "answer": "Typically the client sets product priorities while the engineering partner manages its people and technical delivery. The agreement should name the decision-makers and spell out how the team reports progress and escalates risks."
    },
    {
      "question": "What if we cannot define the scope yet?",
      "answer": "Start with discovery. Map workflows, users, dependencies, constraints, and acceptance criteria. Use those findings to estimate a bounded first phase or establish a realistic team roadmap."
    },
    {
      "question": "Can we switch models later?",
      "answer": "Yes, if the contracts and handoff are planned for it. A fixed-scope first release can lead to a dedicated team for ongoing improvement; a dedicated team can also produce a specification for a bounded work package. Preserve documentation and code access so the transition is practical."
    }
  ]
} as Pick<InsightArticle, 'directAnswer' | 'directAnswerMarkdown' | 'leadParagraph' | 'articleTakeaways' | 'bodyMarkdown' | 'sections' | 'faqs'>;
