import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/flags/Subclass (subclass)`}),`
`,c.jsx(n.h1,{id:`subclass-subclass`,children:`Subclass (subclass)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`_subclass: true`}),` flag allows for explicit tagging of a node as a subclass (BEM-element). This is necessary if the node name is not automatically recognized by the parser. Properties will be automatically wrapped in a subclass selector (`,c.jsx(n.code,{children:`&__name { ... }`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "my-custom-element": {
      "_subclass": true,
      "display": "block"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Output Result (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  &__my-custom-element {
    display: block;
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};