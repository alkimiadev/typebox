[Overview](../overview.md) | [Installation](../installation.md) | [Usage](../usage.md) | **Types** | [Values](../values/) | [Syntax](../syntax/) | [TypeRegistry](../type-registry.md) | [TypeCheck](../type-check.md)

# Transform Types

TypeBox supports value decoding and encoding with Transform types. These types work in tandem with the Encode and Decode functions available on the Value and TypeCompiler submodules. Transform types can be used to convert Json encoded values into constructs more natural to JavaScript. The following creates a Transform type to decode numbers into Dates using the Value submodule.

```typescript
import { Value } from "@alkdev/typebox/value";

const T = Type.Transform(Type.Number())
  .Decode((value) => new Date(value)) // decode: number to Date
  .Encode((value) => value.getTime()); // encode: Date to number

const D = Value.Decode(T, 0); // const D = Date(1970-01-01T00:00:00.000Z)
const E = Value.Encode(T, D); // const E = 0
```

Use the StaticEncode or StaticDecode types to infer a Transform type.

```typescript
import { Static, StaticDecode, StaticEncode } from "@alkdev/typebox";

const T = Type.Transform(Type.Array(Type.Number(), { uniqueItems: true }))
  .Decode((value) => new Set(value))
  .Encode((value) => [...value]);

type D = StaticDecode<typeof T>; // type D = Set<number>
type E = StaticEncode<typeof T>; // type E = Array<number>
type T = Static<typeof T>; // type T = Array<number>
```

Back to [Home](../../readme.md)
