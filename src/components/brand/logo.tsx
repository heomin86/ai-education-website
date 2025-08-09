/**
 * AI Education Platform Logo Component
 * 
 * A modern, minimalist logo that represents AI education
 * through geometric forms and professional typography.
 */

"use client"

import React from 'react'
import { cn } from '@/lib/utils'

interface LogoProps {
  variant?: 'horizontal' | 'stacked' | 'icon'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  showText?: boolean
  color?: 'default' | 'white' | 'primary'
}

export function Logo({ 
  variant = 'horizontal', 
  size = 'md', 
  className,
  showText = true,
  color = 'default'
}: LogoProps) {
  const sizeClasses = {
    sm: 'h-6',
    md: 'h-8',
    lg: 'h-10',
    xl: 'h-12'
  }

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  }

  const colorClasses = {
    default: 'text-foreground',
    white: 'text-white',
    primary: 'text-primary'
  }

  const iconSize = {
    sm: 24,
    md: 32,
    lg: 40,
    xl: 48
  }

  const IconMark = () => (
    <div className="relative flex items-center justify-center">
      <svg
        width={iconSize[size]}
        height={iconSize[size]}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        {/* Outer neural network ring */}
        <circle
          cx="20"
          cy="20"
          r="18"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          className="text-primary/20"
        />
        
        {/* AI Brain core - geometric abstraction */}
        <g className="text-primary">
          {/* Central processing unit */}
          <rect
            x="16"
            y="16"
            width="8"
            height="8"
            rx="2"
            fill="currentColor"
            className="animate-pulse"
          />
          
          {/* Neural connections */}
          <circle cx="12" cy="12" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="28" cy="12" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="12" cy="28" r="2" fill="currentColor" opacity="0.7" />
          <circle cx="28" cy="28" r="2" fill="currentColor" opacity="0.7" />
          
          {/* Connection lines */}
          <line x1="14" y1="14" x2="18" y2="18" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <line x1="26" y1="14" x2="22" y2="18" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <line x1="14" y1="26" x2="18" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <line x1="26" y1="26" x2="22" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        </g>
        
        {/* Learning progress indicator */}
        <path
          d="M 6 20 Q 20 6 34 20"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          className="text-success"
          opacity="0.6"
        />
      </svg>
    </div>
  )

  const LogoText = () => (
    <div className={cn("font-bold tracking-tight", textSizeClasses[size], colorClasses[color])}>
      <span className="text-primary">AI</span>
      <span className="ml-1">Learn</span>
    </div>
  )

  if (variant === 'icon') {
    return (
      <div className={cn("inline-flex", className)}>
        <IconMark />
      </div>
    )
  }

  if (variant === 'stacked') {
    return (
      <div className={cn("inline-flex flex-col items-center gap-2", className)}>
        <IconMark />
        {showText && <LogoText />}
      </div>
    )
  }

  // Horizontal layout (default)
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <IconMark />
      {showText && <LogoText />}
    </div>
  )
}

// Specialized logo variants for common use cases
export function HeaderLogo(props: Omit<LogoProps, 'variant' | 'size'>) {
  return <Logo variant="horizontal" size="lg" {...props} />
}

export function FooterLogo(props: Omit<LogoProps, 'variant' | 'size'>) {
  return <Logo variant="horizontal" size="md" color="white" {...props} />
}

export function FaviconLogo(props: Omit<LogoProps, 'variant' | 'showText'>) {
  return <Logo variant="icon" showText={false} {...props} />
}

// Logo usage guidelines component for documentation
export function LogoGuidelines() {
  return (
    <div className="space-y-8 p-6 bg-neutral-50 rounded-lg">
      <div>
        <h3 className="text-lg font-semibold mb-4">Logo Usage Guidelines</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium mb-2 text-success">✅ Do</h4>
            <ul className="text-sm space-y-1 text-neutral-600">
              <li>• Use on clean, uncluttered backgrounds</li>
              <li>• Maintain minimum clear space (1 logo height)</li>
              <li>• Use approved color variants only</li>
              <li>• Ensure minimum size of 24px height</li>
              <li>• Use SVG format when possible</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2 text-warning">❌ Don't</h4>
            <ul className="text-sm space-y-1 text-neutral-600">
              <li>• Stretch or distort the logo</li>
              <li>• Use on busy or colorful backgrounds</li>
              <li>• Change colors outside approved palette</li>
              <li>• Add effects, shadows, or outlines</li>
              <li>• Use below minimum size requirements</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div>
        <h4 className="font-medium mb-3">Logo Variants</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded border text-center">
            <Logo variant="horizontal" size="md" />
            <p className="text-xs text-neutral-500 mt-2">Horizontal (Primary)</p>
          </div>
          <div className="bg-white p-4 rounded border text-center">
            <Logo variant="stacked" size="md" />
            <p className="text-xs text-neutral-500 mt-2">Stacked (Narrow spaces)</p>
          </div>
          <div className="bg-white p-4 rounded border text-center">
            <Logo variant="icon" size="md" />
            <p className="text-xs text-neutral-500 mt-2">Icon (Apps/Favicons)</p>
          </div>
        </div>
      </div>
    </div>
  )
}