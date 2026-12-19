import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsFileAbstract - Базовый провайдер файлов (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsfileabstract`,children:`Класс CmsFileAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsFileAbstract`}),` наследуется от `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` и является `,c.jsx(n.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, реализующим интерфейс `,c.jsx(n.code,{children:`CmsFileProvider`}),` для адаптеров файлового и медиа-хранилища (`,c.jsx(n.code,{children:`CmsFileLocal`}),`, `,c.jsx(n.code,{children:`CmsFileAmazon`}),`, `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(n.code,{children:`CmsFileGoogle`}),`). Он наследует нормализацию префикса, построение ключей с группами, кодирование сегментов, определение 404 SDK, проверку конфигурации, ленивую загрузку SDK и маршрутизацию `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` от `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`, добавляя нормализацию `,c.jsx(n.code,{children:`CmsFileValue`}),` (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),`, data URL стандарта RFC 2397, строки, объекты-дескрипторы), генерацию уникальных ключей, строгую изоляцию `,c.jsx(n.code,{children:`prefix`}),` и формирование `,c.jsx(n.code,{children:`publicUrl`}),` в группе `,c.jsx(n.code,{children:`CMS_FILE_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Единый контракт `,c.jsx(n.code,{children:`CmsFileProvider`})]}),` — реализует `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`remove`}),` и `,c.jsx(n.code,{children:`toInitOptions()`}),`, привязывая обработчики в конструкторе для прямой передачи в `,c.jsx(n.code,{children:`CmsFile.init()`}),` или `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Универсальная нормализация бинарных данных`}),` — преобразует `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, срезы `,c.jsx(n.code,{children:`ArrayBufferView`}),`, data URL стандарта RFC 2397 (Base64, MIME-параметры, UTF-8), строки, объекты-дескрипторы и JSON-объекты в `,c.jsx(n.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Строгая изоляция префикса и `,c.jsx(n.code,{children:`publicUrl`})]}),` — разделяет файлы по `,c.jsx(n.code,{children:`prefix`}),` и `,c.jsx(n.code,{children:`group`}),` (`,c.jsx(n.code,{children:`g/<group>/<timestamp>-<uuid>.<ext>`}),` или `,c.jsx(n.code,{children:`root/<timestamp>-<uuid>.<ext>`}),`), блокирует ключи чужих префиксов и POSIX/Windows path traversal в `,c.jsx(n.code,{children:`get()`}),`/`,c.jsx(n.code,{children:`remove()`}),`, сохраняет внешние URL в `,c.jsx(n.code,{children:`get()`}),` и игнорирует их в `,c.jsx(n.code,{children:`remove()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная обработка ошибок`}),` — проверяет обязательные настройки через `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`, загружает опциональные SDK через `,c.jsx(n.code,{children:`loadSdk()`}),` и маршрутизирует сбои через `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(n.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly errorGroup: string`}),` — имя группы ошибок `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`CMS_FILE_ERROR_GROUP`}),` / `,c.jsx(n.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly publicUrl: string`}),` — нормализованный необязательный публичный базовый URL без завершающих слэшей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected fileSequence: number`}),` — монотонный счётчик экземпляра, гарантирующий уникальность имён при отсутствии `,c.jsx(n.code,{children:`crypto.randomUUID`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h4,{id:`new-cmsfileabstract`,children:c.jsx(n.code,{children:`new CmsFileAbstract`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует базовый файловый провайдер, нормализует `,c.jsx(n.code,{children:`options.prefix`}),` и `,c.jsx(n.code,{children:`options.publicUrl`}),` и привязывает `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`add`}),` и `,c.jsx(n.code,{children:`remove`}),` к контексту экземпляра.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileBaseOptions = {}`}),` — необязательная базовая конфигурация файлового хранилища.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsFileAbstract`}),` — экземпляр базового файлового провайдера (вызывается через `,c.jsx(n.code,{children:`super(options)`}),` в наследниках).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileAbstract, type CmsFileBaseOptions } from '@dxtmisha/cms-api'

export class CustomFileProvider extends CmsFileAbstract {
  constructor(options: CmsFileBaseOptions = {}) {
    super(options)
  }

  protected async writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void> {}
  protected async deleteFileRaw(fileKey: string): Promise<void> {}
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичный-интерфейс`,children:`Публичный интерфейс`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Преобразует ключ сохранённого файла, совпадающий `,c.jsx(n.code,{children:`publicUrl`}),` или имя файла в пределах группы в публичный URL (при заданном `,c.jsx(n.code,{children:`publicUrl`}),`) или нормализованный ключ хранилища. Внешние HTTP(S) URL возвращаются без изменений; для пустых, некорректных, небезопасных или выходящих за `,c.jsx(n.code,{children:`prefix`}),` ссылок возвращается `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — идентификатор файла, ключ хранилища или URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — итоговый публичный URL/ключ или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const avatarUrl = await fileProvider.get(storedKey, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsxs(n.p,{children:[`Нормализует любое поддерживаемое значение `,c.jsx(n.code,{children:`CmsFileValue`}),` и загружает его в целевое хранилище, возвращая безопасный ключ сохранённого файла. Возвращает `,c.jsx(n.code,{children:`undefined`}),`, если `,c.jsx(n.code,{children:`file`}),` равен `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` или `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: CmsFileValue | null`}),` — бинарные данные файла (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),`, строка/data URL или объект-дескриптор).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — ключ сохранённого файла или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const storedKey = await fileProvider.add(avatarFile, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsxs(n.p,{children:[`Удаляет сохранённый файл по его ключу, совпадающему `,c.jsx(n.code,{children:`publicUrl`}),` или имени файла в пределах группы. Возвращает `,c.jsx(n.code,{children:`false`}),` без выброса ошибки для пустых, некорректных, чужих (вне `,c.jsx(n.code,{children:`prefix`}),`), небезопасных или сторонних внешних URL.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — идентификатор файла, ключ хранилища или публичный URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа файла (например, `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если удаление выполнено, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await fileProvider.remove(storedKey, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`toinitoptions`,children:c.jsx(n.code,{children:`toInitOptions`})}),`
`,c.jsxs(n.p,{children:[`Возвращает привязанные обработчики `,c.jsx(n.code,{children:`{ add, remove, get }`}),`, совместимые с `,c.jsx(n.code,{children:`CmsFile.init()`}),` и `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Required<CmsFileInitOptions>`}),` — объект с привязанными обработчиками файлового хранилища.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCms } from '@dxtmisha/cms-api'

const file = new CmsFileLocal({ directory: './public/uploads', prefix: 'media', publicUrl: '/uploads' })

await initCms({
  file: file.toInitOptions()
})
`})}),`
`,c.jsx(n.h3,{id:`защищённые-абстрактные-методы-бэкенда`,children:`Защищённые абстрактные методы бэкенда`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract deleteFileRaw(fileKey: string): Promise<void>`}),` — удаляет файл по полному ключу (без ошибки при отсутствии).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — загружает бинарные данные файла с MIME-типом `,c.jsx(n.code,{children:`contentType`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildFileKey(group: string | undefined, extension: string): string`}),` — формирует уникальный безопасный ключ хранилища (`,c.jsx(n.code,{children:`<prefix>/g/<group>/<ts>-<uuid><ext>`}),` или `,c.jsx(n.code,{children:`<prefix>/root/<ts>-<uuid><ext>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected decodeBase64(encoded: string): Uint8Array`}),` — изоморфно декодирует Base64-строку в байты через `,c.jsx(n.code,{children:`globalThis.atob`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected extractExtension(fileName?: unknown, contentType?: unknown): string`}),` — извлекает безопасное расширение в нижнем регистре (с точкой) из имени файла или MIME-типа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected normalizeFilePayload(file: CmsFileValue): Promise<CmsFilePayload>`}),` — нормализует любое поддерживаемое значение `,c.jsx(n.code,{children:`CmsFileValue`}),` в `,c.jsx(n.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected normalizePublicUrl(publicUrl?: unknown): string`}),` — удаляет пробелы и завершающие слэши у необязательного публичного базового URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected parseDataUrl(value: string): CmsFilePayload | undefined`}),` — разбирает `,c.jsx(n.code,{children:`data:`}),` URL стандарта RFC 2397 (с поддержкой MIME-параметров и `,c.jsx(n.code,{children:`;base64`}),`) в нормализованные бинарные данные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveFileKey(rawFile: string, group?: string | null): string | undefined`}),` — проверяет и преобразует ключ файла или `,c.jsx(n.code,{children:`publicUrl`}),`, обеспечивая изоляцию `,c.jsx(n.code,{children:`prefix`}),` и защиту от path traversal/NUL-байтов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveUrl(fileKey: string): Promise<string> | string`}),` — преобразует ключ сохранённого файла в публичный URL (можно переопределить в наследниках для генерации подписанных URL).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsfilebaseoptions`,children:`CmsFileBaseOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — необязательный префикс пути для изоляции файлов в общих бакетах или папках.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — необязательный публичный базовый URL для формирования ссылок на файлы в `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfilepayload`,children:`CmsFilePayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bytes: Uint8Array`}),` — бинарное содержимое файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contentType: string`}),` — определённый MIME-тип содержимого.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — безопасное расширение в нижнем регистре с точкой (например, `,c.jsx(n.code,{children:`.png`}),`) или `,c.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfileprovider`,children:`CmsFileProvider`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`Required<CmsFileInitOptions>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — возвращает привязанные обработчики файлового хранилища.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` — общая нормализация префикса, структура ключей, кодирование сегментов, определение 404 SDK, валидация конфигурации, загрузчик SDK и интеграция с `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAbstract`}),` — нормализация бинарных данных, генерация уникальных ключей, контроль границ `,c.jsx(n.code,{children:`prefix`}),`, разрешение `,c.jsx(n.code,{children:`publicUrl`}),` и контракт `,c.jsx(n.code,{children:`CmsFileProvider`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileLocal`}),` — адаптер локальной файловой системы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAmazon`}),` — адаптер Amazon S3.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` — адаптер Cloudflare R2.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileGoogle`}),` — адаптер Google Cloud Storage.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};