import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma-ref/Composables/useFigmaFrameStyles - Quản lý style của frame`}),`
`,c.jsx(t.h1,{id:`usefigmaframestyles`,children:c.jsx(t.code,{children:`useFigmaFrameStyles`})}),`
`,c.jsx(t.p,{children:`Một composable để quản lý và quan sát các style của frame từ Figma.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles: ComputedRef<UiFigmaFrameStylesMessengerResponse>`}),` — Danh sách phản hồi các style của frame.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`send(attributes: UiFigmaFrameStylesMessengerAttributes): void`}),` — Phương thức để gửi yêu cầu lấy hoặc cập nhật style cho các node cụ thể.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-vue`,children:`<script setup lang="ts">
import { useFigmaFrameStyles } from '@dxtmisha/figma-ref'

const { styles, send } = useFigmaFrameStyles()

// Yêu cầu style cho các node cụ thể
const updateStyles = () => {
  send({ ids: ['1:10', '1:20'], children: true })
}
<\/script>

<template>
  <div>
    <button @click="updateStyles">Cập nhật Styles</button>
    <pre>{{ styles }}</pre>
  </div>
</template>
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};