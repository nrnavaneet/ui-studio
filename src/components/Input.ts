/**
 * Input Component
 * 
 * Pattern: Example input component following the standard pattern
 */

import { defineComponent } from '../core/component';
import { ComponentRegistry } from '../core/registry';

export const Input = defineComponent({
  name: 'Input',
  props: {
    type: { type: 'string', default: 'text' },
    placeholder: { type: 'string' },
    value: { type: 'string' },
    required: { type: 'boolean', default: false },
    disabled: { type: 'boolean', default: false },
    onChange: { type: 'function' }
  },
  styles: {
    base: 'px-3 py-2 border rounded focus:outline-none focus:ring-2',
    variants: {
      default: 'border-gray-300 focus:ring-blue-500',
      error: 'border-red-500 focus:ring-red-500',
      success: 'border-green-500 focus:ring-green-500'
    },
    states: {
      disabled: 'bg-gray-100 cursor-not-allowed'
    }
  },
  events: ['change', 'focus', 'blur']
});

ComponentRegistry.register(Input);

