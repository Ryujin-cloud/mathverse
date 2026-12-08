const CURRICULUM_URL = './data/curriculum/curriculum.json';

let curriculumCache = null;

async function loadCurriculum(forceReload = false) {
  if (curriculumCache && !forceReload) {
    return curriculumCache;
  }

  const response = await fetch(CURRICULUM_URL);

  if (!response.ok) {
    throw new Error(
      `Gagal memuat kurikulum: ${response.status}`
    );
  }

  const data = await response.json();

  if (!Array.isArray(data.levels)) {
    throw new Error('Format kurikulum tidak valid.');
  }

  curriculumCache = data;
  return curriculumCache;
}

function getLevels() {
  return curriculumCache?.levels ?? [];
}

function getLevel(levelId) {
  return getLevels().find(
    level => level.id === levelId
  ) ?? null;
}

function getSubjects(levelId) {
  return getLevel(levelId)?.subjects ?? [];
}

function getTopics(levelId, subjectId) {
  const subject = getSubjects(levelId).find(
    item => item.id === subjectId
  );

  return subject?.topics ?? [];
}

function getAllTopics() {
  return getLevels().flatMap(level =>
    (level.subjects ?? []).flatMap(subject =>
      (subject.topics ?? []).map(topic => ({
        ...topic,
        levelTitle: level.title,
        subjectTitle: subject.title
      }))
    )
  );
}

function getTopic(topicId) {
  return getAllTopics().find(
    topic => topic.id === topicId
  ) ?? null;
}

function getPrerequisites(topicId) {
  const topic = getTopic(topicId);

  if (!topic) return [];

  return (topic.prerequisites ?? []).map(id => ({
    id,
    topic: getTopic(id)
  }));
}

export const curriculumService = {
  loadCurriculum,
  getLevels,
  getLevel,
  getSubjects,
  getTopics,
  getAllTopics,
  getTopic,
  getPrerequisites
};
