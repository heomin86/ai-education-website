'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '../ui/button'
import { Badge } from '../ui/Badge'
import { Progress } from '../ui/Progress'
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  Settings, 
  BookOpen,
  CheckCircle,
  Clock,
  FileText
} from 'lucide-react'
import { cn } from '../../lib/utils'
import type { Lesson, VideoContent, InteractiveContent } from '../../types'

interface LessonPlayerProps {
  lesson: Lesson
  isCompleted?: boolean
  onComplete?: () => void
  onProgress?: (timeSpent: number) => void
  className?: string
}

export function LessonPlayer({ 
  lesson, 
  isCompleted = false, 
  onComplete, 
  onProgress,
  className 
}: LessonPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [timeSpent, setTimeSpent] = useState(0)

  // Track time spent
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setTimeSpent(prev => {
          const newTime = prev + 1
          onProgress?.(newTime)
          return newTime
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, onProgress])

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleComplete = () => {
    setIsPlaying(false)
    onComplete?.()
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const renderVideoPlayer = (content: VideoContent) => (
    <div className="space-y-4">
      {/* Video Player */}
      <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
        {/* Placeholder for video player */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="text-4xl mb-2">🎬</div>
            <p className="text-sm opacity-75">동영상 플레이어</p>
            <p className="text-xs opacity-50">{content.url}</p>
          </div>
        </div>
        
        {/* Video Controls Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 p-4">
          <div className="flex items-center space-x-4 text-white">
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePlayPause}
              className="text-white hover:bg-white/20"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
              <SkipBack className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
              <SkipForward className="w-4 h-4" />
            </Button>
            <div className="flex-1">
              <Progress value={(currentTime / content.duration) * 100} className="h-1" />
            </div>
            <span className="text-sm">
              {formatTime(currentTime)} / {formatTime(content.duration)}
            </span>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
              <Volume2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Chapter Navigation */}
      {content.chapters && content.chapters.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium text-gray-900">챕터</h4>
          <div className="space-y-1">
            {content.chapters.map((chapter, index) => (
              <button
                key={chapter.id}
                className="w-full text-left p-2 rounded hover:bg-gray-50 flex items-center justify-between"
              >
                <span className="text-sm text-gray-700">{chapter.title}</span>
                <span className="text-xs text-gray-500">
                  {formatTime(chapter.startTime)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )

  const renderTextContent = (content: string) => (
    <div className="prose max-w-none">
      <div 
        className="text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  )

  const renderInteractiveContent = (content: InteractiveContent) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-gray-900">인터랙티브 실습</h4>
        <Badge variant="secondary">{content.type}</Badge>
      </div>
      
      <div className="border rounded-lg p-4 bg-gray-50 min-h-[400px]">
        {content.type === 'code-editor' && (
          <div className="space-y-4">
            <div className="text-sm text-gray-600">
              코드 에디터가 여기에 표시됩니다
            </div>
            {content.initialCode && (
              <pre className="bg-gray-800 text-gray-100 p-4 rounded text-sm overflow-x-auto">
                <code>{content.initialCode}</code>
              </pre>
            )}
          </div>
        )}
        
        {content.type === 'simulation' && (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">🔬</div>
            <p className="text-gray-600">시뮬레이션 환경</p>
          </div>
        )}
        
        {content.type === 'visualization' && (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">📊</div>
            <p className="text-gray-600">시각화 도구</p>
          </div>
        )}
      </div>
      
      {content.hints && content.hints.length > 0 && (
        <details className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <summary className="cursor-pointer font-medium text-blue-900">
            힌트 보기 ({content.hints.length}개)
          </summary>
          <div className="mt-2 space-y-2">
            {content.hints.map((hint, index) => (
              <p key={index} className="text-sm text-blue-800">
                {index + 1}. {hint}
              </p>
            ))}
          </div>
        </details>
      )}
    </div>
  )

  const renderContent = () => {
    switch (lesson.type) {
      case 'video':
        return renderVideoPlayer(lesson.content as VideoContent)
      case 'text':
        return renderTextContent(lesson.content as string)
      case 'interactive':
        return renderInteractiveContent(lesson.content as InteractiveContent)
      default:
        return <div className="text-gray-500">지원되지 않는 콘텐츠 유형입니다.</div>
    }
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Lesson Header */}
      <div className="border-b pb-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center space-x-3">
            <div className={cn(
              "flex items-center justify-center w-8 h-8 rounded-full",
              isCompleted ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"
            )}>
              {isCompleted ? (
                <CheckCircle className="w-4 h-4" />
              ) : lesson.type === 'video' ? (
                <Play className="w-4 h-4" />
              ) : lesson.type === 'text' ? (
                <BookOpen className="w-4 h-4" />
              ) : (
                <FileText className="w-4 h-4" />
              )}
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">{lesson.title}</h1>
              <p className="text-gray-600">{lesson.description}</p>
            </div>
          </div>
          
          <div className="text-right">
            <Badge variant={lesson.type === 'video' ? 'default' : 'secondary'}>
              {lesson.type === 'video' ? '동영상' :
               lesson.type === 'text' ? '텍스트' :
               lesson.type === 'interactive' ? '실습' : '퀴즈'}
            </Badge>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <span className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {lesson.estimatedMinutes}분
          </span>
          {timeSpent > 0 && (
            <span>학습 시간: {Math.floor(timeSpent / 60)}분 {timeSpent % 60}초</span>
          )}
        </div>
      </div>

      {/* Lesson Content */}
      <div className="bg-white rounded-lg border p-6">
        {renderContent()}
      </div>

      {/* Resources */}
      {lesson.resources && lesson.resources.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-3">추가 자료</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {lesson.resources.map((resource) => (
              <a
                key={resource.id}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 p-2 hover:bg-white rounded border"
              >
                <div className="text-blue-500">
                  {resource.type === 'pdf' ? '📄' :
                   resource.type === 'link' ? '🔗' :
                   resource.type === 'video' ? '🎬' : '📁'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {resource.title}
                  </p>
                  {resource.description && (
                    <p className="text-xs text-gray-500 truncate">
                      {resource.description}
                    </p>
                  )}
                </div>
                {resource.size && (
                  <span className="text-xs text-gray-400">{resource.size}</span>
                )}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-4 border-t">
        <Button variant="outline">
          ← 이전 레슨
        </Button>
        
        <div className="flex space-x-2">
          {!isCompleted && (
            <Button onClick={handleComplete}>
              레슨 완료
            </Button>
          )}
          <Button variant={isCompleted ? "default" : "outline"}>
            다음 레슨 →
          </Button>
        </div>
      </div>
    </div>
  )
}

export default LessonPlayer