import { Type } from '@alkdev/typebox'
import { ValueErrorType } from '@alkdev/typebox/errors'
import { Resolve } from './resolve'
import { Assert } from '../../assert'

describe('errors/type/Undefined', () => {
  const T = Type.Undefined()
  it('Should pass 0', () => {
    const R = Resolve(T, undefined)
    Assert.IsEqual(R.length, 0)
  })
  it('Should pass 1', () => {
    const R = Resolve(T, 0)
    Assert.IsEqual(R.length, 1)
    Assert.IsEqual(R[0].type, ValueErrorType.Undefined)
  })
})
