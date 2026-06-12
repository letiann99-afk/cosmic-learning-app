import LessonCard from "./LessonCard";

export default function LessonRenderer({
  item,
  onAnswer,
}: {
  item: any;
  onAnswer: (selected: string | number, correct: string | number) => void;
}) {
  const options = [
    item.value,
    "X",
    "Z",
    "Q",
  ].sort(() => Math.random() - 0.5);

  return (
    <div className="teach-grid">
      {options.map((option: string | number, i: number) => (
        <LessonCard
          key={i}
          value={option}
          onClick={() => onAnswer(option, item.value)}
        />
      ))}
    </div>
  );
}