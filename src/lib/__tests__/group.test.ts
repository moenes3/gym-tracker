import type { WorkoutSet } from '@/types';
import { groupByExercise } from '../group';

const set = (id: string, exerciseId: string, exerciseName: string): WorkoutSet => ({
  id,
  workoutId: 'w1',
  exerciseId,
  exerciseName,
  setNumber: 1,
  reps: 10,
  weightKg: 50,
  setType: 'normal',
  completed: false,
});

describe('groupByExercise', () => {
  it('groups sets by exercise and keeps the input order', () => {
    const groups = groupByExercise([
      set('s1', 'squat', 'Back Squat'),
      set('s2', 'squat', 'Back Squat'),
      set('s3', 'bench', 'Barbell Bench Press'),
    ]);

    expect(groups.map((g) => g.exerciseName)).toEqual(['Back Squat', 'Barbell Bench Press']);
    expect(groups[0]?.sets.map((s) => s.id)).toEqual(['s1', 's2']);
  });

  it('returns no groups for no sets', () => {
    expect(groupByExercise([])).toEqual([]);
  });
});
