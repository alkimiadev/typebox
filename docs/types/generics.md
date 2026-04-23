[Overview](../overview.md) | [Installation](../installation.md) | [Usage](../usage.md) | **Types** | [Values](../values/) | [Syntax](../syntax/) | [TypeRegistry](../type-registry.md) | [TypeCheck](../type-check.md)

# Generic Types

Generic types can be created with generic functions.

```typescript
const Nullable = <T extends TSchema>(T: T) => {
  // type Nullable<T> = T | null
  return Type.Union([T, Type.Null()]);
};

const T = Nullable(Type.String()); // type T = Nullable<string>
```

Back to [Home](../../readme.md)
