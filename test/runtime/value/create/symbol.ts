import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/create/Symbol', () => {
  it('Should create value', () => {
    const T = Type.Symbol()
    const V = Value.Create(T)
    Assert.IsEqual(typeof V, 'symbol')
  })
  it('Should create default', () => {
    const T = Type.Symbol({ default: true })
    Assert.IsEqual(Value.Create(T), true)
  })
})
