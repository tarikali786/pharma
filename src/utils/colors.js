/**
 * Brand Colors and Color Palette
 * These colors are defined in index.css as CSS variables
 * and also available in Material-UI theme
 */

export const brandColors = {
  // Primary Brand Colors
  primary: {
    main: '#2563eb',      // Professional Blue
    light: '#3b82f6',
    dark: '#1e40af',
    cssVar: 'var(--brand-primary)',
  },
  
  // Secondary Brand Colors
  secondary: {
    main: '#7c3aed',      // Purple
    light: '#8b5cf6',
    dark: '#6d28d9',
    cssVar: 'var(--brand-secondary)',
  },
  
  // Accent Colors
  accent: {
    main: '#059669',      // Teal/Green
    light: '#10b981',
    dark: '#047857',
    cssVar: 'var(--brand-accent)',
  },
  
  // Status Colors
  success: {
    main: '#10b981',
    light: '#34d399',
    dark: '#059669',
    cssVar: 'var(--color-success)',
  },
  
  warning: {
    main: '#f59e0b',
    light: '#fbbf24',
    dark: '#d97706',
    cssVar: 'var(--color-warning)',
  },
  
  error: {
    main: '#ef4444',
    light: '#f87171',
    dark: '#dc2626',
    cssVar: 'var(--color-error)',
  },
  
  info: {
    main: '#3b82f6',
    light: '#60a5fa',
    dark: '#2563eb',
    cssVar: 'var(--color-info)',
  },
  
  // Neutral/Gray Colors
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  
  // Background Colors
  background: {
    primary: 'var(--bg-primary)',
    secondary: 'var(--bg-secondary)',
    tertiary: 'var(--bg-tertiary)',
  },
  
  // Text Colors
  text: {
    primary: 'var(--text-primary)',
    secondary: 'var(--text-secondary)',
    tertiary: 'var(--text-tertiary)',
    inverse: 'var(--text-inverse)',
  },
};

/**
 * Usage Examples:
 * 
 * In CSS/Tailwind:
 * - background-color: var(--brand-primary);
 * - color: var(--text-primary);
 * 
 * In Material-UI:
 * - sx={{ color: 'primary.main' }}
 * - sx={{ backgroundColor: 'secondary.light' }}
 * 
 * In React inline styles:
 * - style={{ color: brandColors.primary.main }}
 * - style={{ backgroundColor: brandColors.primary.cssVar }}
 */

export default brandColors;

