[Overview](../overview.md) | [Installation](../installation.md) | [Usage](../usage.md) | [Types](../types/) | **Values** | [Syntax](../syntax/) | [TypeRegistry](../type-registry.md) | [TypeCheck](../type-check.md)

# Errors

Use the Errors function to enumerate validation errors.

```typescript
const T = Type.Object({ x: Type.Number(), y: Type.Number() });

const R = [...Value.Errors(T, { x: "42" })]; // const R = [{
//   schema: { type: 'number' },
//   path: '/x',
//   value: '42',
//   message: 'Expected number'
// }, {
//   schema: { type: 'number' },
//   path: '/y',
//   value: undefined,
//   message: 'Expected number'
// }]
```

Back to [Home](../../readme.md)
