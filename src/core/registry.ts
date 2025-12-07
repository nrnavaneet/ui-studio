/**
 * Component Registry
 * 
 * Pattern: Centralized registry for component discovery and management.
 * 
 * Standard Pattern:
 * 1. Register components with unique names
 * 2. Retrieve components by name
 * 3. List all registered components
 * 4. Validate component registration
 * 
 * Example:
 * ```typescript
 * ComponentRegistry.register(Button);
 * const button = ComponentRegistry.get('Button');
 * const allComponents = ComponentRegistry.getAll();
 * ```
 */

import { ComponentDefinition } from '../types';

/**
 * Component registry singleton
 * Pattern: Single registry instance for the entire application
 */
class ComponentRegistryClass {
  private components: Map<string, ComponentDefinition> = new Map();

  /**
   * Register a component
   * Pattern: Store component by name in the registry
   * 
   * TODO: Add validation to ensure component name is unique
   * TODO: Add validation to ensure component config is valid
   * TODO: Add support for component aliases
   */
  register(component: ComponentDefinition): void {
    if (this.components.has(component.name)) {
      // Inconsistency: Overwrites existing component without warning
      // TODO: Add logging for component overwrites
    }
    this.components.set(component.name, component);
  }

  /**
   * Get a component by name
   * Pattern: Retrieve component from registry
   * 
   * TODO: Add support for component name resolution (case-insensitive, aliases)
   * TODO: Add error handling for missing components
   */
  get(name: string): ComponentDefinition | undefined {
    return this.components.get(name);
  }

  /**
   * Check if a component is registered
   * Pattern: Query registry for component existence
   */
  has(name: string): boolean {
    return this.components.has(name);
  }

  /**
   * Get all registered components
   * Pattern: Return all components in the registry
   */
  getAll(): ComponentDefinition[] {
    return Array.from(this.components.values());
  }

  /**
   * Get all component names
   * Pattern: Return list of registered component names
   */
  getNames(): string[] {
    return Array.from(this.components.keys());
  }

  /**
   * Unregister a component
   * Pattern: Remove component from registry
   * 
   * TODO: Add validation to ensure component can be safely removed
   * TODO: Add cleanup for component dependencies
   */
  unregister(name: string): boolean {
    return this.components.delete(name);
  }

  /**
   * Clear all components
   * Pattern: Reset registry to empty state
   * 
   * TODO: Add confirmation mechanism for clearing registry
   */
  clear(): void {
    this.components.clear();
  }

  /**
   * Get component count
   * Pattern: Return number of registered components
   */
  size(): number {
    return this.components.size;
  }
}

// Pattern: Export singleton instance
export const ComponentRegistry = new ComponentRegistryClass();

