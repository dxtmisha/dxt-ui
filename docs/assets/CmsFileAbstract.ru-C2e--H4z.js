import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsFileAbstract - Базовый провайдер файлов (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsfileabstract`,children:`Класс CmsFileAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsFileAbstract`}),` наследуется от `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` и является `,c.jsx(t.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, реализующим интерфейс `,c.jsx(t.code,{children:`CmsFileProvider`}),` для адаптеров файлового и медиа-хранилища (`,c.jsx(t.code,{children:`CmsFileLocal`}),`, `,c.jsx(t.code,{children:`CmsFileAmazon`}),`, `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(t.code,{children:`CmsFileGoogle`}),`). Он наследует нормализацию префикса, построение ключей с группами, кодирование сегментов, определение 404 SDK, проверку конфигурации, ленивую загрузку SDK и маршрутизацию `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` от `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`, добавляя нормализацию `,c.jsx(t.code,{children:`CmsFileValue`}),` (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),`, data URL стандарта RFC 2397, строки, объекты-дескрипторы), генерацию уникальных ключей, строгую изоляцию `,c.jsx(t.code,{children:`prefix`}),` и формирование `,c.jsx(t.code,{children:`publicUrl`}),` в группе `,c.jsx(t.code,{children:`CMS_FILE_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Единый контракт `,c.jsx(t.code,{children:`CmsFileProvider`})]}),` — реализует `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`remove`}),` и `,c.jsx(t.code,{children:`toInitOptions()`}),`, привязывая обработчики в конструкторе для прямой передачи в `,c.jsx(t.code,{children:`CmsFile.init()`}),` или `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Универсальная нормализация бинарных данных`}),` — преобразует `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, срезы `,c.jsx(t.code,{children:`ArrayBufferView`}),`, data URL стандарта RFC 2397 (Base64, MIME-параметры, UTF-8), строки, объекты-дескрипторы и JSON-объекты в `,c.jsx(t.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Строгая изоляция префикса и `,c.jsx(t.code,{children:`publicUrl`})]}),` — разделяет файлы по `,c.jsx(t.code,{children:`prefix`}),` и `,c.jsx(t.code,{children:`group`}),` (`,c.jsx(t.code,{children:`g/<group>/<timestamp>-<uuid>.<ext>`}),` или `,c.jsx(t.code,{children:`root/<timestamp>-<uuid>.<ext>`}),`), блокирует ключи чужих префиксов и POSIX/Windows path traversal в `,c.jsx(t.code,{children:`get()`}),`/`,c.jsx(t.code,{children:`remove()`}),`, сохраняет внешние URL в `,c.jsx(t.code,{children:`get()`}),` и игнорирует их в `,c.jsx(t.code,{children:`remove()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная обработка ошибок`}),` — проверяет обязательные настройки через `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`, загружает опциональные SDK через `,c.jsx(t.code,{children:`loadSdk()`}),` и маршрутизирует сбои через `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(t.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly errorGroup: string`}),` — имя группы ошибок `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`CMS_FILE_ERROR_GROUP`}),` / `,c.jsx(t.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly publicUrl: string`}),` — нормализованный необязательный публичный базовый URL без завершающих слэшей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected fileSequence: number`}),` — монотонный счётчик экземпляра, гарантирующий уникальность имён при отсутствии `,c.jsx(t.code,{children:`crypto.randomUUID`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h4,{id:`new-cmsfileabstract`,children:c.jsx(t.code,{children:`new CmsFileAbstract`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует базовый файловый провайдер, нормализует `,c.jsx(t.code,{children:`options.prefix`}),` и `,c.jsx(t.code,{children:`options.publicUrl`}),` и привязывает `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`add`}),` и `,c.jsx(t.code,{children:`remove`}),` к контексту экземпляра.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileBaseOptions = {}`}),` — необязательная базовая конфигурация файлового хранилища.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsFileAbstract`}),` — экземпляр базового файлового провайдера (вызывается через `,c.jsx(t.code,{children:`super(options)`}),` в наследниках).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileAbstract, type CmsFileBaseOptions } from '@dxtmisha/cms-api'

export class CustomFileProvider extends CmsFileAbstract {
  constructor(options: CmsFileBaseOptions = {}) {
    super(options)
  }

  protected async writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void> {}
  protected async deleteFileRaw(fileKey: string): Promise<void> {}
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичный-интерфейс`,children:`Публичный интерфейс`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Преобразует ключ сохранённого файла, совпадающий `,c.jsx(t.code,{children:`publicUrl`}),` или имя файла в пределах группы в публичный URL (при заданном `,c.jsx(t.code,{children:`publicUrl`}),`) или нормализованный ключ хранилища. Внешние HTTP(S) URL возвращаются без изменений; для пустых, некорректных, небезопасных или выходящих за `,c.jsx(t.code,{children:`prefix`}),` ссылок возвращается `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — идентификатор файла, ключ хранилища или URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — итоговый публичный URL/ключ или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const avatarUrl = await fileProvider.get(storedKey, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsxs(t.p,{children:[`Нормализует любое поддерживаемое значение `,c.jsx(t.code,{children:`CmsFileValue`}),` и загружает его в целевое хранилище, возвращая безопасный ключ сохранённого файла. Возвращает `,c.jsx(t.code,{children:`undefined`}),`, если `,c.jsx(t.code,{children:`file`}),` равен `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` или `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: CmsFileValue | null`}),` — бинарные данные файла (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),`, строка/data URL или объект-дескриптор).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — ключ сохранённого файла или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const storedKey = await fileProvider.add(avatarFile, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsxs(t.p,{children:[`Удаляет сохранённый файл по его ключу, совпадающему `,c.jsx(t.code,{children:`publicUrl`}),` или имени файла в пределах группы. Возвращает `,c.jsx(t.code,{children:`false`}),` без выброса ошибки для пустых, некорректных, чужих (вне `,c.jsx(t.code,{children:`prefix`}),`), небезопасных или сторонних внешних URL.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — идентификатор файла, ключ хранилища или публичный URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если удаление выполнено, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await fileProvider.remove(storedKey, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`toinitoptions`,children:c.jsx(t.code,{children:`toInitOptions`})}),`
`,c.jsxs(t.p,{children:[`Возвращает привязанные обработчики `,c.jsx(t.code,{children:`{ add, remove, get }`}),`, совместимые с `,c.jsx(t.code,{children:`CmsFile.init()`}),` и `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Required<CmsFileInitOptions>`}),` — объект с привязанными обработчиками файлового хранилища.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCmsApi } from '@dxtmisha/cms-api'

const file = new CmsFileLocal({ directory: './public/uploads', prefix: 'media', publicUrl: '/uploads' })

await initCmsApi({
  file: file.toInitOptions()
})
`})}),`
`,c.jsx(t.h3,{id:`защищённые-абстрактные-методы-бэкенда`,children:`Защищённые абстрактные методы бэкенда`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract deleteFileRaw(fileKey: string): Promise<void>`}),` — удаляет файл по полному ключу (без ошибки при отсутствии).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — загружает бинарные данные файла с MIME-типом `,c.jsx(t.code,{children:`contentType`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildFileKey(group: string | undefined, extension: string): string`}),` — формирует уникальный безопасный ключ хранилища (`,c.jsx(t.code,{children:`<prefix>/g/<group>/<ts>-<uuid><ext>`}),` или `,c.jsx(t.code,{children:`<prefix>/root/<ts>-<uuid><ext>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected decodeBase64(encoded: string): Uint8Array`}),` — изоморфно декодирует Base64-строку в байты через `,c.jsx(t.code,{children:`globalThis.atob`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected extractExtension(fileName?: unknown, contentType?: unknown): string`}),` — извлекает безопасное расширение в нижнем регистре (с точкой) из имени файла или MIME-типа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected normalizeFilePayload(file: CmsFileValue): Promise<CmsFilePayload>`}),` — нормализует любое поддерживаемое значение `,c.jsx(t.code,{children:`CmsFileValue`}),` в `,c.jsx(t.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected normalizePublicUrl(publicUrl?: unknown): string`}),` — удаляет пробелы и завершающие слэши у необязательного публичного базового URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected parseDataUrl(value: string): CmsFilePayload | undefined`}),` — разбирает `,c.jsx(t.code,{children:`data:`}),` URL стандарта RFC 2397 (с поддержкой MIME-параметров и `,c.jsx(t.code,{children:`;base64`}),`) в нормализованные бинарные данные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveFileKey(rawFile: string, group?: string | null): string | undefined`}),` — проверяет и преобразует ключ файла или `,c.jsx(t.code,{children:`publicUrl`}),`, обеспечивая изоляцию `,c.jsx(t.code,{children:`prefix`}),` и защиту от path traversal/NUL-байтов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveUrl(fileKey: string): Promise<string> | string`}),` — преобразует ключ сохранённого файла в публичный URL (можно переопределить в наследниках для генерации подписанных URL).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsfilebaseoptions`,children:`CmsFileBaseOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — необязательный префикс пути для изоляции файлов в общих бакетах или папках.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — необязательный публичный базовый URL для формирования ссылок на файлы в `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfilepayload`,children:`CmsFilePayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bytes: Uint8Array`}),` — бинарное содержимое файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contentType: string`}),` — определённый MIME-тип содержимого.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — безопасное расширение в нижнем регистре с точкой (например, `,c.jsx(t.code,{children:`.png`}),`) или `,c.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfileprovider`,children:`CmsFileProvider`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`Required<CmsFileInitOptions>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — возвращает привязанные обработчики файлового хранилища.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` — общая нормализация префикса, структура ключей, кодирование сегментов, определение 404 SDK, валидация конфигурации, загрузчик SDK и интеграция с `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAbstract`}),` — нормализация бинарных данных, генерация уникальных ключей, контроль границ `,c.jsx(t.code,{children:`prefix`}),`, разрешение `,c.jsx(t.code,{children:`publicUrl`}),` и контракт `,c.jsx(t.code,{children:`CmsFileProvider`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileLocal`}),` — адаптер локальной файловой системы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAmazon`}),` — адаптер Amazon S3.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` — адаптер Cloudflare R2.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileGoogle`}),` — адаптер Google Cloud Storage.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};