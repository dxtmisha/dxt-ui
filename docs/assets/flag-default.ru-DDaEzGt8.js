import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/flags/Значение по умолчанию (default)`}),`
`,c.jsx(r.h1,{id:`значение-по-умолчанию-default`,children:`Значение по умолчанию (default)`}),`
`,c.jsxs(r.p,{children:[`Флаг `,c.jsx(r.code,{children:`_default`}),` задает fallback-значение для свойства, которое используется в `,c.jsx(r.code,{children:`props.ts`}),` и `,c.jsx(r.code,{children:`defaults`}),` компонента, если реальное значение не было передано.`]}),`
`,c.jsx(r.p,{children:c.jsxs(r.strong,{children:[`Входная конфигурация (`,c.jsx(r.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-json`,children:`{
  "button": {
    "~size": {
      "sm": { "height": "32px" },
      "md": { "height": "40px" },
      "_default": "md"
    }
  }
}
`})}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Результат (TypeScript):`})}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`export const defaults = {
  size: 'md'
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};