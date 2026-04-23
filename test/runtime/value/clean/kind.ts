import { Value } from '@alkdev/typebox/value'
import { Type, Kind } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/clean/Kind', () => {
  it('Should clean 1', () => {
    const T = Type.Unsafe({ [Kind]: 'Unknown' })
    const R = Value.Clean(T, null)
    Assert.IsEqual(R, null)
  })
})
