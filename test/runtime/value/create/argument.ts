import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/create/Argument', () => {
  it('Should create value', () => {
    const T = Type.Argument(0)
    Assert.IsEqual(Value.Create(T), {})
  })
})
