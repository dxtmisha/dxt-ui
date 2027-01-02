import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ApiCache - Кэширование ответов API`}),`
`,c.jsx(t.h1,{id:`класс-apicache`,children:`Класс ApiCache`}),`
`,c.jsx(t.p,{children:`Класс для кэширования ответов API. Он позволяет сохранять результаты запросов в памяти или во внешнем хранилище, предотвращая избыточные сетевые вызовы в течение заданного периода. В текущей реализации кэширование по умолчанию активно только на стороне сервера (SSR) для ускорения рендеринга и снижения нагрузки на API при одновременных запросах.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiCache`}),` является `,c.jsx(t.strong,{children:`вспомогательным классом`}),`, предназначенным для низкоуровневого управления кэшем. В большинстве случаев рекомендуется взаимодействовать с кэшированием через параметр `,c.jsx(t.code,{children:`cache`}),` в `,c.jsx(t.code,{children:`ApiInstance`}),` или глобальный объект `,c.jsx(t.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое управление ключами`}),` — генерирует уникальные ключи кэша на основе параметров запроса (путь, метод, тело запроса и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкий TTL (Time To Live)`}),` — позволяет устанавливать время хранения для каждого запроса индивидуально или использовать значение по умолчанию (24 часа).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оптимизация SSR`}),` — предотвращает ненужные вызовы API в среде Node.js. По умолчанию отключено в браузере (работает только если явно включено через параметры конфигурации).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка слушателей`}),` — возможность подключения внешнего хранилища (например, Redis, Nitro Storage) через функции обратного вызова.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фоновая очистка`}),` — автоматически удаляет устаревшие записи при обращении к кэшу.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(t.p,{children:`Методы для управления записями кэша.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(key: string): Promise<T | undefined>`}),` — Извлекает значение из кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByFetch<T>(fetch: ApiFetch): Promise<T | undefined>`}),` — Извлекает значение, используя опции запроса как источник ключа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T>(key: string, value: T, age?: number): Promise<void>`}),` — Сохраняет значение в кэше.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByFetch<T>(fetch: ApiFetch, value: T): Promise<void>`}),` — Сохраняет значение на основе опций запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key: string): Promise<void>`}),` — Удаляет запись вручную.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(getListener, setListener, removeListener, cacheStepAgeClearOld?): void`}),` — Настраивает кэш слушателями хранилища.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Очищает элементы в памяти и отключает слушателей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(t.h4,{id:`apicacheitemt`,children:c.jsx(t.code,{children:`ApiCacheItem<T>`})}),`
`,c.jsx(t.p,{children:`Структура кэшированной записи.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — Значение данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`age?: number`}),` — TTL в секундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheAge: number`}),` — Метка времени создания (мс).`]}),`
`]}),`
`,c.jsx(t.h4,{id:`apicachelist`,children:c.jsx(t.code,{children:`ApiCacheList`})}),`
`,c.jsx(t.p,{children:`Внутренний словарь для резервного хранения в оперативной памяти.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[key: string]: ApiCacheItem`}),` — Пары ключ-значение кэшированных элементов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация-и-внешнее-хранилище`,children:`Инициализация и внешнее хранилище`}),`
`,c.jsxs(t.p,{children:[`По умолчанию `,c.jsx(t.code,{children:`ApiCache`}),` сохраняет записи в оперативной памяти (RAM) процесса и работает только на стороне сервера. Хотя это очень быстро, в продуктовой среде такой подход имеет ограничения:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация в кластере`}),`: В многоэкземплярной конфигурации кэши не разделяются между процессами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Перезагрузка процесса`}),`: Память очищается при каждом перезапуск сервера или «холодном старте» серверных функций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Лимиты памяти`}),`: Хранение больших объемов данных в RAM может привести к чрезмерному потреблению ресурсов.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Для решения этих задач необходимо инициализировать `,c.jsx(t.code,{children:`ApiCache`}),` с помощью метода `,c.jsx(t.code,{children:`init`}),`, предоставив слушателей (listeners) для связи с внешним механизмом хранения.`]}),`
`,c.jsxs(t.p,{children:[`Если запись во внешнее хранилище не удалась или выбросила исключение, `,c.jsx(t.code,{children:`ApiCache`}),` отправляет уведомление в `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`api`}),` / `,c.jsx(t.code,{children:`cacheSet`}),`, `,c.jsx(t.code,{children:`cacheGet`}),`, `,c.jsx(t.code,{children:`cacheRemove`}),`) и сохраняет значение в памяти. При чтении оно используется до истечения TTL, после чего `,c.jsx(t.code,{children:`ApiCache`}),` обращается к внешнему хранилищу.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Важно: Метод `,c.jsx(t.code,{children:`ApiCache.init()`}),` должен быть вызван на этапе запуска приложения (до первого API-запроса), чтобы гарантировать правильную конфигурацию кэша.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`nodejs-произвольное-хранилище`,children:`Node.js (Произвольное хранилище)`}),`
`,c.jsx(t.p,{children:`В стандартной среде Node.js вы можете использовать слушателей для взаимодействия с централизованной базой данных или персистентным кэшем, таким как Redis.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ApiCache } from '@dxtmisha/functional-basic'

// Конфигурация со слушателями хранилища
ApiCache.init(
  // 1. Получение данных из внешнего хранилища
  async (key) => await myExternalStorage.get(key),
  
  // 2. Сохранение данных во внешнее хранилище
  async (key, value) => {
    await myExternalStorage.put(key, value)
    return true // Возвращаем true для подтверждения внешнего сохранения
  },
  
  // 3. Удаление данных из внешнего хранилища
  async (key) => {
    await myExternalStorage.delete(key)
    return true
  },
  
  // 4. Опционально: порог срабатывания фоновой очистки
  16384
)
`})}),`
`,c.jsx(t.h3,{id:`nuxt--nitro`,children:`Nuxt / Nitro`}),`
`,c.jsxs(t.p,{children:[`В Nuxt/Nitro рекомендуемый подход — использование встроенного хелпера `,c.jsx(t.code,{children:`useStorage`}),` внутри серверного плагина. Это позволяет задействовать Redis, файловую систему или любой другой драйвер, поддерживаемый Nitro.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/plugins/api-cache.ts
import { ApiCache } from '@dxtmisha/functional-basic'

export default defineNitroPlugin(() => {
  const storage = useStorage('cache') // Регион кэша Nitro

  ApiCache.init(
    async (key) => await storage.getItem(key),
    async (key, value) => {
      await storage.setItem(key, value)
      return true
    },
    async (key) => {
      await storage.removeItem(key)
      return true
    }
  )
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};