import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-ref/Composables/useFigmaFrameStyles - Managing frame styles`}),`
`,c.jsx(r.h1,{id:`usefigmaframestyles`,children:c.jsx(r.code,{children:`useFigmaFrameStyles`})}),`
`,c.jsx(r.p,{children:`A composable for managing and observing frame styles from Figma.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Returns:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`styles: ComputedRef<UiFigmaFrameStylesMessengerResponse>`}),` — A reactive list of frame styles.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`send(attributes: UiFigmaFrameStylesMessengerAttributes): void`}),` — A method for sending a request to retrieve or update styles for specific nodes.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-vue`,children:`<script setup lang="ts">
import { useFigmaFrameStyles } from '@dxtmisha/figma-ref'

const { styles, send } = useFigmaFrameStyles()

// Requesting styles for specific nodes
const updateStyles = () => {
  send({ ids: ['1:10', '1:20'], children: true })
}
<\/script>

<template>
  <div>
    <button @click="updateStyles">Update Styles</button>
    <pre>{{ styles }}</pre>
  </div>
</template>
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};