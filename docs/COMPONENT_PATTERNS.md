# Component Patterns Reference

## Standard Pattern

All components in UI Studio follow the same pattern. This document provides detailed examples.

## Component Definition Pattern

### Basic Structure

```typescript
const Component = defineComponent({
  name: 'ComponentName',
  props: {
    propName: { type: 'string', required: true }
  }
});
```

### Complete Example

```typescript
const Button = defineComponent({
  name: 'Button',
  props: {
    label: { type: 'string', required: true },
    variant: { type: 'string', default: 'primary' },
    size: { type: 'string', default: 'medium' },
    disabled: { type: 'boolean', default: false }
  },
  styles: {
    base: 'px-4 py-2 rounded font-medium',
    variants: {
      primary: 'bg-blue-500 text-white',
      secondary: 'bg-gray-200 text-gray-800'
    },
    sizes: {
      small: 'px-2 py-1',
      medium: 'px-4 py-2',
      large: 'px-6 py-3'
    },
    states: {
      disabled: 'opacity-50 cursor-not-allowed'
    }
  },
  events: ['click']
});
```

## Prop Patterns

### Required Props

```typescript
props: {
  label: { type: 'string', required: true }
}
```

### Optional Props with Defaults

```typescript
props: {
  variant: { type: 'string', default: 'primary' }
}
```

### Custom Validators

```typescript
props: {
  count: {
    type: 'number',
    validator: (value) => value >= 0 && value <= 100
  }
}
```

## Style Patterns

### Base Styles

```typescript
styles: {
  base: 'px-4 py-2 rounded'
}
```

### Variants

```typescript
styles: {
  variants: {
    primary: 'bg-blue-500',
    secondary: 'bg-gray-200'
  }
}
```

### Sizes

```typescript
styles: {
  sizes: {
    small: 'px-2 py-1 text-sm',
    large: 'px-6 py-3 text-lg'
  }
}
```

### States

```typescript
styles: {
  states: {
    disabled: 'opacity-50',
    active: 'ring-2 ring-blue-500'
  }
}
```

## Composition Patterns

### Simple Composition

```typescript
const Form = composeComponents([
  { component: Input, props: { name: 'email' } },
  { component: Button, props: { label: 'Submit' } }
]);
```

### Nested Composition

```typescript
const Card = composeComponents([
  {
    component: Card,
    props: { title: 'My Card' },
    children: [
      { component: Input, props: { placeholder: 'Enter text' } },
      { component: Button, props: { label: 'Save' } }
    ]
  }
]);
```

## Output Pattern

For a Button component with:
- label: "Click me"
- variant: "primary"
- size: "medium"

Output:
```json
{
  "type": "Button",
  "props": {
    "label": "Click me",
    "variant": "primary",
    "size": "medium"
  },
  "styles": "px-4 py-2 rounded font-medium bg-blue-500 text-white px-4 py-2 text-base"
}
```

## Implementation Pattern

When implementing a new component:

1. **Follow the config structure exactly** - use the same format
2. **Use existing components as reference** - Button, Input, Card show the pattern
3. **Match the output format** - same structure for all components
4. **See code comments** - all classes document the pattern
5. **Check tests** - tests show exact usage

The pattern is consistent throughout the codebase - any deviation is incorrect.

