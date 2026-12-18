// ============================================================
// METRYX — Core Domain & Service TypeScript Contracts
// ============================================================

export type MealSlot = 'Breakfast' | 'Lunch' | 'Pre-Workout' | 'Post-Workout' | 'Dinner' | 'Snack';

export type FoodOriginTag = 'Indian Mess' | 'Indian Home' | 'Whole Food' | 'Supplement' | 'Global';

export interface ParsedFoodItem {
  id: string;
  name: string;
  origin: FoodOriginTag;
  baseGrams: number;
  grams: number;
  unitLabel: string;
  caloriesPer100g: number;
  proteinPer100g: number;
  carbsPer100g: number;
  fatsPer100g: number;
  confidence: number;
}

export interface MacroTotals {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface LoggedMeal {
  id: string;
  slot: MealSlot;
  timestamp: string;
  source: 'photo' | 'text' | 'staple';
  title: string;
  imagePreview?: string;
  items: ParsedFoodItem[];
  totals: MacroTotals;
}

export interface DailyTargets {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  waterLiters: number;
}

export interface SevenDayEntry {
  day: string;
  dateLabel: string;
  calories: number;
  targetCalories: number;
  protein: number;
  targetProtein: number;
}

export interface QuickStaple {
  id: string;
  label: string;
  shortSpec: string;
  thumbUrl: string;
  item: Omit<ParsedFoodItem, 'id'>;
}

// ============================================================
// WORKSPACE 2: PR VAULT & GYM SOCIAL FEED
// ============================================================

export type FeedCategory = 'All' | 'PR Videos' | 'Physique' | 'Meals' | 'Following';

export type LiftType =
  | 'Barbell Squat'
  | 'Deadlift'
  | 'Bench Press'
  | 'Overhead Press'
  | 'Bicep Curl'
  | 'Push-Up';

export interface FeedComment {
  id: string;
  authorName: string;
  authorHandle: string;
  avatarInitials: string;
  avatarUrl: string;
  text: string;
  createdAt: string;
}

export interface PRMeta {
  exercise: LiftType;
  weightKg: number;
  reps: number;
  est1RMKg: number;
  rpe: number;
  verified: boolean;
  durationSec: number;
  videoUrl: string;
  posterUrl: string;
  simulationPreset: 'squat' | 'deadlift' | 'bench' | 'ohp';
}

export interface MealShareMeta {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  dishes: string[];
  photoUrl: string;
}

export interface PhysiqueMeta {
  bodyweightKg: number;
  bodyFatEst: string;
  phase: 'Lean Bulk' | 'Cut' | 'Recomp' | 'Prep';
  weeksIn: number;
  photoUrl: string;
}

export interface FeedPost {
  id: string;
  authorName: string;
  authorHandle: string;
  avatarInitials: string;
  avatarUrl: string;
  location: string;
  isFollowing: boolean;
  category: Exclude<FeedCategory, 'All' | 'Following'>;
  createdAt: string;
  caption: string;
  respects: number;
  hasRespected: boolean;
  bookmarked: boolean;
  comments: FeedComment[];
  pr?: PRMeta;
  mealShare?: MealShareMeta;
  physique?: PhysiqueMeta;
}

export interface TrophyLift {
  exercise: 'Barbell Squat' | 'Bench Press' | 'Deadlift' | 'Overhead Press';
  weightKg: number;
  reps: number;
  est1RMKg: number;
  achievedOn: string;
  verified: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  handle: string;
  name: string;
  avatarUrl: string;
  city: string;
  lift: string;
  est1RMKg: number;
  weeklyGainKg: number;
  dotsScore: number;
}

// ============================================================
// WORKSPACE 3: AI EXERCISE FORM CHECKER
// ============================================================

export interface PoseLandmark {
  id: number;
  name: string;
  x: number;
  y: number;
  z: number;
  visibility: number;
}

export interface JointAngles {
  kneeDeg: number;
  hipDeg: number;
  torsoDeg: number;
  barDriftCm: number;
}

export interface RepBreakdown {
  repNumber: number;
  startSec: number;
  peakSec: number;
  endSec: number;
  romPercent: number;
  tempo: string;
  score: number;
  status: 'solid' | 'fault';
  minKneeAngle: number;
  minHipAngle: number;
  note: string;
}

export interface FormFaultAlert {
  id: string;
  severity: 'high' | 'medium';
  title: string;
  timestampSec: number;
  endSec: number;
  affectedLandmarks: number[];
  measuredDelta: string;
  coachingCues: [string, string];
}

export interface FormAnalysisReport {
  id: string;
  exercise: LiftType;
  sourceName: string;
  sampleVideoUrl: string;
  samplePosterUrl: string;
  durationSec: number;
  fps: number;
  overallScore: number;
  grade: 'ELITE' | 'SOLID' | 'NEEDS CUEING';
  subMetrics: {
    depth: number;
    symmetry: number;
    tempoControl: number;
    barPath: number;
  };
  reps: RepBreakdown[];
  faults: FormFaultAlert[];
  analyzedVia: 'MediaPipe-WASM + BiomechEngine v2.4' | 'FastAPI /api/v1/form/analyze';
}

// ============================================================
// WORKSPACE 4: SUPPLEMENT PRICE RADAR
// ============================================================

export type SupplementCategory =
  | 'All'
  | 'Whey Protein'
  | 'Plant/Soya Isolate'
  | 'Creatine'
  | 'Pre-Workout'
  | 'Omega-3'
  | 'Multivitamins';

export type SupplementSortBy = 'cost_per_g_protein' | 'lowest_price' | 'biggest_drop';

export type RetailerName =
  | 'Amazon'
  | 'Flipkart'
  | 'HealthKart'
  | 'Nutrabay'
  | 'Hyugalife'
  | 'Brand Official';

export interface StoreListing {
  store: RetailerName;
  priceInr: number;
  mrpInr: number;
  inStock: 'In Stock' | 'Low Stock' | 'Out of Stock';
  couponNote: string;
  deliveryEta: string;
  url: string;
  verifiedAuthentic: boolean;
}

export interface PricePoint {
  dayLabel: string;
  priceInr: number;
}

export interface SupplementProduct {
  id: string;
  name: string;
  brand: string;
  category: Exclude<SupplementCategory, 'All'>;
  flavor: string;
  packSizeLabel: string;
  packGrams: number;
  servings: number;
  scoopGrams: number;
  proteinPerScoopG: number;
  activeDoseLabel: string;
  purityPercent: number;
  labBadge: 'Trustified Passed' | 'Labdoor A+' | 'Informed Choice' | 'Eurofins Verified';
  imageUrl: string;
  avg30DayPriceInr: number;
  priceHistory30d: PricePoint[];
  listings: StoreListing[];
}

export interface EnrichedSupplement extends SupplementProduct {
  bestListing: StoreListing;
  bestPriceInr: number;
  totalPureProteinG: number;
  costPerGramProteinInr: number | null;
  costPerServingInr: number;
  dropPercentVsAvg: number;
}
