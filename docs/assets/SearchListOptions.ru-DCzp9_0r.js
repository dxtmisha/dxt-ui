import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/SearchListOptions - Управление Опциями Списка Поиска`}),`
`,c.jsx(t.h1,{id:`класс-searchlistoptions`,children:`Класс SearchListOptions`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`SearchListOptions`}),` отвечает за управление и предоставление доступа к параметрам конфигурации, используемым в системе `,c.jsx(t.code,{children:`SearchList`}),`. Он гарантирует использование значений по умолчанию, когда конкретные параметры не указаны.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная конфигурация`}),` — предоставляет единую точку доступа ко всем настройкам, связанным с поиском.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обработка значений по умолчанию`}),` — автоматически применяет разумные параметры (например, лимит, задержку), если они отсутствуют в предоставленных опциях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Interface`}),` — поддерживает цепочку вызовов для установки новых опций.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`SearchListOptions(options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: SearchOptions`}),` — объект, содержащий конфигурацию поиска.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({
  limit: 3,
  delay: 300,
  findExactMatch: true
})

console.log(options.getLimit()) // 3
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(): SearchOptions`}),` — Возвращает текущий объект настроек поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLimit(): number`}),` — Возвращает минимальное количество символов, необходимое для запуска поиска (по умолчанию `,c.jsx(t.code,{children:`2`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getReturnEverything(): boolean`}),` — Возвращает, следует ли возвращать все элементы, даже если они не соответствуют поисковому запросу (по умолчанию `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDelay(): number`}),` — Возвращает задержку поиска в миллисекундах (по умолчанию `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFindExactMatch(): boolean`}),` — Возвращает, следует ли выполнять поиск с точным совпадением (по умолчанию `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getClassName(): string`}),` — Возвращает имя CSS-класса, используемое для выделения совпадений (по умолчанию `,c.jsx(t.code,{children:`'sys-search-selection'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка-сеттеры`,children:`Настройка (Сеттеры)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOptions(options?: SearchOptions): this`}),` — Устанавливает новые опции поиска и возвращает текущий экземпляр для цепочки вызовов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`searchoptions`,children:`SearchOptions`}),`
`,c.jsx(t.p,{children:`Основной объект конфигурации для системы поиска. Все поля необязательны:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — минимальное количество символов для запуска поиска. По умолчанию: `,c.jsx(t.code,{children:`2`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`returnEverything?: boolean`}),` — если `,c.jsx(t.code,{children:`true`}),`, возвращает все элементы независимо от совпадения. По умолчанию: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delay?: number`}),` — задержка перед выполнением поиска в миллисекундах. По умолчанию: `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findExactMatch?: boolean`}),` — включает поиск непрерывной фразы. По умолчанию: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classSearchName?: string`}),` — CSS класс для выделения совпадений. По умолчанию: `,c.jsx(t.code,{children:`'sys-search-selection'`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setOptions()`}),` полностью заменяет объект, а не объединяет его с предыдущим; вызов без аргумента возвращает значения по умолчанию. Переданный объект хранится по ссылке, `,c.jsx(t.code,{children:`getOptions()`}),` возвращает его же. Значения `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),` и пустое имя класса сохраняются благодаря `,c.jsx(t.code,{children:`??`}),`. Сам класс не запускает таймеры: `,c.jsx(t.code,{children:`delay`}),` читает `,c.jsx(t.code,{children:`useSearchValueRef`}),`. Для обновления matcher используйте `,c.jsx(t.code,{children:`SearchList.setOptions()`}),`. `,c.jsx(t.code,{children:`findExactMatch`}),` означает непрерывную фразу внутри строки, без учёта регистра.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};