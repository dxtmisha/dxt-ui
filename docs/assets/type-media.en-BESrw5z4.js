import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/types/Responsiveness (media, container)`}),`
`,c.jsx(n.h1,{id:`responsiveness-media-container`,children:`Responsiveness (media, container)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`media`}),` and `,c.jsx(n.code,{children:`container`}),` structural types manage the generation of adaptive rules (`,c.jsx(n.code,{children:`@media`}),` and `,c.jsx(n.code,{children:`@container`}),`). They enable precise scaling of the interface based on viewport dimensions or parent block constraints.`]}),`
`,c.jsx(n.p,{children:`The system distinguishes four primary responsiveness types, deeply integrated with the design system's breakpoints:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`media`}),`: Generates a `,c.jsx(n.code,{children:`min-width`}),` condition (from the specified point and above). If two values are passed (e.g., `,c.jsx(n.code,{children:`sm,md`}),`), it generates a range: `,c.jsx(n.code,{children:`(min-width: ...) and (max-width: ...)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`media-max`}),`: Generates a `,c.jsx(n.code,{children:`max-width`}),` condition. The system automatically subtracts `,c.jsx(n.code,{children:`1px`}),` from the breakpoint value to prevent style overlap at the exact boundary.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`container`}),` / `,c.jsx(n.strong,{children:`container-max`}),`: Operate identically to media queries but generate `,c.jsx(n.code,{children:`@container`}),` rules, allowing elements to adapt to their parent container's dimensions. Requires `,c.jsx(n.code,{children:`container-type`}),` to be defined on the parent element.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Adaptive queries can be initialized using the `,c.jsx(n.code,{children:`|`}),` separator shortcut (e.g., `,c.jsx(n.code,{children:`media-max|md`}),`) or explicitly via the `,c.jsx(n.code,{children:`_type`}),` property. The `,c.jsx(n.code,{children:`value`}),` field accepts both design tokens (sm, md, lg) and raw CSS units (768px).`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Input Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "card": {
    "padding": "24px",
    
    "media-max|md": {            // Viewport-based query (media-max)
      "padding": "16px"
    },
    
    "mobile": {                  // Explicit type declaration (explicit)
      "_type": "container-max",  // Parent-based query (container-max)
      "value": "400px",
      "padding": "8px"
    },
    
    "container-max|lg": {        // Container-max shortcut
       "padding": "20px"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Conceptual Compiled Output (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card {
  padding: 24px;

  @media (max-width: 960px) {    // media-max|md
    padding: 16px;
  }

  @container (max-width: 400px) { // _type: container-max
    padding: 8px;
  }
  
  @container (max-width: 1200px) { // container-max|lg
    padding: 20px;
  }
}
`})}),`
`,c.jsx(n.h3,{id:`group-formation-media-group`,children:`Group Formation (Media Group)`}),`
`,c.jsxs(n.p,{children:[`The specialized types `,c.jsx(n.code,{children:`media-group`}),`, `,c.jsx(n.code,{children:`media-max-group`}),`, `,c.jsx(n.code,{children:`container-group`}),`, and `,c.jsx(n.code,{children:`container-max-group`}),` allow for the automatic generation of a set of adaptive rules for all available breakpoints defined in the system.`]}),`
`,c.jsx(n.p,{children:`This eliminates the need to manually write each media query when the adaptation logic is the same for different sizes but must be encapsulated into separate selectors.`}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Example Configuration (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "group|icon": {
      "_type": "media-group",
      "padding": "8px"
    }
  }
}
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Compiled Output (SCSS):`}),`
When using `,c.jsx(n.code,{children:`media-group`}),`, the system creates nested classes for each breakpoint by adding a suffix (e.g., `,c.jsx(n.code,{children:`iconSm`}),`, `,c.jsx(n.code,{children:`iconMd`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  &--iconSm { @media (min-width: 640px) { padding: 8px; } }
  &--iconMd { @media (min-width: 768px) { padding: 8px; } }
  &--iconLg { @media (min-width: 1024px) { padding: 8px; } }
  // and so on for all breakpoints...
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};