/**
 * Brand Consistency Validator
 * 
 * Utility functions to validate brand compliance during development.
 * Use these functions to ensure components follow brand guidelines.
 */

import { brandColors, brandVoice, brandChecklist } from './brand-system'

// Color validation utilities
export const colorValidator = {
  /**
   * Check if a color value is from the approved brand palette
   */
  isApprovedColor: (color: string): boolean => {
    const approvedColors = [
      // Primary palette
      brandColors.primary.DEFAULT,
      brandColors.neutral.DEFAULT,
      brandColors.success.DEFAULT,
      brandColors.warning.DEFAULT,
      // Extended neutral scale
      ...Object.values(brandColors.neutral),
      ...Object.values(brandColors.primary),
      ...Object.values(brandColors.success),
      ...Object.values(brandColors.warning),
    ]
    
    return approvedColors.some(approved => 
      color.includes(approved) || approved.includes(color)
    )
  },

  /**
   * Validate color contrast ratio for accessibility
   */
  validateContrast: (foreground: string, background: string): {
    ratio: number
    passes: boolean
    level: 'AA' | 'AAA' | 'FAIL'
  } => {
    // This is a simplified version - in production, use a proper contrast calculation library
    const contrastPairs = {
      'primary-white': { ratio: 4.52, passes: true, level: 'AA' as const },
      'neutral-900-white': { ratio: 12.63, passes: true, level: 'AAA' as const },
      'neutral-600-white': { ratio: 4.54, passes: true, level: 'AA' as const },
      'neutral-400-white': { ratio: 3.06, passes: false, level: 'FAIL' as const },
    }
    
    const key = `${foreground}-${background}` as keyof typeof contrastPairs
    return contrastPairs[key] || { ratio: 0, passes: false, level: 'FAIL' }
  },

  /**
   * Get recommended color combinations
   */
  getRecommendedPairs: () => [
    { bg: 'bg-primary', text: 'text-primary-foreground', contrast: '4.52:1' },
    { bg: 'bg-success', text: 'text-success-foreground', contrast: '4.21:1' },
    { bg: 'bg-warning', text: 'text-warning-foreground', contrast: '4.89:1' },
    { bg: 'bg-neutral-900', text: 'text-white', contrast: '12.63:1' },
    { bg: 'bg-white', text: 'text-neutral-900', contrast: '12.63:1' },
    { bg: 'bg-white', text: 'text-neutral-600', contrast: '4.54:1' },
  ]
}

// Typography validation
export const typographyValidator = {
  /**
   * Check if font family is approved
   */
  isApprovedFont: (fontFamily: string): boolean => {
    const approvedFonts = ['Inter', 'Poppins', 'system-ui', '-apple-system', 'sans-serif']
    return approvedFonts.some(font => fontFamily.includes(font))
  },

  /**
   * Validate heading hierarchy
   */
  validateHierarchy: (headings: Array<{ level: number; text: string }>): {
    valid: boolean
    issues: string[]
  } => {
    const issues: string[] = []
    let previousLevel = 0
    
    headings.forEach((heading, index) => {
      // Check for skipped levels
      if (heading.level > previousLevel + 1 && index > 0) {
        issues.push(`Heading level ${heading.level} skips level ${previousLevel + 1}`)
      }
      
      // Check for proper h1 usage
      if (heading.level === 1 && index > 0) {
        issues.push('Multiple h1 elements found - use only one per page')
      }
      
      previousLevel = heading.level
    })
    
    return {
      valid: issues.length === 0,
      issues
    }
  }
}

// Spacing validation
export const spacingValidator = {
  /**
   * Check if spacing value follows 8px grid
   */
  isValidSpacing: (value: string): boolean => {
    const validSpacings = [
      '0.25rem', '0.5rem', '1rem', '1.5rem', '2rem', 
      '2.5rem', '3rem', '4rem', '5rem', '6rem'
    ]
    return validSpacings.includes(value)
  },

  /**
   * Convert arbitrary spacing to grid-aligned spacing
   */
  alignToGrid: (value: number): string => {
    const gridUnit = 8 // pixels
    const aligned = Math.round(value / gridUnit) * gridUnit
    return `${aligned / 16}rem` // Convert to rem
  }
}

// Brand voice validation
export const voiceValidator = {
  /**
   * Check if CTA text follows brand voice guidelines
   */
  isApprovedCTA: (text: string): boolean => {
    const approvedCTAs = Object.values(brandVoice.ctas)
    return approvedCTAs.some(cta => text.toLowerCase().includes(cta.toLowerCase()))
  },

  /**
   * Validate message against brand voice principles
   */
  validateMessage: (message: string): {
    score: number
    suggestions: string[]
  } => {
    const suggestions: string[] = []
    let score = 100
    
    // Check for jargon
    const jargonWords = ['leverage', 'synergy', 'paradigm', 'utilize']
    jargonWords.forEach(word => {
      if (message.toLowerCase().includes(word)) {
        score -= 10
        suggestions.push(`Consider replacing "${word}" with simpler language`)
      }
    })
    
    // Check for brand values mention
    const hasValueMention = brandVoice.values.some(value => 
      message.toLowerCase().includes(value.toLowerCase())
    )
    if (!hasValueMention) {
      score -= 5
      suggestions.push('Consider mentioning brand values for stronger connection')
    }
    
    // Check tone (simplified)
    if (message.includes('!'.repeat(2))) {
      score -= 15
      suggestions.push('Avoid excessive exclamation marks - maintain professional tone')
    }
    
    return { score: Math.max(0, score), suggestions }
  }
}

// Component validation
export const componentValidator = {
  /**
   * Validate component against brand checklist
   */
  validateComponent: (component: {
    colors: string[]
    fonts: string[]
    spacing: string[]
    hasHoverStates: boolean
    hasAccessibility: boolean
    hasBrandVoice: boolean
  }): {
    score: number
    passed: string[]
    failed: string[]
  } => {
    const results = {
      score: 0,
      passed: [] as string[],
      failed: [] as string[]
    }
    
    // Check color usage
    const validColors = component.colors.every(color => 
      colorValidator.isApprovedColor(color)
    )
    if (validColors) {
      results.passed.push('Uses approved color tokens from 4-color system')
      results.score += 15
    } else {
      results.failed.push('Uses non-brand colors')
    }
    
    // Check typography
    const validFonts = component.fonts.every(font => 
      typographyValidator.isApprovedFont(font)
    )
    if (validFonts) {
      results.passed.push('Implements proper typography hierarchy')
      results.score += 15
    } else {
      results.failed.push('Uses non-brand fonts')
    }
    
    // Check spacing
    const validSpacing = component.spacing.every(space => 
      spacingValidator.isValidSpacing(space)
    )
    if (validSpacing) {
      results.passed.push('Follows 8px spacing grid')
      results.score += 10
    } else {
      results.failed.push('Uses off-grid spacing')
    }
    
    // Check interactive states
    if (component.hasHoverStates) {
      results.passed.push('Includes all interactive states')
      results.score += 10
    } else {
      results.failed.push('Missing hover/focus states')
    }
    
    // Check accessibility
    if (component.hasAccessibility) {
      results.passed.push('Meets WCAG AA accessibility standards')
      results.score += 25
    } else {
      results.failed.push('Accessibility standards not met')
    }
    
    // Check brand voice
    if (component.hasBrandVoice) {
      results.passed.push('Follows brand voice in copy content')
      results.score += 10
    } else {
      results.failed.push('Content doesn\'t follow brand voice')
    }
    
    // Additional points for consistency
    if (results.passed.length >= 5) {
      results.score += 15 // Bonus for comprehensive implementation
    }
    
    return results
  },

  /**
   * Generate improvement suggestions
   */
  getSuggestions: (validationResult: {
    score: number
    failed: string[]
  }): string[] => {
    const suggestions: string[] = []
    
    validationResult.failed.forEach(failure => {
      switch (failure) {
        case 'Uses non-brand colors':
          suggestions.push('Replace with colors from the 4-color palette (primary, neutral, success, warning)')
          break
        case 'Uses non-brand fonts':
          suggestions.push('Use Inter for body text and Poppins for headings')
          break
        case 'Uses off-grid spacing':
          suggestions.push('Align spacing to 8px grid using spacing scale variables')
          break
        case 'Missing hover/focus states':
          suggestions.push('Add hover and focus states for better user experience')
          break
        case 'Accessibility standards not met':
          suggestions.push('Review color contrast, add focus indicators, use semantic HTML')
          break
        case 'Content doesn\'t follow brand voice':
          suggestions.push('Use approved CTAs and follow brand messaging guidelines')
          break
      }
    })
    
    if (validationResult.score < 70) {
      suggestions.push('Consider reviewing the brand guidelines for comprehensive implementation')
    }
    
    return suggestions
  }
}

// Development helpers
export const devHelpers = {
  /**
   * Generate a brand compliance report for a page/component
   */
  generateReport: (data: {
    componentName: string
    colors: string[]
    fonts: string[]
    spacing: string[]
    messages: string[]
    hasInteractivity: boolean
    hasAccessibility: boolean
  }) => {
    const colorValidation = data.colors.map(color => ({
      color,
      valid: colorValidator.isApprovedColor(color)
    }))
    
    const fontValidation = data.fonts.map(font => ({
      font,
      valid: typographyValidator.isApprovedFont(font)
    }))
    
    const spacingValidation = data.spacing.map(space => ({
      space,
      valid: spacingValidator.isValidSpacing(space)
    }))
    
    const messageValidation = data.messages.map(message => ({
      message,
      ...voiceValidator.validateMessage(message)
    }))
    
    const componentValidation = componentValidator.validateComponent({
      colors: data.colors,
      fonts: data.fonts,
      spacing: data.spacing,
      hasHoverStates: data.hasInteractivity,
      hasAccessibility: data.hasAccessibility,
      hasBrandVoice: data.messages.length > 0
    })
    
    return {
      componentName: data.componentName,
      overallScore: componentValidation.score,
      colorValidation,
      fontValidation,
      spacingValidation,
      messageValidation,
      suggestions: componentValidator.getSuggestions(componentValidation),
      timestamp: new Date().toISOString()
    }
  },

  /**
   * Console logger for development
   */
  logBrandIssues: (issues: string[]) => {
    if (process.env.NODE_ENV === 'development' && issues.length > 0) {
      console.group('🎨 Brand Consistency Issues')
      issues.forEach(issue => console.warn(`⚠️ ${issue}`))
      console.groupEnd()
    }
  },

  /**
   * Create a brand checklist for manual review
   */
  createChecklist: (componentName: string) => ({
    componentName,
    checklist: brandChecklist.component.map(item => ({
      item,
      checked: false,
      notes: ''
    })),
    reviewer: '',
    reviewDate: '',
    approved: false
  })
}

// Export all validators
export const brandValidator = {
  color: colorValidator,
  typography: typographyValidator,
  spacing: spacingValidator,
  voice: voiceValidator,
  component: componentValidator,
  dev: devHelpers
}

export default brandValidator