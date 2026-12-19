import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/properties/flags/Thay thế (replace)`}),`
`,c.jsx(n.h1,{id:`thay-thế-replace`,children:`Thay thế (replace)`}),`
`,c.jsxs(n.p,{children:[`Cờ `,c.jsx(n.code,{children:`_replace`}),` cho phép sửa đổi giá trị hoặc tên cuối cùng bằng biểu thức chính quy. Nó yêu cầu một đối tượng với các trường `,c.jsx(n.code,{children:`pattern`}),`, `,c.jsx(n.code,{children:`flags`}),` và `,c.jsx(n.code,{children:`replace`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Cấu hình đầu vào (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Kết quả (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  padding: 12rem;
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};