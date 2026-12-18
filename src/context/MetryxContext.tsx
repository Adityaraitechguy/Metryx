import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  computeItemMacros,
  computeMealTotals,
  INITIAL_TODAY_MEALS,
} from '../services/macroAiService';
import {
  calculateEpley1RM,
  getDefaultLiftMedia,
  INITIAL_FEED_POSTS,
  INITIAL_TROPHY_LIFTS,
  mapLiftToPreset,
} from '../services/feedService';
import type {
  DailyTargets,
  FeedPost,
  LiftType,
  LoggedMeal,
  MacroTotals,
  MealSlot,
  ParsedFoodItem,
  QuickStaple,
  TrophyLift,
} from '../types';

const STORAGE_KEYS = {
  meals: 'metryx_meals_v2',
  targets: 'metryx_targets_v2',
  water: 'metryx_water_v2',
  posts: 'metryx_posts_v2',
  trophies: 'metryx_trophies_v2',
  alerts: 'metryx_price_alerts_v2',
};

const DEFAULT_TARGETS: DailyTargets = {
  calories: 2400,
  protein: 180,
  carbs: 240,
  fats: 65,
  waterLiters: 4.0,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export interface NewPostPayload {
  category: 'PR Videos' | 'Physique' | 'Meals';
  caption: string;
  pr?: {
    exercise: LiftType;
    weightKg: number;
    reps: number;
    rpe: number;
    videoUrl?: string;
  };
  physique?: {
    bodyweightKg: number;
    bodyFatEst: string;
    phase: 'Lean Bulk' | 'Cut' | 'Recomp' | 'Prep';
    weeksIn: number;
    photoUrl?: string;
  };
  mealShare?: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    dishes: string[];
    photoUrl?: string;
  };
}

interface MetryxContextValue {
  user: {
    name: string;
    handle: string;
    initials: string;
    avatarUrl: string;
    city: string;
  };
  meals: LoggedMeal[];
  targets: DailyTargets;
  waterLiters: number;
  todayTotals: MacroTotals;
  addMeal: (params: {
    slot: MealSlot;
    source: LoggedMeal['source'];
    title: string;
    items: ParsedFoodItem[];
    imagePreview?: string;
  }) => void;
  deleteMeal: (id: string) => void;
  addQuickStaple: (staple: QuickStaple) => void;
  adjustWater: (deltaLiters: number) => void;
  updateTargets: (next: DailyTargets) => void;
  feedPosts: FeedPost[];
  trophyLifts: TrophyLift[];
  toggleRespect: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  createPost: (payload: NewPostPayload) => void;
  priceAlerts: string[];
  togglePriceAlert: (suppId: string, suppName: string) => void;
  toast: string | null;
  pushToast: (msg: string) => void;
  resetDemoData: () => void;
}

const MetryxContext = createContext<MetryxContextValue | null>(null);

export const MetryxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [meals, setMeals] = useState<LoggedMeal[]>(() =>
    readStorage<LoggedMeal[]>(STORAGE_KEYS.meals, INITIAL_TODAY_MEALS)
  );
  const [targets, setTargets] = useState<DailyTargets>(() =>
    readStorage<DailyTargets>(STORAGE_KEYS.targets, DEFAULT_TARGETS)
  );
  const [waterLiters, setWaterLiters] = useState<number>(() =>
    readStorage<number>(STORAGE_KEYS.water, 2.5)
  );
  const [feedPosts, setFeedPosts] = useState<FeedPost[]>(() =>
    readStorage<FeedPost[]>(STORAGE_KEYS.posts, INITIAL_FEED_POSTS)
  );
  const [trophyLifts, setTrophyLifts] = useState<TrophyLift[]>(() =>
    readStorage<TrophyLift[]>(STORAGE_KEYS.trophies, INITIAL_TROPHY_LIFTS)
  );
  const [priceAlerts, setPriceAlerts] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.alerts, [])
  );
  const [toast, setToast] = useState<string | null>(null);

  const user = useMemo(
    () => ({
      name: 'Aditya K.',
      handle: '@aditya.metryx',
      initials: 'AK',
      avatarUrl: '/media/avatars/avatar-aditya.jpg',
      city: 'Chennai',
    }),
    []
  );

  const pushToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.meals, JSON.stringify(meals));
    } catch {
      // ignore
    }
  }, [meals]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.targets, JSON.stringify(targets));
    } catch {
      // ignore
    }
  }, [targets]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.water, JSON.stringify(waterLiters));
    } catch {
      // ignore
    }
  }, [waterLiters]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(feedPosts));
    } catch {
      // ignore
    }
  }, [feedPosts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.trophies, JSON.stringify(trophyLifts));
    } catch {
      // ignore
    }
  }, [trophyLifts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.alerts, JSON.stringify(priceAlerts));
    } catch {
      // ignore
    }
  }, [priceAlerts]);

  const todayTotals = useMemo<MacroTotals>(() => {
    return meals.reduce<MacroTotals>(
      (acc, meal) => ({
        calories: acc.calories + meal.totals.calories,
        protein: Number((acc.protein + meal.totals.protein).toFixed(1)),
        carbs: Number((acc.carbs + meal.totals.carbs).toFixed(1)),
        fats: Number((acc.fats + meal.totals.fats).toFixed(1)),
      }),
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );
  }, [meals]);

  const formatNow = () => {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const addMeal = useCallback(
    (params: {
      slot: MealSlot;
      source: LoggedMeal['source'];
      title: string;
      items: ParsedFoodItem[];
      imagePreview?: string;
    }) => {
      const totals = computeMealTotals(params.items);
      const next: LoggedMeal = {
        id: `meal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        slot: params.slot,
        timestamp: formatNow(),
        source: params.source,
        title: params.title,
        items: params.items,
        imagePreview: params.imagePreview ?? '/media/food/indian-meal-thali.jpg',
        totals,
      };
      setMeals((prev) => [next, ...prev]);
      pushToast(`Logged ${totals.calories} kcal · ${totals.protein}g protein`);
    },
    [pushToast]
  );

  const deleteMeal = useCallback(
    (id: string) => {
      setMeals((prev) => prev.filter((m) => m.id !== id));
      pushToast('Meal removed from today’s log');
    },
    [pushToast]
  );

  const addQuickStaple = useCallback(
    (staple: QuickStaple) => {
      const item: ParsedFoodItem = {
        ...staple.item,
        id: `staple-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      };
      const m = computeItemMacros(item);
      const next: LoggedMeal = {
        id: `meal-staple-${Date.now()}`,
        slot: 'Snack',
        timestamp: formatNow(),
        source: 'staple',
        title: staple.label,
        imagePreview: staple.thumbUrl,
        items: [item],
        totals: m,
      };
      setMeals((prev) => [next, ...prev]);
      pushToast(`+ ${staple.label} (${m.calories} kcal · ${m.protein}g P)`);
    },
    [pushToast]
  );

  const adjustWater = useCallback((deltaLiters: number) => {
    setWaterLiters((prev) => {
      const next = Math.max(0, Math.min(8, Number((prev + deltaLiters).toFixed(2))));
      return next;
    });
  }, []);

  const updateTargets = useCallback(
    (next: DailyTargets) => {
      setTargets(next);
      pushToast('Daily macro targets updated');
    },
    [pushToast]
  );

  const toggleRespect = useCallback((postId: string) => {
    setFeedPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              hasRespected: !post.hasRespected,
              respects: post.hasRespected ? post.respects - 1 : post.respects + 1,
            }
          : post
      )
    );
  }, []);

  const toggleBookmark = useCallback(
    (postId: string) => {
      setFeedPosts((prev) =>
        prev.map((post) =>
          post.id === postId ? { ...post, bookmarked: !post.bookmarked } : post
        )
      );
      pushToast('Updated saved vault');
    },
    [pushToast]
  );

  const addComment = useCallback(
    (postId: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setFeedPosts((prev) =>
        prev.map((post) =>
          post.id === postId
            ? {
                ...post,
                comments: [
                  ...post.comments,
                  {
                    id: `c-${Date.now()}`,
                    authorName: user.name,
                    authorHandle: user.handle,
                    avatarInitials: user.initials,
                    avatarUrl: user.avatarUrl,
                    text: trimmed,
                    createdAt: 'Just now',
                  },
                ],
              }
            : post
        )
      );
    },
    [user]
  );

  const createPost = useCallback(
    (payload: NewPostPayload) => {
      const newPost: FeedPost = {
        id: `post-${Date.now()}`,
        authorName: user.name,
        authorHandle: user.handle,
        avatarInitials: user.initials,
        avatarUrl: user.avatarUrl,
        location: `${user.city} · METRYX Lab`,
        isFollowing: true,
        category: payload.category,
        createdAt: 'Just now',
        caption: payload.caption,
        respects: 1,
        hasRespected: true,
        bookmarked: false,
        comments: [],
      };

      if (payload.category === 'PR Videos' && payload.pr) {
        const est1RM = calculateEpley1RM(payload.pr.weightKg, payload.pr.reps);
        const media = getDefaultLiftMedia(payload.pr.exercise);
        newPost.pr = {
          exercise: payload.pr.exercise,
          weightKg: payload.pr.weightKg,
          reps: payload.pr.reps,
          est1RMKg: est1RM,
          rpe: payload.pr.rpe,
          verified: true,
          durationSec: 12,
          videoUrl: payload.pr.videoUrl || media.videoUrl,
          posterUrl: media.posterUrl,
          simulationPreset: mapLiftToPreset(payload.pr.exercise),
        };

        if (
          payload.pr.exercise === 'Barbell Squat' ||
          payload.pr.exercise === 'Deadlift' ||
          payload.pr.exercise === 'Bench Press' ||
          payload.pr.exercise === 'Overhead Press'
        ) {
          const targetEx = payload.pr.exercise;
          const wt = payload.pr.weightKg;
          const rp = payload.pr.reps;
          setTrophyLifts((prev) =>
            prev.map((t) =>
              t.exercise === targetEx && est1RM >= t.est1RMKg
                ? {
                    ...t,
                    weightKg: wt,
                    reps: rp,
                    est1RMKg: est1RM,
                    achievedOn: 'Today',
                    verified: true,
                  }
                : t
            )
          );
        }
        pushToast(`PR Verified · Est 1RM ${est1RM} KG posted to Vault`);
      } else if (payload.category === 'Physique' && payload.physique) {
        newPost.physique = {
          ...payload.physique,
          photoUrl: payload.physique.photoUrl || '/media/gym/physique-pump.jpg',
        };
        pushToast('Physique check-in published to feed');
      } else if (payload.category === 'Meals' && payload.mealShare) {
        newPost.mealShare = {
          ...payload.mealShare,
          photoUrl: payload.mealShare.photoUrl || '/media/food/indian-meal-thali.jpg',
        };
        pushToast('Macro plate shared to feed');
      }

      setFeedPosts((prev) => [newPost, ...prev]);
    },
    [pushToast, user]
  );

  const togglePriceAlert = useCallback(
    (suppId: string, suppName: string) => {
      setPriceAlerts((prev) => {
        const exists = prev.includes(suppId);
        pushToast(
          exists
            ? `Removed price drop alert for ${suppName}`
            : `Price drop radar armed for ${suppName}`
        );
        return exists ? prev.filter((id) => id !== suppId) : [...prev, suppId];
      });
    },
    [pushToast]
  );

  const resetDemoData = useCallback(() => {
    setMeals(INITIAL_TODAY_MEALS);
    setTargets(DEFAULT_TARGETS);
    setWaterLiters(2.5);
    setFeedPosts(INITIAL_FEED_POSTS);
    setTrophyLifts(INITIAL_TROPHY_LIFTS);
    setPriceAlerts([]);
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    pushToast('Demo telemetry reset to defaults');
  }, [pushToast]);

  const value = useMemo<MetryxContextValue>(
    () => ({
      user,
      meals,
      targets,
      waterLiters,
      todayTotals,
      addMeal,
      deleteMeal,
      addQuickStaple,
      adjustWater,
      updateTargets,
      feedPosts,
      trophyLifts,
      toggleRespect,
      toggleBookmark,
      addComment,
      createPost,
      priceAlerts,
      togglePriceAlert,
      toast,
      pushToast,
      resetDemoData,
    }),
    [
      user,
      meals,
      targets,
      waterLiters,
      todayTotals,
      addMeal,
      deleteMeal,
      addQuickStaple,
      adjustWater,
      updateTargets,
      feedPosts,
      trophyLifts,
      toggleRespect,
      toggleBookmark,
      addComment,
      createPost,
      priceAlerts,
      togglePriceAlert,
      toast,
      pushToast,
      resetDemoData,
    ]
  );

  return <MetryxContext.Provider value={value}>{children}</MetryxContext.Provider>;
};

export function useMetryx(): MetryxContextValue {
  const ctx = useContext(MetryxContext);
  if (!ctx) throw new Error('useMetryx must be used inside MetryxProvider');
  return ctx;
}
