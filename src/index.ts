/**
 * UI Studio - Component Library Builder
 * 
 * Main entry point for the UI Studio component library framework.
 * 
 * Pattern: Export all public APIs from this file for easy importing.
 */

export { defineComponent, ComponentDefinition } from './core/component';
export { ComponentRegistry } from './core/registry';
export { Theme, ThemeProvider, useTheme } from './themes/theme';
export { validateProps, PropValidator } from './utils/validation';
export { composeComponents, ComponentComposer } from './utils/composition';
export type { ComponentProps, ComponentConfig, ThemeConfig } from './types';

