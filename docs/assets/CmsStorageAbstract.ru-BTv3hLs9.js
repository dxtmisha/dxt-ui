import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsStorageAbstract - Базовый провайдер хранилища (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsstorageabstract`,children:`Класс CmsStorageAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` наследуется от `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` и является `,c.jsx(n.strong,{children:`абстрактным базовым классом`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, реализующим интерфейс `,c.jsx(n.code,{children:`CmsStorageProvider`}),` для адаптеров внешнего key-value хранилища (`,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(n.code,{children:`CmsStorageLocal`}),`). Он наследует нормализацию префикса, построение ключей с группами, кодирование сегментов, определение 404 SDK, проверку конфигурации, ленивую загрузку SDK и маршрутизацию `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` от `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`, добавляя JSON-сериализацию с поддержкой TTL и ленивое удаление просроченных записей в группе `,c.jsx(n.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Единый контракт `,c.jsx(n.code,{children:`CmsStorageProvider`})]}),` — реализует `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),`, `,c.jsx(n.code,{children:`clear`}),` и `,c.jsx(n.code,{children:`toInitOptions()`}),`, привязывая все публичные обработчики к контексту экземпляра в конструкторе для прямой передачи экземпляра или его методов в `,c.jsx(n.code,{children:`CmsStorage.init()`}),` и `,c.jsx(n.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция ключей и групп без коллизий и path traversal`}),` — разделяет общие (`,c.jsx(n.code,{children:`root/<key>.json`}),`) и групповые (`,c.jsx(n.code,{children:`g/<group>/<key>.json`}),`) записи через `,c.jsx(n.code,{children:`encodeSegment()`}),` (кодирует URI-символы и точечные сегменты `,c.jsx(n.code,{children:`'.'`}),` / `,c.jsx(n.code,{children:`'..'`}),`) и нормализованный `,c.jsx(n.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый формат JSON TTL`}),` — сохраняет `,c.jsx(n.code,{children:`{ value, expiresAt? }`}),` и лениво удаляет просроченные записи при чтении (`,c.jsx(n.code,{children:`get()`}),`), не прерывая чтение при сбое фоновой очистки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная обработка ошибок`}),` — проверяет обязательные настройки через `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`, оборачивает ошибки отсутствующих опциональных SDK через `,c.jsx(n.code,{children:`loadSdk()`}),` и маршрутизирует сбои сериализации и бэкенда через `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(n.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly errorGroup: string`}),` — имя группы ошибок `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` / `,c.jsx(n.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly prefix: string`}),` — `,c.jsxs(n.em,{children:[`(унаследовано от `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`)`]}),` нормализованный префикс ключей для изоляции записей текущего экземпляра провайдера (без крайних/повторяющихся POSIX- и Windows-слэшей, точечных сегментов и NUL-байтов).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h4,{id:`new-cmsstorageabstract`,children:c.jsx(n.code,{children:`new CmsStorageAbstract`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует базовый провайдер хранилища, нормализует `,c.jsx(n.code,{children:`options.prefix`}),` и привязывает `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),` и `,c.jsx(n.code,{children:`clear`}),` к контексту экземпляра.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsStorageBaseOptions = {}`}),` — необязательная базовая конфигурация хранилища.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` — экземпляр базового провайдера хранилища (вызывается через `,c.jsx(n.code,{children:`super(options)`}),` в классах-наследниках).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageAbstract, type CmsStorageBaseOptions } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичный-интерфейс`,children:`Публичный интерфейс`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Читает и разбирает сохранённое значение по ключу и необязательной группе. Возвращает `,c.jsx(n.code,{children:`undefined`}),`, если ключ некорректен, запись отсутствует, повреждена или её срок действия истёк. Просроченные записи лениво удаляются из внешнего хранилища.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — ключ хранилища (нормализуется через `,c.jsx(n.code,{children:`CmsVerification.normalizeKey()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа хранилища (нормализуется через `,c.jsx(n.code,{children:`CmsVerification.normalizeGroup()`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — сохранённое значение или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const record = await storage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Сериализует JSON-совместимое значение с необязательным TTL в миллисекундах и записывает его во внешнее хранилище. Игнорирует пустые и нестроковые ключи, а ошибки сериализации и записи маршрутизирует через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` с кодом `,c.jsx(n.code,{children:`'write'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — JSON-сериализуемое значение для сохранения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ttlMs?: number | null`}),` — необязательное время жизни в миллисекундах (неположительные и неконечные значения сохраняются без срока действия).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа хранилища.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — завершается после записи значения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.set('login:admin', { attempts: 1 }, 60_000, 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsx(n.p,{children:`Удаляет сохранённую запись по ключу и необязательной логической группе из внешнего хранилища. Игнорирует пустые и нестроковые ключи.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа хранилища.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — завершается после удаления записи.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`clear`,children:c.jsx(n.code,{children:`clear`})}),`
`,c.jsxs(n.p,{children:[`Удаляет все записи указанной группы или все записи в пределах нормализованного `,c.jsx(n.code,{children:`prefix`}),` провайдера, если `,c.jsx(n.code,{children:`group`}),` не задан или пуст.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа для очистки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — завершается после очистки подходящих записей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.clear('auth:rate-limit')
await storage.clear()
`})}),`
`,c.jsx(n.h4,{id:`toinitoptions`,children:c.jsx(n.code,{children:`toInitOptions`})}),`
`,c.jsxs(n.p,{children:[`Возвращает привязанные обработчики `,c.jsx(n.code,{children:`{ get, set, remove, clear }`}),`, совместимые с `,c.jsx(n.code,{children:`CmsStorage.init()`}),` и `,c.jsx(n.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Required<CmsStorageInitOptions>`}),` — объект с привязанными обработчиками хранилища.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCmsApi } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({ directory: './.cms-storage', prefix: 'cms' })

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(n.h3,{id:`защищённые-абстрактные-методы-бэкенда`,children:`Защищённые абстрактные методы бэкенда`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract clearByPrefix(prefix: string): Promise<void>`}),` — удаляет все записи бэкенда, ключи которых начинаются с `,c.jsx(n.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract deleteRaw(storageKey: string): Promise<void>`}),` — удаляет сырую запись по полному сформированному ключу (без ошибки при отсутствии).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readRaw(storageKey: string): Promise<string | undefined>`}),` — читает сырую сериализованную UTF-8 строку записи по ключу, возвращая `,c.jsx(n.code,{children:`undefined`}),` при отсутствии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — записывает сериализованную UTF-8 JSON-строку записи с необязательным нормализованным `,c.jsx(n.code,{children:`ttlMs`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-вспомогательные-методы`,children:`Защищённые вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected parseEntry(raw: string): { expired: boolean, value: unknown }`}),` — безопасно разбирает сырую JSON-строку записи и проверяет конечное числовое поле `,c.jsx(n.code,{children:`expiresAt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected serializeEntry(value: unknown, ttlMs?: number): string`}),` — сериализует `,c.jsx(n.code,{children:`{ value, expiresAt? }`}),` в JSON-строку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toGroupPrefix(group?: string | null): string`}),` — формирует префикс ключей бэкенда для `,c.jsx(n.code,{children:`clear(group)`}),` (возвращает `,c.jsx(n.code,{children:`basePrefix`}),`, если `,c.jsx(n.code,{children:`group`}),` не задан, равен `,c.jsx(n.code,{children:`null`}),` или пуст).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toStorageKey(key: string, group?: string | null): string`}),` — формирует полный безопасный ключ бэкенда (`,c.jsx(n.code,{children:`<prefix>/g/<group>/<key>.json`}),` или `,c.jsx(n.code,{children:`<prefix>/root/<key>.json`}),`) через `,c.jsx(n.code,{children:`buildScopedKey()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.em,{children:[`(Унаследованы от `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`)`]}),`: `,c.jsx(n.code,{children:`isNotFoundError()`}),`, `,c.jsx(n.code,{children:`getBasePrefix()`}),`, `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`, `,c.jsx(n.code,{children:`buildScopedKey()`}),`, `,c.jsx(n.code,{children:`encodeSegment()`}),`, `,c.jsx(n.code,{children:`handleError()`}),`, `,c.jsx(n.code,{children:`handleSdkError()`}),`, `,c.jsx(n.code,{children:`loadSdk()`}),`, `,c.jsx(n.code,{children:`normalizePrefix()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`одноразовое-чтение`,children:`Одноразовое чтение`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Читает и удаляет запись через `,c.jsx(n.code,{children:`consumeRaw()`}),`. Бэкенды с атомарными операциями переопределяют `,c.jsx(n.code,{children:`consumeRaw()`}),` для строгой атомарности.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsstoragebaseoptions`,children:`CmsStorageBaseOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Псевдоним `,c.jsx(n.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — необязательный префикс ключей для изоляции записей в общих бакетах или пространствах имён.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageentry`,children:`CmsStorageEntry`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — сохранённое JSON-сериализуемое значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expiresAt?: number`}),` — необязательная временная метка истечения в миллисекундах (Unix epoch).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageinitoptions`,children:`CmsStorageInitOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get?: CmsStorageGetListener`}),` — пользовательский обработчик чтения по ключу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set?: CmsStorageSetListener`}),` — пользовательский обработчик записи по ключу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove?: CmsStorageRemoveListener`}),` — пользовательский обработчик удаления по ключу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear?: CmsStorageClearListener`}),` — пользовательский обработчик очистки хранилища.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageprovider`,children:`CmsStorageProvider`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`Required<CmsStorageInitOptions>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — возвращает привязанные обработчики хранилища.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsStorageAbstract`}),` наследуется от `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` и служит базовым классом для адаптеров внешнего key-value хранилища CMS:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` — общая нормализация префикса, структура ключей, кодирование сегментов, определение 404 SDK, валидация конфигурации, ленивый загрузчик SDK и интеграция с `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageAbstract`}),` — JSON-конверт с TTL, ленивое удаление истёкших записей, групповые префиксы и контракт `,c.jsx(n.code,{children:`CmsStorageProvider`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` — адаптер Cloudflare Workers KV через REST API SDK `,c.jsx(n.code,{children:`cloudflare`}),` или привязку Workers `,c.jsx(n.code,{children:`KVNamespace`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageLocal`}),` — локальный файловый KV-адаптер на базе `,c.jsx(n.code,{children:`node:fs/promises`}),` и `,c.jsx(n.code,{children:`node:path`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};