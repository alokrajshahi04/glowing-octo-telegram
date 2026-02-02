export interface WorkoutSession {
  id: string;
  title: string;
  duration: number; // minutes
  intensity: 'Low' | 'Medium' | 'High' | 'Overdrive';
  tags: string[];
  exercises: string[];
}

const EXERCISES = {
  Strength: ['Cyber-Deadlifts', 'Neon-Press', 'Gravel-Squats', 'Titanium-Rows'],
  Cardio: ['Glitch-Sprints', 'Vapor-Jumps', 'Laser-Burpees', 'Chrome-Climbers'],
  Core: ['Plank-Lock', 'Data-Crunches', 'Twist-Sync', 'Leg-Uploads'],
};

export function generateWorkout(duration: number, focus: 'Strength' | 'Cardio' | 'Core' | 'HIIT'): WorkoutSession {
  const intensity = duration < 30 ? 'Overdrive' : (duration > 60 ? 'Medium' : 'High');

  let selectedExercises: string[] = [];

  if (focus === 'HIIT') {
    // Mix of everything
    selectedExercises = [
      ...EXERCISES.Strength.slice(0, 2),
      ...EXERCISES.Cardio.slice(0, 2),
      ...EXERCISES.Core.slice(0, 1)
    ];
  } else {
    selectedExercises = EXERCISES[focus as keyof typeof EXERCISES] || EXERCISES.Strength;
  }

  // Randomize title
  const prefixes = ['Hyper', 'Cyber', 'Neon', 'Glitch', 'Acid', 'Titan'];
  const suffixes = ['Pump', 'Burn', 'Flow', 'Drive', 'Protocol', 'Sequence'];
  const title = `${prefixes[Math.floor(Math.random() * prefixes.length)]}-${suffixes[Math.floor(Math.random() * suffixes.length)]} ${focus}`;

  return {
    id: Math.random().toString(36).substr(2, 9),
    title: title.toUpperCase(),
    duration: duration,
    intensity: intensity,
    tags: [focus, intensity, `${duration} MIN`],
    exercises: selectedExercises
  };
}
