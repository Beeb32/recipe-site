// Example daily calorie / macro targets from body data. Pure logic (no imports), so plain Node can test it.
//
// Calories: Mifflin-St Jeor resting energy x an activity factor, then -20 % to lose weight or +10 % to gain.
// Protein: 1.6 / 2.0 / 1.8 g per kg (maintain / lose / gain). Fat: about 27 % of the calories (at least 0.6 g per kg).
// Carbs: whatever calories are left. It is a general estimate for healthy adults, not medical advice.

export type Sex = "male" | "female";
export type Activity = "sedentary" | "light" | "moderate" | "high" | "athlete";
export type Aim = "lose" | "maintain" | "gain";

export type CalcInput = { sex: Sex; age: number; heightCm: number; weightKg: number; activity: Activity; aim: Aim };

export const SEXES: Sex[] = ["male", "female"];
export const ACTIVITIES: Activity[] = ["sedentary", "light", "moderate", "high", "athlete"];
export const AIMS: Aim[] = ["lose", "maintain", "gain"];

export const ACTIVITY_FACTOR: Record<Activity, number> = { sedentary: 1.2, light: 1.375, moderate: 1.55, high: 1.725, athlete: 1.9 };
const AIM_FACTOR: Record<Aim, number> = { lose: 0.8, maintain: 1, gain: 1.1 };
const PROTEIN_PER_KG: Record<Aim, number> = { lose: 2.0, maintain: 1.6, gain: 1.8 };
// Dieting never goes below this, whatever the numbers say
const KCAL_FLOOR: Record<Sex, number> = { male: 1500, female: 1200 };

export const LIMITS = { age: [18, 90], heightCm: [120, 230], weightKg: [30, 300] } as const;

export type Regime = {
  bmr: number; // resting energy, kcal
  tdee: number; // with the daily activity, kcal
  kcal: number; // the target
  protein: number; // g
  fat: number; // g
  carbs: number; // g
  fiber: number; // g, a guide
  waterL: number; // litres, a guide
  floored: boolean; // the calorie floor was applied
};

const roundTo = (n: number, step: number) => Math.round(n / step) * step;

/** Reads the form values (strings or numbers); null while anything is missing or outside the adult ranges. */
export function readInput(raw: { sex: string; age: string | number; heightCm: string | number; weightKg: string | number; activity: string; aim: string }): CalcInput | null {
  const age = Number(raw.age);
  const heightCm = Number(raw.heightCm);
  const weightKg = Number(String(raw.weightKg).replace(",", "."));
  if (!SEXES.includes(raw.sex as Sex) || !ACTIVITIES.includes(raw.activity as Activity) || !AIMS.includes(raw.aim as Aim)) return null;
  const inRange = (v: number, [lo, hi]: readonly [number, number]) => Number.isFinite(v) && v >= lo && v <= hi;
  if (!inRange(age, LIMITS.age) || !inRange(heightCm, LIMITS.heightCm) || !inRange(weightKg, LIMITS.weightKg)) return null;
  return { sex: raw.sex as Sex, age, heightCm, weightKg, activity: raw.activity as Activity, aim: raw.aim as Aim };
}

export function calcRegime(i: CalcInput): Regime {
  const bmr = 10 * i.weightKg + 6.25 * i.heightCm - 5 * i.age + (i.sex === "male" ? 5 : -161);
  const tdee = bmr * ACTIVITY_FACTOR[i.activity];
  let target = tdee * AIM_FACTOR[i.aim];
  let floored = false;
  if (i.aim === "lose" && target < KCAL_FLOOR[i.sex]) {
    target = KCAL_FLOOR[i.sex];
    floored = true;
  }
  const kcal = roundTo(target, 10);
  // protein by body weight, kept between the basic need (0.8 g/kg) and a third of the calories
  const protein = roundTo(Math.max(0.8 * i.weightKg, Math.min(PROTEIN_PER_KG[i.aim] * i.weightKg, (kcal * 0.35) / 4)), 5);
  const fat = roundTo(Math.max((kcal * 0.27) / 9, 0.6 * i.weightKg), 5);
  const carbs = Math.max(0, roundTo((kcal - protein * 4 - fat * 9) / 4, 5));
  return {
    bmr: roundTo(bmr, 10),
    tdee: roundTo(tdee, 10),
    kcal,
    protein,
    fat,
    carbs,
    fiber: roundTo((kcal / 1000) * 14, 1),
    waterL: Math.min(3.5, Math.round((i.weightKg * 35) / 100) / 10),
    floored,
  };
}
