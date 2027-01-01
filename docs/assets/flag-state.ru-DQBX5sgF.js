import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/flags/Состояние (state)`}),`
`,c.jsx(r.h1,{id:`состояние-state`,children:`Состояние (state)`}),`
`,c.jsxs(r.p,{children:[`Флаг `,c.jsx(r.code,{children:`_state: true`}),` позволяет явно пометить узел как состояние (псевдокласс). Это требуется, если имя узла не распознается автоматическим парсером. Свойства будут автоматически обернуты в селектор состояния (`,c.jsx(r.code,{children:`&:name { ... }`}),`).`]}),`
`,c.jsx(r.p,{children:c.jsxs(r.strong,{children:[`Входная конфигурация (`,c.jsx(r.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-json`,children:`{
  "button": {
    "my-custom-state": {
      "_state": true,
      "opacity": "0.5"
    }
  }
}
`})}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Результат (SCSS):`})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-scss`,children:`.button {
  &:my-custom-state {
    opacity: 0.5;
  }
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};