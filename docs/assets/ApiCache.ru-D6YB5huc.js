import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ApiCache - Кэширование ответов API`}),`
`,c.jsx(n.h1,{id:`класс-apicache`,children:`Класс ApiCache`}),`
`,c.jsx(n.p,{children:`Класс для кэширования ответов API. Он позволяет сохранять результаты запросов в памяти или во внешнем хранилище, предотвращая избыточные сетевые вызовы в течение заданного периода. В текущей реализации кэширование по умолчанию активно только на стороне сервера (SSR) для ускорения рендеринга и снижения нагрузки на API при одновременных запросах.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiCache`}),` является `,c.jsx(n.strong,{children:`вспомогательным классом`}),`, предназначенным для низкоуровневого управления кэшем. В большинстве случаев рекомендуется взаимодействовать с кэшированием через параметр `,c.jsx(n.code,{children:`cache`}),` в `,c.jsx(n.code,{children:`ApiInstance`}),` или глобальный объект `,c.jsx(n.code,{children:`Api`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое управление ключами`}),` — генерирует уникальные ключи кэша на основе параметров запроса (путь, метод, тело запроса и т.д.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкий TTL (Time To Live)`}),` — позволяет устанавливать время хранения для каждого запроса индивидуально или использовать значение по умолчанию (24 часа).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оптимизация SSR`}),` — предотвращает ненужные вызовы API в среде Node.js. По умолчанию отключено в браузере (работает только если явно включено через параметры конфигурации).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка слушателей`}),` — возможность подключения внешнего хранилища (например, Redis, Nitro Storage) через функции обратного вызова.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фоновая очистка`}),` — автоматически удаляет устаревшие записи при обращении к кэшу.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsx(n.p,{children:`Методы для управления записями кэша.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T>(key: string): Promise<T | undefined>`}),` — Извлекает значение из кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByFetch<T>(fetch: ApiFetch): Promise<T | undefined>`}),` — Извлекает значение, используя опции запроса как источник ключа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T>(key: string, value: T, age?: number): Promise<void>`}),` — Сохраняет значение в кэше.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByFetch<T>(fetch: ApiFetch, value: T): Promise<void>`}),` — Сохраняет значение на основе опций запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(key: string): Promise<void>`}),` — Удаляет запись вручную.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация`,children:`Конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(getListener, setListener, removeListener, cacheStepAgeClearOld?): void`}),` — Настраивает кэш слушателями хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Очищает элементы в памяти и отключает слушателей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(n.h4,{id:`apicacheitemt`,children:c.jsx(n.code,{children:`ApiCacheItem<T>`})}),`
`,c.jsx(n.p,{children:`Структура кэшированной записи.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Значение данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`age?: number`}),` — TTL в секундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cacheAge: number`}),` — Метка времени создания (мс).`]}),`
`]}),`
`,c.jsx(n.h4,{id:`apicachelist`,children:c.jsx(n.code,{children:`ApiCacheList`})}),`
`,c.jsx(n.p,{children:`Внутренний словарь для резервного хранения в оперативной памяти.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[key: string]: ApiCacheItem`}),` — Пары ключ-значение кэшированных элементов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация-и-внешнее-хранилище`,children:`Инициализация и внешнее хранилище`}),`
`,c.jsxs(n.p,{children:[`По умолчанию `,c.jsx(n.code,{children:`ApiCache`}),` сохраняет записи в оперативной памяти (RAM) процесса и работает только на стороне сервера. Хотя это очень быстро, в продуктовой среде такой подход имеет ограничения:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация в кластере`}),`: В многоэкземплярной конфигурации кэши не разделяются между процессами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Перезагрузка процесса`}),`: Память очищается при каждом перезапуск сервера или «холодном старте» серверных функций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Лимиты памяти`}),`: Хранение больших объемов данных в RAM может привести к чрезмерному потреблению ресурсов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Для решения этих задач необходимо инициализировать `,c.jsx(n.code,{children:`ApiCache`}),` с помощью метода `,c.jsx(n.code,{children:`init`}),`, предоставив слушателей (listeners) для связи с внешним механизмом хранения.`]}),`
`,c.jsxs(n.p,{children:[`Если запись во внешнее хранилище не удалась или выбросила исключение, `,c.jsx(n.code,{children:`ApiCache`}),` отправляет уведомление в `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`api`}),` / `,c.jsx(n.code,{children:`cacheSet`}),`, `,c.jsx(n.code,{children:`cacheGet`}),`, `,c.jsx(n.code,{children:`cacheRemove`}),`) и сохраняет значение в памяти. При чтении оно используется до истечения TTL, после чего `,c.jsx(n.code,{children:`ApiCache`}),` обращается к внешнему хранилищу.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Важно: Метод `,c.jsx(n.code,{children:`ApiCache.init()`}),` должен быть вызван на этапе запуска приложения (до первого API-запроса), чтобы гарантировать правильную конфигурацию кэша.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`nodejs-произвольное-хранилище`,children:`Node.js (Произвольное хранилище)`}),`
`,c.jsx(n.p,{children:`В стандартной среде Node.js вы можете использовать слушателей для взаимодействия с централизованной базой данных или персистентным кэшем, таким как Redis.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ApiCache } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`nuxt--nitro`,children:`Nuxt / Nitro`}),`
`,c.jsxs(n.p,{children:[`В Nuxt/Nitro рекомендуемый подход — использование встроенного хелпера `,c.jsx(n.code,{children:`useStorage`}),` внутри серверного плагина. Это позволяет задействовать Redis, файловую систему или любой другой драйвер, поддерживаемый Nitro.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// server/plugins/api-cache.ts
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};