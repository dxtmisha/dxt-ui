import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsProviderAbstract - Общий базовый провайдер (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsproviderabstract`,children:`Класс CmsProviderAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` — это `,c.jsx(t.strong,{children:`общий корневой абстрактный базовый класс`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, от которого наследуются `,c.jsx(t.code,{children:`CmsFileAbstract`}),` (файловые и медиа-провайдеры) и `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` (key-value провайдеры хранилища). Он объединяет нормализацию префикса, безопасное кодирование сегментов пути и формирование ключей, определение ошибок SDK `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NotFound`}),`, валидацию обязательной конфигурации, ленивую загрузку опциональных SDK и маршрутизацию ошибок через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция по префиксу и группам`}),` — нормализует `,c.jsx(t.code,{children:`options.prefix`}),` (удаляя лишние/крайние POSIX- и Windows-слэши, точечные сегменты `,c.jsx(t.code,{children:`'.'`}),` / `,c.jsx(t.code,{children:`'..'`}),` и NUL-байты) и формирует безопасные ключи без коллизий в формате `,c.jsx(t.code,{children:`<prefix>/g/<group>/<item>`}),` или `,c.jsx(t.code,{children:`<prefix>/root/<item>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единая обработка ошибок и 404 SDK`}),` — распознаёт стандартные форматы HTTP `,c.jsx(t.code,{children:`404`}),`, S3/R2 (`,c.jsx(t.code,{children:`NoSuchKey`}),`, `,c.jsx(t.code,{children:`$metadata.httpStatusCode`}),`) и GCS (`,c.jsx(t.code,{children:`NotFound`}),`, `,c.jsx(t.code,{children:`NotFoundError`}),`), а также маршрутизирует операционные ошибки через `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` с `,c.jsx(t.code,{children:`errorGroup`}),` наследника.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Валидация конфигурации и ленивая загрузка SDK`}),` — проверяет обязательные непустые строки через `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),` и динамически загружает опциональные облачные/Node SDK через `,c.jsx(t.code,{children:`loadSdk()`}),`, переводя отсутствие пакета в ошибку с кодом `,c.jsx(t.code,{children:`'config'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(t.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly errorGroup: string`}),` — имя группы ошибок `,c.jsx(t.code,{children:`ErrorCenter`}),`, задаваемое наследниками (`,c.jsx(t.code,{children:`CMS_FILE_ERROR_GROUP`}),` или `,c.jsx(t.code,{children:`CMS_STORAGE_ERROR_GROUP`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly prefix: string`}),` — нормализованный префикс ключей или папок для изоляции записей текущего экземпляра провайдера.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h4,{id:`new-cmsproviderabstract`,children:c.jsx(t.code,{children:`new CmsProviderAbstract`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует базовый провайдер и нормализует `,c.jsx(t.code,{children:`options.prefix`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsProviderBaseOptions = {}`}),` — необязательная базовая конфигурация провайдера.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` — экземпляр базового провайдера (вызывается через `,c.jsx(t.code,{children:`super(options)`}),` в классах-наследниках).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsProviderAbstract, type CmsProviderBaseOptions } from '@dxtmisha/cms-api'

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
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — проверяет, указывает ли ошибка SDK на отсутствие ресурса (`,c.jsx(t.code,{children:`404`}),`, `,c.jsx(t.code,{children:`NoSuchKey`}),`, `,c.jsx(t.code,{children:`NotFound`}),`, `,c.jsx(t.code,{children:`NotFoundError`}),` или `,c.jsx(t.code,{children:`$metadata.httpStatusCode === 404`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getBasePrefix(): string`}),` — возвращает нормализованный префикс с завершающим слэшем, если он задан, иначе пустую строку `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getRequiredConfigValue(value: unknown, message: string): string`}),` — валидирует обязательный непустой строковый параметр конфигурации или выбрасывает ошибку через `,c.jsx(t.code,{children:`ErrorCenterThrow.on()`}),` с кодом `,c.jsx(t.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildScopedKey(item: string, group?: string | null): string`}),` — формирует ключ в пространстве `,c.jsx(t.code,{children:`<basePrefix>g/<encodedGroup>/<item>`}),`, если `,c.jsx(t.code,{children:`group`}),` — непустая строка, иначе `,c.jsx(t.code,{children:`<basePrefix>root/<item>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected encodeSegment(segment: string): string`}),` — кодирует отдельный сегмент пути, дополнительно экранируя `,c.jsx(t.code,{children:`'.'`}),` (`,c.jsx(t.code,{children:`%2E`}),`) и `,c.jsx(t.code,{children:`'..'`}),` (`,c.jsx(t.code,{children:`%2E%2E`}),`) без коллизий с литеральным `,c.jsx(t.code,{children:`%2E`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected handleError(code: string, error: unknown): never`}),` — маршрутизирует операционные ошибки через `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` с группой `,c.jsx(t.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected handleSdkError(packageName: string, error: unknown): never`}),` — регистрирует неудачный импорт опционального пакета с кодом `,c.jsx(t.code,{children:`'config'`}),`. Подключается через `,c.jsx(t.code,{children:`.catch()`}),` прямо к `,c.jsx(t.code,{children:`import()`}),`, чтобы сборщики могли собрать проект без этого пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected loadSdk<TModule>(importer: () => Promise<TModule>, packageName: string): Promise<TModule>`}),` — лениво импортирует опциональный SDK или встроенный модуль Node.js и оборачивает ошибки отсутствия пакета в код `,c.jsx(t.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected normalizePrefix(prefix?: unknown): string`}),` — очищает необязательный префикс от крайних/лишних POSIX- и Windows-слэшей, пробелов, точечных сегментов (`,c.jsx(t.code,{children:`'.'`}),`, `,c.jsx(t.code,{children:`'..'`}),`) и сегментов с NUL-байтами.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`статические-проверки`,children:`Статические проверки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isProvider<TProvider>(value: unknown): value is TProvider`}),` — Проверяет, реализует ли значение контракт провайдера с методом `,c.jsx(t.code,{children:`toInitOptions()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsproviderbaseoptions`,children:`CmsProviderBaseOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — необязательный префикс ключей или папок для изоляции записей в общих бакетах, пространствах имён или директориях.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` — общая нормализация префикса, структура ключей, кодирование сегментов, определение 404 SDK, валидация конфигурации, ленивый загрузчик SDK и интеграция с `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAbstract`}),` — абстрактный базовый класс для файловых провайдеров (`,c.jsx(t.code,{children:`CmsFileLocal`}),`, `,c.jsx(t.code,{children:`CmsFileAmazon`}),`, `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(t.code,{children:`CmsFileGoogle`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageAbstract`}),` — абстрактный базовый класс для key-value провайдеров хранилища (`,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(t.code,{children:`CmsStorageLocal`}),`).`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};