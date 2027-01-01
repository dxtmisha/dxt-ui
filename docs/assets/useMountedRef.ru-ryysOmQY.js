import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useMountedRef - Состояние монтирования компонента`}),`
`,c.jsx(t.h1,{id:`usemountedref`,children:c.jsx(t.code,{children:`useMountedRef`})}),`
`,c.jsxs(t.p,{children:[`Composable, отслеживающий, смонтирован ли `,c.jsx(t.strong,{children:`текущий экземпляр Vue-компонента`}),` на клиенте. Во время SSR и начального setup значение равно `,c.jsx(t.code,{children:`false`}),`, после монтирования становится `,c.jsx(t.code,{children:`true`}),`, а при размонтировании снова `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ShallowRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, пока компонент смонтирован.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useMountedRef } from '@dxtmisha/functional'
import { watch } from 'vue'

const isMounted = useMountedRef()

watch(isMounted, (value) => {
  if (value) {
    // здесь можно выполнять код только для браузера
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};