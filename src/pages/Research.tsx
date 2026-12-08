import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { PageHeader } from '@/components/layout/PageHeader';
import { cn } from '@/lib/utils';
import { TopicContent, researchTopics } from '@/components/research/TopicContent';
import { PublicationContent } from '@/components/research/PublicationContent';
import { ConferenceContent } from '@/components/research/ConferenceContent';
import { PatentContent } from '@/components/research/PatentContent';

const sections = [
  { id: 'topics', label: 'Topics' },
  { id: 'publications', label: 'Publications' },
  { id: 'conferences', label: 'Conferences' },
  { id: 'patents', label: 'Patents' },
] as const;

type SectionId = (typeof sections)[number]['id'];

const isSection = (value: string | null): value is SectionId =>
  sections.some((s) => s.id === value);

// 예전 링크 호환 (단수형 탭 이름, 예전 Publication 페이지의 journal 앵커)
const legacyTabs: Record<string, SectionId> = {
  topic: 'topics',
  publication: 'publications',
  journal: 'publications',
  conference: 'conferences',
  patent: 'patents',
};

const Research = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');

  // ?tab=ai-hardware 등 주제 id는 Topics 탭의 해당 주제로 스크롤
  const topicAnchor = researchTopics.some((t) => t.id === tabParam) ? tabParam : null;
  const activeSection: SectionId = isSection(tabParam)
    ? tabParam
    : (tabParam && legacyTabs[tabParam]) || 'topics';

  useEffect(() => {
    if (!topicAnchor) return;
    const timer = setTimeout(() => {
      document.getElementById(topicAnchor)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    return () => clearTimeout(timer);
  }, [topicAnchor]);

  return (
    <Layout>
      {/* Page Header with Hero Background */}
      <PageHeader title="Research" subtitle="Exploring the frontiers of semiconductor technology" />

      {/* Tab Navigation */}
      <section className="sub-tab-bar border-b border-border sticky top-20 z-40">
        <div className="section-container">
          <div className="flex justify-center gap-8 md:gap-12 overflow-x-auto">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => {
                  setSearchParams({ tab: section.id });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={cn(
                  'sub-tab-button',
                  activeSection === section.id && 'active'
                )}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div key={activeSection}>
        {activeSection === 'topics' && <TopicContent />}
        {activeSection === 'publications' && <PublicationContent />}
        {activeSection === 'conferences' && <ConferenceContent />}
        {activeSection === 'patents' && <PatentContent />}
      </div>
    </Layout>
  );
};

export default Research;
