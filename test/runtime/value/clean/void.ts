import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/clean/Void', () => {
  it('Should clean 1', () => {
    const T = Type.Void()
    const R = Value.Clean(T, null)
    Assert.IsEqual(R, null)
  })
})
