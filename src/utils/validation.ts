/**
 * Prop Validation Utilities
 * 
 * Pattern: Validate component props against their definitions
 * 
 * Standard Pattern:
 * 1. Check required props are present
 * 2. Validate prop types
 * 3. Apply default values
 * 4. Run custom validators
 * 
 * Example:
 * ```typescript
 * const props = validateProps(
 *   { label: 'Click me', variant: 'primary' },
 *   { label: { type: 'string', required: true }, variant: { type: 'string', default: 'primary' } }
 * );
 * ```
 */

import { ComponentProps, PropDefinition } from '../types';

/**
 * Prop validator interface
 * Pattern: Custom validator function type
 */
export type PropValidator = (value: any) => boolean;

/**
 * Validate component props against prop definitions
 * Pattern: Ensure all props match their definitions
 * 
 * TODO: Add better error messages for validation failures
 * TODO: Add support for async validators
 * TODO: Add validation error collection (don't stop on first error)
 */
export function validateProps(
  props: ComponentProps,
  propDefinitions: Record<string, PropDefinition>
): ComponentProps {
  const validated: ComponentProps = { ...props };

  // Pattern: Validate each prop definition
  for (const [key, definition] of Object.entries(propDefinitions)) {
    const value = validated[key];

    // Pattern: Check required props
    if (definition.required && value === undefined) {
      // Inconsistency: Throws error but other validators might return default
      // TODO: Add option to use default value instead of throwing for required props
      throw new Error(`Required prop "${key}" is missing`);
    }

    // Pattern: Apply default value if prop is missing
    if (value === undefined && definition.default !== undefined) {
      validated[key] = definition.default;
      continue;
    }

    // Pattern: Skip validation if value is undefined (optional prop)
    if (value === undefined) {
      continue;
    }

    // Pattern: Validate prop type
    if (!validateType(value, definition.type)) {
      // TODO: Add more descriptive type error messages
      throw new Error(`Prop "${key}" has invalid type. Expected ${definition.type}, got ${typeof value}`);
    }

    // Pattern: Run custom validator if provided
    if (definition.validator && !definition.validator(value)) {
      throw new Error(`Prop "${key}" failed custom validation`);
    }
  }

  // Pattern: Remove unknown props (strict mode)
  // TODO: Add option to allow unknown props
  // TODO: Add warning for unknown props instead of silently removing
  const knownKeys = new Set(Object.keys(propDefinitions));
  for (const key of Object.keys(validated)) {
    if (!knownKeys.has(key)) {
      delete validated[key];
    }
  }

  return validated;
}

/**
 * Validate value type
 * Pattern: Check if value matches expected type
 * 
 * TODO: Add support for union types (e.g., 'string' | 'number')
 * TODO: Add support for array element type validation
 * TODO: Add support for object shape validation
 */
function validateType(value: any, expectedType: PropDefinition['type']): boolean {
  switch (expectedType) {
    case 'string':
      return typeof value === 'string';
    case 'number':
      return typeof value === 'number' && !isNaN(value);
    case 'boolean':
      return typeof value === 'boolean';
    case 'array':
      return Array.isArray(value);
    case 'object':
      return typeof value === 'object' && value !== null && !Array.isArray(value);
    case 'function':
      return typeof value === 'function';
    default:
      return false;
  }
}

/**
 * Create a prop validator function
 * Pattern: Helper to create custom validators
 * 
 * TODO: Add common validators (email, url, min, max, etc.)
 * TODO: Add validator composition (combine multiple validators)
 */
export function createValidator(fn: PropValidator): PropValidator {
  return fn;
}

