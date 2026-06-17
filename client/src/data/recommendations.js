const getRecommendations = (topics) => {
  return topics
    .filter((topic) => topic.mastery < 50)
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, 3);
};

export default getRecommendations;