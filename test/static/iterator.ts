import { Expect } from './assert'
import { Type } from '@alkdev/typebox'

Expect(Type.Iterator(Type.String())).ToStatic<IterableIterator<string>>()
