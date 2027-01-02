import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/properties/flags/Thay thế (replace)`}),`
`,c.jsx(t.h1,{id:`thay-thế-replace`,children:`Thay thế (replace)`}),`
`,c.jsxs(t.p,{children:[`Cờ `,c.jsx(t.code,{children:`_replace`}),` cho phép sửa đổi giá trị hoặc tên cuối cùng bằng biểu thức chính quy. Nó yêu cầu một đối tượng với các trường `,c.jsx(t.code,{children:`pattern`}),`, `,c.jsx(t.code,{children:`flags`}),` và `,c.jsx(t.code,{children:`replace`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Cấu hình đầu vào (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": {
      "value": "12px",
      "_replace": {
        "pattern": "px",
        "replace": "rem",
        "flags": "g"
      }
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  padding: 12rem;
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};