import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/DesignComponents - Base Components Manager`}),`
`,c.jsx(n.h1,{id:`designcomponents-class`,children:`DesignComponents Class`}),`
`,c.jsx(n.p,{children:`Typed registry of connected Vue components. It resolves components by name, caches computed modification maps, merges props, and creates VNodes with consistent keys.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Registry`}),` — `,c.jsx(n.code,{children:`COMP`}),` determines valid component names.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reactive defaults`}),` — modification maps and individual values may be refs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prop composition`}),` — explicit props override defaults; classes and styles are merged.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( components: COMP = {} as COMP, modification?: ConstrComponentMod<P> )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components: COMP = {} as COMP`}),` — Connected component registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modification?: ConstrComponentMod<P>`}),` — Per-index default prop maps, optionally reactive.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`P`}),` describes component props. A missing component returns `,c.jsx(n.code,{children:`undefined`}),` from `,c.jsx(n.code,{children:`renderOne()`}),` and an empty array from `,c.jsx(n.code,{children:`render()`}),`. The default modification index is the component name. Explicit VNode keys are preserved.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignComponents } from '@dxtmisha/functional'
import { ref } from 'vue'

const disabled = /*#__PURE__*/ ref(false)
const components = /*#__PURE__*/ new DesignComponents(
  { button: 'button' },
  { button: { disabled, class: 'base' } }
)
const node = /*#__PURE__*/ components.renderOne('button', { title: 'Save' })
disabled.value = true
const updatedNode = /*#__PURE__*/ components.renderOne('button')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`registry-lookup`,children:`Registry lookup`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get<K extends keyof COMP>(name: K): COMP[K]`}),` — Returns the registry entry without creating a VNode.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`is<K extends keyof COMP>(name: K): name is K`}),` — Checks whether a registry entry contains a component.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`prop-modifications`,children:`Prop modifications`}),`
`,c.jsx(n.h4,{id:`getmodification`,children:c.jsx(n.code,{children:`getModification`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getModification<K extends keyof P>( index?: K & string | string, props?: P[K] | ConstrItem ): ConstrItem | undefined`})}),`
`,c.jsxs(n.p,{children:[`Caches the computed defaults for an index and merges explicit props using `,c.jsx(n.code,{children:`toBinds`}),`. Without a nonempty index, returns the supplied props unchanged.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: K & string | string`}),` — Entry or modification index.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[K] | ConstrItem`}),` — Input properties.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ConstrItem | undefined`}),` — Merged prop map or the unchanged props when no index is supplied.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ components.getModification('button', { disabled: false })
`})}),`
`,c.jsx(n.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsx(n.h4,{id:`renderone`,children:c.jsx(n.code,{children:`renderOne`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`renderOne< K extends keyof COMP, PK extends keyof P >( name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): VNode | undefined`})}),`
`,c.jsxs(n.p,{children:[`Creates one VNode with merged props and children. Returns `,c.jsx(n.code,{children:`undefined`}),` for a missing component.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K & string`}),` — Connected component registry key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Input properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — Child content or an optional VNode accumulator.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PK & string | string`}),` — Entry or modification index.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`VNode | undefined`}),` — Rendered VNode, or undefined when the component is missing.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const node = /*#__PURE__*/ components.renderOne('button', { title: 'Save' })
`})}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`render< K extends keyof COMP, PK extends keyof P >( name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): VNode[]`})}),`
`,c.jsx(n.p,{children:`Wraps the rendered VNode in an array; returns an empty array for a missing component.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K & string`}),` — Connected component registry key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Input properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — Child content or an optional VNode accumulator.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PK & string | string`}),` — Entry or modification index.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Single-VNode array or an empty array.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = /*#__PURE__*/ components.render('button')
`})}),`
`,c.jsx(n.h4,{id:`renderadd`,children:c.jsx(n.code,{children:`renderAdd`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`renderAdd< K extends keyof COMP, PK extends keyof P >( item: unknown[], name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): this`})}),`
`,c.jsx(n.p,{children:`Appends rendered nodes to an existing array and returns the same registry for chaining.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: unknown[]`}),` — Existing array to append rendered nodes to.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: K & string`}),` — Connected component registry key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Input properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — Child content or an optional VNode accumulator.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: PK & string | string`}),` — Entry or modification index.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes: unknown[] = []
components.renderAdd(nodes, 'button')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};