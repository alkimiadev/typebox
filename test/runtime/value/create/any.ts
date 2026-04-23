import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/create/Any', () => {
  it('Should create value', () => {
    const T = Type.Any()
    Assert.IsEqual(Value.Create(T), {})
  })
  it('Should create default', () => {
    const T = Type.Any({ default: 1 })
    Assert.IsEqual(Value.Create(T), 1)
  })
})
