import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useLazyRef - Lazy loading`}),`
`,c.jsx(t.h1,{id:`uselazyref`,children:c.jsx(t.code,{children:`useLazyRef`})}),`
`,c.jsxs(t.p,{children:[`Composable for initializing the tracking of an element's appearance on the screen using `,c.jsx(t.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsx(t.p,{children:`The same element can be registered multiple times. Each registration has independent state and cleanup; a new registration immediately receives the latest intersection state. Native observation starts once and ends when the last registration is removed.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: IntersectionObserverInit`}),` — options for `,c.jsx(t.code,{children:`IntersectionObserver`}),`. Default: `,c.jsx(t.code,{children:`{ rootMargin: '128px 0px' }`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Returns:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`intersectionObserver: IntersectionObserver | undefined`}),` — the `,c.jsx(t.code,{children:`IntersectionObserver`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(element?: HTMLElement, status?: ShallowRef<boolean>): LazyItem | undefined`}),` — selects a registration by the status ref returned from `,c.jsx(t.code,{children:`addLazyItem`}),`; without `,c.jsx(t.code,{children:`status`}),`, returns the element's first active registration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addLazyItem(element: Ref<HTMLElement | undefined>): ShallowRef<boolean>`}),` — adds an element for tracking and returns its visibility status ref.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeLazyItem(element?: HTMLElement): void`}),` — removes all registrations of the specified element from tracking.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disconnectLazy(): void`}),` — stops all tracking and disconnects the observer.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref, watch } from 'vue'
import { useLazyRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { addLazyItem } = useLazyRef({ rootMargin: '200px' })

const isVisible = addLazyItem(element)

watch(isVisible, (visible) => {
  if (visible) {
    console.log('Element is now visible!')
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};