const childRepo = require('../repositories/child.repository');

const AGE_GROUPS = [
  { label: '3-5', min: 3, max: 5 },
  { label: '6-8', min: 6, max: 8 },
];

const getLeaderboard = async (ageGroup) => {
  const group = AGE_GROUPS.find(g => g.label === ageGroup) || AGE_GROUPS[0];
  const children = await childRepo.findByAgeGroup(group.min, group.max);
  return {
    ageGroup: group.label,
    leaderboard: children.map((child, index) => ({
      rank: index + 1,
      name: child.name,
      avatar: child.avatar,
      xpPoints: child.xpPoints,
    })),
  };
};

module.exports = { getLeaderboard, AGE_GROUPS };
