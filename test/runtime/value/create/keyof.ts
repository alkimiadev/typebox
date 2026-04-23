import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/create/KeyOf', () => {
  it('Should create value', () => {
    const T = Type.KeyOf(
      Type.Object({
        x: Type.Number(),
        y: Type.Number(),
      }),
    )
    Assert.IsEqual(Value.Create(T), 'x')
  })
  it('Should create default', () => {
    const T = Type.KeyOf(
      Type.Object({
        x: Type.Number(),
        y: Type.Number(),
      }),
      { default: 'y' },
    )
    Assert.IsEqual(Value.Create(T), 'y')
  })
})
