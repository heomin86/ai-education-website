/**
 * Brand System Configuration
 * 
 * Central configuration for the AI Education Platform brand system.
 * This file contains all brand tokens, utilities, and guidelines
 * for consistent implementation across the platform.
 */

// Brand Colors (HSL format for better manipulation)
export const brandColors = {
  // Core 4-Color Palette
  primary: {
    DEFAULT: 'hsl(217, 91%, 60%)',    // Focus Blue
    foreground: 'hsl(0, 0%, 98%)',
    50: 'hsl(217, 91%, 95%)',
    100: 'hsl(217, 91%, 90%)',
    200: 'hsl(217, 91%, 80%)',
    300: 'hsl(217, 91%, 70%)',
    400: 'hsl(217, 91%, 60%)',
    500: 'hsl(217, 91%, 50%)',
    600: 'hsl(217, 91%, 40%)',
    900: 'hsl(217, 91%, 20%)',
  },
  neutral: {
    DEFAULT: 'hsl(220, 13%, 45%)',    // Educational Gray
    foreground: 'hsl(0, 0%, 98%)',
    50: 'hsl(220, 13%, 97%)',
    100: 'hsl(220, 13%, 93%)',
    200: 'hsl(220, 13%, 87%)',
    300: 'hsl(220, 13%, 80%)',
    400: 'hsl(220, 13%, 65%)',
    500: 'hsl(220, 13%, 45%)',
    600: 'hsl(220, 13%, 35%)',
    900: 'hsl(220, 13%, 18%)',
  },
  success: {
    DEFAULT: 'hsl(142, 71%, 45%)',    // Action Green
    foreground: 'hsl(0, 0%, 98%)',
    50: 'hsl(142, 71%, 95%)',
    100: 'hsl(142, 71%, 90%)',
    200: 'hsl(142, 71%, 80%)',
    500: 'hsl(142, 71%, 45%)',
    600: 'hsl(142, 71%, 35%)',
  },
  warning: {
    DEFAULT: 'hsl(38, 92%, 50%)',     // Attention Orange
    foreground: 'hsl(0, 0%, 98%)',
    50: 'hsl(38, 92%, 95%)',
    100: 'hsl(38, 92%, 90%)',
    200: 'hsl(38, 92%, 80%)',
    500: 'hsl(38, 92%, 50%)',
    600: 'hsl(38, 92%, 40%)',
  }
} as const

// Typography Scale
export const typography = {
  fonts: {
    heading: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
    body: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
    mono: ['JetBrains Mono', 'Consolas', 'Monaco', 'monospace'],
  },
  sizes: {
    'display': { size: '3.5rem', lineHeight: '1.1', weight: '700' },   // 56px
    'h1': { size: '2.5rem', lineHeight: '1.2', weight: '600' },        // 40px
    'h2': { size: '2rem', lineHeight: '1.3', weight: '600' },          // 32px
    'h3': { size: '1.5rem', lineHeight: '1.4', weight: '500' },        // 24px
    'h4': { size: '1.25rem', lineHeight: '1.4', weight: '500' },       // 20px
    'body-lg': { size: '1.125rem', lineHeight: '1.6', weight: '400' }, // 18px
    'body': { size: '1rem', lineHeight: '1.5', weight: '400' },        // 16px
    'body-sm': { size: '0.875rem', lineHeight: '1.4', weight: '400' }, // 14px
    'caption': { size: '0.75rem', lineHeight: '1.3', weight: '400' },  // 12px
  }
} as const

// Spacing Scale (8px grid system)
export const spacing = {
  xs: '0.25rem',    // 4px
  sm: '0.5rem',     // 8px
  md: '1rem',       // 16px
  lg: '1.5rem',     // 24px
  xl: '2rem',       // 32px
  '2xl': '2.5rem',  // 40px
  '3xl': '3rem',    // 48px
  '4xl': '4rem',    // 64px
  '5xl': '5rem',    // 80px
  '6xl': '6rem',    // 96px
} as const

// Animation & Motion
export const motion = {
  duration: {
    fast: '0.15s',
    normal: '0.25s',
    slow: '0.4s',
  },
  easing: {
    'ease-out': 'cubic-bezier(0.0, 0.0, 0.2, 1)',
    'ease-in': 'cubic-bezier(0.4, 0.0, 1, 1)',
    'ease-in-out': 'cubic-bezier(0.4, 0.0, 0.2, 1)',
  },
  scale: {
    'hover': '1.05',
    'active': '0.95',
    'focus': '1.02',
  }
} as const

// Shadow System
export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
} as const

// Border Radius
export const borderRadius = {
  sm: '0.25rem',    // 4px
  md: '0.5rem',     // 8px
  lg: '0.75rem',    // 12px
  xl: '1rem',       // 16px
  '2xl': '1.5rem',  // 24px
  full: '9999px',
} as const

// Brand Voice & Messaging Constants
export const brandVoice = {
  taglines: {
    primary: "Master AI skills that matter",
    secondary: "Transform your career with expert-led AI education",
    tertiary: "From beginner to AI expert",
  },
  ctas: {
    primary: "Start Learning Now",
    secondary: "Begin Your Journey",
    video: "Watch Demo",
    signup: "Join Now",
    download: "Get Started",
  },
  values: [
    "Expert-led instruction",
    "Hands-on projects", 
    "Career transformation",
    "Industry-recognized certificates",
    "Personalized learning paths"
  ]
} as const

// Component Variants
export const componentVariants = {
  button: {
    sizes: {
      sm: 'h-8 px-3 text-sm',
      md: 'h-10 px-4 py-2',
      lg: 'h-12 px-6 text-base',
      xl: 'h-14 px-8 text-lg font-semibold',
    },
    variants: {
      primary: 'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary',
      secondary: 'border-neutral-300 bg-background hover:bg-neutral-50 text-neutral-600',
      success: 'bg-success text-success-foreground hover:bg-success/90 focus:ring-success',
      warning: 'bg-warning text-warning-foreground hover:bg-warning/90 focus:ring-warning',
      ghost: 'hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900',
    }
  },
  card: {
    variants: {
      default: 'bg-card border border-neutral-200 rounded-lg shadow-sm',
      elevated: 'bg-card border border-neutral-200 rounded-lg shadow-md hover:shadow-lg transition-shadow',
      interactive: 'bg-card border border-neutral-200 rounded-lg shadow-sm hover:shadow-md hover:border-neutral-300 transition-all cursor-pointer',
    }
  }
} as const

// Utility Functions
export const brandUtils = {
  /**
   * Get color with opacity
   */
  colorWithOpacity: (color: string, opacity: number) => {
    return color.replace('hsl(', `hsla(`).replace(')', `, ${opacity})`)
  },

  /**
   * Get responsive typography classes
   */
  getTypographyClasses: (variant: keyof typeof typography.sizes) => {
    const { size, lineHeight, weight } = typography.sizes[variant]
    return `text-[${size}] leading-[${lineHeight}] font-[${weight}]`
  },

  /**
   * Validate brand color usage
   */
  validateColorUsage: (color: string, context: 'background' | 'text' | 'border') => {
    const recommendations = {
      background: ['primary', 'neutral-50', 'neutral-100', 'success-50', 'warning-50'],
      text: ['neutral-900', 'neutral-600', 'primary', 'success', 'warning'],
      border: ['neutral-200', 'neutral-300', 'primary', 'success', 'warning']
    }
    
    return recommendations[context].some(rec => color.includes(rec))
  },

  /**
   * Get accessible color pairs
   */
  getAccessiblePair: (background: string) => {
    const darkBackgrounds = ['primary', 'success', 'warning', 'neutral-900']
    const isDark = darkBackgrounds.some(bg => background.includes(bg))
    
    return {
      text: isDark ? 'white' : 'neutral-900',
      border: isDark ? 'white/20' : 'neutral-200'
    }
  }
}

// Brand Guidelines Checklist
export const brandChecklist = {
  component: [
    'Uses approved color tokens from 4-color system',
    'Follows 8px spacing grid',
    'Implements proper typography hierarchy',
    'Includes all interactive states (hover, focus, active)',
    'Meets WCAG AA accessibility standards',
    'Uses consistent border radius and shadows',
    'Follows brand voice in copy content'
  ],
  page: [
    'Consistent header/navigation implementation',
    'Proper heading hierarchy (h1 → h6)',
    'Consistent CTA language and styling',
    'Brand colors used appropriately',
    'Responsive design across all breakpoints',
    'Loading states and error handling',
    'SEO and accessibility meta tags'
  ]
} as const

// Export all brand system components
export const brandSystem = {
  colors: brandColors,
  typography,
  spacing,
  motion,
  shadows,
  borderRadius,
  voice: brandVoice,
  variants: componentVariants,
  utils: brandUtils,
  checklist: brandChecklist,
} as const

export default brandSystem