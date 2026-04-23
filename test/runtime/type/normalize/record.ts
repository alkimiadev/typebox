import { TypeGuard } from '@alkdev/typebox'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../assert/index'

describe('type/normalize/Record', () => {
  it('Normalize 1', () => {
    const K = Type.Union([Type.Literal('A'), Type.Literal('B')])
    const T = Type.Record(K, Type.String())
    const R = TypeGuard.IsObject(T)
    Assert.IsTrue(R)
  })
})
