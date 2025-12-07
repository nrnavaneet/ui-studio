/**
 * Composition Example
 * 
 * Pattern: Example showing component composition
 */

import { composeComponents } from '../src';
import { Button, Input, Card } from '../src/components';

// Example: Compose multiple components
const Form = composeComponents([
  {
    component: Card,
    props: { title: 'Login Form', padding: 'large' },
    children: [
      {
        component: Input,
        props: { type: 'email', placeholder: 'Email', required: true }
      },
      {
        component: Input,
        props: { type: 'password', placeholder: 'Password', required: true }
      },
      {
        component: Button,
        props: { label: 'Submit', variant: 'primary' }
      }
    ]
  }
]);

console.log('Composed Form:', Form);

