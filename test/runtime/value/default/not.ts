import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/default/Not', () => {
  it('Should use default', () => {
    const T = Type.Not(Type.String(), { default: 1 })
    const R = Value.Default(T, undefined)
    Assert.IsEqual(R, 1)
  })
  it('Should use value', () => {
    const T = Type.Not(Type.String(), { default: 1 })
    const R = Value.Default(T, null)
    Assert.IsEqual(R, null)
  })
})
