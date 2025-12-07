/**
 * Button Component
 * 
 * Pattern: Example component following the standard component pattern
 * 
 * Standard Pattern:
 * 1. Define component with props and styles
 * 2. Register component in registry
 * 3. Use theme for consistent styling
 */

import { defineComponent } from '../core/component';
import { ComponentRegistry } from '../core/registry';

export const Button = defineComponent({
  name: 'Button',
  props: {
    label: { type: 'string', required: true },
    variant: { type: 'string', default: 'primary' },
    size: { type: 'string', default: 'medium' },
    disabled: { type: 'boolean', default: false },
    onClick: { type: 'function' }
  },
  styles: {
    base: 'px-4 py-2 rounded font-medium transition-colors',
    variants: {
      primary: 'bg-blue-500 text-white hover:bg-blue-600',
      secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
      danger: 'bg-red-500 text-white hover:bg-red-600',
      success: 'bg-green-500 text-white hover:bg-green-600'
    },
    sizes: {
      small: 'px-2 py-1 text-sm',
      medium: 'px-4 py-2 text-base',
      large: 'px-6 py-3 text-lg'
    },
    states: {
      disabled: 'opacity-50 cursor-not-allowed'
    }
  },
  events: ['click']
});

// Pattern: Register component automatically
ComponentRegistry.register(Button);

