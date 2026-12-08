import { useState } from 'react';
import { cn } from '@/lib/utils';
import { AuthorList } from './AuthorList';

interface Patent {
  title: string;
  inventors: string;     // 발명자 목록. 연구실 멤버는 자동으로 볼드 처리됩니다.
  number: string;        // 등록번호 또는 출원번호 (예: '10-1234567')
  country: string;       // 'KR', 'US' 등
  date: string;          // 등록일 또는 출원일, 'YYYY.MM' 형식 (예: '2026.01')
  status?: 'Registered' | 'Applied';
}

// 새 특허는 맨 위에 추가하세요. (최신순)
// 예시:
// {
//   title: 'Patent title',
//   inventors: 'Min-Kyu Song, Gyeong-Hun Hwang',
//   number: '10-1234567',
//   country: 'KR',
//   date: '2026.01',
//   status: 'Registered',
// },
const patents: Patent[] = [];

export const PatentContent = () => {
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const years = Array.from(new Set(patents.map((p) => p.date.slice(0, 4))))
    .sort((a, b) => b.localeCompare(a));

  const filtered = selectedYear === 'all'
    ? patents
    : patents.filter((p) => p.date.startsWith(selectedYear));

  return (
    <section className="section-padding-tight bg-background animate-fade-in">
      <div className="section-container">
        <h2 className="text-3xl font-bold text-black text-center mb-10">Patents</h2>

        {patents.length === 0 ? (
          <p className="text-center text-muted-foreground py-16">To be updated.</p>
        ) : (
          <>
            {/* Year Filter */}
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

            {/* Patent List */}
            <div className="space-y-0">
              {filtered.map((item, index) => (
                <div
                  key={`${item.number}-${index}`}
                  className="publication-item flex flex-col md:flex-row md:items-start gap-4"
                >
                  <span className="text-sm font-medium text-muted-foreground min-w-[80px]">
                    {item.date}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-medium mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      <AuthorList authors={item.inventors} />
                    </p>
                    <p className="text-sm">
                      <span className="font-bold">{item.country}</span> {item.number}
                    </p>
                  </div>
                  {item.status && (
                    <span className="text-xs uppercase tracking-wider text-accent font-medium md:min-w-[80px] md:text-right">
                      {item.status}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
