import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useLoadingRef - Статус загрузки`}),`
`,c.jsx(t.h1,{id:`useloadingref`,children:c.jsx(t.code,{children:`useLoadingRef`})}),`
`,c.jsxs(t.p,{children:[`Composable для подписки на глобальное состояние загрузки в `,c.jsx(t.strong,{children:`Vue 3`}),`. Считывает начальное состояние через `,c.jsx(t.code,{children:`Loading.is()`}),`, подписывается на глобальные события загрузки в браузере и возвращает реактивную ссылку `,c.jsx(t.strong,{children:`только для чтения`}),`, обёрнутую в `,c.jsx(t.code,{children:`computed`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивность только для чтения`}),`: Возвращает `,c.jsx(t.code,{children:`ShallowRef<boolean>`}),` на основе `,c.jsx(t.code,{children:`computed`}),`, что защищает состояние от случайной мутации извне.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая очистка`}),`: При вызове внутри компонента или активного `,c.jsx(t.code,{children:`effectScope`}),` слушатель событий автоматически удаляется через `,c.jsx(t.code,{children:`onScopeDispose`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Работа вне области эффектов`}),`: При вызове без активного `,c.jsx(t.code,{children:`effectScope`}),` слушатель событий в браузере остаётся активным на всё время жизни страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность для SSR`}),`: Использует `,c.jsx(t.code,{children:`isDomRuntime()`}),`, чтобы не регистрировать DOM-слушатели на сервере, но при этом читать начальный статус загрузки.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Возвращает (`,c.jsx(t.code,{children:`ShallowRef<boolean>`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Реактивная ссылка только для чтения на текущий глобальный статус загрузки.`}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useLoadingRef } from '@dxtmisha/functional'

// Внутри setup() компонента — очищается автоматически при размонтировании
const isLoading = useLoadingRef()

// Вне компонента — управляйте жизненным циклом вручную через effectScope
const scope = effectScope()
const scopedLoading = scope.run(() => useLoadingRef())

// Остановите прослушивание, когда подписка больше не нужна
scope.stop()
`})}),`
`,c.jsx(t.h2,{id:`ssr-и-инициализация`,children:`SSR и инициализация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`На сервере (SSR)`}),`: `,c.jsx(t.code,{children:`isDomRuntime()`}),` возвращает `,c.jsx(t.code,{children:`false`}),`. Читается только начальное значение из `,c.jsx(t.code,{children:`Loading.is()`}),`, слушатели браузерных событий не регистрируются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`В браузере (DOM)`}),`: Регистрирует слушатель через `,c.jsx(t.code,{children:`Loading.registrationEvent`}),` для обновления внутреннего `,c.jsx(t.code,{children:`shallowRef`}),` при получении `,c.jsx(t.code,{children:`CustomEvent<LoadingDetail>`}),`. Если `,c.jsx(t.code,{children:`getCurrentScope()`}),` возвращает активную область эффектов, вызов `,c.jsx(t.code,{children:`Loading.unregistrationEvent`}),` планируется в `,c.jsx(t.code,{children:`onScopeDispose`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};