export type ProgressData = {
  unlockedWeek: number;
  stars: Record<number, number>;
};

const KEY = "cosmic_progress";

/* -----------------------------
   GET PROGRESS
------------------------------*/
export function getProgress(): ProgressData {
  if (typeof window === "undefined") {
    return {
      unlockedWeek: 1,
      stars: {},
    };
  }

  const raw = localStorage.getItem(KEY);

  return raw
    ? JSON.parse(raw)
    : {
        unlockedWeek: 1,
        stars: {},
      };
}

/* -----------------------------
   SAVE PROGRESS
------------------------------*/
export function saveProgress(data: ProgressData) {
  if (typeof window === "undefined") return;

  localStorage.setItem(KEY, JSON.stringify(data));
}

/* -----------------------------
   UNLOCK NEXT WEEK
------------------------------*/
export function unlockNextWeek(currentWeek: number) {
  const data = getProgress();

  data.unlockedWeek = Math.max(
    data.unlockedWeek,
    currentWeek + 1
  );

  saveProgress(data);
}

/* -----------------------------
   ADD STARS
------------------------------*/
export function addStars(week: number, amount: number = 1) {
  const data = getProgress();

  data.stars[week] = (data.stars[week] || 0) + amount;

  saveProgress(data);
}