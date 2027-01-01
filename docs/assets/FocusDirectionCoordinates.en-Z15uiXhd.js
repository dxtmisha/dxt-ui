import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FocusDirectionCoordinates - 2D Spatial Navigation Calculator`}),`
`,c.jsx(t.h1,{id:`focusdirectioncoordinates-class`,children:`FocusDirectionCoordinates Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),` class is a `,c.jsx(t.strong,{children:`Spatial Geometry Utility Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` used by `,c.jsx(t.code,{children:`FocusDirectionInclude`}),` to compute element center points and find the nearest focusable sibling candidate in a given arrow-key direction.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`2D Spatial Nearest Lookup`}),` — evaluates candidate element centers via `,c.jsx(t.code,{children:`getBoundingClientRect()`}),` and selects the closest candidate matching the requested arrow direction (`,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowRight`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cross-Axis Alignment Priority`}),` — applies a `,c.jsx(t.code,{children:`4x`}),` weight multiplier to squared orthogonal distance so elements aligned on the same row or column take priority over closer diagonal items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direction Threshold Guard`}),` — enforces a `,c.jsx(t.code,{children:`1px`}),` minimum offset along the primary axis to ignore overlapping or sub-pixel-jittered siblings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Early-Exit Optimization`}),` — validates supported arrow directions and non-empty selectors before querying the DOM or reading bounding rectangles.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — skips DOM measurements safely when `,c.jsx(t.code,{children:`active.get()`}),` or `,c.jsx(t.code,{children:`active.getElement()`}),` resolves to `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the 2D coordinate calculator with the active element manager and candidate selector.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active: FocusDirectionActive<E>`}),` — Active descendant state manager used to resolve the active item and container element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS selector matching focusable candidate elements inside the container.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FocusDirectionCoordinates<E>`}),` — Initialized coordinate calculator instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive, FocusDirectionCoordinates } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(container, '.grid__item')
const coordinates = new FocusDirectionCoordinates(active, '.grid__item')
`})}),`
`,c.jsx(t.h3,{id:`candidate-lookup`,children:`Candidate Lookup`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findNearest(direction: string): HTMLElement | undefined`}),` — Finds and returns the nearest candidate element in the specified arrow direction (`,c.jsx(t.code,{children:`'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight'`}),`), or `,c.jsx(t.code,{children:`undefined`}),` if no valid candidate exists.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`focuscoordinates`,children:`FocusCoordinates`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`x: number`}),` — Horizontal coordinate of an element center or coordinate delta.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`y: number`}),` — Vertical coordinate of an element center or coordinate delta.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FocusDirectionCoordinates`}),` is instantiated inside `,c.jsx(t.code,{children:`FocusDirectionInclude`}),` and exposed via `,c.jsx(t.code,{children:`getCoordinates()`}),`, powering directional arrow-key movement in `,c.jsx(t.code,{children:`move()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.grid__item'
)

const nextElement = focusDirection.getCoordinates().findNearest('ArrowRight')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};