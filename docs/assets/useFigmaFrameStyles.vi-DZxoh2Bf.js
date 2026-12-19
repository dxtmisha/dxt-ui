import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma-ref/Composables/useFigmaFrameStyles - Quản lý style của frame`}),`
`,c.jsx(n.h1,{id:`usefigmaframestyles`,children:c.jsx(n.code,{children:`useFigmaFrameStyles`})}),`
`,c.jsx(n.p,{children:`Một composable để quản lý và quan sát các style của frame từ Figma.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Trả về:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styles: ComputedRef<UiFigmaFrameStylesMessengerResponse>`}),` — Danh sách phản hồi các style của frame.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`send(attributes: UiFigmaFrameStylesMessengerAttributes): void`}),` — Phương thức để gửi yêu cầu lấy hoặc cập nhật style cho các node cụ thể.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-vue`,children:`<script setup lang="ts">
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};