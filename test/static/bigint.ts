import { Expect } from './assert'
import { Type } from '@alkdev/typebox'

Expect(Type.BigInt()).ToStatic<bigint>()
