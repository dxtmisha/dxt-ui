import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/CaptionInclude - Caption rendering helper`}),`
`,c.jsx(n.h1,{id:`captioninclude-class`,children:`CaptionInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CaptionInclude`}),` class manages the `,c.jsx(n.strong,{children:`caption element of a component`}),`: it checks whether there is content in props or slots, builds ARIA bindings and renders the element.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new CaptionInclude(props, naming, slots?, skeleton?, tag?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<CaptionProps & SkeletonPropsInclude>`}),` — component properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — builds the BEM class names.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: CaptionSlots`}),` — component slots.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: () => SkeletonInclude | undefined`}),` — skeleton accessor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tag?: RefOrNormal<string | undefined>`}),` — tag of the element.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?, slots?): boolean`}),` — whether there is caption content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — whether the caption is filled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get binds(): ConstrBind`}),` — bindings of the caption element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — renders content from props, slots and extra children.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CaptionInclude } from '@dxtmisha/constructor'

const caption = new CaptionInclude(props, naming, slots)

const nodes = caption.render()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};