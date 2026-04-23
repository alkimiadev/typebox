import { Expect } from './assert'
import { Type } from '@alkdev/typebox'

Expect(Type.Unknown()).ToStatic<unknown>()
