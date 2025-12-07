/**
 * Modal Component
 * 
 * Pattern: Example modal component with overlay and content
 */

import { defineComponent } from '../core/component';
import { ComponentRegistry } from '../core/registry';

export const Modal = defineComponent({
  name: 'Modal',
  props: {
    isOpen: { type: 'boolean', default: false },
    title: { type: 'string' },
    onClose: { type: 'function' },
    size: { type: 'string', default: 'medium' }
  },
  styles: {
    base: 'fixed inset-0 z-50 flex items-center justify-center',
    sizes: {
      small: 'max-w-sm',
      medium: 'max-w-md',
      large: 'max-w-lg',
      xl: 'max-w-xl'
    }
  },
  slots: ['header', 'body', 'footer']
});

ComponentRegistry.register(Modal);

