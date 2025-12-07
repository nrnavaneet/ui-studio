# UI Studio Architecture

## Overview

UI Studio follows a clear, pattern-based architecture for building component libraries. All components follow the same standard pattern, making it easy to add new components and maintain consistency.

## Standard Component Pattern

Every component in UI Studio follows this exact pattern:

### 1. Component Definition

```typescript
const Component = defineComponent({
  name: 'ComponentName',
  props: {
    propName: { type: 'string', required: true },
    optionalProp: { type: 'number', default: 0 }
  },
  styles: {
    base: 'base-classes',
    variants: { variantName: 'variant-classes' },
    sizes: { sizeName: 'size-classes' },
    states: { stateName: 'state-classes' }
  },
  slots: ['slotName'],
  events: ['eventName']
});
```

### 2. Component Registration

```typescript
ComponentRegistry.register(Component);
```

### 3. Component Usage

```typescript
const result = Component.render({ propName: 'value' });
```

## Component Lifecycle

1. **Definition**: Component is defined with `defineComponent()`
2. **Registration**: Component is registered in `ComponentRegistry`
3. **Validation**: Props are validated against definitions
4. **Styling**: Styles are built from configuration
5. **Rendering**: Component is rendered with props and styles

## Theme System

Themes provide consistent styling across components:

- **Colors**: Color palette for components
- **Spacing**: Consistent spacing scale
- **Typography**: Font families and sizes
- **Component Overrides**: Component-specific theme customizations

## Component Registry

The registry provides:

- **Registration**: Store components by name
- **Retrieval**: Get components by name
- **Discovery**: List all registered components
- **Management**: Unregister and clear components

## Composition

Components can be composed together:

- **Hierarchical**: Components can contain other components
- **Slots**: Components can have named slots for content
- **Props Passing**: Props can be passed through composition

## Validation

Props are validated at runtime:

- **Type Checking**: Ensure props match their types
- **Required Props**: Validate required props are present
- **Default Values**: Apply defaults for missing props
- **Custom Validators**: Run custom validation functions

## Implementation Pattern

When implementing a new component:

1. **Follow the config structure exactly** - use the same format
2. **Define props with types** - specify types and defaults
3. **Define styles with variants** - use base, variants, sizes, states
4. **Register the component** - add to ComponentRegistry
5. **See code comments** - all classes document the pattern
6. **Check tests** - tests show exact usage

The pattern is consistent throughout the codebase - any deviation is incorrect.

