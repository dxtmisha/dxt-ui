import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/flags/Полное значение (fullValue)`}),`
`,c.jsx(t.h1,{id:`полное-значение-fullvalue`,children:`Полное значение (fullValue)`}),`
`,c.jsxs(t.p,{children:[`Флаг `,c.jsx(t.code,{children:`_fullValue: true`}),` отключает любой парсинг значения компилятором. Значение передается в SCSS «как есть», без добавления единиц измерения (`,c.jsx(t.code,{children:`px`}),`) и без поиска ссылок `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Входная конфигурация (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "width": {
      "value": "calc(100% - 20px)",
      "_fullValue": true
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Результат (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  width: calc(100% - 20px);
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};