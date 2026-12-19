import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FocusDirectionCoordinates - 2D Spatial Navigation Calculator`}),`
`,c.jsx(n.h1,{id:`focusdirectioncoordinates-class`,children:`FocusDirectionCoordinates Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),` class is a `,c.jsx(n.strong,{children:`Spatial Geometry Utility Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` used by `,c.jsx(n.code,{children:`FocusDirectionInclude`}),` to compute element center points and find the nearest focusable sibling candidate in a given arrow-key direction.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2D Spatial Nearest Lookup`}),` — evaluates candidate element centers via `,c.jsx(n.code,{children:`getBoundingClientRect()`}),` and selects the closest candidate matching the requested arrow direction (`,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowRight`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cross-Axis Alignment Priority`}),` — applies a `,c.jsx(n.code,{children:`4x`}),` weight multiplier to squared orthogonal distance so elements aligned on the same row or column take priority over closer diagonal items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Direction Threshold Guard`}),` — enforces a `,c.jsx(n.code,{children:`1px`}),` minimum offset along the primary axis to ignore overlapping or sub-pixel-jittered siblings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Early-Exit Optimization`}),` — validates supported arrow directions and non-empty selectors before querying the DOM or reading bounding rectangles.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — skips DOM measurements safely when `,c.jsx(n.code,{children:`active.get()`}),` or `,c.jsx(n.code,{children:`active.getElement()`}),` resolves to `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the 2D coordinate calculator with the active element manager and candidate selector.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active: FocusDirectionActive<E>`}),` — Active descendant state manager used to resolve the active item and container element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS selector matching focusable candidate elements inside the container.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FocusDirectionCoordinates<E>`}),` — Initialized coordinate calculator instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive, FocusDirectionCoordinates } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(container, '.grid__item')
const coordinates = new FocusDirectionCoordinates(active, '.grid__item')
`})}),`
`,c.jsx(n.h3,{id:`candidate-lookup`,children:`Candidate Lookup`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findNearest(direction: string): HTMLElement | undefined`}),` — Finds and returns the nearest candidate element in the specified arrow direction (`,c.jsx(n.code,{children:`'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight'`}),`), or `,c.jsx(n.code,{children:`undefined`}),` if no valid candidate exists.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`focuscoordinates`,children:`FocusCoordinates`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`x: number`}),` — Horizontal coordinate of an element center or coordinate delta.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`y: number`}),` — Vertical coordinate of an element center or coordinate delta.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FocusDirectionCoordinates`}),` is instantiated inside `,c.jsx(n.code,{children:`FocusDirectionInclude`}),` and exposed via `,c.jsx(n.code,{children:`getCoordinates()`}),`, powering directional arrow-key movement in `,c.jsx(n.code,{children:`move()`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.grid__item'
)

const nextElement = focusDirection.getCoordinates().findNearest('ArrowRight')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};