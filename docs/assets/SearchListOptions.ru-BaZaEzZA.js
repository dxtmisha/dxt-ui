import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/SearchListOptions - Управление Опциями Списка Поиска`}),`
`,c.jsx(n.h1,{id:`класс-searchlistoptions`,children:`Класс SearchListOptions`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`SearchListOptions`}),` отвечает за управление и предоставление доступа к параметрам конфигурации, используемым в системе `,c.jsx(n.code,{children:`SearchList`}),`. Он гарантирует использование значений по умолчанию, когда конкретные параметры не указаны.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная конфигурация`}),` — предоставляет единую точку доступа ко всем настройкам, связанным с поиском.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обработка значений по умолчанию`}),` — автоматически применяет разумные параметры (например, лимит, задержку), если они отсутствуют в предоставленных опциях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Interface`}),` — поддерживает цепочку вызовов для установки новых опций.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`SearchListOptions(options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SearchOptions`}),` — объект, содержащий конфигурацию поиска.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({
  limit: 3,
  delay: 300,
  findExactMatch: true
})

console.log(options.getLimit()) // 3
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): SearchOptions`}),` — Возвращает текущий объект настроек поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLimit(): number`}),` — Возвращает минимальное количество символов, необходимое для запуска поиска (по умолчанию `,c.jsx(n.code,{children:`2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getReturnEverything(): boolean`}),` — Возвращает, следует ли возвращать все элементы, даже если они не соответствуют поисковому запросу (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDelay(): number`}),` — Возвращает задержку поиска в миллисекундах (по умолчанию `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFindExactMatch(): boolean`}),` — Возвращает, следует ли выполнять поиск с точным совпадением (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClassName(): string`}),` — Возвращает имя CSS-класса, используемое для выделения совпадений (по умолчанию `,c.jsx(n.code,{children:`'sys-search-selection'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка-сеттеры`,children:`Настройка (Сеттеры)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: SearchOptions): this`}),` — Устанавливает новые опции поиска и возвращает текущий экземпляр для цепочки вызовов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`searchoptions`,children:`SearchOptions`}),`
`,c.jsx(n.p,{children:`Основной объект конфигурации для системы поиска. Все поля необязательны:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — минимальное количество символов для запуска поиска. По умолчанию: `,c.jsx(n.code,{children:`2`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`returnEverything?: boolean`}),` — если `,c.jsx(n.code,{children:`true`}),`, возвращает все элементы независимо от совпадения. По умолчанию: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delay?: number`}),` — задержка перед выполнением поиска в миллисекундах. По умолчанию: `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findExactMatch?: boolean`}),` — включает поиск непрерывной фразы. По умолчанию: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classSearchName?: string`}),` — CSS класс для выделения совпадений. По умолчанию: `,c.jsx(n.code,{children:`'sys-search-selection'`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setOptions()`}),` полностью заменяет объект, а не объединяет его с предыдущим; вызов без аргумента возвращает значения по умолчанию. Переданный объект хранится по ссылке, `,c.jsx(n.code,{children:`getOptions()`}),` возвращает его же. Значения `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),` и пустое имя класса сохраняются благодаря `,c.jsx(n.code,{children:`??`}),`. Сам класс не запускает таймеры: `,c.jsx(n.code,{children:`delay`}),` читает `,c.jsx(n.code,{children:`useSearchValueRef`}),`. Для обновления matcher используйте `,c.jsx(n.code,{children:`SearchList.setOptions()`}),`. `,c.jsx(n.code,{children:`findExactMatch`}),` означает непрерывную фразу внутри строки, без учёта регистра.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};