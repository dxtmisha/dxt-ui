import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsStorageCloudflareKv - Провайдер Cloudflare Workers KV`}),`
`,c.jsx(t.h1,{id:`класс-cmsstoragecloudflarekv`,children:`Класс CmsStorageCloudflareKv`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` наследуется от `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` и реализует `,c.jsx(t.code,{children:`CmsStorageProvider`}),` поверх `,c.jsx(t.strong,{children:`Cloudflare Workers KV`}),`, поддерживая как REST API через официальный опциональный SDK `,c.jsx(t.code,{children:`cloudflare`}),`, так и прямую привязку `,c.jsx(t.code,{children:`KVNamespace`}),` в Cloudflare Workers.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Два режима работы (REST API и Workers Binding)`}),` — работает на сервере Node.js через `,c.jsx(t.code,{children:`cloudflare`}),` SDK (`,c.jsx(t.code,{children:`accountId`}),`, `,c.jsx(t.code,{children:`namespaceId`}),`, `,c.jsx(t.code,{children:`apiToken`}),`) и непосредственно внутри Cloudflare Workers через `,c.jsx(t.code,{children:`namespace`}),` (`,c.jsx(t.code,{children:`KVNamespace`}),`); режим привязки имеет приоритет.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка любого TTL`}),` — передаёт нативный `,c.jsx(t.code,{children:`expiration_ttl`}),` / `,c.jsx(t.code,{children:`expirationTtl`}),`, если `,c.jsx(t.code,{children:`Math.ceil(ttlMs / 1000) >= 60`}),` секунд, и сохраняет точный `,c.jsx(t.code,{children:`expiresAt`}),` в миллисекундах в JSON-записи для более коротких интервалов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакетная очистка и ограниченный параллелизм`}),` — в режиме SDK использует `,c.jsx(t.code,{children:`keys.list`}),` + `,c.jsx(t.code,{children:`bulkDelete`}),` (до `,c.jsx(t.code,{children:`10 000`}),` ключей за запрос с пробросом `,c.jsx(t.code,{children:`unsuccessful_keys`}),` через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`), а для `,c.jsx(t.code,{children:`KVNamespace`}),` постранично удаляет ключи порциями с ограниченным параллелизмом (`,c.jsx(t.code,{children:`50`}),` за чанк).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый ленивый клиент SDK`}),` — безопасно создаёт один общий экземпляр `,c.jsx(t.code,{children:`Cloudflare`}),` даже при конкурентных первых вызовах REST API.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(t.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly namespace?: CmsStorageCloudflareKvNamespace`}),` — необязательная привязка Cloudflare Workers `,c.jsx(t.code,{children:`KVNamespace`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly accountId: string`}),` — очищенный идентификатор аккаунта Cloudflare (обязателен в режиме REST API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly namespaceId: string`}),` — очищенный идентификатор пространства имён KV (обязателен в режиме REST API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly apiToken?: string`}),` — необязательный API-токен Cloudflare для ленивого создания клиента `,c.jsx(t.code,{children:`Cloudflare`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly clientOptions?: ClientOptions`}),` — необязательные настройки клиента `,c.jsx(t.code,{children:`Cloudflare`}),` SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected client?: Cloudflare`}),` — кэшированный экземпляр клиента `,c.jsx(t.code,{children:`Cloudflare`}),` SDK.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h4,{id:`new-cmsstoragecloudflarekv`,children:c.jsx(t.code,{children:`new CmsStorageCloudflareKv`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует провайдер хранилища Cloudflare Workers KV. Проверяет непустые `,c.jsx(t.code,{children:`accountId`}),` и `,c.jsx(t.code,{children:`namespaceId`}),` через `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`, если не передана привязка `,c.jsx(t.code,{children:`options.namespace`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsStorageCloudflareKvOptions`}),` — конфигурация привязки KV или REST API Cloudflare.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` — настроенный экземпляр провайдера хранилища Cloudflare KV.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageCloudflareKv, initCmsApi } from '@dxtmisha/cms-api'

// Режим REST API (Node.js)
const storage = new CmsStorageCloudflareKv({
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
  namespaceId: process.env.CLOUDFLARE_KV_NAMESPACE_ID,
  apiToken: process.env.CLOUDFLARE_API_TOKEN,
  prefix: 'cms-storage'
})

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.h3,{id:`публичный-интерфейс-унаследован-от-cmsstorageabstract`,children:[`Публичный интерфейс (унаследован от `,c.jsx(t.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — читает и разбирает неистёкшую JSON-запись из Cloudflare KV, лениво удаляя просроченные записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — сериализует и сохраняет JSON-запись с нативным TTL от `,c.jsx(t.code,{children:`60`}),` секунд и контролем `,c.jsx(t.code,{children:`expiresAt`}),` в JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — удаляет запись KV по ключу и необязательной группе, игнорируя ошибки `,c.jsx(t.code,{children:`404`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(group?: string | null): Promise<void>`}),` — перечисляет и удаляет все ключи KV по префиксу группы или префиксу провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(t.code,{children:`{ get, set, remove, clear }`}),` для `,c.jsx(t.code,{children:`CmsStorage.init()`}),` или `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-методы-реализации`,children:`Защищённые методы реализации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClient(): Promise<Cloudflare>`}),` — возвращает настроенный клиент `,c.jsx(t.code,{children:`Cloudflare`}),` SDK, лениво импортируя `,c.jsx(t.code,{children:`cloudflare`}),` и создавая единый экземпляр при его отсутствии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected clearBindingByPrefix(namespace: CmsStorageCloudflareKvNamespace, prefix: string): Promise<void>`}),` — постранично вызывает `,c.jsx(t.code,{children:`namespace.list()`}),` и удаляет ключи порциями с ограниченным параллелизмом (`,c.jsx(t.code,{children:`50`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — делегирует в `,c.jsx(t.code,{children:`clearBindingByPrefix()`}),` в режиме привязки либо перебирает `,c.jsx(t.code,{children:`keys.list()`}),` и вызывает `,c.jsx(t.code,{children:`bulkDelete()`}),` пачками по `,c.jsx(t.code,{children:`10 000`}),` ключей в режиме REST API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — удаляет ключ через `,c.jsx(t.code,{children:`namespace.delete()`}),` или `,c.jsx(t.code,{children:`values.delete()`}),`, игнорируя `,c.jsx(t.code,{children:`404`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteRestBatch(client: Cloudflare, batch: string[]): Promise<void>`}),` — выполняет `,c.jsx(t.code,{children:`bulkDelete()`}),` для пакета ключей и выбрасывает ошибку, если `,c.jsx(t.code,{children:`unsuccessful_keys`}),` не пуст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — читает UTF-8 JSON-строку через `,c.jsx(t.code,{children:`namespace.get(key, 'text')`}),` или `,c.jsx(t.code,{children:`values.get()`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` при отсутствии (`,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`404`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveNativeTtlSeconds(ttlMs?: number): number | undefined`}),` — преобразует TTL в миллисекундах в нативные секунды (`,c.jsx(t.code,{children:`>= 60`}),`) либо возвращает `,c.jsx(t.code,{children:`undefined`}),` для коротких/неположительных/неконечных значений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — записывает сериализованную JSON-строку через `,c.jsx(t.code,{children:`namespace.put()`}),` или `,c.jsx(t.code,{children:`values.update()`}),` с необязательным нативным TTL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsstoragecloudflarekvoptions`,children:`CmsStorageCloudflareKvOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`accountId?: string`}),` — идентификатор аккаунта Cloudflare (обязателен при отсутствии `,c.jsx(t.code,{children:`namespace`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`namespaceId?: string`}),` — идентификатор пространства имён Cloudflare KV (обязателен при отсутствии `,c.jsx(t.code,{children:`namespace`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiToken?: string`}),` — необязательный API-токен Cloudflare для ленивого создания клиента SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`client?: Cloudflare`}),` — необязательный готовый экземпляр `,c.jsx(t.code,{children:`Cloudflare`}),` SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clientOptions?: ClientOptions`}),` — необязательные параметры `,c.jsx(t.code,{children:`ClientOptions`}),` для создания клиента `,c.jsx(t.code,{children:`Cloudflare`}),` SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`namespace?: CmsStorageCloudflareKvNamespace`}),` — необязательная привязка Workers `,c.jsx(t.code,{children:`KVNamespace`}),` (имеет приоритет над REST API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — необязательный префикс ключей для изоляции записей.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstoragecloudflarekvnamespace`,children:`CmsStorageCloudflareKvNamespace`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(key: string, type?: 'text'): Promise<string | null>`}),` — читает текстовое значение UTF-8 по ключу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>`}),` — записывает значение с необязательным `,c.jsx(t.code,{children:`expirationTtl`}),` в секундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delete(key: string): Promise<void>`}),` — удаляет ключ из пространства имён.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list(options?: { prefix?: string, cursor?: string, limit?: number }): Promise<{ keys: Array<{ name: string }>, list_complete: boolean, cursor?: string }>`}),` — возвращает список ключей по префиксу и курсору.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};