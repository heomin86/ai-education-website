import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Progress, Course, Lesson } from '../types'

interface LearningState {
  // Progress tracking
  userProgress: Progress[]
  currentCourse: Course | null
  currentLesson: Lesson | null
  
  // Learning session
  sessionStartTime: Date | null
  totalSessionTime: number
  
  // Actions
  setCurrentCourse: (course: Course) => void
  setCurrentLesson: (lesson: Lesson) => void
  updateProgress: (progress: Progress) => void
  markLessonComplete: (lessonId: string, score?: number) => void
  startLearningSession: () => void
  endLearningSession: () => void
  addTimeSpent: (lessonId: string, minutes: number) => void
  
  // Getters
  getCourseProgress: (courseId: string) => number
  getModuleProgress: (moduleId: string) => number
  getLessonProgress: (lessonId: string) => Progress | null
  getTotalTimeSpent: () => number
  getCompletedLessons: () => Progress[]
}

export const useLearningStore = create<LearningState>()(
  persist(
    (set, get) => ({
      // Initial state
      userProgress: [],
      currentCourse: null,
      currentLesson: null,
      sessionStartTime: null,
      totalSessionTime: 0,

      // Actions
      setCurrentCourse: (course) => {
        set({ currentCourse: course })
      },

      setCurrentLesson: (lesson) => {
        set({ currentLesson: lesson })
      },

      updateProgress: (progress) => {
        set((state) => {
          const existingIndex = state.userProgress.findIndex(
            (p) => p.userId === progress.userId && 
                   p.courseId === progress.courseId && 
                   p.lessonId === progress.lessonId
          )

          if (existingIndex >= 0) {
            const updatedProgress = [...state.userProgress]
            updatedProgress[existingIndex] = {
              ...updatedProgress[existingIndex],
              ...progress,
              timeSpent: updatedProgress[existingIndex].timeSpent + (progress.timeSpent || 0)
            }
            return { userProgress: updatedProgress }
          } else {
            return { userProgress: [...state.userProgress, progress] }
          }
        })
      },

      markLessonComplete: (lessonId, score) => {
        const { currentCourse, currentLesson } = get()
        if (!currentCourse || !currentLesson) return

        const progress: Progress = {
          userId: 'current-user', // TODO: Get from auth
          courseId: currentCourse.id,
          moduleId: currentLesson.moduleId,
          lessonId: lessonId,
          completed: true,
          completedAt: new Date(),
          timeSpent: 0,
          score: score,
        }

        get().updateProgress(progress)
      },

      startLearningSession: () => {
        set({ sessionStartTime: new Date() })
      },

      endLearningSession: () => {
        const { sessionStartTime } = get()
        if (sessionStartTime) {
          const sessionDuration = (new Date().getTime() - sessionStartTime.getTime()) / 1000 / 60 // minutes
          set((state) => ({
            sessionStartTime: null,
            totalSessionTime: state.totalSessionTime + sessionDuration
          }))
        }
      },

      addTimeSpent: (lessonId, minutes) => {
        const { currentCourse } = get()
        if (!currentCourse) return

        const progress: Progress = {
          userId: 'current-user', // TODO: Get from auth
          courseId: currentCourse.id,
          lessonId: lessonId,
          completed: false,
          timeSpent: minutes,
        }

        get().updateProgress(progress)
      },

      // Getters
      getCourseProgress: (courseId) => {
        const { userProgress, currentCourse } = get()
        if (!currentCourse || currentCourse.id !== courseId) return 0

        const totalLessons = currentCourse.modules.reduce((acc, module) => acc + module.lessons.length, 0)
        const completedLessons = userProgress.filter(
          (p) => p.courseId === courseId && p.completed
        ).length

        return totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0
      },

      getModuleProgress: (moduleId) => {
        const { userProgress, currentCourse } = get()
        if (!currentCourse) return 0

        const courseModule = currentCourse.modules.find(m => m.id === moduleId)
        if (!courseModule) return 0

        const completedLessons = userProgress.filter(
          (p) => p.moduleId === moduleId && p.completed
        ).length

        return courseModule.lessons.length > 0 ? (completedLessons / courseModule.lessons.length) * 100 : 0
      },

      getLessonProgress: (lessonId) => {
        const { userProgress } = get()
        return userProgress.find((p) => p.lessonId === lessonId) || null
      },

      getTotalTimeSpent: () => {
        const { userProgress } = get()
        return userProgress.reduce((acc, p) => acc + p.timeSpent, 0)
      },

      getCompletedLessons: () => {
        const { userProgress } = get()
        return userProgress.filter((p) => p.completed)
      },
    }),
    {
      name: 'learning-storage',
      partialize: (state) => ({
        userProgress: state.userProgress,
        totalSessionTime: state.totalSessionTime,
      }),
    }
  )
)