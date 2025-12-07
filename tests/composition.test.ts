/**
 * Composition tests
 */

import { defineComponent } from '../src/core/component';
import { ComponentRegistry } from '../src/core/registry';
import { composeComponents } from '../src/utils/composition';

describe('Component Composition', () => {
  beforeEach(() => {
    ComponentRegistry.clear();
  });

  test('should compose multiple components', () => {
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

    const composed = composeComponents([
      { component: Button, props: { label: 'Click' } },
      { component: Input, props: { value: 'test' } }
    ]);

    expect(composed).toHaveLength(2);
    expect(composed[0].component.name).toBe('Button');
    expect(composed[1].component.name).toBe('Input');
  });

  test('should compose nested components', () => {
    const Card = defineComponent({
      name: 'Card',
      props: { title: { type: 'string' } }
    });
    const Button = defineComponent({
      name: 'Button',
      props: { label: { type: 'string', required: true } }
    });

    ComponentRegistry.register(Card);
    ComponentRegistry.register(Button);

    const composed = composeComponents([
      {
        component: Card,
        props: { title: 'My Card' },
        children: [
          { component: Button, props: { label: 'Action' } }
        ]
      }
    ]);

    expect(composed).toHaveLength(1);
    expect(composed[0].children).toHaveLength(1);
    expect(composed[0].children![0].component.name).toBe('Button');
  });
});
