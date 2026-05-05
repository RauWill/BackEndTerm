const { calculateStars, calculateLevel, updateStreak } = require('../../src/services/gamification.service');

describe('calculateStars', () => {
  it('returns 3 stars for perfect accuracy and fast time', () => {
    expect(calculateStars(1.0, 25, 5)).toBe(3);
  });

  it('returns 2 stars for good accuracy but slow time', () => {
    expect(calculateStars(0.8, 300, 5)).toBe(2);
  });

  it('returns 1 star for low accuracy', () => {
    expect(calculateStars(0.5, 60, 5)).toBe(1);
  });

  it('boundary: 0.9 accuracy with fast time = 3 stars', () => {
    expect(calculateStars(0.9, 30, 5)).toBe(3);
  });

  it('boundary: 0.7 accuracy = 2 stars', () => {
    expect(calculateStars(0.7, 300, 5)).toBe(2);
  });

  it('boundary: 0.69 accuracy = 1 star', () => {
    expect(calculateStars(0.69, 60, 5)).toBe(1);
  });
});

describe('calculateLevel', () => {
  it('returns level 1 for 0 XP', () => {
    expect(calculateLevel(0)).toBe(1);
  });

  it('returns level 2 for 50 XP', () => {
    expect(calculateLevel(50)).toBe(2);
  });

  it('returns level 3 for 150 XP', () => {
    expect(calculateLevel(150)).toBe(3);
  });

  it('returns level 4 for 300 XP', () => {
    expect(calculateLevel(300)).toBe(4);
  });

  it('returns level 5 for 500 XP', () => {
    expect(calculateLevel(500)).toBe(5);
  });

  it('returns level 1 for 49 XP', () => {
    expect(calculateLevel(49)).toBe(1);
  });

  it('returns level 10 for 2250 XP', () => {
    expect(calculateLevel(2250)).toBe(10);
  });
});

describe('updateStreak', () => {
  const makeChild = (daysAgo, streak = 3) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return { dailyStreak: streak, lastActiveDate: date };
  };

  it('starts streak at 1 for first-time active child', async () => {
    const child = { dailyStreak: 0, lastActiveDate: null };
    const result = await updateStreak(child);
    expect(result.dailyStreak).toBe(1);
  });

  it('continues streak when active yesterday', async () => {
    const child = makeChild(1, 5);
    const result = await updateStreak(child);
    expect(result.dailyStreak).toBe(6);
  });

  it('resets streak to 1 when missed a day', async () => {
    const child = makeChild(2, 5);
    const result = await updateStreak(child);
    expect(result.dailyStreak).toBe(1);
  });

  it('returns null when already active today', async () => {
    const child = makeChild(0, 3);
    const result = await updateStreak(child);
    expect(result).toBeNull();
  });

  it('resets streak to 1 when inactive for a week', async () => {
    const child = makeChild(7, 10);
    const result = await updateStreak(child);
    expect(result.dailyStreak).toBe(1);
  });
});
