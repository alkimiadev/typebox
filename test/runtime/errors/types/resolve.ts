import { Errors } from '@alkdev/typebox/errors'
import { TSchema } from '@alkdev/typebox'

/** Resolves errors */
export function Resolve<T extends TSchema>(schema: T, value: unknown) {
  return [...Errors(schema, value)]
}
