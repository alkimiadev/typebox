import { Value } from '@alkdev/typebox/value'
import { Type, Kind } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/default/Kind', () => {
  it('Should use default', () => {
    const T = Type.Unsafe({ [Kind]: 'Unknown', default: 1 })
    const R = Value.Default(T, undefined)
    Assert.IsEqual(R, 1)
  })
  it('Should use value', () => {
    const T = Type.Unsafe({ [Kind]: 'Unknown', default: 1 })
    const R = Value.Default(T, null)
    Assert.IsEqual(R, null)
  })
})
