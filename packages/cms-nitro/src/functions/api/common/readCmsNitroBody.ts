import {
  readBody,
  type H3Event
} from 'nitro/h3'
import { isObjectNotArray } from '@dxtmisha/functional-basic'

/**
 * Safely reads and normalizes an optional JSON/object request body from an H3 event.
 *
 * Безопасно читает и нормализует необязательное тело запроса из события H3.
 * @param event H3 request event / Событие запроса H3
 * @returns Plain object body or empty object / Объект тела запроса или пустой объект
 */
export async function readCmsNitroBody<T extends object = Record<string, unknown>>(
  event: H3Event
): Promise<Partial<T>> {
  try {
    const rawBody = await readBody(event)

    return isObjectNotArray(rawBody) ? (rawBody as Partial<T>) : {}
  } catch {
    return {}
  }
}
