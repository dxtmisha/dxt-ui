import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/flags/Theme (theme)`}),`
`,c.jsx(n.h1,{id:`theme-theme`,children:`Theme (theme)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`_theme`}),` flag enables scoping of styles to a specific color theme. Styles will be generated only within the selector of the corresponding theme.`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "background": {
      "value": "#000",
      "_theme": "dark"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Output Result (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.theme--dark {
  .button {
    background-color: #000;
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};