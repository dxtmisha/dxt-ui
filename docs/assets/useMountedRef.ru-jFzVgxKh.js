import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useMountedRef - Состояние монтирования компонента`}),`
`,c.jsx(r.h1,{id:`usemountedref`,children:c.jsx(r.code,{children:`useMountedRef`})}),`
`,c.jsxs(r.p,{children:[`Composable, отслеживающий, смонтирован ли `,c.jsx(r.strong,{children:`текущий экземпляр Vue-компонента`}),` на клиенте. Во время SSR и начального setup значение равно `,c.jsx(r.code,{children:`false`}),`, после монтирования становится `,c.jsx(r.code,{children:`true`}),`, а при размонтировании снова `,c.jsx(r.code,{children:`false`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Возвращает:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`ShallowRef<boolean>`}),` — `,c.jsx(r.code,{children:`true`}),`, пока компонент смонтирован.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useMountedRef } from '@dxtmisha/functional'
import { watch } from 'vue'

const isMounted = useMountedRef()

watch(isMounted, (value) => {
  if (value) {
    // здесь можно выполнять код только для браузера
  }
})
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};