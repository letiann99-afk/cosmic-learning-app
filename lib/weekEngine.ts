import { WEEKS } from "@/data/weeks";
import { CHARACTERS } from "@/data/characters";

export function buildWeek(week: number) {
  return WEEKS[week] || WEEKS[1];
}

export function getWeekHeroes(week: number) {
  const weekData = buildWeek(week);

  return weekData.heroes
    .map((id) => CHARACTERS[id])
    .filter(Boolean);
}