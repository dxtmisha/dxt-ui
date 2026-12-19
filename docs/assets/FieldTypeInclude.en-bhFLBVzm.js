import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FieldTypeInclude - Input Type Resolver`}),`
`,c.jsx(n.h1,{id:`fieldtypeinclude-class`,children:`FieldTypeInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldTypeInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` resolves the effective HTML/component input type (`,c.jsx(n.code,{children:`FieldType`}),`) from field properties, switching `,c.jsx(n.code,{children:`password`}),` inputs to `,c.jsx(n.code,{children:`text`}),` when password visibility is enabled and normalizing unsupported or unset types to `,c.jsx(n.code,{children:`text`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Password Visibility Switching`}),` — dynamically converts `,c.jsx(n.code,{children:`type="password"`}),` to `,c.jsx(n.code,{children:`'text'`}),` when the injected `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` state is active, and restores `,c.jsx(n.code,{children:`'password'`}),` when hidden.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Short-Circuit Lookup`}),` — invokes the optional `,c.jsx(n.code,{children:`visibility`}),` getter callback only when `,c.jsx(n.code,{children:`props.type === 'password'`}),`, avoiding unnecessary dependency instantiation for all other field types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Type Normalization & Fallback`}),` — maps `,c.jsx(n.code,{children:`'checkbox'`}),`, `,c.jsx(n.code,{children:`'radio'`}),`, `,c.jsx(n.code,{children:`undefined`}),`, and empty string values to `,c.jsx(n.code,{children:`'text'`}),` so text-based field constructors never render incompatible native controls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lightweight Reactive Getter`}),` — reads `,c.jsx(n.code,{children:`props.type`}),` and `,c.jsx(n.code,{children:`visibility?.()?.item.value`}),` directly inside a standard TypeScript getter, integrating seamlessly with Vue reactivity without extra `,c.jsx(n.code,{children:`computed`}),` overhead.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Runtime Dependencies & SSR Isomorphism`}),` — relies strictly on TypeScript type imports with zero browser DOM access, ensuring deterministic execution in Node.js SSR and full tree-shaking.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the input type resolver with read-only field properties and an optional lazy getter for password visibility state.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties containing the configured `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`visibility?: () => FieldVisibilityInclude | undefined`}),` — Optional getter callback returning the `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` instance (or `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldTypeInclude`}),` — Initialized input type resolver instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude(
  { type: 'password' },
  () => visibility
)
`})}),`
`,c.jsx(n.h3,{id:`type-resolution`,children:`Type Resolution`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get item(): FieldType`}),` — Returns the resolved `,c.jsx(n.code,{children:`FieldType`}),`: `,c.jsx(n.code,{children:`'text'`}),` when `,c.jsx(n.code,{children:`props.type`}),` is `,c.jsx(n.code,{children:`'checkbox'`}),`, `,c.jsx(n.code,{children:`'radio'`}),`, unset/empty, or `,c.jsx(n.code,{children:`'password'`}),` with active visibility; otherwise returns `,c.jsx(n.code,{children:`props.type`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fieldtype`,children:`FieldType`}),`
`,c.jsxs(n.p,{children:[`Supported field type union exported from `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio'`})}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldallprops-relevant-property`,children:`FieldAllProps (Relevant Property)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: FieldType`}),` — Configured input type passed to the field constructor.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldTypeInclude`}),` is registered inside `,c.jsx(n.code,{children:`Input`}),` via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed lazily by `,c.jsx(n.code,{children:`FieldAttributesInclude`}),`, `,c.jsx(n.code,{children:`FieldArrowInclude`}),`, and `,c.jsx(n.code,{children:`MaskInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};