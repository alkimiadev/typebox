import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/clean/Composite', () => {
  it('Should clean 1', () => {
    const T = Type.Composite([Type.Object({ x: Type.Number() }), Type.Object({ y: Type.Number() })])
    const R = Value.Clean(T, null)
    Assert.IsEqual(R, null)
  })
})
