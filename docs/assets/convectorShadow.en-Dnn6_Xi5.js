import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Functions/convectorShadow - Convert shadow structures to CSS shadow values`}),`
`,c.jsx(n.h1,{id:`convectorshadow`,children:c.jsx(n.code,{children:`convectorShadow`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`convectorShadow`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsx(n.p,{children:`The function transforms raw shadow configurations or shadow arrays into CSS box-shadow string values.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: PropertyItemInput`}),` — the design token property item to transform.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`void`}),` — the function directly mutates the `,c.jsx(n.code,{children:`value`}),` property of the passed `,c.jsx(n.code,{children:`item`}),` object.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.p,{children:[`The function checks if `,c.jsx(n.code,{children:`item.value`}),` is an object. If so, it traverses the shadow config items (converting a single object into an array if needed). For each shadow config:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`It maps type `,c.jsx(n.code,{children:`innerShadow`}),` to `,c.jsx(n.code,{children:`inset`}),`.`]}),`
`,c.jsxs(n.li,{children:[`It parses offset dimensions (`,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`y`}),`, `,c.jsx(n.code,{children:`blur`}),`, `,c.jsx(n.code,{children:`spread`}),`), appending a `,c.jsx(n.code,{children:`px`}),` suffix to pure numeric strings.`]}),`
`,c.jsxs(n.li,{children:[`If the color parameter contains an interpolation brace `,c.jsx(n.code,{children:`{`}),`, it wraps the color in `,c.jsx(n.code,{children:`@ui.toCustomVarRgb(...)`}),` format.`]}),`
`,c.jsx(n.li,{children:`It joins all parsed parts with spaces and joins multiple shadow listings with commas.`}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = {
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};