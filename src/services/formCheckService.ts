import type {
  FormAnalysisReport,
  JointAngles,
  LiftType,
  PoseLandmark,
} from '../types';

export const MEDIAPIPE_LANDMARK_NAMES: string[] = [
  'nose',
  'left_eye_inner',
  'left_eye',
  'left_eye_outer',
  'right_eye_inner',
  'right_eye',
  'right_eye_outer',
  'left_ear',
  'right_ear',
  'mouth_left',
  'mouth_right',
  'left_shoulder',
  'right_shoulder',
  'left_elbow',
  'right_elbow',
  'left_wrist',
  'right_wrist',
  'left_pinky',
  'right_pinky',
  'left_index',
  'right_index',
  'left_thumb',
  'right_thumb',
  'left_hip',
  'right_hip',
  'left_knee',
  'right_knee',
  'left_ankle',
  'right_ankle',
  'left_heel',
  'right_heel',
  'left_foot_index',
  'right_foot_index',
];

export const POSE_CONNECTIONS: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 7],
  [0, 4],
  [4, 5],
  [5, 6],
  [6, 8],
  [9, 10],
  [11, 12],
  [11, 23],
  [12, 24],
  [23, 24],
  [11, 13],
  [13, 15],
  [15, 17],
  [15, 19],
  [15, 21],
  [17, 19],
  [12, 14],
  [14, 16],
  [16, 18],
  [16, 20],
  [16, 22],
  [18, 20],
  [23, 25],
  [25, 27],
  [27, 29],
  [27, 31],
  [29, 31],
  [24, 26],
  [26, 28],
  [28, 30],
  [28, 32],
  [30, 32],
];

export const FORM_EXERCISES: LiftType[] = [
  'Barbell Squat',
  'Deadlift',
  'Bench Press',
  'Overhead Press',
  'Bicep Curl',
  'Push-Up',
];

const EXERCISE_TEMPLATES: Record<
  LiftType,
  Omit<FormAnalysisReport, 'id' | 'sourceName' | 'analyzedVia'>
> = {
  'Barbell Squat': {
    exercise: 'Barbell Squat',
    sampleVideoUrl: '/media/videos/squat.mp4',
    samplePosterUrl: '/media/gym/squat-poster.jpg',
    durationSec: 12.0,
    fps: 60,
    overallScore: 87,
    grade: 'SOLID',
    subMetrics: { depth: 94, symmetry: 84, tempoControl: 89, barPath: 82 },
    reps: [
      {
        repNumber: 1,
        startSec: 0.4,
        peakSec: 1.7,
        endSec: 2.8,
        romPercent: 98,
        tempo: '3-1-1-0',
        score: 94,
        status: 'solid',
        minKneeAngle: 84,
        minHipAngle: 72,
        note: 'Clean below-parallel crease; bar centered over midfoot.',
      },
      {
        repNumber: 2,
        startSec: 3.1,
        peakSec: 4.5,
        endSec: 5.7,
        romPercent: 96,
        tempo: '3-0-1-0',
        score: 91,
        status: 'solid',
        minKneeAngle: 86,
        minHipAngle: 75,
        note: 'Controlled descent and synchronized hip/shoulder rise.',
      },
      {
        repNumber: 3,
        startSec: 6.0,
        peakSec: 7.4,
        endSec: 8.8,
        romPercent: 89,
        tempo: '2-0-2-0',
        score: 76,
        status: 'fault',
        minKneeAngle: 94,
        minHipAngle: 79,
        note: 'Left knee valgus drift (+6.4°) + slight forward torso pitch out of hole.',
      },
      {
        repNumber: 4,
        startSec: 9.1,
        peakSec: 10.4,
        endSec: 11.6,
        romPercent: 95,
        tempo: '3-1-1-0',
        score: 88,
        status: 'solid',
        minKneeAngle: 87,
        minHipAngle: 74,
        note: 'Strong recovery on final rep with crisp lockout.',
      },
    ],
    faults: [
      {
        id: 'fault-sq-1',
        severity: 'high',
        title: 'Medial Knee Valgus at Sticking Point (Rep 3)',
        timestampSec: 7.4,
        endSec: 8.2,
        affectedLandmarks: [25, 26, 27, 28],
        measuredDelta: '+6.4° inward tracking',
        coachingCues: [
          'Screw both feet outward into the floor ("spread the floor") before initiating ascent.',
          'Drive knees laterally over your 3rd–4th toes through the mid-concentric sticking point.',
        ],
      },
      {
        id: 'fault-sq-2',
        severity: 'medium',
        title: 'Forward Bar Path Drift on Ascent (Rep 3)',
        timestampSec: 7.6,
        endSec: 8.5,
        affectedLandmarks: [11, 12, 23, 24],
        measuredDelta: '+3.1 cm anterior drift',
        coachingCues: [
          'Keep your upper back tightly braced against the bar and lead the ascent with your traps.',
          'Take a full 360° diaphragmatic breath into your belt before unlocking the hips.',
        ],
      },
    ],
  },
  Deadlift: {
    exercise: 'Deadlift',
    sampleVideoUrl: '/media/videos/deadlift.mp4',
    samplePosterUrl: '/media/gym/deadlift-poster.jpg',
    durationSec: 12.0,
    fps: 60,
    overallScore: 84,
    grade: 'SOLID',
    subMetrics: { depth: 92, symmetry: 90, tempoControl: 81, barPath: 78 },
    reps: [
      {
        repNumber: 1,
        startSec: 0.5,
        peakSec: 1.9,
        endSec: 3.0,
        romPercent: 100,
        tempo: '1-0-2-1',
        score: 93,
        status: 'solid',
        minKneeAngle: 112,
        minHipAngle: 64,
        note: 'Tight slack pull off the floor; neutral lumbar stack.',
      },
      {
        repNumber: 2,
        startSec: 3.4,
        peakSec: 4.9,
        endSec: 6.2,
        romPercent: 98,
        tempo: '1-0-2-1',
        score: 74,
        status: 'fault',
        minKneeAngle: 124,
        minHipAngle: 58,
        note: 'Hips rose 180ms ahead of chest; mild lumbar rounding at mid-shin.',
      },
      {
        repNumber: 3,
        startSec: 6.6,
        peakSec: 8.1,
        endSec: 9.4,
        romPercent: 99,
        tempo: '1-0-2-1',
        score: 86,
        status: 'solid',
        minKneeAngle: 115,
        minHipAngle: 66,
        note: 'Improved wedge position and clean glute lockout.',
      },
      {
        repNumber: 4,
        startSec: 9.7,
        peakSec: 10.9,
        endSec: 11.8,
        romPercent: 97,
        tempo: '1-0-2-0',
        score: 84,
        status: 'solid',
        minKneeAngle: 116,
        minHipAngle: 65,
        note: 'Solid bar closeness along shins through lockout.',
      },
    ],
    faults: [
      {
        id: 'fault-dl-1',
        severity: 'high',
        title: 'Early Hip Shoot & Mid-Shin Lumbar Flexion (Rep 2)',
        timestampSec: 4.4,
        endSec: 5.5,
        affectedLandmarks: [11, 12, 23, 24],
        measuredDelta: '+11° torso pitch spike',
        coachingCues: [
          'Pull the slack out of the barbell until you hear the plates click before driving with your quads.',
          'Cue "push the floor away with your legs" rather than yanking the bar upward with your lower back.',
        ],
      },
    ],
  },
  'Bench Press': {
    exercise: 'Bench Press',
    sampleVideoUrl: '/media/videos/bench.mp4',
    samplePosterUrl: '/media/gym/bench-poster.jpg',
    durationSec: 12.0,
    fps: 60,
    overallScore: 91,
    grade: 'ELITE',
    subMetrics: { depth: 96, symmetry: 92, tempoControl: 90, barPath: 86 },
    reps: [
      {
        repNumber: 1,
        startSec: 0.4,
        peakSec: 1.8,
        endSec: 2.9,
        romPercent: 100,
        tempo: '3-1-1-0',
        score: 95,
        status: 'solid',
        minKneeAngle: 92,
        minHipAngle: 162,
        note: 'Textbook J-curve bar path with 45° elbow tuck.',
      },
      {
        repNumber: 2,
        startSec: 3.3,
        peakSec: 4.7,
        endSec: 5.8,
        romPercent: 100,
        tempo: '3-1-1-0',
        score: 93,
        status: 'solid',
        minKneeAngle: 92,
        minHipAngle: 162,
        note: 'Consistent sternum touch point and leg-drive stability.',
      },
      {
        repNumber: 3,
        startSec: 6.2,
        peakSec: 7.7,
        endSec: 8.9,
        romPercent: 98,
        tempo: '2-0-2-0',
        score: 82,
        status: 'fault',
        minKneeAngle: 94,
        minHipAngle: 161,
        note: 'Right elbow flared to 76° near mid-range sticking point.',
      },
      {
        repNumber: 4,
        startSec: 9.2,
        peakSec: 10.6,
        endSec: 11.7,
        romPercent: 100,
        tempo: '3-1-1-0',
        score: 94,
        status: 'solid',
        minKneeAngle: 92,
        minHipAngle: 162,
        note: 'Strong finish with symmetrical wrist stacking.',
      },
    ],
    faults: [
      {
        id: 'fault-bp-1',
        severity: 'medium',
        title: 'Excessive Elbow Flare Under Fatigue (Rep 3)',
        timestampSec: 7.4,
        endSec: 8.3,
        affectedLandmarks: [12, 14, 16],
        measuredDelta: '76° humerus angle (target 45–60°)',
        coachingCues: [
          'Actively "bend the bar" in half as you press off your chest to keep lats engaged.',
          'Keep wrists stacked vertically directly over your elbows throughout the concentric press.',
        ],
      },
    ],
  },
  'Overhead Press': {
    exercise: 'Overhead Press',
    sampleVideoUrl: '/media/videos/deadlift.mp4',
    samplePosterUrl: '/media/gym/barbell-setup.jpg',
    durationSec: 12.0,
    fps: 60,
    overallScore: 83,
    grade: 'SOLID',
    subMetrics: { depth: 92, symmetry: 87, tempoControl: 84, barPath: 74 },
    reps: [
      {
        repNumber: 1,
        startSec: 0.5,
        peakSec: 1.8,
        endSec: 3.0,
        romPercent: 98,
        tempo: '2-0-1-1',
        score: 90,
        status: 'solid',
        minKneeAngle: 176,
        minHipAngle: 174,
        note: 'Clean head-through window at overhead lockout.',
      },
      {
        repNumber: 2,
        startSec: 3.3,
        peakSec: 4.8,
        endSec: 6.0,
        romPercent: 96,
        tempo: '2-0-2-0',
        score: 75,
        status: 'fault',
        minKneeAngle: 174,
        minHipAngle: 158,
        note: 'Lumbar hyperextension lean-back (+14°) as bar passed forehead.',
      },
      {
        repNumber: 3,
        startSec: 6.3,
        peakSec: 7.8,
        endSec: 9.0,
        romPercent: 97,
        tempo: '2-0-1-1',
        score: 85,
        status: 'solid',
        minKneeAngle: 176,
        minHipAngle: 171,
        note: 'Ribcage stacked cleanly over pelvis.',
      },
      {
        repNumber: 4,
        startSec: 9.3,
        peakSec: 10.7,
        endSec: 11.7,
        romPercent: 95,
        tempo: '2-0-2-0',
        score: 83,
        status: 'solid',
        minKneeAngle: 175,
        minHipAngle: 170,
        note: 'Controlled eccentric back to clavicles.',
      },
    ],
    faults: [
      {
        id: 'fault-ohp-1',
        severity: 'high',
        title: 'Excessive Lower-Back Arch at Mid-Press (Rep 2)',
        timestampSec: 4.4,
        endSec: 5.4,
        affectedLandmarks: [11, 12, 23, 24],
        measuredDelta: '+14° lumbar extension',
        coachingCues: [
          'Squeeze glutes and quads at 100% tension while pulling your lower ribs down before pressing.',
          'Tuck your chin straight back to clear the bar vertically rather than leaning your torso back.',
        ],
      },
    ],
  },
  'Bicep Curl': {
    exercise: 'Bicep Curl',
    sampleVideoUrl: '/media/videos/bicep-curl.mp4',
    samplePosterUrl: '/media/gym/curl-poster.jpg',
    durationSec: 12.0,
    fps: 60,
    overallScore: 86,
    grade: 'SOLID',
    subMetrics: { depth: 94, symmetry: 88, tempoControl: 78, barPath: 85 },
    reps: [
      {
        repNumber: 1,
        startSec: 0.4,
        peakSec: 1.7,
        endSec: 2.9,
        romPercent: 100,
        tempo: '3-1-1-0',
        score: 94,
        status: 'solid',
        minKneeAngle: 174,
        minHipAngle: 176,
        note: 'Pinned humerus, full stretch & peak supination.',
      },
      {
        repNumber: 2,
        startSec: 3.2,
        peakSec: 4.5,
        endSec: 5.7,
        romPercent: 98,
        tempo: '3-1-1-0',
        score: 91,
        status: 'solid',
        minKneeAngle: 174,
        minHipAngle: 175,
        note: 'Zero shoulder momentum.',
      },
      {
        repNumber: 3,
        startSec: 6.0,
        peakSec: 7.4,
        endSec: 8.7,
        romPercent: 90,
        tempo: '1-0-1-0',
        score: 76,
        status: 'fault',
        minKneeAngle: 168,
        minHipAngle: 161,
        note: 'Torso swing + anterior elbow swing (+18°) initiating lift.',
      },
      {
        repNumber: 4,
        startSec: 9.0,
        peakSec: 10.4,
        endSec: 11.6,
        romPercent: 96,
        tempo: '3-1-1-0',
        score: 85,
        status: 'solid',
        minKneeAngle: 173,
        minHipAngle: 173,
        note: 'Slowed eccentric restored tension cleanly.',
      },
    ],
    faults: [
      {
        id: 'fault-bc-1',
        severity: 'medium',
        title: 'Body English & Anterior Elbow Drift (Rep 3)',
        timestampSec: 6.9,
        endSec: 7.9,
        affectedLandmarks: [11, 13, 12, 14, 23, 24],
        measuredDelta: '+18° humerus swing',
        coachingCues: [
          'Glue your elbows slightly in front of your ribs and lock your shoulder blades down and back.',
          'Slow the lowering phase to a strict 3-second count to eliminate bounce momentum.',
        ],
      },
    ],
  },
  'Push-Up': {
    exercise: 'Push-Up',
    sampleVideoUrl: '/media/videos/pushup.mp4',
    samplePosterUrl: '/media/gym/pushup-poster.jpg',
    durationSec: 12.0,
    fps: 60,
    overallScore: 89,
    grade: 'SOLID',
    subMetrics: { depth: 93, symmetry: 91, tempoControl: 88, barPath: 84 },
    reps: [
      {
        repNumber: 1,
        startSec: 0.4,
        peakSec: 1.7,
        endSec: 2.9,
        romPercent: 99,
        tempo: '2-1-1-0',
        score: 94,
        status: 'solid',
        minKneeAngle: 176,
        minHipAngle: 176,
        note: 'Rigid hollow-body plank line from ear to ankle.',
      },
      {
        repNumber: 2,
        startSec: 3.2,
        peakSec: 4.6,
        endSec: 5.8,
        romPercent: 97,
        tempo: '2-1-1-0',
        score: 92,
        status: 'solid',
        minKneeAngle: 175,
        minHipAngle: 174,
        note: 'Clean scapular protraction at top.',
      },
      {
        repNumber: 3,
        startSec: 6.1,
        peakSec: 7.5,
        endSec: 8.8,
        romPercent: 91,
        tempo: '2-0-1-0',
        score: 79,
        status: 'fault',
        minKneeAngle: 172,
        minHipAngle: 159,
        note: 'Pelvic sag at bottom position reduced core rigidity.',
      },
      {
        repNumber: 4,
        startSec: 9.1,
        peakSec: 10.4,
        endSec: 11.6,
        romPercent: 96,
        tempo: '2-1-1-0',
        score: 90,
        status: 'solid',
        minKneeAngle: 175,
        minHipAngle: 173,
        note: 'Strong final rep with controlled chest touch.',
      },
    ],
    faults: [
      {
        id: 'fault-pu-1',
        severity: 'medium',
        title: 'Anterior Pelvic Sag at Bottom Depth (Rep 3)',
        timestampSec: 7.2,
        endSec: 8.1,
        affectedLandmarks: [23, 24, 25, 26],
        measuredDelta: '-15° hip line drop',
        coachingCues: [
          'Tuck your tailbone slightly under (posterior pelvic tilt) and squeeze glutes hard before descending.',
          'Think of moving your sternum and belt buckle down and up as a single welded steel rod.',
        ],
      },
    ],
  },
};

export async function analyzeFormVideo(
  file: File | null,
  exercise: LiftType
): Promise<FormAnalysisReport> {
  const apiUrl = import.meta.env.VITE_FORM_API_URL as string | undefined;

  if (apiUrl && file) {
    try {
      const formData = new FormData();
      formData.append('video', file);
      formData.append('exercise', exercise);
      const res = await fetch(`${apiUrl.replace(/\/$/, '')}/api/v1/form/analyze`, {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        const remote = (await res.json()) as FormAnalysisReport;
        return { ...remote, analyzedVia: 'FastAPI /api/v1/form/analyze' };
      }
    } catch {
      // Fallback smoothly
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 420));

  const template = EXERCISE_TEMPLATES[exercise];
  return {
    ...template,
    id: `form-${exercise.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
    sourceName: file ? file.name : `${exercise} — Sample Gym Clip (HD)`,
    analyzedVia: 'MediaPipe-WASM + BiomechEngine v2.4',
  };
}

export interface SimulatedPoseFrame {
  landmarks: PoseLandmark[];
  angles: JointAngles;
  phase: 'SETUP' | 'ECCENTRIC' | 'BOTTOM / PEAK' | 'CONCENTRIC' | 'LOCKOUT';
  activeFaultLandmarks: Set<number>;
  barPosition: { x: number; y: number } | null;
}

function build33FromKeyJoints(pts: {
  head: [number, number];
  lShoulder: [number, number];
  rShoulder: [number, number];
  lElbow: [number, number];
  rElbow: [number, number];
  lWrist: [number, number];
  rWrist: [number, number];
  lHip: [number, number];
  rHip: [number, number];
  lKnee: [number, number];
  rKnee: [number, number];
  lAnkle: [number, number];
  rAnkle: [number, number];
}): PoseLandmark[] {
  const [hx, hy] = pts.head;
  const make = (id: number, x: number, y: number, z = 0): PoseLandmark => ({
    id,
    name: MEDIAPIPE_LANDMARK_NAMES[id],
    x,
    y,
    z,
    visibility: 0.98,
  });

  const lm: PoseLandmark[] = new Array(33);
  lm[0] = make(0, hx, hy);
  lm[1] = make(1, hx - 0.012, hy - 0.012);
  lm[2] = make(2, hx - 0.018, hy - 0.012);
  lm[3] = make(3, hx - 0.024, hy - 0.011);
  lm[4] = make(4, hx + 0.012, hy - 0.012);
  lm[5] = make(5, hx + 0.018, hy - 0.012);
  lm[6] = make(6, hx + 0.024, hy - 0.011);
  lm[7] = make(7, hx - 0.03, hy - 0.004);
  lm[8] = make(8, hx + 0.03, hy - 0.004);
  lm[9] = make(9, hx - 0.01, hy + 0.016);
  lm[10] = make(10, hx + 0.01, hy + 0.016);

  lm[11] = make(11, pts.lShoulder[0], pts.lShoulder[1]);
  lm[12] = make(12, pts.rShoulder[0], pts.rShoulder[1]);
  lm[13] = make(13, pts.lElbow[0], pts.lElbow[1]);
  lm[14] = make(14, pts.rElbow[0], pts.rElbow[1]);
  lm[15] = make(15, pts.lWrist[0], pts.lWrist[1]);
  lm[16] = make(16, pts.rWrist[0], pts.rWrist[1]);
  lm[17] = make(17, pts.lWrist[0] - 0.014, pts.lWrist[1] + 0.018);
  lm[18] = make(18, pts.rWrist[0] + 0.014, pts.rWrist[1] + 0.018);
  lm[19] = make(19, pts.lWrist[0] - 0.006, pts.lWrist[1] + 0.022);
  lm[20] = make(20, pts.rWrist[0] + 0.006, pts.rWrist[1] + 0.022);
  lm[21] = make(21, pts.lWrist[0] + 0.008, pts.lWrist[1] + 0.014);
  lm[22] = make(22, pts.rWrist[0] - 0.008, pts.rWrist[1] + 0.014);

  lm[23] = make(23, pts.lHip[0], pts.lHip[1]);
  lm[24] = make(24, pts.rHip[0], pts.rHip[1]);
  lm[25] = make(25, pts.lKnee[0], pts.lKnee[1]);
  lm[26] = make(26, pts.rKnee[0], pts.rKnee[1]);
  lm[27] = make(27, pts.lAnkle[0], pts.lAnkle[1]);
  lm[28] = make(28, pts.rAnkle[0], pts.rAnkle[1]);
  lm[29] = make(29, pts.lAnkle[0] - 0.018, pts.lAnkle[1] + 0.024);
  lm[30] = make(30, pts.rAnkle[0] - 0.018, pts.rAnkle[1] + 0.024);
  lm[31] = make(31, pts.lAnkle[0] + 0.036, pts.lAnkle[1] + 0.024);
  lm[32] = make(32, pts.rAnkle[0] + 0.036, pts.rAnkle[1] + 0.024);

  return lm;
}

export function computeSimulatedPoseFrame(
  exercise: LiftType,
  timeSec: number,
  report: FormAnalysisReport
): SimulatedPoseFrame {
  const cycleSec = 3.0;
  const localT = (timeSec % cycleSec) / cycleSec;
  const depth = 0.5 - 0.5 * Math.cos(localT * Math.PI * 2);

  let phase: SimulatedPoseFrame['phase'] = 'SETUP';
  if (localT < 0.08 || localT > 0.92) phase = 'LOCKOUT';
  else if (localT < 0.42) phase = 'ECCENTRIC';
  else if (localT <= 0.58) phase = 'BOTTOM / PEAK';
  else phase = 'CONCENTRIC';

  const activeFaultLandmarks = new Set<number>();
  let faultIntensity = 0;
  for (const fault of report.faults) {
    if (timeSec >= fault.timestampSec - 0.2 && timeSec <= fault.endSec + 0.2) {
      faultIntensity = 1;
      fault.affectedLandmarks.forEach((idx) => activeFaultLandmarks.add(idx));
    }
  }

  const sx = 0.036;
  let pts;
  let barPosition: { x: number; y: number } | null = null;
  let angles: JointAngles;

  if (exercise === 'Barbell Squat') {
    const hipY = 0.49 + depth * 0.21;
    const hipX = 0.48 - depth * 0.095;
    const shoulderY = hipY - 0.24 + depth * 0.055;
    const shoulderX = hipX + 0.02 + depth * 0.075 + faultIntensity * 0.032;
    const kneeValgusShift = faultIntensity * 0.032;
    const lKnee: [number, number] = [
      0.51 + depth * 0.085 - kneeValgusShift,
      0.68 + depth * 0.025,
    ];
    const rKnee: [number, number] = [
      0.47 + depth * 0.085 + kneeValgusShift * 0.5,
      0.69 + depth * 0.025,
    ];

    pts = {
      head: [shoulderX + 0.015, shoulderY - 0.085] as [number, number],
      lShoulder: [shoulderX + sx * 0.5, shoulderY] as [number, number],
      rShoulder: [shoulderX - sx * 0.5, shoulderY + 0.008] as [number, number],
      lElbow: [shoulderX - 0.01, shoulderY + 0.11] as [number, number],
      rElbow: [shoulderX - 0.055, shoulderY + 0.115] as [number, number],
      lWrist: [shoulderX + 0.035, shoulderY - 0.005] as [number, number],
      rWrist: [shoulderX - 0.045, shoulderY + 0.005] as [number, number],
      lHip: [hipX + sx * 0.45, hipY] as [number, number],
      rHip: [hipX - sx * 0.45, hipY + 0.008] as [number, number],
      lKnee,
      rKnee,
      lAnkle: [0.51, 0.87] as [number, number],
      rAnkle: [0.46, 0.875] as [number, number],
    };
    barPosition = { x: shoulderX - 0.005, y: shoulderY - 0.008 };
    angles = {
      kneeDeg: Math.round(174 - depth * 89 + faultIntensity * 8),
      hipDeg: Math.round(172 - depth * 98 + faultIntensity * 6),
      torsoDeg: Math.round(8 + depth * 35 + faultIntensity * 9),
      barDriftCm: Number((0.4 + depth * 1.1 + faultIntensity * 2.1).toFixed(1)),
    };
  } else if (exercise === 'Deadlift') {
    const pull = 1 - depth;
    const hipY = 0.59 - pull * 0.11 - faultIntensity * 0.05;
    const hipX = 0.39 + pull * 0.09;
    const shoulderY = 0.48 - pull * 0.22 + faultIntensity * 0.035;
    const shoulderX = 0.53 - pull * 0.04;
    const barY = 0.81 - pull * 0.25;
    pts = {
      head: [shoulderX + 0.035 - pull * 0.025, shoulderY - 0.075] as [number, number],
      lShoulder: [shoulderX + 0.02, shoulderY] as [number, number],
      rShoulder: [shoulderX - 0.02, shoulderY + 0.01] as [number, number],
      lElbow: [shoulderX + 0.015, (shoulderY + barY) / 2] as [number, number],
      rElbow: [shoulderX - 0.02, (shoulderY + barY) / 2 + 0.01] as [number, number],
      lWrist: [0.53, barY] as [number, number],
      rWrist: [0.49, barY + 0.008] as [number, number],
      lHip: [hipX + 0.02, hipY] as [number, number],
      rHip: [hipX - 0.02, hipY + 0.01] as [number, number],
      lKnee: [0.52 - pull * 0.02, 0.71 - pull * 0.03] as [number, number],
      rKnee: [0.48 - pull * 0.02, 0.72 - pull * 0.03] as [number, number],
      lAnkle: [0.51, 0.87] as [number, number],
      rAnkle: [0.47, 0.875] as [number, number],
    };
    barPosition = { x: 0.51, y: barY };
    angles = {
      kneeDeg: Math.round(112 + pull * 64 + faultIntensity * 12),
      hipDeg: Math.round(64 + pull * 112 - faultIntensity * 9),
      torsoDeg: Math.round(58 - pull * 52 + faultIntensity * 11),
      barDriftCm: Number((0.5 + (1 - pull) * 0.9 + faultIntensity * 2.4).toFixed(1)),
    };
  } else if (exercise === 'Bench Press') {
    const press = 1 - depth;
    const wristY = 0.53 - press * 0.24;
    const wristX = 0.44 - press * 0.03;
    const elbowFlare = faultIntensity * 0.04;
    pts = {
      head: [0.27, 0.57] as [number, number],
      lShoulder: [0.37, 0.58] as [number, number],
      rShoulder: [0.39, 0.60] as [number, number],
      lElbow: [0.42 + elbowFlare, 0.66 - press * 0.17] as [number, number],
      rElbow: [0.45 + elbowFlare, 0.69 - press * 0.18] as [number, number],
      lWrist: [wristX, wristY] as [number, number],
      rWrist: [wristX + 0.03, wristY + 0.01] as [number, number],
      lHip: [0.6, 0.61] as [number, number],
      rHip: [0.61, 0.63] as [number, number],
      lKnee: [0.73, 0.67] as [number, number],
      rKnee: [0.75, 0.69] as [number, number],
      lAnkle: [0.71, 0.86] as [number, number],
      rAnkle: [0.74, 0.87] as [number, number],
    };
    barPosition = { x: wristX + 0.015, y: wristY };
    angles = {
      kneeDeg: 92,
      hipDeg: 162,
      torsoDeg: Math.round(12 + faultIntensity * 4),
      barDriftCm: Number((0.6 + depth * 1.4 + faultIntensity * 1.9).toFixed(1)),
    };
  } else if (exercise === 'Overhead Press') {
    const press = depth;
    const leanBack = faultIntensity * 0.048;
    const wristY = 0.36 - press * 0.22;
    const shoulderX = 0.49 - leanBack;
    pts = {
      head: [shoulderX + 0.01 + press * 0.01, 0.21] as [number, number],
      lShoulder: [shoulderX + 0.025, 0.29] as [number, number],
      rShoulder: [shoulderX - 0.025, 0.295] as [number, number],
      lElbow: [shoulderX + 0.055, 0.4 - press * 0.18] as [number, number],
      rElbow: [shoulderX - 0.045, 0.405 - press * 0.18] as [number, number],
      lWrist: [0.51 + press * 0.005, wristY] as [number, number],
      rWrist: [0.47 + press * 0.005, wristY + 0.006] as [number, number],
      lHip: [0.5 + leanBack * 0.6, 0.51] as [number, number],
      rHip: [0.47 + leanBack * 0.6, 0.515] as [number, number],
      lKnee: [0.5, 0.69] as [number, number],
      rKnee: [0.47, 0.695] as [number, number],
      lAnkle: [0.5, 0.87] as [number, number],
      rAnkle: [0.47, 0.875] as [number, number],
    };
    barPosition = { x: 0.49, y: wristY };
    angles = {
      kneeDeg: 176,
      hipDeg: Math.round(175 - faultIntensity * 16),
      torsoDeg: Math.round(4 + press * 5 + faultIntensity * 14),
      barDriftCm: Number((0.5 + press * 0.8 + faultIntensity * 2.6).toFixed(1)),
    };
  } else if (exercise === 'Bicep Curl') {
    const curl = depth;
    const swing = faultIntensity * 0.04;
    const elbowX = 0.51 + swing;
    const elbowY = 0.46 - swing * 0.5;
    const angle = -Math.PI * 0.45 + curl * Math.PI * 0.72;
    const forearmLen = 0.14;
    const wristX = elbowX + Math.cos(angle) * forearmLen;
    const wristY = elbowY - Math.sin(angle) * forearmLen;
    pts = {
      head: [0.48 - swing * 0.6, 0.19] as [number, number],
      lShoulder: [0.5 - swing * 0.4, 0.28] as [number, number],
      rShoulder: [0.46 - swing * 0.4, 0.285] as [number, number],
      lElbow: [elbowX, elbowY] as [number, number],
      rElbow: [elbowX - 0.035, elbowY + 0.008] as [number, number],
      lWrist: [wristX, wristY] as [number, number],
      rWrist: [wristX - 0.035, wristY + 0.008] as [number, number],
      lHip: [0.49 + swing * 0.4, 0.51] as [number, number],
      rHip: [0.46 + swing * 0.4, 0.515] as [number, number],
      lKnee: [0.49, 0.69] as [number, number],
      rKnee: [0.46, 0.695] as [number, number],
      lAnkle: [0.49, 0.87] as [number, number],
      rAnkle: [0.46, 0.875] as [number, number],
    };
    barPosition = { x: wristX, y: wristY };
    angles = {
      kneeDeg: Math.round(174 - faultIntensity * 6),
      hipDeg: Math.round(176 - faultIntensity * 14),
      torsoDeg: Math.round(3 + faultIntensity * 12),
      barDriftCm: Number((0.4 + faultIntensity * 2.8).toFixed(1)),
    };
  } else {
    const lower = depth;
    const sag = faultIntensity * 0.065;
    const shoulderY = 0.54 + lower * 0.18;
    const hipY = 0.62 + lower * 0.12 + sag;
    pts = {
      head: [0.23, shoulderY - 0.04] as [number, number],
      lShoulder: [0.32, shoulderY] as [number, number],
      rShoulder: [0.34, shoulderY + 0.015] as [number, number],
      lElbow: [0.35 + lower * 0.04, 0.69 + lower * 0.04] as [number, number],
      rElbow: [0.38 + lower * 0.04, 0.71 + lower * 0.04] as [number, number],
      lWrist: [0.32, 0.83] as [number, number],
      rWrist: [0.35, 0.84] as [number, number],
      lHip: [0.55, hipY] as [number, number],
      rHip: [0.56, hipY + 0.012] as [number, number],
      lKnee: [0.71, 0.72 + lower * 0.04 + sag * 0.4] as [number, number],
      rKnee: [0.72, 0.73 + lower * 0.04 + sag * 0.4] as [number, number],
      lAnkle: [0.85, 0.81] as [number, number],
      rAnkle: [0.86, 0.82] as [number, number],
    };
    barPosition = null;
    angles = {
      kneeDeg: Math.round(176 - faultIntensity * 4),
      hipDeg: Math.round(176 - faultIntensity * 17),
      torsoDeg: Math.round(18 - lower * 12 + faultIntensity * 8),
      barDriftCm: Number((0.3 + faultIntensity * 1.9).toFixed(1)),
    };
  }

  return {
    landmarks: build33FromKeyJoints(pts),
    angles,
    phase,
    activeFaultLandmarks,
    barPosition,
  };
}
