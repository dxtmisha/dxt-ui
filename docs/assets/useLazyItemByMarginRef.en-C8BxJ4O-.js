import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useLazyItemByMarginRef - Lazy loading by margin`}),`
`,c.jsx(n.h1,{id:`uselazyitembymarginref`,children:c.jsx(n.code,{children:`useLazyItemByMarginRef`})}),`
`,c.jsxs(n.p,{children:[`Composable for tracking the appearance of an element on the screen using `,c.jsx(n.code,{children:`IntersectionObserver`}),`. It is optimized by using a single observer instance for the same `,c.jsx(n.code,{children:`rootMargin`}),` values.`]}),`
`,c.jsxs(n.p,{children:[`Multiple calls for the same element and margin create independent registrations. `,c.jsx(n.code,{children:`lazyItem`}),` belongs to the current registration, and `,c.jsx(n.code,{children:`removeLazyItem()`}),` removes only that registration. It is also released when the scope that owns the hook stops. The element remains observed while at least one registration is active.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefType<HTMLElement | undefined>`}),` — reactive reference to the tracked HTML element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rootMargin: string`}),` — margin for `,c.jsx(n.code,{children:`IntersectionObserver`}),` (e.g., `,c.jsx(n.code,{children:`'100px 0px'`}),`). Defaults to `,c.jsx(n.code,{children:`'128px 0px'`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lazyItemStatus: ShallowRef<boolean>`}),` — element visibility status (whether it intersects the area considering `,c.jsx(n.code,{children:`rootMargin`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lazyItem: LazyItem | undefined`}),` — (getter) object with detailed tracking information (ratio, entry, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeLazyItem: () => void`}),` — removes only the current registration from tracking.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useLazyItemByMarginRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { lazyItemStatus } = useLazyItemByMarginRef(element, '128px 0px')

// lazyItemStatus.value will become true when the element is within 128px of the viewport
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};