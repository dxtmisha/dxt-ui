import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsStorageAbstract - Базовый провайдер хранилища (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsstorageabstract`,children:`Класс CmsStorageAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` наследуется от `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` и является `,c.jsx(t.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, реализующим интерфейс `,c.jsx(t.code,{children:`CmsStorageProvider`}),` для адаптеров внешнего key-value хранилища (`,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(t.code,{children:`CmsStorageLocal`}),`). Он наследует нормализацию префикса, построение ключей с группами, кодирование сегментов, определение 404 SDK, проверку конфигурации, ленивую загрузку SDK и маршрутизацию `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` от `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`, добавляя JSON-сериализацию с поддержкой TTL и ленивое удаление просроченных записей в группе `,c.jsx(t.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Единый контракт `,c.jsx(t.code,{children:`CmsStorageProvider`})]}),` — реализует `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),`, `,c.jsx(t.code,{children:`clear`}),` и `,c.jsx(t.code,{children:`toInitOptions()`}),`, привязывая все публичные обработчики к контексту экземпляра в конструкторе для прямой передачи экземпляра или его методов в `,c.jsx(t.code,{children:`CmsStorage.init()`}),` и `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция ключей и групп без коллизий и path traversal`}),` — разделяет общие (`,c.jsx(t.code,{children:`root/<key>.json`}),`) и групповые (`,c.jsx(t.code,{children:`g/<group>/<key>.json`}),`) записи через `,c.jsx(t.code,{children:`encodeSegment()`}),` (кодирует URI-символы и точечные сегменты `,c.jsx(t.code,{children:`'.'`}),` / `,c.jsx(t.code,{children:`'..'`}),`) и нормализованный `,c.jsx(t.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый формат JSON TTL`}),` — сохраняет `,c.jsx(t.code,{children:`{ value, expiresAt? }`}),` и лениво удаляет просроченные записи при чтении (`,c.jsx(t.code,{children:`get()`}),`), не прерывая чтение при сбое фоновой очистки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная обработка ошибок`}),` — проверяет обязательные настройки через `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`, оборачивает ошибки отсутствующих опциональных SDK через `,c.jsx(t.code,{children:`loadSdk()`}),` и маршрутизирует сбои сериализации и бэкенда через `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(t.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly errorGroup: string`}),` — имя группы ошибок `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` / `,c.jsx(t.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly prefix: string`}),` — `,c.jsxs(t.em,{children:[`(унаследовано от `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`)`]}),` нормализованный префикс ключей для изоляции записей текущего экземпляра провайдера (без крайних/повторяющихся POSIX- и Windows-слэшей, точечных сегментов и NUL-байтов).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h4,{id:`new-cmsstorageabstract`,children:c.jsx(t.code,{children:`new CmsStorageAbstract`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует базовый провайдер хранилища, нормализует `,c.jsx(t.code,{children:`options.prefix`}),` и привязывает `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),` и `,c.jsx(t.code,{children:`clear`}),` к контексту экземпляра.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsStorageBaseOptions = {}`}),` — необязательная базовая конфигурация хранилища.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` — экземпляр базового провайдера хранилища (вызывается через `,c.jsx(t.code,{children:`super(options)`}),` в классах-наследниках).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageAbstract, type CmsStorageBaseOptions } from '@dxtmisha/cms-api'

export class CustomStorageProvider extends CmsStorageAbstract {
  constructor(options: CmsStorageBaseOptions = {}) {
    super(options)
  }

  protected async readRaw(storageKey: string): Promise<string | undefined> {
    return undefined
  }

  protected async writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void> {}
  protected async deleteRaw(storageKey: string): Promise<void> {}
  protected async clearByPrefix(prefix: string): Promise<void> {}
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичный-интерфейс`,children:`Публичный интерфейс`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Читает и разбирает сохранённое значение по ключу и необязательной группе. Возвращает `,c.jsx(t.code,{children:`undefined`}),`, если ключ некорректен, запись отсутствует, повреждена или её срок действия истёк. Просроченные записи лениво удаляются из внешнего хранилища.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — ключ хранилища (нормализуется через `,c.jsx(t.code,{children:`CmsVerification.normalizeKey()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа хранилища (нормализуется через `,c.jsx(t.code,{children:`CmsVerification.normalizeGroup()`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — сохранённое значение или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const record = await storage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Сериализует JSON-совместимое значение с необязательным TTL в миллисекундах и записывает его во внешнее хранилище. Игнорирует пустые и нестроковые ключи, а ошибки сериализации и записи маршрутизирует через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` с кодом `,c.jsx(t.code,{children:`'write'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — JSON-сериализуемое значение для сохранения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ttlMs?: number | null`}),` — необязательное время жизни в миллисекундах (неположительные и неконечные значения сохраняются без срока действия).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа хранилища.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — завершается после записи значения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.set('login:admin', { attempts: 1 }, 60_000, 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsx(t.p,{children:`Удаляет сохранённую запись по ключу и необязательной логической группе из внешнего хранилища. Игнорирует пустые и нестроковые ключи.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа хранилища.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — завершается после удаления записи.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`clear`,children:c.jsx(t.code,{children:`clear`})}),`
`,c.jsxs(t.p,{children:[`Удаляет все записи указанной группы или все записи в пределах нормализованного `,c.jsx(t.code,{children:`prefix`}),` провайдера, если `,c.jsx(t.code,{children:`group`}),` не задан или пуст.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа для очистки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — завершается после очистки подходящих записей.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.clear('auth:rate-limit')
await storage.clear()
`})}),`
`,c.jsx(t.h4,{id:`toinitoptions`,children:c.jsx(t.code,{children:`toInitOptions`})}),`
`,c.jsxs(t.p,{children:[`Возвращает привязанные обработчики `,c.jsx(t.code,{children:`{ get, set, remove, clear }`}),`, совместимые с `,c.jsx(t.code,{children:`CmsStorage.init()`}),` и `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Required<CmsStorageInitOptions>`}),` — объект с привязанными обработчиками хранилища.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCmsApi } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({ directory: './.cms-storage', prefix: 'cms' })

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(t.h3,{id:`защищённые-абстрактные-методы-бэкенда`,children:`Защищённые абстрактные методы бэкенда`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract clearByPrefix(prefix: string): Promise<void>`}),` — удаляет все записи бэкенда, ключи которых начинаются с `,c.jsx(t.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract deleteRaw(storageKey: string): Promise<void>`}),` — удаляет сырую запись по полному сформированному ключу (без ошибки при отсутствии).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readRaw(storageKey: string): Promise<string | undefined>`}),` — читает сырую сериализованную UTF-8 строку записи по ключу, возвращая `,c.jsx(t.code,{children:`undefined`}),` при отсутствии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — записывает сериализованную UTF-8 JSON-строку записи с необязательным нормализованным `,c.jsx(t.code,{children:`ttlMs`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected parseEntry(raw: string): { expired: boolean, value: unknown }`}),` — безопасно разбирает сырую JSON-строку записи и проверяет конечное числовое поле `,c.jsx(t.code,{children:`expiresAt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected serializeEntry(value: unknown, ttlMs?: number): string`}),` — сериализует `,c.jsx(t.code,{children:`{ value, expiresAt? }`}),` в JSON-строку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected toGroupPrefix(group?: string | null): string`}),` — формирует префикс ключей бэкенда для `,c.jsx(t.code,{children:`clear(group)`}),` (возвращает `,c.jsx(t.code,{children:`basePrefix`}),`, если `,c.jsx(t.code,{children:`group`}),` не задан, равен `,c.jsx(t.code,{children:`null`}),` или пуст).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected toStorageKey(key: string, group?: string | null): string`}),` — формирует полный безопасный ключ бэкенда (`,c.jsx(t.code,{children:`<prefix>/g/<group>/<key>.json`}),` или `,c.jsx(t.code,{children:`<prefix>/root/<key>.json`}),`) через `,c.jsx(t.code,{children:`buildScopedKey()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.em,{children:[`(Унаследованы от `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`)`]}),`: `,c.jsx(t.code,{children:`isNotFoundError()`}),`, `,c.jsx(t.code,{children:`getBasePrefix()`}),`, `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`, `,c.jsx(t.code,{children:`buildScopedKey()`}),`, `,c.jsx(t.code,{children:`encodeSegment()`}),`, `,c.jsx(t.code,{children:`handleError()`}),`, `,c.jsx(t.code,{children:`handleSdkError()`}),`, `,c.jsx(t.code,{children:`loadSdk()`}),`, `,c.jsx(t.code,{children:`normalizePrefix()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`одноразовое-чтение`,children:`Одноразовое чтение`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Читает и удаляет запись через `,c.jsx(t.code,{children:`consumeRaw()`}),`. Бэкенды с атомарными операциями переопределяют `,c.jsx(t.code,{children:`consumeRaw()`}),` для строгой атомарности.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsstoragebaseoptions`,children:`CmsStorageBaseOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Псевдоним `,c.jsx(t.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — необязательный префикс ключей для изоляции записей в общих бакетах или пространствах имён.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageentry`,children:`CmsStorageEntry`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — сохранённое JSON-сериализуемое значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expiresAt?: number`}),` — необязательная временная метка истечения в миллисекундах (Unix epoch).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageinitoptions`,children:`CmsStorageInitOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get?: CmsStorageGetListener`}),` — пользовательский обработчик чтения по ключу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set?: CmsStorageSetListener`}),` — пользовательский обработчик записи по ключу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove?: CmsStorageRemoveListener`}),` — пользовательский обработчик удаления по ключу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear?: CmsStorageClearListener`}),` — пользовательский обработчик очистки хранилища.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageprovider`,children:`CmsStorageProvider`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`Required<CmsStorageInitOptions>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — возвращает привязанные обработчики хранилища.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsStorageAbstract`}),` наследуется от `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` и служит базовым классом для адаптеров внешнего key-value хранилища CMS:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` — общая нормализация префикса, структура ключей, кодирование сегментов, определение 404 SDK, валидация конфигурации, ленивый загрузчик SDK и интеграция с `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageAbstract`}),` — JSON-конверт с TTL, ленивое удаление истёкших записей, групповые префиксы и контракт `,c.jsx(t.code,{children:`CmsStorageProvider`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` — адаптер Cloudflare Workers KV через REST API SDK `,c.jsx(t.code,{children:`cloudflare`}),` или привязку Workers `,c.jsx(t.code,{children:`KVNamespace`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageLocal`}),` — локальный файловый KV-адаптер на базе `,c.jsx(t.code,{children:`node:fs/promises`}),` и `,c.jsx(t.code,{children:`node:path`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};