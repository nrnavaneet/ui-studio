/**
 * Component registry tests
 */

import { defineComponent } from '../src/core/component';
import { ComponentRegistry } from '../src/core/registry';

describe('Component Registry', () => {
  beforeEach(() => {
    ComponentRegistry.clear();
  });

  test('should register a component', () => {
    const Button = defineComponent({
      name: 'Button',
      props: { label: { type: 'string', required: true } }
    });

    ComponentRegistry.register(Button);
    expect(ComponentRegistry.has('Button')).toBe(true);
  });

  test('should retrieve a registered component', () => {
    const Button = defineComponent({
      name: 'Button',
      props: { label: { type: 'string', required: true } }
    });

    ComponentRegistry.register(Button);
    const retrieved = ComponentRegistry.get('Button');
    expect(retrieved).toBe(Button);
  });

  test('should return undefined for unregistered component', () => {
    expect(ComponentRegistry.get('NonExistent')).toBeUndefined();
  });

  test('should get all registered components', () => {
    const Button = defineComponent({
      name: 'Button',
      props: { label: { type: 'string', required: true } }
    });
    const Input = defineComponent({
      name: 'Input',
      props: { value: { type: 'string' } }
    });

    ComponentRegistry.register(Button);
    ComponentRegistry.register(Input);

    const all = ComponentRegistry.getAll();
    expect(all).toHaveLength(2);
    expect(all.map(c => c.name)).toContain('Button');
    expect(all.map(c => c.name)).toContain('Input');
  });
});

