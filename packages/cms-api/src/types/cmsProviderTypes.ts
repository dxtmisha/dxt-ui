/**
 * Shared base configuration options for external CMS storage and file providers /
 * Общие базовые параметры конфигурации для внешних провайдеров хранилища и файлов CMS
 */
export interface CmsProviderBaseOptions {
  /** Optional key or folder prefix isolating entries in shared buckets, namespaces, or directories / Необязательный префикс ключей или папок для изоляции записей в общих бакетах, пространствах имён или директориях */
  prefix?: string
}
