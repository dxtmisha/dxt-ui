// export:none

import { isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import { PropertiesConfig } from '@dxtmisha/config'
import { Ai } from '../classes/Ai'
import type { AiBaseConfigOptions } from '../types/aiTypes'

/**
 * Initializes an `Ai` client instance from `design.config.json` via `PropertiesConfig` (`@dxtmisha/config`).
 * Reads `aiType`, `aiKey`, `aiModel`, and `aiConfig` without registering providers in `AiProviders`
 * (callers register required providers beforehand via `AiProviders.add()`).
 *
 * Инициализирует экземпляр клиента `Ai` из конфигурации `design.config.json` через `PropertiesConfig` (`@dxtmisha/config`).
 * Считывает `aiType`, `aiKey`, `aiModel` и `aiConfig` без автоматической регистрации провайдеров в `AiProviders`
 * (необходимые провайдеры регистрируются вызывающим кодом через `AiProviders.add()`).
 * @returns initialized `Ai` client instance / инициализированный экземпляр клиента `Ai`
 */
export function createAiByConfig(): Ai {
  const rawProvider = PropertiesConfig.getAiType()
  const rawKey = PropertiesConfig.getAiKey()
  const rawModel = PropertiesConfig.getAiModel()
  const aiConfig = PropertiesConfig.getAiConfig()

  const provider = isString(rawProvider) ? rawProvider.trim() : ''
  const key = isString(rawKey) ? rawKey.trim() : ''
  const model = isString(rawModel) ? rawModel.trim() : ''

  const resolvedOptions: AiBaseConfigOptions = {
    ...(provider ? { provider } : {}),
    ...(key ? { key } : {}),
    ...(model ? { model } : {}),
    ...(isObjectNotArray(aiConfig) && Object.keys(aiConfig).length > 0 ? { options: aiConfig } : {})
  }

  return new Ai(resolvedOptions)
}
