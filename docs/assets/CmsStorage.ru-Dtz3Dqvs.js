import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsStorage - Хранилище ключ-значение (Static)`}),`
`,c.jsx(t.h1,{id:`класс-cmsstorage`,children:`Класс CmsStorage`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsStorage`}),` — это `,c.jsx(t.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для межзапросного хранения данных формата «ключ-значение» с поддержкой TTL и логических групп и возможностью подключения внешних хранилищ (Redis, Nitro `,c.jsx(t.code,{children:`useStorage`}),`, Memcached, Cloudflare KV и др.). Если внешние обработчики не заданы через `,c.jsx(t.code,{children:`CmsStorage.init()`}),`, используется лениво создаваемая встроенная `,c.jsx(t.code,{children:`Map`}),` с автоочисткой и глубоким клонированием через `,c.jsx(t.code,{children:`copyObject()`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивое встроенное хранилище с TTL`}),` — выделяет `,c.jsx(t.code,{children:`Map`}),` только при первой записи (`,c.jsx(t.code,{children:`set`}),`), лениво удаляет истёкшие ключи при `,c.jsx(t.code,{children:`get`}),` и очищает просроченные записи при достижении порога в `,c.jsx(t.code,{children:`1000`}),` элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Подключаемые внешние провайдеры (`,c.jsx(t.code,{children:`init`}),` / `,c.jsx(t.code,{children:`reset`}),`)`]}),` — позволяет независимо задавать обработчики `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),` и `,c.jsx(t.code,{children:`clear`}),` для распределённых систем (Redis, KV, Nitro storage).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Логические группы (`,c.jsx(t.code,{children:`group`}),`)`]}),` — нормализует имя группы через `,c.jsx(t.code,{children:`CmsVerification.normalizeGroup()`}),` и изолирует ключи по группам без коллизий, позволяя очищать только нужную группу через `,c.jsx(t.code,{children:`clear(group)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глубокая иммутабельность и защита границ`}),` — глубоко клонирует объекты, массивы и встроенные типы (`,c.jsx(t.code,{children:`Date`}),`, `,c.jsx(t.code,{children:`RegExp`}),`) через `,c.jsx(t.code,{children:`copyObject()`}),`, игнорирует пустые/пробельные/нестроковые ключи и корректно сохраняет falsy-значения (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsx(t.h4,{id:`cmsstorageinit`,children:c.jsx(t.code,{children:`CmsStorage.init`})}),`
`,c.jsxs(t.p,{children:[`Регистрирует необязательные внешние обработчики хранилища (например, Redis, Nitro `,c.jsx(t.code,{children:`useStorage`}),`, Memcached). Передача `,c.jsx(t.code,{children:`undefined`}),` для любого параметра оставляет соответствующую операцию на встроенной in-memory реализации.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListener?: CmsStorageGetListener`}),` — пользовательский синхронный или асинхронный обработчик чтения значений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setListener?: CmsStorageSetListener`}),` — пользовательский синхронный или асинхронный обработчик записи значений с необязательным TTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeListener?: CmsStorageRemoveListener`}),` — пользовательский синхронный или асинхронный обработчик удаления значений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clearListener?: CmsStorageClearListener`}),` — пользовательский синхронный или асинхронный обработчик очистки всех или групповых записей.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`typeof CmsStorage`}),` — ссылку на класс `,c.jsx(t.code,{children:`CmsStorage`}),` для удобной цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:"import { CmsStorage } from '@dxtmisha/cms-api'\n\nCmsStorage.init(\n  async (key, group) => redis.get(`${group ?? 'default'}:${key}`),\n  async (key, value, ttlMs, group) => redis.set(`${group ?? 'default'}:${key}`, value, { px: ttlMs }),\n  async (key, group) => redis.del(`${group ?? 'default'}:${key}`),\n  async (group) => redis.clearGroup(group)\n)\n"})}),`
`,c.jsx(t.h4,{id:`cmsstoragereset`,children:c.jsx(t.code,{children:`CmsStorage.reset`})}),`
`,c.jsxs(t.p,{children:[`Сбрасывает все пользовательские обработчики к встроенной in-memory реализации, очищает сохранённые записи и освобождает ссылку на внутреннюю `,c.jsx(t.code,{children:`Map`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

CmsStorage.reset()
`})}),`
`,c.jsx(t.h3,{id:`операции-с-хранилищем`,children:`Операции с хранилищем`}),`
`,c.jsx(t.h4,{id:`cmsstoragehas`,children:c.jsx(t.code,{children:`CmsStorage.has`})}),`
`,c.jsxs(t.p,{children:[`Проверяет существование неистёкшей записи для указанного ключа и необязательной группы (включая falsy-значения `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),` и `,c.jsx(t.code,{children:`null`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа (например, `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если неистёкшее значение существует, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const exists = await CmsStorage.has('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageget`,children:c.jsx(t.code,{children:`CmsStorage.get`})}),`
`,c.jsxs(t.p,{children:[`Читает значение по нормализованному ключу и необязательной группе из внешнего обработчика или встроенного in-memory хранилища. Возвращает `,c.jsx(t.code,{children:`undefined`}),`, если ключ пуст, не является строкой, отсутствует или истёк.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа (например, `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — глубоко клонированное сохранённое значение или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const record = await CmsStorage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageset`,children:c.jsx(t.code,{children:`CmsStorage.set`})}),`
`,c.jsxs(t.p,{children:[`Сохраняет значение с необязательным TTL в миллисекундах через внешний обработчик или встроенное in-memory хранилище. Ничего не делает при пустом, пробельном или нестроковом `,c.jsx(t.code,{children:`key`}),`; неположительный или нечисловой `,c.jsx(t.code,{children:`ttlMs`}),` считается постоянным хранением без срока жизни.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — сохраняемое значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ttlMs?: number | null`}),` — необязательное время жизни в миллисекундах (положительное целое `,c.jsx(t.code,{children:`>= 1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа (например, `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.set('login:admin', { attempts: 1 }, 15 * 60 * 1000, 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageremove`,children:c.jsx(t.code,{children:`CmsStorage.remove`})}),`
`,c.jsx(t.p,{children:`Удаляет сохранённое значение по нормализованному ключу и необязательной группе через внешний обработчик или встроенное in-memory хранилище.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа (например, `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageclear`,children:c.jsx(t.code,{children:`CmsStorage.clear`})}),`
`,c.jsxs(t.p,{children:[`Очищает все записи (или только записи указанной группы `,c.jsx(t.code,{children:`group`}),`) через подключённый внешний обработчик или встроенное in-memory хранилище.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — необязательная логическая группа для очистки. Если не указана или пуста, очищает все записи.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.clear('auth:rate-limit')
await CmsStorage.clear()
`})}),`
`,c.jsx(t.h3,{id:`одноразовое-чтение`,children:`Одноразовое чтение`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorage.consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Читает запись и удаляет её за одну операцию.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsstoragegetlistener`,children:c.jsx(t.code,{children:`CmsStorageGetListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(key: string, group?: string) => Promise<unknown> | unknown`}),` — сигнатура функции чтения значения из внешнего хранилища.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstoragesetlistener`,children:c.jsx(t.code,{children:`CmsStorageSetListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(key: string, value: unknown, ttlMs?: number, group?: string) => Promise<void> | void`}),` — сигнатура функции записи значения с необязательным TTL.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageremovelistener`,children:c.jsx(t.code,{children:`CmsStorageRemoveListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(key: string, group?: string) => Promise<void> | void`}),` — сигнатура функции удаления значения по ключу.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageclearlistener`,children:c.jsx(t.code,{children:`CmsStorageClearListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(group?: string) => Promise<void> | void`}),` — сигнатура функции очистки всех или групповых записей.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageinitoptions`,children:c.jsx(t.code,{children:`CmsStorageInitOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get?: CmsStorageGetListener`}),` — обработчик чтения по ключу для `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set?: CmsStorageSetListener`}),` — обработчик записи по ключу для `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove?: CmsStorageRemoveListener`}),` — обработчик удаления по ключу для `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear?: CmsStorageClearListener`}),` — обработчик очистки хранилища для `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};