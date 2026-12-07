# Module Contracts

## Shared rules
- Feature modules export named functions; avoid implicit globals.
- Feature modules must not directly mutate another module's DOM.
- Persistence goes through service modules, never direct LocalStorage calls in feature modules.
- Navigation uses `router.navigate(route)`.
- Cross-module notifications use `eventBus.emit(name, payload)`.

## Core
- `router.current() -> string`
- `router.navigate(route: string) -> void`
- `appState.get(key) -> any`
- `appState.set(key, value) -> void`
- `eventBus.on(event, callback) -> unsubscribe function`
- `eventBus.emit(event, payload) -> void`

## Storage service
- `storageService.get(key, fallback?) -> any`
- `storageService.set(key, value) -> boolean`
- `storageService.remove(key) -> void`
- `storageService.clearAll() -> void`

## Planned domain contracts
### Curriculum
- `getLevels() -> Level[]`
- `getSubjects(levelId) -> Subject[]`
- `getTopics(subjectId) -> Topic[]`
- `getLesson(lessonId) -> Lesson | null`

### Learning
- `renderLesson(lessonId) -> View`
- `markLessonStarted(userId, lessonId) -> Promise<void>`
- `completeLesson(userId, lessonId, result) -> Promise<void>`

### Practice / Exam
- `getQuestions(topicId, difficulty, count) -> Question[]`
- `gradeAnswer(question, answer) -> GradeResult`
- `submitExam(userId, examId, answers) -> ExamResult`

### Progress
- `getProgress(userId) -> Progress`
- `saveProgress(userId, lessonId, status) -> Promise<void>`
- `getMastery(userId, topicId) -> Mastery`

### Tutor
- `explainConcept(prompt, context) -> Promise<TutorResponse>`
- Tutor API calls must be proxied through a secure backend.

### Profile
- `getProfile(userId) -> Profile`
- `updateProfile(userId, patch) -> Promise<Profile>`
