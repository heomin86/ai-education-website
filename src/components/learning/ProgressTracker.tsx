'use client'

import React from 'react'
import { Progress } from '../ui/Progress'
import { Badge } from '../ui/Badge'
import { CheckCircle, Clock, Star } from 'lucide-react'
import { cn } from '../../lib/utils'
import type { Progress as ProgressType, Course, Module } from '../../types'

interface ProgressTrackerProps {
  course: Course
  userProgress: ProgressType[]
  className?: string
}

export function ProgressTracker({ course, userProgress, className }: ProgressTrackerProps) {
  // Calculate overall progress
  const totalLessons = course.modules.reduce((acc, module) => acc + module.lessons.length, 0)
  const completedLessons = userProgress.filter(p => p.completed).length
  const overallProgress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0

  // Calculate time spent
  const totalTimeSpent = userProgress.reduce((acc, p) => acc + p.timeSpent, 0)
  const averageScore = userProgress.filter(p => p.score).reduce((acc, p, _, arr) => acc + (p.score || 0) / arr.length, 0)

  // Get module progress
  const getModuleProgress = (module: Module) => {
    const moduleProgressItems = userProgress.filter(p => p.moduleId === module.id)
    const completed = moduleProgressItems.filter(p => p.completed).length
    const total = module.lessons.length
    return { completed, total, percentage: total > 0 ? (completed / total) * 100 : 0 }
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Overall Progress Header */}
      <div className="bg-white rounded-lg border p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">코스 진도</h2>
          <Badge variant={overallProgress === 100 ? "success" : "secondary"}>
            {Math.round(overallProgress)}% 완료
          </Badge>
        </div>
        
        <Progress value={overallProgress} className="mb-4" />
        
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="font-semibold text-gray-900">{completedLessons}/{totalLessons}</div>
            <div className="text-gray-500">레슨 완료</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-gray-900">{Math.round(totalTimeSpent / 60)}시간</div>
            <div className="text-gray-500">학습 시간</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-gray-900">
              {averageScore > 0 ? Math.round(averageScore) : '-'}점
            </div>
            <div className="text-gray-500">평균 점수</div>
          </div>
        </div>
      </div>

      {/* Module Progress */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">모듈별 진도</h3>
        
        {course.modules.map((module, index) => {
          const moduleProgress = getModuleProgress(module)
          const isCompleted = moduleProgress.percentage === 100
          const isInProgress = moduleProgress.completed > 0 && moduleProgress.percentage < 100
          
          return (
            <div key={module.id} className="bg-white rounded-lg border p-4 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={cn(
                    "flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium",
                    isCompleted ? "bg-green-100 text-green-600" :
                    isInProgress ? "bg-blue-100 text-blue-600" :
                    "bg-gray-100 text-gray-500"
                  )}>
                    {isCompleted ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{module.title}</h4>
                    <p className="text-sm text-gray-500">{module.description}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">
                    {moduleProgress.completed}/{moduleProgress.total}
                  </div>
                  <div className="text-xs text-gray-500">레슨</div>
                </div>
              </div>
              
              <Progress value={moduleProgress.percentage} className="mb-2" />
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {module.estimatedMinutes}분
                  </span>
                  {module.quiz && (
                    <span className="flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      퀴즈 포함
                    </span>
                  )}
                </div>
                <span>{Math.round(moduleProgress.percentage)}% 완료</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Achievement Section */}
      {overallProgress > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">학습 성과</h3>
          <div className="grid grid-cols-2 gap-4">
            {overallProgress >= 25 && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">첫 번째 마일스톤 달성</span>
              </div>
            )}
            {overallProgress >= 50 && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-700">중간 지점 통과</span>
              </div>
            )}
            {overallProgress >= 75 && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-sm text-gray-700">거의 다 왔어요!</span>
              </div>
            )}
            {overallProgress === 100 && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-700">코스 완주! 🎉</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProgressTracker