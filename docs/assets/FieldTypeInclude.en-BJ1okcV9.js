import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldTypeInclude - Input Type Resolver`}),`
`,c.jsx(t.h1,{id:`fieldtypeinclude-class`,children:`FieldTypeInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldTypeInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` resolves the effective HTML/component input type (`,c.jsx(t.code,{children:`FieldType`}),`) from field properties, switching `,c.jsx(t.code,{children:`password`}),` inputs to `,c.jsx(t.code,{children:`text`}),` when password visibility is enabled and normalizing unsupported or unset types to `,c.jsx(t.code,{children:`text`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Password Visibility Switching`}),` — dynamically converts `,c.jsx(t.code,{children:`type="password"`}),` to `,c.jsx(t.code,{children:`'text'`}),` when the injected `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` state is active, and restores `,c.jsx(t.code,{children:`'password'`}),` when hidden.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Short-Circuit Lookup`}),` — invokes the optional `,c.jsx(t.code,{children:`visibility`}),` getter callback only when `,c.jsx(t.code,{children:`props.type === 'password'`}),`, avoiding unnecessary dependency instantiation for all other field types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Type Normalization & Fallback`}),` — maps `,c.jsx(t.code,{children:`'checkbox'`}),`, `,c.jsx(t.code,{children:`'radio'`}),`, `,c.jsx(t.code,{children:`undefined`}),`, and empty string values to `,c.jsx(t.code,{children:`'text'`}),` so text-based field constructors never render incompatible native controls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lightweight Reactive Getter`}),` — reads `,c.jsx(t.code,{children:`props.type`}),` and `,c.jsx(t.code,{children:`visibility?.()?.item.value`}),` directly inside a standard TypeScript getter, integrating seamlessly with Vue reactivity without extra `,c.jsx(t.code,{children:`computed`}),` overhead.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Runtime Dependencies & SSR Isomorphism`}),` — relies strictly on TypeScript type imports with zero browser DOM access, ensuring deterministic execution in Node.js SSR and full tree-shaking.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the input type resolver with read-only field properties and an optional lazy getter for password visibility state.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties containing the configured `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`visibility?: () => FieldVisibilityInclude | undefined`}),` — Optional getter callback returning the `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` instance (or `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldTypeInclude`}),` — Initialized input type resolver instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude(
  { type: 'password' },
  () => visibility
)
`})}),`
`,c.jsx(t.h3,{id:`type-resolution`,children:`Type Resolution`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get item(): FieldType`}),` — Returns the resolved `,c.jsx(t.code,{children:`FieldType`}),`: `,c.jsx(t.code,{children:`'text'`}),` when `,c.jsx(t.code,{children:`props.type`}),` is `,c.jsx(t.code,{children:`'checkbox'`}),`, `,c.jsx(t.code,{children:`'radio'`}),`, unset/empty, or `,c.jsx(t.code,{children:`'password'`}),` with active visibility; otherwise returns `,c.jsx(t.code,{children:`props.type`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fieldtype`,children:`FieldType`}),`
`,c.jsxs(t.p,{children:[`Supported field type union exported from `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio'`})}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldallprops-relevant-property`,children:`FieldAllProps (Relevant Property)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: FieldType`}),` — Configured input type passed to the field constructor.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldTypeInclude`}),` is registered inside `,c.jsx(t.code,{children:`Input`}),` via `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed lazily by `,c.jsx(t.code,{children:`FieldAttributesInclude`}),`, `,c.jsx(t.code,{children:`FieldArrowInclude`}),`, and `,c.jsx(t.code,{children:`MaskInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldTypeInclude,
  FieldVisibilityInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    visibility: {
      item: FieldVisibilityInclude
    },
    type: {
      item: FieldTypeInclude,
      parameters: () => [
        this.props,
        () => this.i('visibility')
      ]
    },
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        this.props,
        () => this.i('type')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};