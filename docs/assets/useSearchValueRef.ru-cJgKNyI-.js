import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useSearchValueRef - Состояние и логика поиска`}),`
`,c.jsx(t.h1,{id:`usesearchvalueref`,children:c.jsx(t.code,{children:`useSearchValueRef`})}),`
`,c.jsxs(t.p,{children:[`Низкоуровневый composable для управления состоянием поискового запроса, обработки задержки (debounce) и создания регулярных выражений для сопоставления. Обычно используется внутри `,c.jsx(t.code,{children:`useSearchRef`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: SearchList<T, K>`}),` — настроенный экземпляр `,c.jsx(t.code,{children:`SearchList`}),`, используемый для управления параметрами и значениями.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Ref<string>`}),` — внешняя реактивная ссылка на строку поиска. Если не передана, создается внутренняя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions?: () => SearchOptions | undefined`}),` — Возвращает настройки поиска, применяемые перед каждым новым поиском.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search: Ref<string>`}),` — текущее значение поиска (меняется мгновенно).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchDelay: Ref<string>`}),` — значение поиска с учетом задержки (если задержка настроена).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` во время ожидания задержки `,c.jsx(t.code,{children:`delay`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-и-как-это-работает`,children:`Архитектура и как это работает`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useSearchValueRef`}),` изолирует логику задержки (`,c.jsx(t.code,{children:`debounce delay`}),`) от фактической фильтрации данных.
Когда пользователь вводит текст в `,c.jsx(t.code,{children:`search.value`}),`, composable:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Немедленно устанавливает `,c.jsx(t.code,{children:`loading.value = true`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Ожидает указанную задержку (`,c.jsx(t.code,{children:`delay`}),`) в миллисекундах.`]}),`
`,c.jsx(t.li,{children:`Если пользователь продолжает вводить текст в течение задержки, таймер сбрасывается.`}),`
`,c.jsxs(t.li,{children:[`По истечении таймера значение `,c.jsx(t.code,{children:`search.value`}),` копируется в `,c.jsx(t.code,{children:`searchDelay.value`}),`, и `,c.jsx(t.code,{children:`loading.value`}),` сбрасывается в `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Использование `,c.jsx(t.code,{children:`searchDelay.value`}),` вместо `,c.jsx(t.code,{children:`search.value`}),` для фильтрации гарантирует, что ресурсоёмкие операции поиска выполняются только после того, как пользователь перестанет печатать, что значительно повышает производительность на больших наборах данных.`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useSearchValueRef } from '@dxtmisha/functional'
import { SearchList } from '@dxtmisha/functional-basic'
import { ref } from 'vue'

const items = [{ id: 1, name: 'Apple' }]
const list = new SearchList(items, ['name'], undefined, { delay: 300 })
const { search, searchDelay, loading } = useSearchValueRef(list)

search.value = 'app'
// loading.value становится true
// Через 300мс searchDelay.value станет 'app' и loading.value станет false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};