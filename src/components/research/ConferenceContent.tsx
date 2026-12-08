import { useState } from 'react';
import { cn } from '@/lib/utils';
import { AuthorList } from './AuthorList';

interface ConferencePresentation {
  title: string;
  authors: string;       // 발표자 포함 저자 목록. 연구실 멤버는 자동으로 볼드 처리됩니다.
  conference: string;    // 학회명
  location?: string;     // 개최지 (예: 'Seoul, Korea')
  date: string;          // 'YYYY.MM' 형식 (예: '2026.01')
  type?: 'Poster' | 'Oral';
}

// 새 발표는 맨 위에 추가하세요. (최신순)
// 예시:
// {
//   title: 'Poster title',
//   authors: 'Gyeong-Hun Hwang, Yeong-In Kim, Min-Kyu Song*',
//   conference: 'Conference name',
//   location: 'City, Country',
//   date: '2026.01',
//   type: 'Poster',
// },
const conferencePresentations: ConferencePresentation[] = [
  // 2026 Fall Meeting of the Korean Ceramic Society
  {
    title: 'Cation Composition Engineering for Performance Enhancement of Ultrathin ITZO Thin-Film Transistors',
    authors: 'Gyeong-Hun Hwang, Sein Lee, Min-Kyu Song*',
    conference: '2026 Fall Meeting of the Korean Ceramic Society',
    location: 'Seoul, Korea',
    date: '2026.09',
    type: 'Poster',
  },
  {
    title: 'Controllable Doping and Passivation of Ultrathin ITZO TFTs via APTES Surface Functionalization',
    authors: 'Gyeong-Hun Hwang, Min-Kyu Song*',
    conference: '2026 Fall Meeting of the Korean Ceramic Society',
    location: 'Seoul, Korea',
    date: '2026.09',
    type: 'Poster',
  },
  {
    title: 'Multispectral Reservoir Computing with Broadband Photoresponse in ITZO TFTs',
    authors: 'Yeong-In Kim, Jaewon Shin, Seok Daniel Namgung, Min-Kyu Song',
    conference: '2026 Fall Meeting of the Korean Ceramic Society',
    location: 'Seoul, Korea',
    date: '2026.09',
    type: 'Poster',
  },

  // VASSCAA-13 (joint with the 71st KVS Summer Annual Conference)
  {
    title: 'Thickness Dependent Electrical Properties and Bias-Stress Stability of α-ITZO TFTs',
    authors: 'Gyeong-Hun Hwang, Sein Lee, Min-Kyu Song*',
    conference: 'The 13th Vacuum and Surface Sciences Conference of Asia and Australia (VASSCAA-13)',
    location: 'Gyeongju, Korea',
    date: '2026.08',
    type: 'Poster',
  },
  {
    title: 'Analog Reservoir Computing via Multi-Mode 2-Transistor Memory',
    authors: 'Yeong-In Kim, Jeong-Min Park, Min-Kyu Song*',
    conference: 'The 13th Vacuum and Surface Sciences Conference of Asia and Australia (VASSCAA-13)',
    location: 'Gyeongju, Korea',
    date: '2026.08',
    type: 'Poster',
  },

  // KCS 2026
  {
    title: 'Effect of Channel Thickness Scaling on Reliability of α-ITZO TFTs',
    authors: 'Gyeong-Hun Hwang, Sein Lee, Min-Kyu Song',
    conference: 'The 33rd Korean Conference on Semiconductors (KCS 2026)',
    location: 'Gangwon, Korea',
    date: '2026.01',
    type: 'Poster',
  },
  {
    title: 'In-Sensor Motion Detection Based on Decaying Dynamics in ITZO Optical Synaptic Devices',
    authors: 'Yeong-In Kim, Jaewon Shin, Seok Daniel Namgung, Min-Kyu Song',
    conference: 'The 33rd Korean Conference on Semiconductors (KCS 2026)',
    location: 'Gangwon, Korea',
    date: '2026.01',
    type: 'Poster',
  },
];

export const ConferenceContent = () => {
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const years = Array.from(
    new Set(conferencePresentations.map((p) => p.date.slice(0, 4)))
  ).sort((a, b) => b.localeCompare(a));

  const filtered = selectedYear === 'all'
    ? conferencePresentations
    : conferencePresentations.filter((p) => p.date.startsWith(selectedYear));

  return (
    <section className="section-padding-tight bg-background animate-fade-in">
      <div className="section-container">
        <h2 className="text-3xl font-bold text-black text-center mb-10">Conferences</h2>

        {conferencePresentations.length === 0 ? (
          <p className="text-center text-muted-foreground py-16">To be updated.</p>
        ) : (
          <>
            {/* Year Filter (연도가 2개 이상일 때만 표시) */}
            {years.length > 1 && (
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {['all', ...years].map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={cn(
                    'px-5 py-2 text-sm font-medium rounded-lg transition-colors',
                    selectedYear === year
                      ? 'bg-foreground text-background'
                      : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                  )}
                >
                  {year === 'all' ? 'All' : year}
                </button>
              ))}
            </div>
            )}

            {/* Presentation List */}
            <div className="space-y-0">
              {filtered.map((item, index) => (
                <div
                  key={`${item.date}-${index}`}
                  className="publication-item flex flex-col md:flex-row md:items-start gap-4"
                >
                  {/* 날짜 + 발표 형식(Poster/Oral) 배지 */}
                  <div className="flex md:flex-col items-center md:items-start gap-3 md:gap-2 min-w-[80px]">
                    <span className="text-sm font-medium text-muted-foreground">
                      {item.date}
                    </span>
                    {item.type && (
                      <span className="inline-block rounded border border-accent px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                        {item.type}
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      <AuthorList authors={item.authors} />
                    </p>
                    <p className="text-sm">
                      <span className="font-bold italic">{item.conference}</span>
                      {item.location && `, ${item.location}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
