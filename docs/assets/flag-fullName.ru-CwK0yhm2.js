import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/flags/Полное имя (fullName)`}),`
`,c.jsx(n.h1,{id:`полное-имя-fullname`,children:`Полное имя (fullName)`}),`
`,c.jsxs(n.p,{children:[`Флаг `,c.jsx(n.code,{children:`_fullName: true`}),` отключает автоматическое формирование древовидных путей (BEM). Узел будет сгенерирован под указанным именем без учета родительских контекстов.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Входная конфигурация (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "my-global-class": {
      "_fullName": true,
      "color": "red"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Результат (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.my-global-class {
  color: red;
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};