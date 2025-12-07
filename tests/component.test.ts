/**
 * Component definition tests
 * 
 * Pattern: Test component creation and validation
 */

import { defineComponent } from '../src/core/component';
import { ComponentRegistry } from '../src/core/registry';

describe('Component Definition', () => {
  beforeEach(() => {
    ComponentRegistry.clear();
  });

  test('should create a component with basic props', () => {
    const Button = defineComponent({
      name: 'TestButton',
      props: {
        label: { type: 'string', required: true },
        variant: { type: 'string', default: 'primary' }
      }
    });

    expect(Button.name).toBe('TestButton');
    expect(Button.config.props).toHaveProperty('label');
    expect(Button.config.props).toHaveProperty('variant');
  });

  test('should render component with props', () => {
    const Button = defineComponent({
      name: 'TestButton',
      props: {
        label: { type: 'string', required: true }
      }
    });

    const result = Button.render({ label: 'Click me' });
    expect(result.type).toBe('TestButton');
    expect(result.props.label).toBe('Click me');
  });

  test('should apply default props', () => {
    const Button = defineComponent({
      name: 'TestButton',
      props: {
        label: { type: 'string', required: true },
        variant: { type: 'string', default: 'primary' }
      }
    });

    const result = Button.render({ label: 'Click me' });
    expect(result.props.variant).toBe('primary');
  });

  test('should build styles from config', () => {
    const Button = defineComponent({
      name: 'TestButton',
      props: {
        label: { type: 'string', required: true },
        variant: { type: 'string', default: 'primary' }
      },
      styles: {
        base: 'px-4 py-2',
        variants: {
          primary: 'bg-blue-500',
          secondary: 'bg-gray-200'
        }
      }
    });

    const result = Button.render({ label: 'Click me', variant: 'primary' });
    expect(result.styles).toContain('px-4 py-2');
    expect(result.styles).toContain('bg-blue-500');
  });
});

