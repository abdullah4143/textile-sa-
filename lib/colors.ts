/**
 * Brand Color Palette for Textiles S.A
 * Strict color tokens to be used throughout the application
 * NO INLINE COLORS ALLOWED - Use these tokens only!
 */

export const BRAND_COLORS = {
  // Primary Colors
  primary: '#1B365D',      // Deep navy blue for brand identity, CTAs, headers
  secondary: '#E67E22',    // Warm accent orange for highlights, hover states
  
  // Neutral Colors
  background: '#F9F6EE',   // Light warm neutral for sections and readability
  white: '#FFFFFF',        // Pure white for cards and clean sections
  
  // Text Colors
  text: {
    primary: '#222222',    // Dark neutral for body text
    secondary: '#555555',  // Muted gray for subtext, labels
    light: '#888888',      // Lighter gray for captions, metadata
    onPrimary: '#FFFFFF',  // Text on primary backgrounds
    onSecondary: '#FFFFFF', // Text on secondary backgrounds
  },
  
  // State Colors
  success: '#27AE60',      // Green for positive actions/messages
  error: '#C0392B',        // Red for errors/alerts
  warning: '#F39C12',      // Yellow/orange for warnings
  info: '#3498DB',         // Blue for informational messages
  
  // Border & Divider Colors
  border: {
    light: '#E5E5E5',      // Subtle borders
    medium: '#CCCCCC',     // More visible borders
    dark: '#999999',       // Strong borders
  },
  
  // Hover & Interactive States
  hover: {
    primaryLight: '#2A4A6B', // Lighter version of primary for hover
    primaryDark: '#0F2342',  // Darker version of primary for active
    secondaryLight: '#F39C12', // Lighter version of secondary for hover
    secondaryDark: '#D35400',  // Darker version of secondary for active
    background: '#F0F0F0',   // Subtle background hover
  },
  
  // Opacity Values for Overlays
  overlay: {
    light: 'rgba(0, 0, 0, 0.1)',
    medium: 'rgba(0, 0, 0, 0.3)',
    dark: 'rgba(0, 0, 0, 0.6)',
    primary: 'rgba(27, 54, 93, 0.9)',
    secondary: 'rgba(230, 126, 34, 0.9)',
  }
} as const

/**
 * Typography Scale
 * Consistent font sizes and line heights
 */
export const TYPOGRAPHY = {
  fonts: {
    heading: 'Montserrat, system-ui, sans-serif',
    body: 'Open Sans, system-ui, sans-serif',
  },
  sizes: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
    '6xl': '3.75rem', // 60px
  },
  weights: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  }
} as const

/**
 * Spacing Scale
 * Consistent spacing units
 */
export const SPACING = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '0.75rem',   // 12px
  lg: '1rem',      // 16px
  xl: '1.5rem',    // 24px
  '2xl': '2rem',   // 32px
  '3xl': '3rem',   // 48px
  '4xl': '4rem',   // 64px
  '5xl': '6rem',   // 96px
  '6xl': '8rem',   // 128px
} as const

/**
 * Border Radius Scale
 */
export const RADIUS = {
  none: '0',
  sm: '0.125rem',   // 2px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  '3xl': '1.5rem',  // 24px
  full: '9999px',
} as const

/**
 * Shadow Scale
 */
export const SHADOWS = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
} as const

/**
 * Animation Durations
 */
export const TRANSITIONS = {
  fast: '150ms',
  normal: '300ms',
  slow: '500ms',
  slower: '700ms',
} as const

// Type definitions for better TypeScript support
export type BrandColor = keyof typeof BRAND_COLORS
export type TextColor = keyof typeof BRAND_COLORS.text
export type BorderColor = keyof typeof BRAND_COLORS.border
export type HoverColor = keyof typeof BRAND_COLORS.hover