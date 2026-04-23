import { KindGuard } from '@alkdev/typebox'
import { Type } from '@alkdev/typebox'
import { Assert } from '../../../assert/index'

describe('guard/kind/TNot', () => {
  it('Should guard for TNot', () => {
    const R = KindGuard.IsNot(Type.Not(Type.String()))
    Assert.IsTrue(R)
  })
})
