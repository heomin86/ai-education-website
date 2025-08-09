'use client'

import React from 'react'
import ProgressTracker from '../../components/learning/ProgressTracker'
import LessonPlayer from '../../components/learning/LessonPlayer'
import { useLearningStore } from '../../stores/learningStore'
import type { Course, Progress } from '../../types'

// Mock data for demonstration
const mockCourse: Course = {
  id: 'course-1',
  title: 'React 마스터클래스',
  description: 'React를 처음부터 고급까지 완전 정복',
  shortDescription: 'React 완전 정복 과정',
  level: 'intermediate',
  duration: '8 weeks',
  estimatedHours: 40,
  category: 'Frontend',
  technologies: ['React', 'TypeScript', 'Next.js'],
  instructor: {
    id: 'instructor-1',
    name: '김개발',
    bio: 'Frontend 전문가',
    avatar: '/avatars/instructor-1.jpg',
    title: 'Senior Frontend Developer',
    expertise: ['React', 'JavaScript', 'TypeScript'],
    rating: 4.9,
    studentCount: 1250,
    courseCount: 12,
    social: {
      github: 'https://github.com/instructor-1'
    }
  },
  thumbnail: '/courses/react-masterclass.jpg',
  price: 99000,
  originalPrice: 149000,
  rating: 4.8,
  reviewCount: 234,
  studentCount: 1250,
  featured: true,
  modules: [
    {
      id: 'module-1',
      courseId: 'course-1',
      title: 'React 기초',
      description: 'React의 기본 개념과 컴포넌트',
      order: 1,
      estimatedMinutes: 180,
      lessons: [
        {
          id: 'lesson-1',
          moduleId: 'module-1',
          title: 'React 소개',
          description: 'React가 무엇인지 알아보고 개발 환경을 설정합니다',
          type: 'video',
          content: {
            url: 'https://example.com/react-intro.mp4',
            duration: 900,
            captions: 'Available',
            transcript: 'React는...',
            chapters: [
              {
                id: 'chapter-1',
                title: 'React란?',
                startTime: 0,
                endTime: 300
              },
              {
                id: 'chapter-2',
                title: '개발 환경 설정',
                startTime: 300,
                endTime: 900
              }
            ]
          },
          order: 1,
          estimatedMinutes: 15,
          resources: [
            {
              id: 'resource-1',
              title: 'React 공식 문서',
              type: 'link',
              url: 'https://reactjs.org',
              description: 'React 공식 문서 바로가기'
            }
          ]
        },
        {
          id: 'lesson-2',
          moduleId: 'module-1',
          title: '첫 번째 컴포넌트',
          description: 'React 컴포넌트를 만들어보고 JSX를 학습합니다',
          type: 'interactive',
          content: {
            type: 'code-editor',
            config: { language: 'javascript' },
            initialCode: `function Welcome() {\n  return <h1>Hello, World!</h1>\n}`,
            solution: `function Welcome({ name }) {\n  return <h1>Hello, {name}!</h1>\n}`,
            hints: [
              'JSX에서는 중괄호를 사용해 JavaScript 표현식을 삽입할 수 있습니다',
              'props를 매개변수로 받아 사용해보세요'
            ]
          },
          order: 2,
          estimatedMinutes: 20,
          resources: []
        }
      ]
    },
    {
      id: 'module-2',
      courseId: 'course-1',
      title: 'State와 Props',
      description: 'React의 핵심 개념인 State와 Props를 마스터합니다',
      order: 2,
      estimatedMinutes: 240,
      lessons: [
        {
          id: 'lesson-3',
          moduleId: 'module-2',
          title: 'State 이해하기',
          description: 'React 컴포넌트의 상태 관리를 학습합니다',
          type: 'text',
          content: `
            <h2>State란?</h2>
            <p>State는 React 컴포넌트에서 동적인 데이터를 관리하는 방법입니다.</p>
            <h3>useState Hook</h3>
            <p>함수형 컴포넌트에서는 useState Hook을 사용해 state를 관리합니다.</p>
          `,
          order: 1,
          estimatedMinutes: 25,
          resources: []
        }
      ]
    }
  ],
  prerequisites: ['JavaScript 기초', 'HTML/CSS'],
  learningOutcomes: [
    'React 컴포넌트 생성 및 관리',
    'State와 Props 활용',
    'React Router를 이용한 SPA 개발'
  ],
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-15')
}

const mockProgress: Progress[] = [
  {
    userId: 'current-user',
    courseId: 'course-1',
    moduleId: 'module-1',
    lessonId: 'lesson-1',
    completed: true,
    completedAt: new Date('2024-01-10'),
    timeSpent: 18,
    score: 95
  },
  {
    userId: 'current-user',
    courseId: 'course-1',
    moduleId: 'module-1',
    lessonId: 'lesson-2',
    completed: false,
    timeSpent: 12
  }
]

export default function LearningDemoPage() {
  const { setCurrentCourse, setCurrentLesson } = useLearningStore()

  React.useEffect(() => {
    setCurrentCourse(mockCourse)
    setCurrentLesson(mockCourse.modules[0].lessons[0])
  }, [setCurrentCourse, setCurrentLesson])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🚀 Next Phase: Interactive Learning Modules
          </h1>
          <p className="text-gray-600 max-w-3xl">
            이 페이지는 Phase 1에서 구현한 Interactive Learning Modules의 데모입니다. 
            ProgressTracker와 LessonPlayer 컴포넌트가 실제로 어떻게 작동하는지 확인하실 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Progress Tracker - Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <ProgressTracker 
                course={mockCourse}
                userProgress={mockProgress}
              />
            </div>
          </div>

          {/* Lesson Player - Main Content */}
          <div className="lg:col-span-2">
            <LessonPlayer 
              lesson={mockCourse.modules[0].lessons[0]}
              isCompleted={mockProgress.some(p => p.lessonId === 'lesson-1' && p.completed)}
              onComplete={() => {
                console.log('레슨 완료!')
                // Here you would typically update the progress
              }}
              onProgress={(timeSpent) => {
                console.log('진도 업데이트:', timeSpent)
                // Here you would typically save progress to backend
              }}
            />
          </div>
        </div>

        {/* Implementation Notes */}
        <div className="mt-12 bg-white rounded-lg border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            🎯 구현 완료 사항
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">✅ ProgressTracker</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 전체 코스 진도율 표시</li>
                <li>• 모듈별 진도 상세 보기</li>
                <li>• 학습 시간 및 점수 추적</li>
                <li>• 성취 마일스톤 표시</li>
                <li>• 반응형 디자인</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-900 mb-2">✅ LessonPlayer</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 다양한 콘텐츠 타입 지원 (비디오, 텍스트, 인터랙티브)</li>
                <li>• 비디오 플레이어 UI (모킹)</li>
                <li>• 코드 에디터 지원</li>
                <li>• 학습 시간 추적</li>
                <li>• 추가 자료 링크</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <h3 className="font-medium text-gray-900 mb-2">🔧 기술 스택</h3>
            <div className="flex flex-wrap gap-2">
              {[
                'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 
                'Radix UI', 'Lucide Icons', 'Next.js'
              ].map((tech) => (
                <span 
                  key={tech}
                  className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <h3 className="font-medium text-gray-900 mb-2">🚀 다음 단계</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• 실제 비디오 플레이어 통합 (Video.js, Plyr 등)</li>
              <li>• 코드 에디터 구현 (Monaco Editor)</li>
              <li>• 퀴즈 엔진 개발</li>
              <li>• 백엔드 API 연동</li>
              <li>• 인증 시스템 통합</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}