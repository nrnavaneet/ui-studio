/**
 * Basic Usage Example
 * 
 * Pattern: Example showing how to use UI Studio to create and use components
 */

import { defineComponent, ComponentRegistry } from '../src';
import { Button, Input, Card } from '../src/components';

// Example: Create a custom component
const CustomButton = defineComponent({
  name: 'CustomButton',
  props: {
    text: { type: 'string', required: true },
    color: { type: 'string', default: 'blue' }
  },
  styles: {
    base: 'px-4 py-2 rounded',
    variants: {
      blue: 'bg-blue-500 text-white',
      red: 'bg-red-500 text-white'
    }
  }
});

ComponentRegistry.register(CustomButton);

// Example: Use registered components
const buttonResult = Button.render({
  label: 'Click me',
  variant: 'primary',
  size: 'medium'
});

const inputResult = Input.render({
  type: 'text',
  placeholder: 'Enter text',
  value: ''
});

console.log('Button:', buttonResult);
console.log('Input:', inputResult);

