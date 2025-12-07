/**
 * Component Composition Utilities
 * 
 * Pattern: Utilities for composing multiple components together
 * 
 * Standard Pattern:
 * 1. Compose components hierarchically
 * 2. Pass props through composition
 * 3. Handle component slots
 * 4. Manage component state
 * 
 * Example:
 * ```typescript
 * const Form = composeComponents([
 *   { component: Input, props: { name: 'email' } },
 *   { component: Button, props: { label: 'Submit' } }
 * ]);
 * ```
 */

import { ComponentDefinition, ComponentInstance, ComponentProps } from '../types';
import { ComponentRegistry } from '../core/registry';

/**
 * Component composer interface
 * Pattern: Configuration for component composition
 */
export interface ComponentComposer {
  component: ComponentDefinition | string;
  props?: ComponentProps;
  children?: ComponentComposer[];
  slot?: string;
}

/**
 * Compose multiple components together
 * Pattern: Create a composite component from multiple components
 * 
 * TODO: Add validation for component composition (ensure components are compatible)
 * TODO: Add support for component composition patterns (wrapper, layout, etc.)
 * TODO: Add support for conditional component composition
 */
export function composeComponents(
  composers: ComponentComposer[],
  parentProps?: ComponentProps
): ComponentInstance[] {
  return composers.map((composer, index) => {
    // Pattern: Resolve component if string name provided
    const component = typeof composer.component === 'string'
      ? ComponentRegistry.get(composer.component)
      : composer.component;

    if (!component) {
      throw new Error(`Component not found: ${typeof composer.component === 'string' ? composer.component : composer.component.name}`);
    }

    // Pattern: Merge parent props with component props
    const props = { ...parentProps, ...composer.props };

    // Pattern: Recursively compose children
    const children = composer.children
      ? composeComponents(composer.children, props)
      : undefined;

    // Pattern: Create component instance
    return {
      id: `${component.name}-${index}`,
      component,
      props,
      children
    };
  });
}

/**
 * Flatten component composition
 * Pattern: Convert nested component structure to flat list
 * 
 * TODO: Add option to preserve hierarchy information
 * TODO: Add filtering options (by component type, props, etc.)
 */
export function flattenComposition(instances: ComponentInstance[]): ComponentInstance[] {
  const flattened: ComponentInstance[] = [];

  for (const instance of instances) {
    flattened.push(instance);
    if (instance.children) {
      flattened.push(...flattenComposition(instance.children));
    }
  }

  return flattened;
}

/**
 * Find components in composition
 * Pattern: Search for components by name or criteria
 * 
 * TODO: Add support for more complex search criteria
 * TODO: Add support for component prop matching
 */
export function findComponents(
  instances: ComponentInstance[],
  predicate: (instance: ComponentInstance) => boolean
): ComponentInstance[] {
  const found: ComponentInstance[] = [];

  for (const instance of instances) {
    if (predicate(instance)) {
      found.push(instance);
    }
    if (instance.children) {
      found.push(...findComponents(instance.children, predicate));
    }
  }

  return found;
}

