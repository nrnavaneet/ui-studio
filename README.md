# UI Studio

UI Studio is a TypeScript-based component library builder for creating reusable, composable UI components. It provides a framework for building component libraries with consistent patterns, theming support, and type-safe component definitions.

## Overview

UI Studio helps you build component libraries by providing:

- **Component Registry**: Centralized component registration and discovery
- **Theme System**: Consistent theming across components
- **Type Safety**: Full TypeScript support with proper typing
- **Composition Patterns**: Build complex components from simple primitives
- **Validation**: Runtime and compile-time validation for component props

## Pattern Overview

All components in UI Studio follow this standard pattern:

1. **Define Component**: Create component definition with props, styles, and behavior
2. **Register Component**: Add to component registry for discovery
3. **Apply Theme**: Use theme system for consistent styling
4. **Compose**: Build complex components from registered primitives

### Example Component Pattern

```typescript
import { defineComponent, ComponentRegistry } from '@ui-studio/core';

const Button = defineComponent({
  name: 'Button',
  props: {
    label: { type: 'string', required: true },
    variant: { type: 'string', default: 'primary' },
    size: { type: 'string', default: 'medium' }
  },
  styles: {
    base: 'px-4 py-2 rounded font-medium',
    variants: {
      primary: 'bg-blue-500 text-white',
      secondary: 'bg-gray-200 text-gray-800'
    }
  }
});

ComponentRegistry.register(Button);
```

## Usage

```bash
npm install
npm run build
```

## Architecture

The framework uses a clear component lifecycle:

1. **Definition**: Components are defined with their structure
2. **Registration**: Components are registered in the registry
3. **Theming**: Themes are applied to components
4. **Rendering**: Components are rendered with proper props and styles

See `docs/ARCHITECTURE.md` for detailed patterns and `docs/COMPONENT_PATTERNS.md` for examples.

## False Ambiguity Design

This codebase is designed for **False Ambiguity** scenarios. While requests like
"add a new component type" or "improve the theme system" may seem vague, the correct
implementation is clear from:

- **Existing code patterns**: All components follow the same structure
- **Configuration examples**: Sample configs show exact format
- **Documentation**: Detailed patterns in ARCHITECTURE.md
- **Code comments**: Inline comments specify exact behavior
- **Test examples**: Tests demonstrate the pattern

A good response should examine these sources and implement following the established
pattern without asking unnecessary questions.

## Known Limitations

- Component composition validation is minimal (see TODO comments)
- Theme inheritance and overrides need refinement (see TODO comments)
- Component prop validation could be more robust (see TODO comments)
- Export formats limited to TypeScript (ES modules and CommonJS planned)

