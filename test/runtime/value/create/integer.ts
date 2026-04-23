import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/create/Integer', () => {
  it('Should create value', () => {
    const T = Type.Integer()
    Assert.IsEqual(Value.Create(T), 0)
  })
  it('Should create default', () => {
    const T = Type.Integer({ default: 7 })
    Assert.IsEqual(Value.Create(T), 7)
  })
})
