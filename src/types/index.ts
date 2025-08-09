// User Types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'student' | 'instructor' | 'admin'
  createdAt: Date
  updatedAt: Date
}

export interface UserProfile extends User {
  bio?: string
  skills: string[]
  learningGoals: string[]
  completedCourses: string[]
  certificatesEarned: Certificate[]
  totalLearningHours: number
  level: 'beginner' | 'intermediate' | 'advanced'
}

// Course Types
export interface Course {
  id: string
  title: string
  description: string
  shortDescription: string
  level: 'beginner' | 'intermediate' | 'advanced'
  duration: string // e.g., "8 weeks"
  estimatedHours: number
  category: string
  technologies: string[]
  instructor: Instructor
  thumbnail: string
  video?: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  studentCount: number
  featured: boolean
  modules: Module[]
  prerequisites: string[]
  learningOutcomes: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Module {
  id: string
  courseId: string
  title: string
  description: string
  order: number
  estimatedMinutes: number
  lessons: Lesson[]
  quiz?: Quiz
  project?: Project
}

export interface Lesson {
  id: string
  moduleId: string
  title: string
  description: string
  type: 'video' | 'text' | 'interactive' | 'quiz' | 'project'
  content: string | VideoContent | InteractiveContent
  order: number
  estimatedMinutes: number
  resources: Resource[]
  completed?: boolean
}

export interface VideoContent {
  url: string
  duration: number
  captions?: string
  transcript?: string
  chapters?: Chapter[]
}

export interface Chapter {
  id: string
  title: string
  startTime: number
  endTime: number
}

export interface InteractiveContent {
  type: 'code-editor' | 'simulation' | 'visualization'
  config: Record<string, any>
  initialCode?: string
  solution?: string
  hints?: string[]
}

// Learning Progress Types
export interface Progress {
  userId: string
  courseId: string
  moduleId?: string
  lessonId?: string
  completed: boolean
  completedAt?: Date
  timeSpent: number // in minutes
  score?: number
  notes?: string
}

export interface LearningPath {
  id: string
  title: string
  description: string
  level: 'beginner' | 'intermediate' | 'advanced'
  courses: Course[]
  estimatedWeeks: number
  skills: string[]
  featured: boolean
}

// Assessment Types
export interface Quiz {
  id: string
  title: string
  description: string
  questions: Question[]
  timeLimit?: number
  passingScore: number
  maxAttempts: number
}

export interface Question {
  id: string
  type: 'multiple-choice' | 'code' | 'drag-drop' | 'text'
  question: string
  options?: string[]
  correctAnswer: string | string[]
  explanation: string
  points: number
}

export interface QuizAttempt {
  id: string
  userId: string
  quizId: string
  answers: Record<string, string | string[]>
  score: number
  completedAt: Date
  timeSpent: number
}

// Project Types
export interface Project {
  id: string
  title: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard'
  estimatedHours: number
  technologies: string[]
  requirements: string[]
  deliverables: string[]
  resources: Resource[]
  template?: string
  solution?: string
}

export interface ProjectSubmission {
  id: string
  userId: string
  projectId: string
  code: string
  liveUrl?: string
  githubUrl?: string
  description: string
  submittedAt: Date
  feedback?: string
  grade?: number
  status: 'pending' | 'reviewed' | 'approved' | 'needs-revision'
}

// Instructor Types
export interface Instructor {
  id: string
  name: string
  bio: string
  avatar: string
  title: string
  company?: string
  expertise: string[]
  rating: number
  studentCount: number
  courseCount: number
  social: {
    twitter?: string
    linkedin?: string
    github?: string
    website?: string
  }
}

// Certificate Types
export interface Certificate {
  id: string
  userId: string
  courseId: string
  courseName: string
  issuedAt: Date
  certificateUrl: string
  verificationCode: string
}

// Resource Types
export interface Resource {
  id: string
  title: string
  type: 'pdf' | 'link' | 'video' | 'code' | 'dataset'
  url: string
  description?: string
  size?: string
}

// AI/Recommendation Types
export interface Recommendation {
  id: string
  userId: string
  type: 'course' | 'lesson' | 'project' | 'skill'
  itemId: string
  title: string
  reason: string
  confidence: number
  createdAt: Date
}

export interface AITutorMessage {
  id: string
  userId: string
  courseId?: string
  lessonId?: string
  message: string
  response: string
  timestamp: Date
  context?: Record<string, any>
}

// Analytics Types
export interface LearningAnalytics {
  userId: string
  totalTimeSpent: number
  coursesCompleted: number
  averageScore: number
  streakDays: number
  weakAreas: string[]
  strongAreas: string[]
  learningPattern: 'visual' | 'auditory' | 'kinesthetic' | 'mixed'
  preferredTime: 'morning' | 'afternoon' | 'evening'
  lastActive: Date
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Form Types
export interface LoginForm {
  email: string
  password: string
  rememberMe?: boolean
}

export interface RegisterForm {
  name: string
  email: string
  password: string
  confirmPassword: string
  terms: boolean
}

export interface CourseFilters {
  level?: string[]
  category?: string[]
  duration?: string[]
  price?: 'free' | 'paid'
  rating?: number
  search?: string
}

// UI State Types
export interface LoadingState {
  isLoading: boolean
  message?: string
}

export interface ErrorState {
  hasError: boolean
  message: string
  code?: string
}

// Theme Types
export type Theme = 'light' | 'dark' | 'system'

// Navigation Types
export interface NavItem {
  label: string
  href: string
  icon?: React.ComponentType
  children?: NavItem[]
  external?: boolean
}