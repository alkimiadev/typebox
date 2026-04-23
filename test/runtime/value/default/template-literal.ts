import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/default/TemplateLiteral', () => {
  it('Should use default', () => {
    const T = Type.TemplateLiteral('hello', { default: 1 })
    const R = Value.Default(T, undefined)
    Assert.IsEqual(R, 1)
  })
  it('Should use value', () => {
    const T = Type.TemplateLiteral('hello', { default: 1 })
    const R = Value.Default(T, null)
    Assert.IsEqual(R, null)
  })
})
