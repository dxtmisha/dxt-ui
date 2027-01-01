import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/CaptionInclude - Caption rendering helper`}),`
`,c.jsx(t.h1,{id:`captioninclude-class`,children:`CaptionInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CaptionInclude`}),` class manages the `,c.jsx(t.strong,{children:`caption element of a component`}),`: it checks whether there is content in props or slots, builds ARIA bindings and renders the element.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new CaptionInclude(props, naming, slots?, skeleton?, tag?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<CaptionProps & SkeletonPropsInclude>`}),` — component properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — builds the BEM class names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: CaptionSlots`}),` — component slots.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: () => SkeletonInclude | undefined`}),` — skeleton accessor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tag?: RefOrNormal<string | undefined>`}),` — tag of the element.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?, slots?): boolean`}),` — whether there is caption content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — whether the caption is filled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get binds(): ConstrBind`}),` — bindings of the caption element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — renders content from props, slots and extra children.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CaptionInclude } from '@dxtmisha/constructor'

const caption = new CaptionInclude(props, naming, slots)

const nodes = caption.render()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};