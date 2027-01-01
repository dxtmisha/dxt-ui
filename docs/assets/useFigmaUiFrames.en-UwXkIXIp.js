import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaUiFrames - Observing top-level frames`}),`
`,c.jsx(r.h1,{id:`usefigmauiframes`,children:c.jsx(r.code,{children:`useFigmaUiFrames`})}),`
`,c.jsx(r.p,{children:`A composable for retrieving and observing the list of top-level frames and sections from the current Figma page. It uses global caching to ensure data consistency across multiple component instances.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Returns:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`frames: ComputedRef<UiFigmaFramesList>`}),` — A computed reference to the list of top-level frames (names, IDs, and screenshots).`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`loading: ComputedRef<boolean>`}),` — A reactive flag indicating if the frame list is being fetched.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useFigmaUiFrames } from '@dxtmisha/figma-ref'

const { frames, loading } = useFigmaUiFrames()

// 'frames' contains a list of frame objects with visual previews
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};