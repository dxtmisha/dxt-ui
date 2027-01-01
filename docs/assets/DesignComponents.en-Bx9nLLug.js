import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/DesignComponents - Base Components Manager`}),`
`,c.jsx(t.h1,{id:`designcomponents-class`,children:`DesignComponents Class`}),`
`,c.jsx(t.p,{children:`Typed registry of connected Vue components. It resolves components by name, caches computed modification maps, merges props, and creates VNodes with consistent keys.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Registry`}),` — `,c.jsx(t.code,{children:`COMP`}),` determines valid component names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reactive defaults`}),` — modification maps and individual values may be refs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prop composition`}),` — explicit props override defaults; classes and styles are merged.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( components: COMP = {} as COMP, modification?: ConstrComponentMod<P> )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components: COMP = {} as COMP`}),` — Connected component registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modification?: ConstrComponentMod<P>`}),` — Per-index default prop maps, optionally reactive.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`P`}),` describes component props. A missing component returns `,c.jsx(t.code,{children:`undefined`}),` from `,c.jsx(t.code,{children:`renderOne()`}),` and an empty array from `,c.jsx(t.code,{children:`render()`}),`. The default modification index is the component name. Explicit VNode keys are preserved.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignComponents } from '@dxtmisha/functional'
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
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`registry-lookup`,children:`Registry lookup`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get<K extends keyof COMP>(name: K): COMP[K]`}),` — Returns the registry entry without creating a VNode.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`is<K extends keyof COMP>(name: K): name is K`}),` — Checks whether a registry entry contains a component.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`prop-modifications`,children:`Prop modifications`}),`
`,c.jsx(t.h4,{id:`getmodification`,children:c.jsx(t.code,{children:`getModification`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getModification<K extends keyof P>( index?: K & string | string, props?: P[K] | ConstrItem ): ConstrItem | undefined`})}),`
`,c.jsxs(t.p,{children:[`Caches the computed defaults for an index and merges explicit props using `,c.jsx(t.code,{children:`toBinds`}),`. Without a nonempty index, returns the supplied props unchanged.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: K & string | string`}),` — Entry or modification index.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P[K] | ConstrItem`}),` — Input properties.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ConstrItem | undefined`}),` — Merged prop map or the unchanged props when no index is supplied.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const props = /*#__PURE__*/ components.getModification('button', { disabled: false })
`})}),`
`,c.jsx(t.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsx(t.h4,{id:`renderone`,children:c.jsx(t.code,{children:`renderOne`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`renderOne< K extends keyof COMP, PK extends keyof P >( name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): VNode | undefined`})}),`
`,c.jsxs(t.p,{children:[`Creates one VNode with merged props and children. Returns `,c.jsx(t.code,{children:`undefined`}),` for a missing component.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K & string`}),` — Connected component registry key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Input properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: RawChildren | RawSlots`}),` — Child content or an optional VNode accumulator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: PK & string | string`}),` — Entry or modification index.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`VNode | undefined`}),` — Rendered VNode, or undefined when the component is missing.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const node = /*#__PURE__*/ components.renderOne('button', { title: 'Save' })
`})}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`render< K extends keyof COMP, PK extends keyof P >( name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): VNode[]`})}),`
`,c.jsx(t.p,{children:`Wraps the rendered VNode in an array; returns an empty array for a missing component.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K & string`}),` — Connected component registry key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Input properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: RawChildren | RawSlots`}),` — Child content or an optional VNode accumulator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: PK & string | string`}),` — Entry or modification index.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Single-VNode array or an empty array.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = /*#__PURE__*/ components.render('button')
`})}),`
`,c.jsx(t.h4,{id:`renderadd`,children:c.jsx(t.code,{children:`renderAdd`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`renderAdd< K extends keyof COMP, PK extends keyof P >( item: unknown[], name: K & string, props?: P[PK] & ConstrItem | ConstrItem, children?: RawChildren | RawSlots, index?: PK & string | string ): this`})}),`
`,c.jsx(t.p,{children:`Appends rendered nodes to an existing array and returns the same registry for chaining.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: unknown[]`}),` — Existing array to append rendered nodes to.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: K & string`}),` — Connected component registry key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: P[PK] & ConstrItem | ConstrItem`}),` — Input properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: RawChildren | RawSlots`}),` — Child content or an optional VNode accumulator.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: PK & string | string`}),` — Entry or modification index.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes: unknown[] = []
components.renderAdd(nodes, 'button')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};