import { ErrorCenterThrow } from '@dxtmisha/functional-basic'

/**
 * Reports a failed provider SDK import and throws `ErrorCenterError` with installation guidance.
 *
 * Регистрирует неудачный импорт SDK провайдера и выбрасывает `ErrorCenterError` с подсказкой по установке.
 * @param packageName name of the SDK package that failed to load / имя пакета SDK, который не удалось загрузить
 * @param error original import error / исходная ошибка импорта
 * @returns never returns / никогда не возвращает значение
 * @throws {ErrorCenterError} always; an incoming `ErrorCenterError` is re-thrown unchanged / всегда; входящий `ErrorCenterError` выбрасывается повторно без изменений
 */
export function throwAiProviderImportError(
  packageName: string,
  error: unknown
): never {
  return ErrorCenterThrow.handle(
    {
      group: 'ai-providers',
      code: 'sdkUnavailable',
      message: `Failed to load "${packageName}". Make sure it is installed: npm install ${packageName}`,
      details: error
    },
    error
  )
}
