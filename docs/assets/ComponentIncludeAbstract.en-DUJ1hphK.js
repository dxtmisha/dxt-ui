import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ComponentIncludeAbstract - Base class for nested components`}),`
`,c.jsx(t.h1,{id:`componentincludeabstract-class`,children:`ComponentIncludeAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ComponentIncludeAbstract`}),` class is the base for `,c.jsx(t.strong,{children:`including a sub-component inside a component`}),`: it builds its bindings, proxies the exposed API and renders it.`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor(props, naming, components?, extra?, index?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props`}),` — component properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — builds class names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: DesignComponents`}),` — registry used to render the sub-component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extra?`}),` — additional attributes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: string`}),` — component index.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public`,children:`Public`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`binds: ComputedRef`}),` — resolved attributes and classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get expose`}),` — proxy of the sub-component API; builds a new object on every access, so use it once in `,c.jsx(t.code,{children:`setup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — whether the component should be shown.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement()`}),` — reference to the element or instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`render(slotsChildren?, attrs?, isShow?, index?): VNode[]`}),` — renders the sub-component.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`extension-points`,children:`Extension points`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly name: string`}),` — name of the sub-component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly propsAttrsName?: string`}),` — prop holding custom attributes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly exposeItems?`}),` — methods proxied through `,c.jsx(t.code,{children:`expose`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected toBinds()`}),` — builds the bindings.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentIncludeAbstract } from '@dxtmisha/constructor'

class BadgeInclude extends ComponentIncludeAbstract<
  { badgeAttrs?: Record<string, unknown> },
  Record<string, unknown>
> {
  protected readonly name = 'badge'
  protected readonly propsAttrsName = 'badgeAttrs'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};