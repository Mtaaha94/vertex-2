import { useParams } from 'react-router-dom';
import { BRAND } from '../config/brand';
import { TEAM_MEMBERS } from '../data/team';
import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { MediaFrame } from '../components/MediaFrame';
import { ThemeButton } from '../components/ThemeButton';
import { FinalCtaBanner } from '../components/FinalCtaBanner';
import { NotFoundPage } from './NotFoundPage';

export function TeamDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const member = TEAM_MEMBERS.find((m) => m.slug === slug);

  if (!member) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SeoHead
        title={`${member.name} — ${member.role} | ${BRAND.name}`}
        description={member.bio}
        path={`/team/${member.slug}`}
      />

      <PageBanner
        eyebrow={member.discipline}
        title={member.name}
        description={member.role}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Team', to: '/team' },
          { label: member.name },
        ]}
      />

      <section className="bg-black text-white py-16 lg:py-24">
        <div className="max-w-[1350px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <MediaFrame
              src={member.imageUrl || ''}
              alt={member.name}
              fallbackLabel={member.name}
              className="aspect-[3/4] rounded-[36px] border border-white/15"
            />
          </div>
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-display text-2xl font-semibold text-white">Biography</h2>
            <p className="text-base text-white/65 leading-relaxed">{member.bio}</p>

            <div className="pt-4">
              <h3 className="font-display text-lg font-semibold text-white mb-3">
                Core Engineering Focus
              </h3>
              <ul className="space-y-2 text-sm text-white/70">
                {member.focusAreas.map((area) => (
                  <li key={area}>· {area}</li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <ThemeButton label="Work With Our Team" to="/start-a-project" />
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
