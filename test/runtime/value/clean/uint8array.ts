import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/clean/Uint8Array', () => {
  it('Should clean 1', () => {
    const T = Type.Uint8Array()
    const R = Value.Clean(T, null)
    Assert.IsEqual(R, null)
  })
})
