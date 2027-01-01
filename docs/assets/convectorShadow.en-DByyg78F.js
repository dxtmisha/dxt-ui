import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Functions/convectorShadow - Convert shadow structures to CSS shadow values`}),`
`,c.jsx(t.h1,{id:`convectorshadow`,children:c.jsx(t.code,{children:`convectorShadow`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`convectorShadow`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsx(t.p,{children:`The function transforms raw shadow configurations or shadow arrays into CSS box-shadow string values.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: PropertyItemInput`}),` — the design token property item to transform.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`void`}),` — the function directly mutates the `,c.jsx(t.code,{children:`value`}),` property of the passed `,c.jsx(t.code,{children:`item`}),` object.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.p,{children:[`The function checks if `,c.jsx(t.code,{children:`item.value`}),` is an object. If so, it traverses the shadow config items (converting a single object into an array if needed). For each shadow config:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`It maps type `,c.jsx(t.code,{children:`innerShadow`}),` to `,c.jsx(t.code,{children:`inset`}),`.`]}),`
`,c.jsxs(t.li,{children:[`It parses offset dimensions (`,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`y`}),`, `,c.jsx(t.code,{children:`blur`}),`, `,c.jsx(t.code,{children:`spread`}),`), appending a `,c.jsx(t.code,{children:`px`}),` suffix to pure numeric strings.`]}),`
`,c.jsxs(t.li,{children:[`If the color parameter contains an interpolation brace `,c.jsx(t.code,{children:`{`}),`, it wraps the color in `,c.jsx(t.code,{children:`@ui.toCustomVarRgb(...)`}),` format.`]}),`
`,c.jsx(t.li,{children:`It joins all parsed parts with spaces and joins multiple shadow listings with commas.`}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = {
  value: {
    type: 'innerShadow',
    color: '{sys.color.primary}',
    x: '0',
    y: '4',
    blur: '10',
    spread: '2'
  }
}
convectorShadow(item)

console.log(item.value) // "inset 0px 4px 10px 2px @ui.toCustomVarRgb({sys.color.primary})"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};