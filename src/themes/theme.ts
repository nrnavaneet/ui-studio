/**
 * Theme System
 * 
 * Pattern: Centralized theming for components with support for:
 * - Color schemes
 * - Spacing scales
 * - Typography
 * - Component-specific overrides
 * 
 * Standard Pattern:
 * 1. Define theme configuration
 * 2. Create theme provider
 * 3. Apply theme to components
 * 4. Support theme inheritance and overrides
 * 
 * Example:
 * ```typescript
 * const theme = {
 *   colors: { primary: '#007bff', secondary: '#6c757d' },
 *   spacing: { small: '0.5rem', medium: '1rem', large: '2rem' }
 * };
 * ThemeProvider.setTheme(theme);
 * ```
 */

import { ThemeConfig } from '../types';

/**
 * Default theme configuration
 * Pattern: Provide sensible defaults for all theme properties
 */
const defaultTheme: ThemeConfig = {
  colors: {
    primary: '#007bff',
    secondary: '#6c757d',
    success: '#28a745',
    danger: '#dc3545',
    warning: '#ffc107',
    info: '#17a2b8',
    light: '#f8f9fa',
    dark: '#343a40'
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem'
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, sans-serif',
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem'
    }
  }
};

/**
 * Theme provider singleton
 * Pattern: Single theme instance for the entire application
 */
class ThemeProviderClass {
  private currentTheme: ThemeConfig = defaultTheme;

  /**
   * Set the current theme
   * Pattern: Replace entire theme configuration
   * 
   * TODO: Add support for theme merging (partial theme updates)
   * TODO: Add support for theme inheritance (extend existing theme)
   * TODO: Add validation for theme structure
   */
  setTheme(theme: ThemeConfig): void {
    this.currentTheme = { ...defaultTheme, ...theme };
  }

  /**
   * Get the current theme
   * Pattern: Return current theme configuration
   */
  getTheme(): ThemeConfig {
    return this.currentTheme;
  }

  /**
   * Merge theme with current theme
   * Pattern: Update specific theme properties without replacing entire theme
   * 
   * TODO: Add deep merging for nested theme properties
   * TODO: Add support for theme overrides at component level
   */
  mergeTheme(theme: Partial<ThemeConfig>): void {
    this.currentTheme = {
      ...this.currentTheme,
      ...theme,
      colors: { ...this.currentTheme.colors, ...theme.colors },
      spacing: { ...this.currentTheme.spacing, ...theme.spacing },
      typography: { ...this.currentTheme.typography, ...theme.typography },
      components: { ...this.currentTheme.components, ...theme.components }
    };
  }

  /**
   * Reset theme to default
   * Pattern: Restore default theme configuration
   */
  resetTheme(): void {
    this.currentTheme = { ...defaultTheme };
  }

  /**
   * Get theme value by path
   * Pattern: Retrieve nested theme value using dot notation
   * 
   * TODO: Add support for theme variable resolution (e.g., "colors.primary")
   * TODO: Add fallback values for missing theme properties
   */
  getThemeValue(path: string): any {
    const parts = path.split('.');
    let value: any = this.currentTheme;
    
    for (const part of parts) {
      if (value && typeof value === 'object' && part in value) {
        value = value[part];
      } else {
        return undefined;
      }
    }
    
    return value;
  }
}

// Pattern: Export singleton instance
export const ThemeProvider = new ThemeProviderClass();

/**
 * Theme class for component usage
 * Pattern: Wrapper around theme provider for easier access
 */
export class Theme {
  private provider: ThemeProviderClass;

  constructor(provider: ThemeProviderClass) {
    this.provider = provider;
  }

  /**
   * Get current theme
   */
  get(): ThemeConfig {
    return this.provider.getTheme();
  }

  /**
   * Get theme value by path
   */
  getValue(path: string): any {
    return this.provider.getThemeValue(path);
  }
}

/**
 * React hook for theme access (placeholder for React integration)
 * Pattern: Hook to access theme in React components
 * 
 * TODO: Implement actual React hook when React integration is added
 * TODO: Add theme change listeners for reactive updates
 */
export function useTheme(): Theme {
  return new Theme(ThemeProvider);
}

