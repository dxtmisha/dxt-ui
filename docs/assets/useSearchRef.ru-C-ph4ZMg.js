import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useSearchRef - Поиск по списку`}),`
`,c.jsx(n.h1,{id:`usesearchref`,children:c.jsx(n.code,{children:`useSearchRef`})}),`
`,c.jsx(n.p,{children:`Composable для реализации логики поиска и фильтрации по списку данных с поддержкой реактивности и подсветки совпадений.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: SearchListInput<T>`}),` — исходный список данных (массив, Ref или функция, возвращающая массив/Ref).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns?: SearchColumnsInput<T, K>`}),` — список колонок (ключей объекта), по которым выполняется поиск (массив, Ref или функция, возвращающая массив/Ref).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Ref<string>`}),` — внешняя реактивная ссылка на строку поиска. Если не передана, создается внутренняя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SearchOptionsInput`}),` — настройки поиска (объект, Ref или функция, возвращающая настройки/Ref):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — минимальное количество символов для активации поиска. По умолчанию: `,c.jsx(n.code,{children:`2`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delay?: number`}),` — задержка (debounce) перед выполнением поиска в мс. По умолчанию: `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findExactMatch?: boolean`}),` — если `,c.jsx(n.code,{children:`true`}),`, выполняется поиск по точной фразе. Если `,c.jsx(n.code,{children:`false`}),` (по умолчанию), поиск находит элементы, содержащие все введенные слова в любом порядке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`returnEverything?: boolean`}),` — если `,c.jsx(n.code,{children:`true`}),`, возвращает все элементы списка (неподходящие пометки `,c.jsx(n.code,{children:`searchActive: false`}),`). Если `,c.jsx(n.code,{children:`false`}),`, возвращает только найденные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classSearchName?: string`}),` — CSS класс для подсветки совпадений. По умолчанию: `,c.jsx(n.code,{children:`sys-search-selection`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch: ComputedRef<boolean>`}),` — активен ли поиск в данный момент (проверка лимита символов).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search: Ref<string>`}),` — текущая строка поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — статус загрузки (активен во время задержки `,c.jsx(n.code,{children:`delay`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listSearch: ComputedRef<SearchFormatList<T, K>>`}),` — отфильтрованный и отформатированный список результатов. Каждому элементу добавляются поля вида `,c.jsx(n.code,{children:`{column}Search`}),` с HTML-подсветкой и флаг `,c.jsx(n.code,{children:`searchActive`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — текущее количество элементов в списке результатов поиска (`,c.jsx(n.code,{children:`listSearch.value.length`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useSearchRef } from '@dxtmisha/functional'

const items = [
  { id: 1, name: 'Apple', category: 'Fruit' },
  { id: 2, name: 'Banana', category: 'Fruit' },
  { id: 3, name: 'Carrot', category: 'Vegetable' }
]

const { 
  search, 
  listSearch, 
  loading 
} = useSearchRef(items, ['name', 'category'], undefined, {
  delay: 300,
  limit: 2
})

// При вводе "app" в search.value:
// listSearch.value будет содержать { ..., nameSearch: '<span...>App</span>le', searchActive: true }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};