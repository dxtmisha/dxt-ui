/** Supported file input value for CmsFile operations / Поддерживаемый тип входных данных файла для операций CmsFile */
export type CmsFileValue = Blob | File | ArrayBuffer | ArrayBufferView | string | Record<string, unknown>

/** Callback signature for adding or uploading a file / Сигнатура пользовательской функции добавления или загрузки файла */
export type CmsFileAddListener = (
  file: CmsFileValue,
  group?: string
) => Promise<string | null | undefined> | string | null | undefined

/** Callback signature for getting a file URL or path / Сигнатура пользовательской функции получения ссылки или пути к файлу */
export type CmsFileGetListener = (
  file: unknown,
  group?: string
) => Promise<string | null | undefined> | string | null | undefined

/** Callback signature for removing a file / Сигнатура пользовательской функции удаления файла */
export type CmsFileRemoveListener = (
  file: unknown,
  group?: string
) => Promise<boolean | null | void> | boolean | null | void
