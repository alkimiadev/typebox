import { Expect } from './assert'
import { Type } from '@alkdev/typebox'

Expect(Type.RegExp(/foo/)).ToStatic<string>()
