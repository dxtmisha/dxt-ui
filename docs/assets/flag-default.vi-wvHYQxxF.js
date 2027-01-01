import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/flags/Giá trị mặc định (default)`}),`
`,c.jsx(t.h1,{id:`giá-trị-mặc-định-default`,children:`Giá trị mặc định (default)`}),`
`,c.jsxs(t.p,{children:[`Cờ `,c.jsx(t.code,{children:`_default`}),` xác định một giá trị dự phòng cho một thuộc tính, giá trị này được sử dụng trong `,c.jsx(t.code,{children:`props.ts`}),` và `,c.jsx(t.code,{children:`defaults`}),` của thành phần nếu không có giá trị cụ thể nào được cung cấp.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Cấu hình đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "~size": {
      "sm": { "height": "32px" },
      "md": { "height": "40px" },
      "_default": "md"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả (TypeScript):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`export const defaults = {
  size: 'md'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};