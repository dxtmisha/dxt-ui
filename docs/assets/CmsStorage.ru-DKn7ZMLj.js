import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsStorage - Хранилище ключ-значение (Static)`}),`
`,c.jsx(n.h1,{id:`класс-cmsstorage`,children:`Класс CmsStorage`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsStorage`}),` — это `,c.jsx(n.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для межзапросного хранения данных формата «ключ-значение» с поддержкой TTL и логических групп и возможностью подключения внешних хранилищ (Redis, Nitro `,c.jsx(n.code,{children:`useStorage`}),`, Memcached, Cloudflare KV и др.). Если внешние обработчики не заданы через `,c.jsx(n.code,{children:`CmsStorage.init()`}),`, используется лениво создаваемая встроенная `,c.jsx(n.code,{children:`Map`}),` с автоочисткой и глубоким клонированием через `,c.jsx(n.code,{children:`copyObject()`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивое встроенное хранилище с TTL`}),` — выделяет `,c.jsx(n.code,{children:`Map`}),` только при первой записи (`,c.jsx(n.code,{children:`set`}),`), лениво удаляет истёкшие ключи при `,c.jsx(n.code,{children:`get`}),` и очищает просроченные записи при достижении порога в `,c.jsx(n.code,{children:`1000`}),` элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Подключаемые внешние провайдеры (`,c.jsx(n.code,{children:`init`}),` / `,c.jsx(n.code,{children:`reset`}),`)`]}),` — позволяет независимо задавать обработчики `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),` и `,c.jsx(n.code,{children:`clear`}),` для распределённых систем (Redis, KV, Nitro storage).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Логические группы (`,c.jsx(n.code,{children:`group`}),`)`]}),` — нормализует имя группы через `,c.jsx(n.code,{children:`CmsVerification.normalizeGroup()`}),` и изолирует ключи по группам без коллизий, позволяя очищать только нужную группу через `,c.jsx(n.code,{children:`clear(group)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глубокая иммутабельность и защита границ`}),` — глубоко клонирует объекты, массивы и встроенные типы (`,c.jsx(n.code,{children:`Date`}),`, `,c.jsx(n.code,{children:`RegExp`}),`) через `,c.jsx(n.code,{children:`copyObject()`}),`, игнорирует пустые/пробельные/нестроковые ключи и корректно сохраняет falsy-значения (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`null`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsx(n.h4,{id:`cmsstorageinit`,children:c.jsx(n.code,{children:`CmsStorage.init`})}),`
`,c.jsxs(n.p,{children:[`Регистрирует необязательные внешние обработчики хранилища (например, Redis, Nitro `,c.jsx(n.code,{children:`useStorage`}),`, Memcached). Передача `,c.jsx(n.code,{children:`undefined`}),` для любого параметра оставляет соответствующую операцию на встроенной in-memory реализации.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListener?: CmsStorageGetListener`}),` — пользовательский синхронный или асинхронный обработчик чтения значений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setListener?: CmsStorageSetListener`}),` — пользовательский синхронный или асинхронный обработчик записи значений с необязательным TTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeListener?: CmsStorageRemoveListener`}),` — пользовательский синхронный или асинхронный обработчик удаления значений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clearListener?: CmsStorageClearListener`}),` — пользовательский синхронный или асинхронный обработчик очистки всех или групповых записей.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`typeof CmsStorage`}),` — ссылку на класс `,c.jsx(n.code,{children:`CmsStorage`}),` для удобной цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:"import { CmsStorage } from '@dxtmisha/cms-api'\n\nCmsStorage.init(\n  async (key, group) => redis.get(`${group ?? 'default'}:${key}`),\n  async (key, value, ttlMs, group) => redis.set(`${group ?? 'default'}:${key}`, value, { px: ttlMs }),\n  async (key, group) => redis.del(`${group ?? 'default'}:${key}`),\n  async (group) => redis.clearGroup(group)\n)\n"})}),`
`,c.jsx(n.h4,{id:`cmsstoragereset`,children:c.jsx(n.code,{children:`CmsStorage.reset`})}),`
`,c.jsxs(n.p,{children:[`Сбрасывает все пользовательские обработчики к встроенной in-memory реализации, очищает сохранённые записи и освобождает ссылку на внутреннюю `,c.jsx(n.code,{children:`Map`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

CmsStorage.reset()
`})}),`
`,c.jsx(n.h3,{id:`операции-с-хранилищем`,children:`Операции с хранилищем`}),`
`,c.jsx(n.h4,{id:`cmsstoragehas`,children:c.jsx(n.code,{children:`CmsStorage.has`})}),`
`,c.jsxs(n.p,{children:[`Проверяет существование неистёкшей записи для указанного ключа и необязательной группы (включая falsy-значения `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),` и `,c.jsx(n.code,{children:`null`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа (например, `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если неистёкшее значение существует, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const exists = await CmsStorage.has('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageget`,children:c.jsx(n.code,{children:`CmsStorage.get`})}),`
`,c.jsxs(n.p,{children:[`Читает значение по нормализованному ключу и необязательной группе из внешнего обработчика или встроенного in-memory хранилища. Возвращает `,c.jsx(n.code,{children:`undefined`}),`, если ключ пуст, не является строкой, отсутствует или истёк.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа (например, `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — глубоко клонированное сохранённое значение или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const record = await CmsStorage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageset`,children:c.jsx(n.code,{children:`CmsStorage.set`})}),`
`,c.jsxs(n.p,{children:[`Сохраняет значение с необязательным TTL в миллисекундах через внешний обработчик или встроенное in-memory хранилище. Ничего не делает при пустом, пробельном или нестроковом `,c.jsx(n.code,{children:`key`}),`; неположительный или нечисловой `,c.jsx(n.code,{children:`ttlMs`}),` считается постоянным хранением без срока жизни.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — сохраняемое значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ttlMs?: number | null`}),` — необязательное время жизни в миллисекундах (положительное целое `,c.jsx(n.code,{children:`>= 1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа (например, `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.set('login:admin', { attempts: 1 }, 15 * 60 * 1000, 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageremove`,children:c.jsx(n.code,{children:`CmsStorage.remove`})}),`
`,c.jsx(n.p,{children:`Удаляет сохранённое значение по нормализованному ключу и необязательной группе через внешний обработчик или встроенное in-memory хранилище.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — ключ хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа (например, `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageclear`,children:c.jsx(n.code,{children:`CmsStorage.clear`})}),`
`,c.jsxs(n.p,{children:[`Очищает все записи (или только записи указанной группы `,c.jsx(n.code,{children:`group`}),`) через подключённый внешний обработчик или встроенное in-memory хранилище.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — необязательная логическая группа для очистки. Если не указана или пуста, очищает все записи.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.clear('auth:rate-limit')
await CmsStorage.clear()
`})}),`
`,c.jsx(n.h3,{id:`одноразовое-чтение`,children:`Одноразовое чтение`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorage.consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Читает запись и удаляет её за одну операцию.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsstoragegetlistener`,children:c.jsx(n.code,{children:`CmsStorageGetListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(key: string, group?: string) => Promise<unknown> | unknown`}),` — сигнатура функции чтения значения из внешнего хранилища.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstoragesetlistener`,children:c.jsx(n.code,{children:`CmsStorageSetListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(key: string, value: unknown, ttlMs?: number, group?: string) => Promise<void> | void`}),` — сигнатура функции записи значения с необязательным TTL.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageremovelistener`,children:c.jsx(n.code,{children:`CmsStorageRemoveListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(key: string, group?: string) => Promise<void> | void`}),` — сигнатура функции удаления значения по ключу.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageclearlistener`,children:c.jsx(n.code,{children:`CmsStorageClearListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(group?: string) => Promise<void> | void`}),` — сигнатура функции очистки всех или групповых записей.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageinitoptions`,children:c.jsx(n.code,{children:`CmsStorageInitOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get?: CmsStorageGetListener`}),` — обработчик чтения по ключу для `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set?: CmsStorageSetListener`}),` — обработчик записи по ключу для `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove?: CmsStorageRemoveListener`}),` — обработчик удаления по ключу для `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear?: CmsStorageClearListener`}),` — обработчик очистки хранилища для `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};