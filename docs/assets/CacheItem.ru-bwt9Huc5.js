import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/CacheItem - Продвинутое Управление Кэшем`}),`
`,c.jsx(n.h1,{id:`класс-cacheitem`,children:`Класс CacheItem`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`⚠️ Устарел`}),` — Этот класс устарел и не рекомендуется к использованию.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Внутренний механизм, управляющий отдельными записями кэша. В то время как `,c.jsx(n.code,{children:`Cache`}),` и `,c.jsx(n.code,{children:`CacheStatic`}),` предоставляют публичные интерфейсы для работы с глобальным кэшем приложения, именно класс `,c.jsx(n.code,{children:`CacheItem`}),` отвечает за жизненный цикл, хранение и правила инвалидации каждого конкретного значения.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CacheItem`}),` является `,c.jsx(n.strong,{children:`вспомогательным классом`}),`, предназначенным для внутреннего управления отдельными записями кэша. В большинстве случаев рекомендуется взаимодействовать с кэшированием через классы `,c.jsx(n.code,{children:`Cache`}),` или `,c.jsx(n.code,{children:`CacheStatic`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отслеживание зависимостей`}),` — поддерживает массивы сравнения для определения актуальности закэшированного значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивые вычисления`}),` — гарантирует, что ресурсоемкая функция (callback) запускается только при изменении зависимостей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Историческая память`}),` — сохраняет ссылку на предыдущее значение (`,c.jsx(n.code,{children:`getCacheOld`}),`) даже после обновления кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Асинхронная поддержка`}),` — нативная работа как с синхронными (`,c.jsx(n.code,{children:`getCache`}),`), так и с асинхронными (`,c.jsx(n.code,{children:`getCacheAsync`}),`) данными.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строгая инвалидация`}),` — поверхностно сравнивает элементы массива зависимостей; объекты сравниваются по ссылке.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Как вспомогательный компонент, `,c.jsx(n.code,{children:`CacheItem`}),` обычно создается менеджерами более высокого уровня. Тем не менее, его можно инициализировать вручную, если требуется кастомная, изолированная логика кэширования.`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsx(n.p,{children:`Для обеспечения строгой типизации закэшированного значения класс поддерживает следующий дженерик:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T`}),` — Тип данных, хранящихся в кэше.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => T`}),` — функция, которая генерирует или загружает данные для кэша.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CacheItem } from '@dxtmisha/functional-basic'

// 1. Инициализация с функцией получения данных
const userCache = new CacheItem(() => fetchUserData())

// 2. Использование дженериков для строгой типизации
const numberCache = new CacheItem<number>(() => Math.random())
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`доступ-к-кэшу`,children:`Доступ к кэшу`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCache(comparison?: unknown[]): T`}),` — Извлекает значение из кэша. Если массив зависимостей `,c.jsx(n.code,{children:`comparison`}),` изменился, запускает пересчет.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCacheAsync(comparison?: unknown[]): Promise<T>`}),` — Асинхронная версия `,c.jsx(n.code,{children:`getCache`}),`. Возвращает Promise, который разрешается в закэшированные или новые данные.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Параллельные обращения с зависимостями текущей загрузки ожидают одно вычисление. Если начинается вычисление с другими зависимостями, только последнее вычисление может обновить общий кэш. Более ранние вызовы по-прежнему получают результаты своих операций.`}),`
`,c.jsxs(n.p,{children:[`Значение, зависимости и история обновляются только после успешного вычисления. После исключения или отклонения Promise запрос с теми же зависимостями можно повторить; последнее успешное значение сохраняется. Для callback, возвращающего Promise, используйте `,c.jsx(n.code,{children:`getCacheAsync`}),`.`]}),`
`,c.jsx(n.h3,{id:`история`,children:`История`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCacheOld(): T | undefined`}),` — Возвращает значение, которое хранилось в кэше непосредственно до последнего успешного обновления. Неудачные и устаревшие вычисления историю не изменяют.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`обновление-фабрики`,children:`Обновление фабрики`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallback(callback: () => T): this`}),` — Задаёт фабрику для последующих вычислений и возвращает текущий экземпляр. Сам вызов не инвалидирует кэш, не вычисляет значение и не меняет уже запущенную операцию.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`инвалидация-на-основе-зависимостей`,children:`Инвалидация на основе зависимостей`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`let count = 0
const counterCache = new CacheItem(() => ++count)

// Первый вызов: вычисляет и кэширует 1
counterCache.getCache([10]) // возвращает 1

// Второй вызов: зависимости [10] не изменились, возвращает закэшированную 1
counterCache.getCache([10]) // возвращает 1

// Третий вызов: зависимости изменились на [20], вычисляет и кэширует 2
counterCache.getCache([20]) // возвращает 2

// Проверка истории:
console.log(counterCache.getCacheOld()) // возвращает 1
`})}),`
`,c.jsx(n.h3,{id:`кэширование-данных-api`,children:`Кэширование данных API`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const apiCache = new CacheItem(async () => {
  const response = await fetch('/api/data')
  return response.json()
})

// Загружает данные из сети при первом запросе с ключом 'v1'
const data1 = await apiCache.getCacheAsync(['v1'])

// Возвращает данные мгновенно из кэша для последующих запросов 'v1'
const data2 = await apiCache.getCacheAsync(['v1'])
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};