import { Expect } from './assert'
import { Type } from '@alkdev/typebox'

Expect(Type.Symbol()).ToStatic<symbol>()
