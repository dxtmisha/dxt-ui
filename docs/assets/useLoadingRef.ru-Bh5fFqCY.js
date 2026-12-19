import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useLoadingRef - Статус загрузки`}),`
`,c.jsx(n.h1,{id:`useloadingref`,children:c.jsx(n.code,{children:`useLoadingRef`})}),`
`,c.jsxs(n.p,{children:[`Composable для подписки на глобальное состояние загрузки в `,c.jsx(n.strong,{children:`Vue 3`}),`. Считывает начальное состояние через `,c.jsx(n.code,{children:`Loading.is()`}),`, подписывается на глобальные события загрузки в браузере и возвращает реактивную ссылку `,c.jsx(n.strong,{children:`только для чтения`}),`, обёрнутую в `,c.jsx(n.code,{children:`computed`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивность только для чтения`}),`: Возвращает `,c.jsx(n.code,{children:`ShallowRef<boolean>`}),` на основе `,c.jsx(n.code,{children:`computed`}),`, что защищает состояние от случайной мутации извне.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая очистка`}),`: При вызове внутри компонента или активного `,c.jsx(n.code,{children:`effectScope`}),` слушатель событий автоматически удаляется через `,c.jsx(n.code,{children:`onScopeDispose`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Работа вне области эффектов`}),`: При вызове без активного `,c.jsx(n.code,{children:`effectScope`}),` слушатель событий в браузере остаётся активным на всё время жизни страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность для SSR`}),`: Использует `,c.jsx(n.code,{children:`isDomRuntime()`}),`, чтобы не регистрировать DOM-слушатели на сервере, но при этом читать начальный статус загрузки.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Возвращает (`,c.jsx(n.code,{children:`ShallowRef<boolean>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Реактивная ссылка только для чтения на текущий глобальный статус загрузки.`}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useLoadingRef } from '@dxtmisha/functional'

// Внутри setup() компонента — очищается автоматически при размонтировании
const isLoading = useLoadingRef()

// Вне компонента — управляйте жизненным циклом вручную через effectScope
const scope = effectScope()
const scopedLoading = scope.run(() => useLoadingRef())

// Остановите прослушивание, когда подписка больше не нужна
scope.stop()
`})}),`
`,c.jsx(n.h2,{id:`ssr-и-инициализация`,children:`SSR и инициализация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`На сервере (SSR)`}),`: `,c.jsx(n.code,{children:`isDomRuntime()`}),` возвращает `,c.jsx(n.code,{children:`false`}),`. Читается только начальное значение из `,c.jsx(n.code,{children:`Loading.is()`}),`, слушатели браузерных событий не регистрируются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`В браузере (DOM)`}),`: Регистрирует слушатель через `,c.jsx(n.code,{children:`Loading.registrationEvent`}),` для обновления внутреннего `,c.jsx(n.code,{children:`shallowRef`}),` при получении `,c.jsx(n.code,{children:`CustomEvent<LoadingDetail>`}),`. Если `,c.jsx(n.code,{children:`getCurrentScope()`}),` возвращает активную область эффектов, вызов `,c.jsx(n.code,{children:`Loading.unregistrationEvent`}),` планируется в `,c.jsx(n.code,{children:`onScopeDispose`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};