import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ComponentIncludeAbstract - Base class for nested components`}),`
`,c.jsx(n.h1,{id:`componentincludeabstract-class`,children:`ComponentIncludeAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ComponentIncludeAbstract`}),` class is the base for `,c.jsx(n.strong,{children:`including a sub-component inside a component`}),`: it builds its bindings, proxies the exposed API and renders it.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(props, naming, components?, extra?, index?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props`}),` — component properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — builds class names.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: DesignComponents`}),` — registry used to render the sub-component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extra?`}),` — additional attributes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: string`}),` — component index.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public`,children:`Public`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`binds: ComputedRef`}),` — resolved attributes and classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get expose`}),` — proxy of the sub-component API; builds a new object on every access, so use it once in `,c.jsx(n.code,{children:`setup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — whether the component should be shown.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement()`}),` — reference to the element or instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`render(slotsChildren?, attrs?, isShow?, index?): VNode[]`}),` — renders the sub-component.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`extension-points`,children:`Extension points`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly name: string`}),` — name of the sub-component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly propsAttrsName?: string`}),` — prop holding custom attributes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly exposeItems?`}),` — methods proxied through `,c.jsx(n.code,{children:`expose`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toBinds()`}),` — builds the bindings.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentIncludeAbstract } from '@dxtmisha/constructor'

class BadgeInclude extends ComponentIncludeAbstract<
  { badgeAttrs?: Record<string, unknown> },
  Record<string, unknown>
> {
  protected readonly name = 'badge'
  protected readonly propsAttrsName = 'badgeAttrs'
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};