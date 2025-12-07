/**
 * Type definitions for UI Studio
 * 
 * Pattern: All shared types are defined here for consistency.
 */

export interface ComponentProps {
  [key: string]: any;
}

export interface PropDefinition {
  type: 'string' | 'number' | 'boolean' | 'object' | 'array' | 'function';
  required?: boolean;
  default?: any;
  validator?: (value: any) => boolean;
}

export interface ComponentConfig {
  name: string;
  props: Record<string, PropDefinition>;
  styles?: StyleConfig;
  slots?: string[];
  events?: string[];
}

export interface StyleConfig {
  base?: string;
  variants?: Record<string, string>;
  sizes?: Record<string, string>;
  states?: Record<string, string>;
}

export interface ThemeConfig {
  colors?: Record<string, string>;
  spacing?: Record<string, string>;
  typography?: Record<string, any>;
  components?: Record<string, Partial<StyleConfig>>;
}

export interface ComponentInstance {
  id: string;
  component: ComponentDefinition;
  props: ComponentProps;
  children?: ComponentInstance[];
}

export interface ComponentDefinition {
  name: string;
  config: ComponentConfig;
  render: (props: ComponentProps, context?: RenderContext) => any;
}

export interface RenderContext {
  theme?: ThemeConfig;
  parent?: ComponentInstance;
  slot?: string;
}

