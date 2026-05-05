const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123456', 12);
  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@abcliteracy.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@abcliteracy.com',
      password: adminPassword,
      name: 'Platform Admin',
      role: 'ADMIN',
      isOnboarded: true,
    },
  });
  console.log('Admin created:', admin.email);

  const badges = [
    { name: 'First Lesson', description: 'Completed your very first lesson!', iconEmoji: '🌟', condition: 'FIRST_LESSON' },
    { name: '7-Day Streak', description: 'Kept learning for 7 days in a row!', iconEmoji: '🔥', condition: 'STREAK_7' },
    { name: '30-Day Streak', description: 'Amazing! 30 days of learning!', iconEmoji: '🏆', condition: 'STREAK_30' },
    { name: 'Unit Complete', description: 'Finished an entire unit!', iconEmoji: '🎯', condition: 'UNIT_COMPLETE' },
    { name: '100 XP', description: 'Earned 100 experience points!', iconEmoji: '💯', condition: 'XP_100' },
    { name: '500 XP', description: 'Earned 500 experience points!', iconEmoji: '⭐', condition: 'XP_500' },
    { name: 'Perfect Score', description: 'Got 3 stars on a lesson!', iconEmoji: '✨', condition: 'PERFECT_LESSON' },
    { name: 'Speed Reader', description: 'Completed a lesson under 2 minutes!', iconEmoji: '⚡', condition: 'SPEED_READER' },
    { name: 'Phonics Pro', description: 'Completed 5 phonics lessons!', iconEmoji: '🔤', condition: 'PHONICS_5' },
    { name: 'Word Wizard', description: 'Completed 5 sight word lessons!', iconEmoji: '📖', condition: 'SIGHT_WORDS_5' },
  ];

  for (const badge of badges) {
    await prisma.badge.upsert({
      where: { name: badge.name },
      update: {},
      create: badge,
    });
  }
  console.log('Badges seeded:', badges.length);

  const unit1 = await prisma.unit.upsert({
    where: { id: 'unit-1-seed' },
    update: {},
    create: {
      id: 'unit-1-seed',
      title: 'Letters A–E',
      description: 'Learn your first five letters and their sounds',
      order: 1,
      isPublished: true,
    },
  });

  const unit2 = await prisma.unit.upsert({
    where: { id: 'unit-2-seed' },
    update: {},
    create: {
      id: 'unit-2-seed',
      title: 'Letters F–J',
      description: 'Continue the alphabet journey',
      order: 2,
      isPublished: true,
    },
  });

  const unit3 = await prisma.unit.upsert({
    where: { id: 'unit-3-seed' },
    update: {},
    create: {
      id: 'unit-3-seed',
      title: 'My First Words',
      description: 'Learn common sight words',
      order: 3,
      isPublished: true,
    },
  });

  const lesson1 = await prisma.lesson.upsert({
    where: { id: 'lesson-1-seed' },
    update: {},
    create: {
      id: 'lesson-1-seed',
      title: 'The Letter A',
      description: 'Learn the letter A and its sound',
      unitId: unit1.id,
      order: 1,
      xpReward: 10,
      isPublished: true,
      difficulty: 'EASY',
    },
  });

  const lesson2 = await prisma.lesson.upsert({
    where: { id: 'lesson-2-seed' },
    update: {},
    create: {
      id: 'lesson-2-seed',
      title: 'The Letter B',
      description: 'Learn the letter B and its sound',
      unitId: unit1.id,
      order: 2,
      xpReward: 10,
      isPublished: true,
      difficulty: 'EASY',
    },
  });

  const lesson3 = await prisma.lesson.upsert({
    where: { id: 'lesson-3-seed' },
    update: {},
    create: {
      id: 'lesson-3-seed',
      title: 'The Letter C',
      description: 'Learn the letter C and its sound',
      unitId: unit1.id,
      order: 3,
      xpReward: 10,
      isPublished: true,
      difficulty: 'EASY',
    },
  });

  const lesson4 = await prisma.lesson.upsert({
    where: { id: 'lesson-4-seed' },
    update: {},
    create: {
      id: 'lesson-4-seed',
      title: 'The Letter F',
      description: 'Learn the letter F and its sound',
      unitId: unit2.id,
      order: 1,
      xpReward: 15,
      isPublished: true,
      difficulty: 'MEDIUM',
    },
  });

  const lesson5 = await prisma.lesson.upsert({
    where: { id: 'lesson-5-seed' },
    update: {},
    create: {
      id: 'lesson-5-seed',
      title: 'Sight Word: "the"',
      description: 'Learn to recognize the word "the"',
      unitId: unit3.id,
      order: 1,
      xpReward: 20,
      isPublished: true,
      difficulty: 'EASY',
    },
  });

  const exercises = [
    {
      id: 'ex-1-seed', lessonId: lesson1.id, type: 'PHONICS', order: 1,
      question: 'What sound does the letter A make?', answer: 'a',
      options: JSON.stringify(['a', 'b', 'c', 'd']),
    },
    {
      id: 'ex-2-seed', lessonId: lesson1.id, type: 'PHONICS', order: 2,
      question: 'Which picture starts with the letter A?', answer: 'apple',
      options: JSON.stringify(['apple', 'ball', 'cat', 'dog']),
    },
    {
      id: 'ex-3-seed', lessonId: lesson1.id, type: 'HANDWRITING', order: 3,
      question: 'Trace the letter A', answer: 'A',
      options: null,
    },
    {
      id: 'ex-4-seed', lessonId: lesson2.id, type: 'PHONICS', order: 1,
      question: 'What sound does the letter B make?', answer: 'b',
      options: JSON.stringify(['a', 'b', 'c', 'd']),
    },
    {
      id: 'ex-5-seed', lessonId: lesson2.id, type: 'VOCABULARY', order: 2,
      question: 'Match the letter B to the correct picture', answer: 'ball',
      options: JSON.stringify(['ball', 'apple', 'cat', 'dog']),
    },
    {
      id: 'ex-6-seed', lessonId: lesson3.id, type: 'PHONICS', order: 1,
      question: 'What sound does the letter C make?', answer: 'c',
      options: JSON.stringify(['a', 'b', 'c', 'd']),
    },
    {
      id: 'ex-7-seed', lessonId: lesson5.id, type: 'SIGHT_WORDS', order: 1,
      question: 'Find the word "the"', answer: 'the',
      options: JSON.stringify(['the', 'cat', 'dog', 'run']),
    },
    {
      id: 'ex-8-seed', lessonId: lesson5.id, type: 'SIGHT_WORDS', order: 2,
      question: 'Which sentence uses "the" correctly?', answer: 'The cat sat',
      options: JSON.stringify(['The cat sat', 'Cat the sat', 'Sat cat the', 'The sat cat']),
    },
  ];

  for (const ex of exercises) {
    await prisma.exercise.upsert({
      where: { id: ex.id },
      update: {},
      create: ex,
    });
  }
  console.log('Exercises seeded:', exercises.length);

  const parentPassword = await bcrypt.hash('Parent@123', 12);
  const parent = await prisma.user.upsert({
    where: { email: 'parent@example.com' },
    update: {},
    create: {
      email: 'parent@example.com',
      password: parentPassword,
      name: 'Demo Parent',
      role: 'PARENT',
      isOnboarded: true,
    },
  });

  const child = await prisma.child.upsert({
    where: { id: 'child-1-seed' },
    update: {},
    create: {
      id: 'child-1-seed',
      name: 'Emma',
      age: 5,
      avatar: 'owl',
      parentId: parent.id,
      xpPoints: 45,
      dailyStreak: 3,
      lastActiveDate: new Date(),
    },
  });
  console.log('Demo parent and child created');
  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
