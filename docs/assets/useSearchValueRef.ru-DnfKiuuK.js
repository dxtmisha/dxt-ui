import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useSearchValueRef - Состояние и логика поиска`}),`
`,c.jsx(n.h1,{id:`usesearchvalueref`,children:c.jsx(n.code,{children:`useSearchValueRef`})}),`
`,c.jsxs(n.p,{children:[`Низкоуровневый composable для управления состоянием поискового запроса, обработки задержки (debounce) и создания регулярных выражений для сопоставления. Обычно используется внутри `,c.jsx(n.code,{children:`useSearchRef`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: SearchList<T, K>`}),` — настроенный экземпляр `,c.jsx(n.code,{children:`SearchList`}),`, используемый для управления параметрами и значениями.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Ref<string>`}),` — внешняя реактивная ссылка на строку поиска. Если не передана, создается внутренняя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions?: () => SearchOptions | undefined`}),` — Возвращает настройки поиска, применяемые перед каждым новым поиском.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search: Ref<string>`}),` — текущее значение поиска (меняется мгновенно).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchDelay: Ref<string>`}),` — значение поиска с учетом задержки (если задержка настроена).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` во время ожидания задержки `,c.jsx(n.code,{children:`delay`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-и-как-это-работает`,children:`Архитектура и как это работает`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useSearchValueRef`}),` изолирует логику задержки (`,c.jsx(n.code,{children:`debounce delay`}),`) от фактической фильтрации данных.
Когда пользователь вводит текст в `,c.jsx(n.code,{children:`search.value`}),`, composable:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Немедленно устанавливает `,c.jsx(n.code,{children:`loading.value = true`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Ожидает указанную задержку (`,c.jsx(n.code,{children:`delay`}),`) в миллисекундах.`]}),`
`,c.jsx(n.li,{children:`Если пользователь продолжает вводить текст в течение задержки, таймер сбрасывается.`}),`
`,c.jsxs(n.li,{children:[`По истечении таймера значение `,c.jsx(n.code,{children:`search.value`}),` копируется в `,c.jsx(n.code,{children:`searchDelay.value`}),`, и `,c.jsx(n.code,{children:`loading.value`}),` сбрасывается в `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Использование `,c.jsx(n.code,{children:`searchDelay.value`}),` вместо `,c.jsx(n.code,{children:`search.value`}),` для фильтрации гарантирует, что ресурсоёмкие операции поиска выполняются только после того, как пользователь перестанет печатать, что значительно повышает производительность на больших наборах данных.`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useSearchValueRef } from '@dxtmisha/functional'
import { SearchList } from '@dxtmisha/functional-basic'
import { ref } from 'vue'

const items = [{ id: 1, name: 'Apple' }]
const list = new SearchList(items, ['name'], undefined, { delay: 300 })
const { search, searchDelay, loading } = useSearchValueRef(list)

search.value = 'app'
// loading.value становится true
// Через 300мс searchDelay.value станет 'app' и loading.value станет false
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};