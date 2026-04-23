import { TypeGuard, PatternNumberExact, PatternStringExact, PatternString, PatternNumber } from '@alkdev/typebox'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../../assert/index'

describe('guard/type/TRecursive', () => {
  it('Should guard 1', () => {
    const T = Type.Recursive((This) => Type.Object({ nodes: This }))
    Assert.IsTrue(TypeGuard.IsRecursive(T))
    Assert.IsTrue(TypeGuard.IsObject(T))
  })
  it('Should guard 2', () => {
    const T = Type.Recursive((This) => Type.Tuple([This]))
    Assert.IsTrue(TypeGuard.IsRecursive(T))
    Assert.IsTrue(TypeGuard.IsTuple(T))
  })
})
