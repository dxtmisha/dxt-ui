import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/properties/4. Values`}),`
`,c.jsx(n.h1,{id:`working-with-values-value`,children:`Working with values (Value)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`value`}),` field in `,c.jsx(n.code,{children:`properties.json`}),` defines the final content of a property (color, dimension, path, etc.). The `,c.jsx(n.code,{children:`value`}),` content can consist of literals, dynamic references to other tokens, or system-provided markers.`]}),`
`,c.jsx(n.h3,{id:`literals-and-data-types`,children:`Literals and Data Types`}),`
`,c.jsx(n.p,{children:`The system supports standard JSON data types:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strings`}),`: `,c.jsx(n.code,{children:`"12px"`}),`, `,c.jsx(n.code,{children:`"relative"`}),`, `,c.jsx(n.code,{children:`"none"`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Numbers`}),`: `,c.jsx(n.code,{children:`24`}),`, `,c.jsx(n.code,{children:`0.5`}),` (automatically converted to strings during compilation).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Colors`}),`: HEX formats are supported:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`#FFF`}),` / `,c.jsx(n.code,{children:`#FFFFFF`}),` — standard color.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`#FFFFFF80`}),` — color with alpha channel (8 characters).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`references-and-system-markers-`,children:[`References and System Markers (`,c.jsx(n.code,{children:`{...}`}),`)`]}),`
`,c.jsx(n.p,{children:`You can borrow values from other properties using curly braces. This mechanism enables token dependency management.`}),`
`,c.jsx(n.h4,{id:`path-resolution-rules`,children:`Path Resolution Rules:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Absolute Path`}),`: `,c.jsx(n.code,{children:`{design.component.property}`}),` — entire path from the root.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Relative Path (Auto-Design)`}),`: `,c.jsx(n.code,{children:`{primary-color}`}),`. If the first path segment is not a registered design name, the system automatically prepends the current design name (`,c.jsx(n.code,{children:`{current-design.primary-color}`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nesting`}),`: Supports unlimited nesting through dot notation: `,c.jsx(n.code,{children:`{base.spacing.small}`}),`.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`special-markers-shortcuts`,children:`Special Markers (Shortcuts):`}),`
`,c.jsx(n.p,{children:`Special placeholders are used to shorten paths within references:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`?`}),` — replaced by `,c.jsx(n.code,{children:`[current_design].`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`??`}),` — replaced by `,c.jsx(n.code,{children:`[current_design].[current_component].`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "color": "{?primary}",          // Resolves to {d1.primary}
    "padding": "{??base-padding}"   // Resolves to {d1.button.base-padding}
  }
}
`})}),`
`,c.jsx(n.p,{children:`These markers enable portable configuration code that remains resilient to design or component renames.`}),`
`,c.jsx(n.h4,{id:`expressions-and-mixed-content`,children:`Expressions and Mixed Content:`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`value`}),` field can contain arbitrary text with one or more `,c.jsx(n.code,{children:`{...}`}),` references embedded within it. The system will identify and resolve each reference while preserving the surrounding text.`]}),`
`,c.jsxs(n.p,{children:[`This enables the use of tokens within CSS functions (e.g., `,c.jsx(n.code,{children:`calc()`}),`) or combination with native CSS variables.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "padding": "var(--sys-height) * {sys.spacing.adaptive.md}"
  }
}
`})}),`
`,c.jsxs(n.h3,{id:`full-value-marker-`,children:[`Full Value Marker (`,c.jsx(n.code,{children:`=`}),`)`]}),`
`,c.jsxs(n.p,{children:[`If a value begins with the `,c.jsx(n.code,{children:`=`}),` character, the compiler treats it as a "complete" (full value). The value is passed to SCSS "as is" without any further automatic processing.`]}),`
`,c.jsx(n.p,{children:`This is highly useful for complex CSS functions or when raw paths must be preserved.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Usage Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "color": "{?primary}",           // Reference via design marker
    "padding": "{??base-padding}",   // Reference via component marker
    "width": "=calc(100% - 20px)",   // Full value (no processing)
    "border": "1px solid #00000030"  // HEX with opacity
  }
}
`})}),`
`,c.jsx(n.h3,{id:`additional-meta-parameters`,children:`Additional Meta-Parameters`}),`
`,c.jsxs(n.p,{children:[`For more precise value control, special service flags (starting with `,c.jsx(n.code,{children:`_`}),`) can be used:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_important: boolean`}),` — adds the `,c.jsx(n.code,{children:`!important`}),` specifier to the property in CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_fullValue: boolean`}),` — programmatic equivalent of the `,c.jsx(n.code,{children:`=`}),` marker. Disables automatic unit appending (`,c.jsx(n.code,{children:`px`}),`) and reference resolving `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_replace: object`}),` — allows performing text replacement in the final value using regular expressions. Accepts an object `,c.jsx(n.code,{children:`{ pattern, flags, replace }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_modification: boolean`}),` — controls if the property can be modified in SCSS (defaults to `,c.jsx(n.code,{children:`true`}),`). If set to `,c.jsx(n.code,{children:`false`}),`, the property is considered static.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Usage Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "width": { 
      "value": "100%", 
      "_important": true      // Output: width: 100% !important;
    },
    "padding": { 
      "value": "16px", 
      "_replace": {           // Output: padding: 16rem;
        "pattern": "px", 
        "replace": "rem", 
        "flags": "g" 
      }
    },
    "height": { 
      "value": "calc(100vh - 20px)", 
      "_fullValue": true      // Output: height: calc(100vh - 20px);
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};