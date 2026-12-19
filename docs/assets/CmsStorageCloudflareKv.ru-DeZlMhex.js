import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsStorageCloudflareKv - Провайдер Cloudflare Workers KV`}),`
`,c.jsx(n.h1,{id:`класс-cmsstoragecloudflarekv`,children:`Класс CmsStorageCloudflareKv`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` наследуется от `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` и реализует `,c.jsx(n.code,{children:`CmsStorageProvider`}),` поверх `,c.jsx(n.strong,{children:`Cloudflare Workers KV`}),`, поддерживая как REST API через официальный опциональный SDK `,c.jsx(n.code,{children:`cloudflare`}),`, так и прямую привязку `,c.jsx(n.code,{children:`KVNamespace`}),` в Cloudflare Workers.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Два режима работы (REST API и Workers Binding)`}),` — работает на сервере Node.js через `,c.jsx(n.code,{children:`cloudflare`}),` SDK (`,c.jsx(n.code,{children:`accountId`}),`, `,c.jsx(n.code,{children:`namespaceId`}),`, `,c.jsx(n.code,{children:`apiToken`}),`) и непосредственно внутри Cloudflare Workers через `,c.jsx(n.code,{children:`namespace`}),` (`,c.jsx(n.code,{children:`KVNamespace`}),`); режим привязки имеет приоритет.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка любого TTL`}),` — передаёт нативный `,c.jsx(n.code,{children:`expiration_ttl`}),` / `,c.jsx(n.code,{children:`expirationTtl`}),`, если `,c.jsx(n.code,{children:`Math.ceil(ttlMs / 1000) >= 60`}),` секунд, и сохраняет точный `,c.jsx(n.code,{children:`expiresAt`}),` в миллисекундах в JSON-записи для более коротких интервалов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пакетная очистка и ограниченный параллелизм`}),` — в режиме SDK использует `,c.jsx(n.code,{children:`keys.list`}),` + `,c.jsx(n.code,{children:`bulkDelete`}),` (до `,c.jsx(n.code,{children:`10 000`}),` ключей за запрос с пробросом `,c.jsx(n.code,{children:`unsuccessful_keys`}),` через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`), а для `,c.jsx(n.code,{children:`KVNamespace`}),` постранично удаляет ключи порциями с ограниченным параллелизмом (`,c.jsx(n.code,{children:`50`}),` за чанк).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый ленивый клиент SDK`}),` — безопасно создаёт один общий экземпляр `,c.jsx(n.code,{children:`Cloudflare`}),` даже при конкурентных первых вызовах REST API.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(n.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly namespace?: CmsStorageCloudflareKvNamespace`}),` — необязательная привязка Cloudflare Workers `,c.jsx(n.code,{children:`KVNamespace`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly accountId: string`}),` — очищенный идентификатор аккаунта Cloudflare (обязателен в режиме REST API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly namespaceId: string`}),` — очищенный идентификатор пространства имён KV (обязателен в режиме REST API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly apiToken?: string`}),` — необязательный API-токен Cloudflare для ленивого создания клиента `,c.jsx(n.code,{children:`Cloudflare`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly clientOptions?: ClientOptions`}),` — необязательные настройки клиента `,c.jsx(n.code,{children:`Cloudflare`}),` SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected client?: Cloudflare`}),` — кэшированный экземпляр клиента `,c.jsx(n.code,{children:`Cloudflare`}),` SDK.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h4,{id:`new-cmsstoragecloudflarekv`,children:c.jsx(n.code,{children:`new CmsStorageCloudflareKv`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует провайдер хранилища Cloudflare Workers KV. Проверяет непустые `,c.jsx(n.code,{children:`accountId`}),` и `,c.jsx(n.code,{children:`namespaceId`}),` через `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`, если не передана привязка `,c.jsx(n.code,{children:`options.namespace`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsStorageCloudflareKvOptions`}),` — конфигурация привязки KV или REST API Cloudflare.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` — настроенный экземпляр провайдера хранилища Cloudflare KV.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageCloudflareKv, initCms } from '@dxtmisha/cms-api'

// Режим REST API (Node.js)
const storage = new CmsStorageCloudflareKv({
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
  namespaceId: process.env.CLOUDFLARE_KV_NAMESPACE_ID,
  apiToken: process.env.CLOUDFLARE_API_TOKEN,
  prefix: 'cms-storage'
})

await initCms({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.h3,{id:`публичный-интерфейс-унаследован-от-cmsstorageabstract`,children:[`Публичный интерфейс (унаследован от `,c.jsx(n.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — читает и разбирает неистёкшую JSON-запись из Cloudflare KV, лениво удаляя просроченные записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — сериализует и сохраняет JSON-запись с нативным TTL от `,c.jsx(n.code,{children:`60`}),` секунд и контролем `,c.jsx(n.code,{children:`expiresAt`}),` в JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — удаляет запись KV по ключу и необязательной группе, игнорируя ошибки `,c.jsx(n.code,{children:`404`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(group?: string | null): Promise<void>`}),` — перечисляет и удаляет все ключи KV по префиксу группы или префиксу провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(n.code,{children:`{ get, set, remove, clear }`}),` для `,c.jsx(n.code,{children:`CmsStorage.init()`}),` или `,c.jsx(n.code,{children:`initCms({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-методы-реализации`,children:`Защищённые методы реализации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClient(): Promise<Cloudflare>`}),` — возвращает настроенный клиент `,c.jsx(n.code,{children:`Cloudflare`}),` SDK, лениво импортируя `,c.jsx(n.code,{children:`cloudflare`}),` и создавая единый экземпляр при его отсутствии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected clearBindingByPrefix(namespace: CmsStorageCloudflareKvNamespace, prefix: string): Promise<void>`}),` — постранично вызывает `,c.jsx(n.code,{children:`namespace.list()`}),` и удаляет ключи порциями с ограниченным параллелизмом (`,c.jsx(n.code,{children:`50`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — делегирует в `,c.jsx(n.code,{children:`clearBindingByPrefix()`}),` в режиме привязки либо перебирает `,c.jsx(n.code,{children:`keys.list()`}),` и вызывает `,c.jsx(n.code,{children:`bulkDelete()`}),` пачками по `,c.jsx(n.code,{children:`10 000`}),` ключей в режиме REST API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — удаляет ключ через `,c.jsx(n.code,{children:`namespace.delete()`}),` или `,c.jsx(n.code,{children:`values.delete()`}),`, игнорируя `,c.jsx(n.code,{children:`404`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteRestBatch(client: Cloudflare, batch: string[]): Promise<void>`}),` — выполняет `,c.jsx(n.code,{children:`bulkDelete()`}),` для пакета ключей и выбрасывает ошибку, если `,c.jsx(n.code,{children:`unsuccessful_keys`}),` не пуст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — читает UTF-8 JSON-строку через `,c.jsx(n.code,{children:`namespace.get(key, 'text')`}),` или `,c.jsx(n.code,{children:`values.get()`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` при отсутствии (`,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`404`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveNativeTtlSeconds(ttlMs?: number): number | undefined`}),` — преобразует TTL в миллисекундах в нативные секунды (`,c.jsx(n.code,{children:`>= 60`}),`) либо возвращает `,c.jsx(n.code,{children:`undefined`}),` для коротких/неположительных/неконечных значений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — записывает сериализованную JSON-строку через `,c.jsx(n.code,{children:`namespace.put()`}),` или `,c.jsx(n.code,{children:`values.update()`}),` с необязательным нативным TTL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsstoragecloudflarekvoptions`,children:`CmsStorageCloudflareKvOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`accountId?: string`}),` — идентификатор аккаунта Cloudflare (обязателен при отсутствии `,c.jsx(n.code,{children:`namespace`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`namespaceId?: string`}),` — идентификатор пространства имён Cloudflare KV (обязателен при отсутствии `,c.jsx(n.code,{children:`namespace`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiToken?: string`}),` — необязательный API-токен Cloudflare для ленивого создания клиента SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`client?: Cloudflare`}),` — необязательный готовый экземпляр `,c.jsx(n.code,{children:`Cloudflare`}),` SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clientOptions?: ClientOptions`}),` — необязательные параметры `,c.jsx(n.code,{children:`ClientOptions`}),` для создания клиента `,c.jsx(n.code,{children:`Cloudflare`}),` SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`namespace?: CmsStorageCloudflareKvNamespace`}),` — необязательная привязка Workers `,c.jsx(n.code,{children:`KVNamespace`}),` (имеет приоритет над REST API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — необязательный префикс ключей для изоляции записей.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstoragecloudflarekvnamespace`,children:`CmsStorageCloudflareKvNamespace`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(key: string, type?: 'text'): Promise<string | null>`}),` — читает текстовое значение UTF-8 по ключу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>`}),` — записывает значение с необязательным `,c.jsx(n.code,{children:`expirationTtl`}),` в секундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delete(key: string): Promise<void>`}),` — удаляет ключ из пространства имён.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list(options?: { prefix?: string, cursor?: string, limit?: number }): Promise<{ keys: Array<{ name: string }>, list_complete: boolean, cursor?: string }>`}),` — возвращает список ключей по префиксу и курсору.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};