import type { FeedPost, LeaderboardEntry, LiftType, TrophyLift } from '../types';

export function calculateEpley1RM(weightKg: number, reps: number): number {
  if (reps <= 1) return Math.round(weightKg);
  return Math.round(weightKg * (1 + reps / 30));
}

export const INITIAL_FEED_POSTS: FeedPost[] = [
  {
    id: 'post-pr-1',
    authorName: 'Arjun Deshmukh',
    authorHandle: '@arjun.sbd',
    avatarInitials: 'AD',
    avatarUrl: '/media/avatars/avatar-arjun.jpg',
    location: 'Bengaluru · Iron Foundry',
    isFollowing: true,
    category: 'PR Videos',
    createdAt: '18m ago',
    caption:
      'Finally broke the 140kg × 5 barrier on high-bar squat with zero knee cave after 3 weeks of Form AI tempo cues. Bottom pause felt rock solid.',
    respects: 142,
    hasRespected: false,
    bookmarked: false,
    pr: {
      exercise: 'Barbell Squat',
      weightKg: 140,
      reps: 5,
      est1RMKg: calculateEpley1RM(140, 5),
      rpe: 8.5,
      verified: true,
      durationSec: 12,
      videoUrl: '/media/videos/squat.mp4',
      posterUrl: '/media/gym/squat-poster.jpg',
      simulationPreset: 'squat',
    },
    comments: [
      {
        id: 'c-1',
        authorName: 'Meera Nair',
        authorHandle: '@meera.barbell',
        avatarInitials: 'MN',
        avatarUrl: '/media/avatars/avatar-meera.jpg',
        text: 'Depth on rep 5 was deeper than rep 1. Bar path stayed completely stacked over midfoot.',
        createdAt: '12m ago',
      },
      {
        id: 'c-2',
        authorName: 'Kabir Malhotra',
        authorHandle: '@kabir.lifts',
        avatarInitials: 'KM',
        avatarUrl: '/media/avatars/avatar-kabir.jpg',
        text: '163kg projected 1RM easy. 4 plates loading soon.',
        createdAt: '5m ago',
      },
    ],
  },
  {
    id: 'post-pr-2',
    authorName: 'Meera Nair',
    authorHandle: '@meera.barbell',
    avatarInitials: 'MN',
    avatarUrl: '/media/avatars/avatar-meera.jpg',
    location: 'Chennai · Volt Barbell Club',
    isFollowing: true,
    category: 'PR Videos',
    createdAt: '2h ago',
    caption:
      '180kg conventional pull moved like an opener. Pulled the slack out of the bar properly and kept lats locked cleanly through lockout.',
    respects: 248,
    hasRespected: true,
    bookmarked: true,
    pr: {
      exercise: 'Deadlift',
      weightKg: 180,
      reps: 3,
      est1RMKg: calculateEpley1RM(180, 3),
      rpe: 9.0,
      verified: true,
      durationSec: 11,
      videoUrl: '/media/videos/deadlift.mp4',
      posterUrl: '/media/gym/deadlift-poster.jpg',
      simulationPreset: 'deadlift',
    },
    comments: [
      {
        id: 'c-3',
        authorName: 'Vikram Singhania',
        authorHandle: '@vikram.iron',
        avatarInitials: 'VS',
        avatarUrl: '/media/avatars/avatar-vikram.jpg',
        text: 'Zero lumbar round on that third pull. Clinical tension off the floor.',
        createdAt: '1h ago',
      },
    ],
  },
  {
    id: 'post-meal-1',
    authorName: 'Ananya Verma',
    authorHandle: '@ananya.macros',
    avatarInitials: 'AV',
    avatarUrl: '/media/avatars/avatar-ananya.jpg',
    location: 'Mumbai · Cut Week 7',
    isFollowing: true,
    category: 'Meals',
    createdAt: '4h ago',
    caption:
      'Indian high-protein lunch dialed in with METRYX Macro Snap — 3 whole wheat phulkas, yellow dal tadka, 200g grilled chicken breast & cucumber salad. Logged in 3 seconds.',
    respects: 89,
    hasRespected: false,
    bookmarked: false,
    mealShare: {
      calories: 786,
      protein: 84,
      carbs: 79,
      fats: 16,
      photoUrl: '/media/food/indian-meal-thali.jpg',
      dishes: ['3 Whole Wheat Phulkas', '1 Bowl Yellow Dal', '200g Grilled Chicken', 'Cucumber Salad'],
    },
    comments: [
      {
        id: 'c-4',
        authorName: 'Aditya K.',
        authorHandle: '@aditya.metryx',
        avatarInitials: 'AK',
        avatarUrl: '/media/avatars/avatar-aditya.jpg',
        text: '84g protein in a single clean Indian plate is elite efficiency.',
        createdAt: '3h ago',
      },
    ],
  },
  {
    id: 'post-phys-1',
    authorName: 'Vikram Singhania',
    authorHandle: '@vikram.iron',
    avatarInitials: 'VS',
    avatarUrl: '/media/avatars/avatar-vikram.jpg',
    location: 'Delhi NCR · Peak Block',
    isFollowing: false,
    category: 'Physique',
    createdAt: '6h ago',
    caption:
      'Week 11 of lean cut complete. Holding 185g daily protein under ₹165/day using Supplement Radar + soya/whey stack while keeping bench 1RM intact.',
    respects: 174,
    hasRespected: false,
    bookmarked: false,
    physique: {
      bodyweightKg: 76.4,
      bodyFatEst: '10.8%',
      phase: 'Cut',
      weeksIn: 11,
      photoUrl: '/media/gym/physique-pump.jpg',
    },
    comments: [],
  },
  {
    id: 'post-pr-3',
    authorName: 'Kabir Malhotra',
    authorHandle: '@kabir.lifts',
    avatarInitials: 'KM',
    avatarUrl: '/media/avatars/avatar-kabir.jpg',
    location: 'Pune · Raw Strength Lab',
    isFollowing: true,
    category: 'PR Videos',
    createdAt: '9h ago',
    caption:
      'Comp-pause Press 105kg × 4! Dropped 45° elbow tuck angle into Form AI last week and shoulder discomfort vanished overnight.',
    respects: 116,
    hasRespected: false,
    bookmarked: false,
    pr: {
      exercise: 'Bench Press',
      weightKg: 105,
      reps: 4,
      est1RMKg: calculateEpley1RM(105, 4),
      rpe: 8.5,
      verified: true,
      durationSec: 12,
      videoUrl: '/media/videos/bench.mp4',
      posterUrl: '/media/gym/bench-poster.jpg',
      simulationPreset: 'bench',
    },
    comments: [],
  },
  {
    id: 'post-meal-2',
    authorName: 'Arjun Deshmukh',
    authorHandle: '@arjun.sbd',
    avatarInitials: 'AD',
    avatarUrl: '/media/avatars/avatar-arjun.jpg',
    location: 'Bengaluru · Sunday Prep',
    isFollowing: true,
    category: 'Meals',
    createdAt: '14h ago',
    caption:
      'Evening gym floor recovery & clean green salad prep locked in before tomorrow’s heavy lower body block.',
    respects: 64,
    hasRespected: false,
    bookmarked: false,
    mealShare: {
      calories: 615,
      protein: 56,
      carbs: 54,
      fats: 19,
      photoUrl: '/media/food/meal-prep-containers.jpg',
      dishes: ['Avocado & Greens Bowl', 'Grilled Protein Portions', 'Olive Oil Vinaigrette'],
    },
    comments: [],
  },
];

export const INITIAL_TROPHY_LIFTS: TrophyLift[] = [
  {
    exercise: 'Barbell Squat',
    weightKg: 140,
    reps: 5,
    est1RMKg: calculateEpley1RM(140, 5),
    achievedOn: 'Dec 18, 2026',
    verified: true,
  },
  {
    exercise: 'Deadlift',
    weightKg: 175,
    reps: 3,
    est1RMKg: calculateEpley1RM(175, 3),
    achievedOn: 'Dec 11, 2026',
    verified: true,
  },
  {
    exercise: 'Bench Press',
    weightKg: 100,
    reps: 4,
    est1RMKg: calculateEpley1RM(100, 4),
    achievedOn: 'Dec 06, 2026',
    verified: true,
  },
  {
    exercise: 'Overhead Press',
    weightKg: 65,
    reps: 5,
    est1RMKg: calculateEpley1RM(65, 5),
    achievedOn: 'Nov 28, 2026',
    verified: true,
  },
];

export const WEEKLY_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    handle: '@meera.barbell',
    name: 'Meera Nair',
    avatarUrl: '/media/avatars/avatar-meera.jpg',
    city: 'Chennai',
    lift: 'Deadlift 180×3',
    est1RMKg: 198,
    weeklyGainKg: 7.5,
    dotsScore: 446,
  },
  {
    rank: 2,
    handle: '@arjun.sbd',
    name: 'Arjun Deshmukh',
    avatarUrl: '/media/avatars/avatar-arjun.jpg',
    city: 'Bengaluru',
    lift: 'Squat 140×5',
    est1RMKg: 163,
    weeklyGainKg: 5.0,
    dotsScore: 412,
  },
  {
    rank: 3,
    handle: '@vikram.iron',
    name: 'Vikram Singhania',
    avatarUrl: '/media/avatars/avatar-vikram.jpg',
    city: 'Delhi NCR',
    lift: 'Deadlift 205×2',
    est1RMKg: 219,
    weeklyGainKg: 4.5,
    dotsScore: 404,
  },
  {
    rank: 4,
    handle: '@kabir.lifts',
    name: 'Kabir Malhotra',
    avatarUrl: '/media/avatars/avatar-kabir.jpg',
    city: 'Pune',
    lift: 'Bench 105×4',
    est1RMKg: 119,
    weeklyGainKg: 3.5,
    dotsScore: 388,
  },
  {
    rank: 5,
    handle: '@ananya.macros',
    name: 'Ananya Verma',
    avatarUrl: '/media/avatars/avatar-ananya.jpg',
    city: 'Mumbai',
    lift: 'Squat 115×5',
    est1RMKg: 134,
    weeklyGainKg: 3.0,
    dotsScore: 379,
  },
];

export function mapLiftToPreset(lift: LiftType): 'squat' | 'deadlift' | 'bench' | 'ohp' {
  switch (lift) {
    case 'Deadlift':
      return 'deadlift';
    case 'Bench Press':
      return 'bench';
    case 'Overhead Press':
      return 'ohp';
    default:
      return 'squat';
  }
}

export function getDefaultLiftMedia(lift: LiftType): { videoUrl: string; posterUrl: string } {
  switch (lift) {
    case 'Deadlift':
      return { videoUrl: '/media/videos/deadlift.mp4', posterUrl: '/media/gym/deadlift-poster.jpg' };
    case 'Bench Press':
      return { videoUrl: '/media/videos/bench.mp4', posterUrl: '/media/gym/bench-poster.jpg' };
    case 'Overhead Press':
      return { videoUrl: '/media/videos/deadlift.mp4', posterUrl: '/media/gym/barbell-setup.jpg' };
    case 'Bicep Curl':
      return { videoUrl: '/media/videos/bicep-curl.mp4', posterUrl: '/media/gym/curl-poster.jpg' };
    case 'Push-Up':
      return { videoUrl: '/media/videos/pushup.mp4', posterUrl: '/media/gym/pushup-poster.jpg' };
    default:
      return { videoUrl: '/media/videos/squat.mp4', posterUrl: '/media/gym/squat-poster.jpg' };
  }
}
