import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/convert/Undefined', () => {
  const T = Type.Undefined()
  it('Should convert from string 1', () => {
    const R = Value.Convert(T, 'undefined')
    Assert.IsEqual(R, undefined)
  })
  it('Should convert from string 2', () => {
    const R = Value.Convert(T, 'hello')
    Assert.IsEqual(R, 'hello')
  })
})
