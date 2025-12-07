/**
 * Component definition and creation utilities
 * 
 * Pattern: Components are defined using defineComponent() which creates
 * a standardized component definition with props, styles, and render function.
 * 
 * Standard Pattern:
 * 1. Define props with types and defaults
 * 2. Define styles with base, variants, sizes, states
 * 3. Create render function that uses props and styles
 * 4. Return ComponentDefinition ready for registration
 */

import { ComponentDefinition, ComponentConfig, ComponentProps, RenderContext } from '../types';
import { validateProps } from '../utils/validation';

/**
 * Define a new component with configuration
 * 
 * Pattern: All components follow this structure:
 * - name: Unique component identifier
 * - props: Prop definitions with types and defaults
 * - styles: Style configuration (base, variants, sizes, states)
 * - render: Function that renders the component
 * 
 * Example:
 * ```typescript
 * const Button = defineComponent({
 *   name: 'Button',
 *   props: {
 *     label: { type: 'string', required: true },
 *     variant: { type: 'string', default: 'primary' }
 *   },
 *   styles: {
 *     base: 'px-4 py-2 rounded',
 *     variants: { primary: 'bg-blue-500', secondary: 'bg-gray-200' }
 *   }
 * });
 * ```
 */
export function defineComponent(config: ComponentConfig): ComponentDefinition {
  return {
    name: config.name,
    config,
    render: (props: ComponentProps, context?: RenderContext) => {
      // Pattern: Validate props before rendering
      const validatedProps = validateProps(props, config.props);
      
      // Pattern: Merge default props
      const mergedProps = { ...getDefaultProps(config.props), ...validatedProps };
      
      // Pattern: Build style classes from config
      const styles = buildStyles(config.styles, mergedProps);
      
      // Pattern: Render component with props and styles
      return renderComponent(config, mergedProps, styles, context);
    }
  };
}

/**
 * Get default values for props
 * Pattern: Extract default values from prop definitions
 */
function getDefaultProps(props: ComponentConfig['props']): ComponentProps {
  const defaults: ComponentProps = {};
  for (const [key, def] of Object.entries(props)) {
    if (def.default !== undefined) {
      defaults[key] = def.default;
    }
  }
  return defaults;
}

/**
 * Build style classes from style configuration
 * Pattern: Combine base styles with variant, size, and state styles
 * 
 * TODO: Add support for theme-based style resolution
 * TODO: Add support for responsive style variants
 * TODO: Add style composition validation (ensure styles don't conflict)
 */
function buildStyles(
  styleConfig: ComponentConfig['styles'],
  props: ComponentProps
): string {
  if (!styleConfig) return '';
  
  const classes: string[] = [];
  
  // Pattern: Add base styles
  if (styleConfig.base) {
    classes.push(styleConfig.base);
  }
  
  // Pattern: Add variant styles
  if (styleConfig.variants && props.variant) {
    const variantStyle = styleConfig.variants[props.variant];
    if (variantStyle) {
      classes.push(variantStyle);
    }
  }
  
  // Pattern: Add size styles
  if (styleConfig.sizes && props.size) {
    const sizeStyle = styleConfig.sizes[props.size];
    if (sizeStyle) {
      classes.push(sizeStyle);
    }
  }
  
  // Pattern: Add state styles (disabled, active, etc.)
  if (styleConfig.states) {
    for (const [state, style] of Object.entries(styleConfig.states)) {
      if (props[state] === true) {
        classes.push(style);
      }
    }
  }
  
  return classes.join(' ');
}

/**
 * Render component based on configuration
 * Pattern: Generate component output with props and styles
 * 
 * TODO: Add support for component slots
 * TODO: Add support for component events
 * TODO: Add support for component composition
 */
function renderComponent(
  config: ComponentConfig,
  props: ComponentProps,
  styles: string,
  context?: RenderContext
): any {
  // Pattern: For now, return a simple object representation
  // In a real implementation, this would render React/Vue/etc. components
  return {
    type: config.name,
    props,
    styles,
    slots: config.slots?.map(slot => ({ name: slot, content: props[slot] })),
    events: config.events?.map(event => ({ name: event, handler: props[`on${event.charAt(0).toUpperCase() + event.slice(1)}`] }))
  };
}

