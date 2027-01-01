import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsProviderAbstract - Общий базовый провайдер (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsproviderabstract`,children:`Класс CmsProviderAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` — это `,c.jsx(n.strong,{children:`общий корневой абстрактный базовый класс`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, от которого наследуются `,c.jsx(n.code,{children:`CmsFileAbstract`}),` (файловые и медиа-провайдеры) и `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` (key-value провайдеры хранилища). Он объединяет нормализацию префикса, безопасное кодирование сегментов пути и формирование ключей, определение ошибок SDK `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NotFound`}),`, валидацию обязательной конфигурации, ленивую загрузку опциональных SDK и маршрутизацию ошибок через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция по префиксу и группам`}),` — нормализует `,c.jsx(n.code,{children:`options.prefix`}),` (удаляя лишние/крайние POSIX- и Windows-слэши, точечные сегменты `,c.jsx(n.code,{children:`'.'`}),` / `,c.jsx(n.code,{children:`'..'`}),` и NUL-байты) и формирует безопасные ключи без коллизий в формате `,c.jsx(n.code,{children:`<prefix>/g/<group>/<item>`}),` или `,c.jsx(n.code,{children:`<prefix>/root/<item>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единая обработка ошибок и 404 SDK`}),` — распознаёт стандартные форматы HTTP `,c.jsx(n.code,{children:`404`}),`, S3/R2 (`,c.jsx(n.code,{children:`NoSuchKey`}),`, `,c.jsx(n.code,{children:`$metadata.httpStatusCode`}),`) и GCS (`,c.jsx(n.code,{children:`NotFound`}),`, `,c.jsx(n.code,{children:`NotFoundError`}),`), а также маршрутизирует операционные ошибки через `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` с `,c.jsx(n.code,{children:`errorGroup`}),` наследника.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Валидация конфигурации и ленивая загрузка SDK`}),` — проверяет обязательные непустые строки через `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),` и динамически загружает опциональные облачные/Node SDK через `,c.jsx(n.code,{children:`loadSdk()`}),`, переводя отсутствие пакета в ошибку с кодом `,c.jsx(n.code,{children:`'config'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(n.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly errorGroup: string`}),` — имя группы ошибок `,c.jsx(n.code,{children:`ErrorCenter`}),`, задаваемое наследниками (`,c.jsx(n.code,{children:`CMS_FILE_ERROR_GROUP`}),` или `,c.jsx(n.code,{children:`CMS_STORAGE_ERROR_GROUP`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly prefix: string`}),` — нормализованный префикс ключей или папок для изоляции записей текущего экземпляра провайдера.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h4,{id:`new-cmsproviderabstract`,children:c.jsx(n.code,{children:`new CmsProviderAbstract`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует базовый провайдер и нормализует `,c.jsx(n.code,{children:`options.prefix`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsProviderBaseOptions = {}`}),` — необязательная базовая конфигурация провайдера.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` — экземпляр базового провайдера (вызывается через `,c.jsx(n.code,{children:`super(options)`}),` в классах-наследниках).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsProviderAbstract, type CmsProviderBaseOptions } from '@dxtmisha/cms-api'

export class CustomProvider extends CmsProviderAbstract {
  protected readonly errorGroup = 'cms-custom'

  constructor(options: CmsProviderBaseOptions = {}) {
    super(options)
  }

  buildKey(name: string, group?: string): string {
    return this.buildScopedKey(this.encodeSegment(name), group)
  }
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — проверяет, указывает ли ошибка SDK на отсутствие ресурса (`,c.jsx(n.code,{children:`404`}),`, `,c.jsx(n.code,{children:`NoSuchKey`}),`, `,c.jsx(n.code,{children:`NotFound`}),`, `,c.jsx(n.code,{children:`NotFoundError`}),` или `,c.jsx(n.code,{children:`$metadata.httpStatusCode === 404`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getBasePrefix(): string`}),` — возвращает нормализованный префикс с завершающим слэшем, если он задан, иначе пустую строку `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getRequiredConfigValue(value: unknown, message: string): string`}),` — валидирует обязательный непустой строковый параметр конфигурации или выбрасывает ошибку через `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),` с кодом `,c.jsx(n.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildScopedKey(item: string, group?: string | null): string`}),` — формирует ключ в пространстве `,c.jsx(n.code,{children:`<basePrefix>g/<encodedGroup>/<item>`}),`, если `,c.jsx(n.code,{children:`group`}),` — непустая строка, иначе `,c.jsx(n.code,{children:`<basePrefix>root/<item>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected encodeSegment(segment: string): string`}),` — кодирует отдельный сегмент пути, дополнительно экранируя `,c.jsx(n.code,{children:`'.'`}),` (`,c.jsx(n.code,{children:`%2E`}),`) и `,c.jsx(n.code,{children:`'..'`}),` (`,c.jsx(n.code,{children:`%2E%2E`}),`) без коллизий с литеральным `,c.jsx(n.code,{children:`%2E`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected handleError(code: string, error: unknown): never`}),` — маршрутизирует операционные ошибки через `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` с группой `,c.jsx(n.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected handleSdkError(packageName: string, error: unknown): never`}),` — регистрирует неудачный импорт опционального пакета с кодом `,c.jsx(n.code,{children:`'config'`}),`. Подключается через `,c.jsx(n.code,{children:`.catch()`}),` прямо к `,c.jsx(n.code,{children:`import()`}),`, чтобы сборщики могли собрать проект без этого пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected loadSdk<TModule>(importer: () => Promise<TModule>, packageName: string): Promise<TModule>`}),` — лениво импортирует опциональный SDK или встроенный модуль Node.js и оборачивает ошибки отсутствия пакета в код `,c.jsx(n.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected normalizePrefix(prefix?: unknown): string`}),` — очищает необязательный префикс от крайних/лишних POSIX- и Windows-слэшей, пробелов, точечных сегментов (`,c.jsx(n.code,{children:`'.'`}),`, `,c.jsx(n.code,{children:`'..'`}),`) и сегментов с NUL-байтами.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`статические-проверки`,children:`Статические проверки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isProvider<TProvider>(value: unknown): value is TProvider`}),` — Проверяет, реализует ли значение контракт провайдера с методом `,c.jsx(n.code,{children:`toInitOptions()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsproviderbaseoptions`,children:`CmsProviderBaseOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — необязательный префикс ключей или папок для изоляции записей в общих бакетах, пространствах имён или директориях.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` — общая нормализация префикса, структура ключей, кодирование сегментов, определение 404 SDK, валидация конфигурации, ленивый загрузчик SDK и интеграция с `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAbstract`}),` — абстрактный базовый класс для файловых провайдеров (`,c.jsx(n.code,{children:`CmsFileLocal`}),`, `,c.jsx(n.code,{children:`CmsFileAmazon`}),`, `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(n.code,{children:`CmsFileGoogle`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageAbstract`}),` — абстрактный базовый класс для key-value провайдеров хранилища (`,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(n.code,{children:`CmsStorageLocal`}),`).`]}),`
`]}),`
`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};