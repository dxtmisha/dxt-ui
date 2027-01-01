import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useLazyItemByMarginRef - Lazy loading by margin`}),`
`,c.jsx(t.h1,{id:`uselazyitembymarginref`,children:c.jsx(t.code,{children:`useLazyItemByMarginRef`})}),`
`,c.jsxs(t.p,{children:[`Composable for tracking the appearance of an element on the screen using `,c.jsx(t.code,{children:`IntersectionObserver`}),`. It is optimized by using a single observer instance for the same `,c.jsx(t.code,{children:`rootMargin`}),` values.`]}),`
`,c.jsxs(t.p,{children:[`Multiple calls for the same element and margin create independent registrations. `,c.jsx(t.code,{children:`lazyItem`}),` belongs to the current registration, and `,c.jsx(t.code,{children:`removeLazyItem()`}),` removes only that registration. It is also released when the scope that owns the hook stops. The element remains observed while at least one registration is active.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefType<HTMLElement | undefined>`}),` — reactive reference to the tracked HTML element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rootMargin: string`}),` — margin for `,c.jsx(t.code,{children:`IntersectionObserver`}),` (e.g., `,c.jsx(t.code,{children:`'100px 0px'`}),`). Defaults to `,c.jsx(t.code,{children:`'128px 0px'`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lazyItemStatus: ShallowRef<boolean>`}),` — element visibility status (whether it intersects the area considering `,c.jsx(t.code,{children:`rootMargin`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lazyItem: LazyItem | undefined`}),` — (getter) object with detailed tracking information (ratio, entry, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeLazyItem: () => void`}),` — removes only the current registration from tracking.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useLazyItemByMarginRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { lazyItemStatus } = useLazyItemByMarginRef(element, '128px 0px')

// lazyItemStatus.value will become true when the element is within 128px of the viewport
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};