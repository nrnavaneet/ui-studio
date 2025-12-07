/**
 * Helper utilities
 * 
 * Pattern: Common utility functions used across the framework
 */

/**
 * Merge objects deeply
 * Pattern: Recursively merge objects, useful for theme merging
 * 
 * TODO: Add support for array merging strategies
 * TODO: Add support for custom merge functions
 */
export function deepMerge<T extends Record<string, any>>(target: T, source: Partial<T>): T {
  const output = { ...target };
  
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      output[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      output[key] = source[key] as T[Extract<keyof T, string>];
    }
  }
  
  return output;
}

/**
 * Generate unique ID
 * Pattern: Create unique identifiers for component instances
 * 
 * TODO: Add option for custom ID generation strategies
 * TODO: Add support for prefixed IDs
 */
export function generateId(prefix: string = 'comp'): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Class name utility
 * Pattern: Combine class names, useful for style building
 * 
 * TODO: Add support for conditional classes
 * TODO: Add support for class name deduplication
 */
export function classNames(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

