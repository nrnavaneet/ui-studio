/**
 * Card Component
 * 
 * Pattern: Example card component with slots for composition
 */

import { defineComponent } from '../core/component';
import { ComponentRegistry } from '../core/registry';

export const Card = defineComponent({
  name: 'Card',
  props: {
    title: { type: 'string' },
    subtitle: { type: 'string' },
    padding: { type: 'string', default: 'medium' }
  },
  styles: {
    base: 'bg-white rounded-lg shadow',
    sizes: {
      small: 'p-2',
      medium: 'p-4',
      large: 'p-6'
    }
  },
  slots: ['header', 'body', 'footer']
});

ComponentRegistry.register(Card);

