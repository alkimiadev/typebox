import { Expect } from './assert'
import { Type } from '@alkdev/typebox'

Expect(Type.AsyncIterator(Type.String())).ToStatic<AsyncIterableIterator<string>>()
