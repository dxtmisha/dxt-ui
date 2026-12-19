import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useLazyRef - Lazy loading`}),`
`,c.jsx(n.h1,{id:`uselazyref`,children:c.jsx(n.code,{children:`useLazyRef`})}),`
`,c.jsxs(n.p,{children:[`Composable for initializing the tracking of an element's appearance on the screen using `,c.jsx(n.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsx(n.p,{children:`The same element can be registered multiple times. Each registration has independent state and cleanup; a new registration immediately receives the latest intersection state. Native observation starts once and ends when the last registration is removed.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: IntersectionObserverInit`}),` — options for `,c.jsx(n.code,{children:`IntersectionObserver`}),`. Default: `,c.jsx(n.code,{children:`{ rootMargin: '128px 0px' }`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Returns:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`intersectionObserver: IntersectionObserver | undefined`}),` — the `,c.jsx(n.code,{children:`IntersectionObserver`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(element?: HTMLElement, status?: ShallowRef<boolean>): LazyItem | undefined`}),` — selects a registration by the status ref returned from `,c.jsx(n.code,{children:`addLazyItem`}),`; without `,c.jsx(n.code,{children:`status`}),`, returns the element's first active registration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addLazyItem(element: Ref<HTMLElement | undefined>): ShallowRef<boolean>`}),` — adds an element for tracking and returns its visibility status ref.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeLazyItem(element?: HTMLElement): void`}),` — removes all registrations of the specified element from tracking.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disconnectLazy(): void`}),` — stops all tracking and disconnects the observer.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref, watch } from 'vue'
import { useLazyRef } from '@dxtmisha/functional'

const element = ref<HTMLElement>()
const { addLazyItem } = useLazyRef({ rootMargin: '200px' })

const isVisible = addLazyItem(element)

watch(isVisible, (visible) => {
  if (visible) {
    console.log('Element is now visible!')
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};