// 저자 목록에서 연구실 구성원 이름을 강조 표시합니다.
// Publication(Journal)과 Conference 목록에서 같이 사용합니다.

// 교수님 성함: 볼드 + 밑줄
const primaryName = 'Min-Kyu Song';

// 연구실 구성원: 볼드만 적용 (새 멤버는 여기에 영어 이름을 추가하세요)
const otherTargetNames = [
  'Gyeong-Hun Hwang',
  'Yeong-In Kim',
  'Jinjin Kim',
  'Min-Jae Park',
  'Woohyun Kim',
];

const allTargets = [primaryName, ...otherTargetNames];
const pattern = new RegExp(`(${allTargets.join('|')})([\\*†]?)`, 'g');

export const AuthorList = ({ authors }: { authors: string }) => {
  const parts = authors.split(pattern);

  return (
    <>
      {parts.map((part, i) => {
        // 성함 바로 뒤에 붙는 특수기호(*, †)는 앞 이름과 같은 스타일을 따릅니다.
        const isSymbol = (part === '*' || part === '†') && i > 0;
        const name = isSymbol ? parts[i - 1] : part;

        if (name === primaryName) {
          return <span key={i} className="font-bold underline text-foreground">{part}</span>;
        }
        if (otherTargetNames.includes(name)) {
          return <span key={i} className="font-bold text-foreground">{part}</span>;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
};
