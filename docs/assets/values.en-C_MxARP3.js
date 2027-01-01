import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/properties/4. Values`}),`
`,c.jsx(t.h1,{id:`working-with-values-value`,children:`Working with values (Value)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`value`}),` field in `,c.jsx(t.code,{children:`properties.json`}),` defines the final content of a property (color, dimension, path, etc.). The `,c.jsx(t.code,{children:`value`}),` content can consist of literals, dynamic references to other tokens, or system-provided markers.`]}),`
`,c.jsx(t.h3,{id:`literals-and-data-types`,children:`Literals and Data Types`}),`
`,c.jsx(t.p,{children:`The system supports standard JSON data types:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strings`}),`: `,c.jsx(t.code,{children:`"12px"`}),`, `,c.jsx(t.code,{children:`"relative"`}),`, `,c.jsx(t.code,{children:`"none"`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Numbers`}),`: `,c.jsx(t.code,{children:`24`}),`, `,c.jsx(t.code,{children:`0.5`}),` (automatically converted to strings during compilation).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Colors`}),`: HEX formats are supported:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`#FFF`}),` / `,c.jsx(t.code,{children:`#FFFFFF`}),` — standard color.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`#FFFFFF80`}),` — color with alpha channel (8 characters).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`references-and-system-markers-`,children:[`References and System Markers (`,c.jsx(t.code,{children:`{...}`}),`)`]}),`
`,c.jsx(t.p,{children:`You can borrow values from other properties using curly braces. This mechanism enables token dependency management.`}),`
`,c.jsx(t.h4,{id:`path-resolution-rules`,children:`Path Resolution Rules:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Absolute Path`}),`: `,c.jsx(t.code,{children:`{design.component.property}`}),` — entire path from the root.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Relative Path (Auto-Design)`}),`: `,c.jsx(t.code,{children:`{primary-color}`}),`. If the first path segment is not a registered design name, the system automatically prepends the current design name (`,c.jsx(t.code,{children:`{current-design.primary-color}`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nesting`}),`: Supports unlimited nesting through dot notation: `,c.jsx(t.code,{children:`{base.spacing.small}`}),`.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`special-markers-shortcuts`,children:`Special Markers (Shortcuts):`}),`
`,c.jsx(t.p,{children:`Special placeholders are used to shorten paths within references:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`?`}),` — replaced by `,c.jsx(t.code,{children:`[current_design].`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`??`}),` — replaced by `,c.jsx(t.code,{children:`[current_design].[current_component].`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "color": "{?primary}",          // Resolves to {d1.primary}
    "padding": "{??base-padding}"   // Resolves to {d1.button.base-padding}
  }
}
`})}),`
`,c.jsx(t.p,{children:`These markers enable portable configuration code that remains resilient to design or component renames.`}),`
`,c.jsx(t.h4,{id:`expressions-and-mixed-content`,children:`Expressions and Mixed Content:`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`value`}),` field can contain arbitrary text with one or more `,c.jsx(t.code,{children:`{...}`}),` references embedded within it. The system will identify and resolve each reference while preserving the surrounding text.`]}),`
`,c.jsxs(t.p,{children:[`This enables the use of tokens within CSS functions (e.g., `,c.jsx(t.code,{children:`calc()`}),`) or combination with native CSS variables.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": "var(--sys-height) * {sys.spacing.adaptive.md}"
  }
}
`})}),`
`,c.jsxs(t.h3,{id:`full-value-marker-`,children:[`Full Value Marker (`,c.jsx(t.code,{children:`=`}),`)`]}),`
`,c.jsxs(t.p,{children:[`If a value begins with the `,c.jsx(t.code,{children:`=`}),` character, the compiler treats it as a "complete" (full value). The value is passed to SCSS "as is" without any further automatic processing.`]}),`
`,c.jsx(t.p,{children:`This is highly useful for complex CSS functions or when raw paths must be preserved.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Usage Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "color": "{?primary}",           // Reference via design marker
    "padding": "{??base-padding}",   // Reference via component marker
    "width": "=calc(100% - 20px)",   // Full value (no processing)
    "border": "1px solid #00000030"  // HEX with opacity
  }
}
`})}),`
`,c.jsx(t.h3,{id:`additional-meta-parameters`,children:`Additional Meta-Parameters`}),`
`,c.jsxs(t.p,{children:[`For more precise value control, special service flags (starting with `,c.jsx(t.code,{children:`_`}),`) can be used:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_important: boolean`}),` — adds the `,c.jsx(t.code,{children:`!important`}),` specifier to the property in CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_fullValue: boolean`}),` — programmatic equivalent of the `,c.jsx(t.code,{children:`=`}),` marker. Disables automatic unit appending (`,c.jsx(t.code,{children:`px`}),`) and reference resolving `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_replace: object`}),` — allows performing text replacement in the final value using regular expressions. Accepts an object `,c.jsx(t.code,{children:`{ pattern, flags, replace }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_modification: boolean`}),` — controls if the property can be modified in SCSS (defaults to `,c.jsx(t.code,{children:`true`}),`). If set to `,c.jsx(t.code,{children:`false`}),`, the property is considered static.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Usage Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};