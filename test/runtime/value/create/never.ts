import { Value } from '@alkdev/typebox/value'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('value/create/Never', () => {
  it('Should create value', () => {
    const T = Type.Never()
    Assert.Throws(() => Value.Create(T))
  })
})
