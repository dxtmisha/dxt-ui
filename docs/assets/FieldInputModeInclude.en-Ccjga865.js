import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldInputModeInclude - Input Mode & Autocomplete Resolver`}),`
`,c.jsx(t.h1,{id:`fieldinputmodeinclude-class`,children:`FieldInputModeInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldInputModeInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` resolves appropriate HTML `,c.jsx(t.code,{children:`inputmode`}),` (virtual keyboard hint) and `,c.jsx(t.code,{children:`autocomplete`}),` attribute values from field properties and `,c.jsx(t.code,{children:`FieldType`}),`. Explicit props (`,c.jsx(t.code,{children:`props.inputMode`}),` and `,c.jsx(t.code,{children:`props.autocomplete`}),`) always take precedence over type-derived defaults.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Virtual Keyboard Mapping (`,c.jsx(t.code,{children:`item`}),`)`]}),` — automatically maps `,c.jsx(t.code,{children:`search`}),`, numeric/date/time (`,c.jsx(t.code,{children:`numeric`}),`), formatted/currency (`,c.jsx(t.code,{children:`decimal`}),`), `,c.jsx(t.code,{children:`tel`}),`, `,c.jsx(t.code,{children:`url`}),`, and `,c.jsx(t.code,{children:`email`}),` field types to standard HTML `,c.jsx(t.code,{children:`inputmode`}),` hints.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Smart Autocomplete Defaults (`,c.jsx(t.code,{children:`autocomplete`}),`)`]}),` — enables browser autofill hints for `,c.jsx(t.code,{children:`email`}),`, `,c.jsx(t.code,{children:`tel`}),`, `,c.jsx(t.code,{children:`url`}),`, and `,c.jsx(t.code,{children:`password`}),` (`,c.jsx(t.code,{children:`'new-password'`}),`) while suppressing noisy suggestions (`,c.jsx(t.code,{children:`'off'`}),`) on `,c.jsx(t.code,{children:`search`}),`, formatted numbers, currency, and date/time fields.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Explicit Prop Overrides`}),` — preserves any non-empty `,c.jsx(t.code,{children:`props.inputMode`}),` or `,c.jsx(t.code,{children:`props.autocomplete`}),` value passed by the consumer.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Stateless & SSR Isomorphic`}),` — reads directly from reactive `,c.jsx(t.code,{children:`Readonly<FieldAllProps>`}),` with zero DOM access or side effects.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the resolver with read-only field properties.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties providing `,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`inputMode`}),`, and `,c.jsx(t.code,{children:`autocomplete`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldInputModeInclude`}),` — Initialized input mode resolver instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldInputModeInclude } from '@dxtmisha/constructor'

const inputMode = new FieldInputModeInclude({ type: 'currency' })
// inputMode.item === 'decimal'
// inputMode.autocomplete === 'off'
`})}),`
`,c.jsx(t.h3,{id:`resolved-attributes`,children:`Resolved Attributes`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get item(): string | undefined`}),` — Returns `,c.jsx(t.code,{children:`props.inputMode`}),` if non-empty; otherwise maps `,c.jsx(t.code,{children:`props.type`}),` to `,c.jsx(t.code,{children:`'search'`}),`, `,c.jsx(t.code,{children:`'numeric'`}),`, `,c.jsx(t.code,{children:`'decimal'`}),`, `,c.jsx(t.code,{children:`'tel'`}),`, `,c.jsx(t.code,{children:`'url'`}),`, `,c.jsx(t.code,{children:`'email'`}),`, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get autocomplete(): string | undefined`}),` — Returns `,c.jsx(t.code,{children:`props.autocomplete`}),` if non-empty; otherwise maps `,c.jsx(t.code,{children:`props.type`}),` to `,c.jsx(t.code,{children:`'off'`}),`, `,c.jsx(t.code,{children:`'email'`}),`, `,c.jsx(t.code,{children:`'new-password'`}),`, `,c.jsx(t.code,{children:`'tel'`}),`, `,c.jsx(t.code,{children:`'url'`}),`, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fielduxprops`,children:`FieldUxProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' | string`}),` — Explicit virtual keyboard mode override.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`autocomplete?: string`}),` — Explicit browser autocomplete hint override.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldInputModeInclude`}),` is registered in `,c.jsx(t.code,{children:`Input`}),` and `,c.jsx(t.code,{children:`InputSearch`}),` via `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed by `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` when generating `,c.jsx(t.code,{children:`<input>`}),` bindings:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldInputModeInclude,
  FieldPatternInclude,
  FieldTypeInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        this.props,
        () => this.i('type'),
        () => this.i('pattern'),
        () => this.i('inputMode')
      ]
    },
    inputMode: {
      item: FieldInputModeInclude,
      parameters: () => [this.props]
    },
    pattern: {
      item: FieldPatternInclude,
      parameters: () => [this.props]
    },
    type: {
      item: FieldTypeInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};