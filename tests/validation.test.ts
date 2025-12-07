/**
 * Prop validation tests
 */

import { validateProps } from '../src/utils/validation';

describe('Prop Validation', () => {
  test('should validate required props', () => {
    const props = { label: 'Test' };
    const definitions = {
      label: { type: 'string', required: true }
    };

    expect(() => validateProps({}, definitions)).toThrow('Required prop');
    expect(() => validateProps(props, definitions)).not.toThrow();
  });

  test('should apply default values', () => {
    const definitions = {
      variant: { type: 'string', default: 'primary' }
    };

    const result = validateProps({}, definitions);
    expect(result.variant).toBe('primary');
  });

  test('should validate prop types', () => {
    const definitions = {
      count: { type: 'number' },
      label: { type: 'string' },
      active: { type: 'boolean' }
    };

    expect(() => validateProps({ count: 'not a number' }, definitions)).toThrow();
    expect(() => validateProps({ count: 5 }, definitions)).not.toThrow();
    expect(() => validateProps({ label: 'test' }, definitions)).not.toThrow();
    expect(() => validateProps({ active: true }, definitions)).not.toThrow();
  });

  test('should remove unknown props', () => {
    const definitions = {
      label: { type: 'string' }
    };

    const result = validateProps({ label: 'test', unknown: 'prop' }, definitions);
    expect(result).not.toHaveProperty('unknown');
    expect(result).toHaveProperty('label');
  });
});

