import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FieldInputModeInclude - Input Mode & Autocomplete Resolver`}),`
`,c.jsx(n.h1,{id:`fieldinputmodeinclude-class`,children:`FieldInputModeInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldInputModeInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` resolves appropriate HTML `,c.jsx(n.code,{children:`inputmode`}),` (virtual keyboard hint) and `,c.jsx(n.code,{children:`autocomplete`}),` attribute values from field properties and `,c.jsx(n.code,{children:`FieldType`}),`. Explicit props (`,c.jsx(n.code,{children:`props.inputMode`}),` and `,c.jsx(n.code,{children:`props.autocomplete`}),`) always take precedence over type-derived defaults.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Virtual Keyboard Mapping (`,c.jsx(n.code,{children:`item`}),`)`]}),` — automatically maps `,c.jsx(n.code,{children:`search`}),`, numeric/date/time (`,c.jsx(n.code,{children:`numeric`}),`), formatted/currency (`,c.jsx(n.code,{children:`decimal`}),`), `,c.jsx(n.code,{children:`tel`}),`, `,c.jsx(n.code,{children:`url`}),`, and `,c.jsx(n.code,{children:`email`}),` field types to standard HTML `,c.jsx(n.code,{children:`inputmode`}),` hints.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Smart Autocomplete Defaults (`,c.jsx(n.code,{children:`autocomplete`}),`)`]}),` — enables browser autofill hints for `,c.jsx(n.code,{children:`email`}),`, `,c.jsx(n.code,{children:`tel`}),`, `,c.jsx(n.code,{children:`url`}),`, and `,c.jsx(n.code,{children:`password`}),` (`,c.jsx(n.code,{children:`'new-password'`}),`) while suppressing noisy suggestions (`,c.jsx(n.code,{children:`'off'`}),`) on `,c.jsx(n.code,{children:`search`}),`, formatted numbers, currency, and date/time fields.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Explicit Prop Overrides`}),` — preserves any non-empty `,c.jsx(n.code,{children:`props.inputMode`}),` or `,c.jsx(n.code,{children:`props.autocomplete`}),` value passed by the consumer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Stateless & SSR Isomorphic`}),` — reads directly from reactive `,c.jsx(n.code,{children:`Readonly<FieldAllProps>`}),` with zero DOM access or side effects.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the resolver with read-only field properties.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties providing `,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`inputMode`}),`, and `,c.jsx(n.code,{children:`autocomplete`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldInputModeInclude`}),` — Initialized input mode resolver instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldInputModeInclude } from '@dxtmisha/constructor'

const inputMode = new FieldInputModeInclude({ type: 'currency' })
// inputMode.item === 'decimal'
// inputMode.autocomplete === 'off'
`})}),`
`,c.jsx(n.h3,{id:`resolved-attributes`,children:`Resolved Attributes`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get item(): string | undefined`}),` — Returns `,c.jsx(n.code,{children:`props.inputMode`}),` if non-empty; otherwise maps `,c.jsx(n.code,{children:`props.type`}),` to `,c.jsx(n.code,{children:`'search'`}),`, `,c.jsx(n.code,{children:`'numeric'`}),`, `,c.jsx(n.code,{children:`'decimal'`}),`, `,c.jsx(n.code,{children:`'tel'`}),`, `,c.jsx(n.code,{children:`'url'`}),`, `,c.jsx(n.code,{children:`'email'`}),`, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get autocomplete(): string | undefined`}),` — Returns `,c.jsx(n.code,{children:`props.autocomplete`}),` if non-empty; otherwise maps `,c.jsx(n.code,{children:`props.type`}),` to `,c.jsx(n.code,{children:`'off'`}),`, `,c.jsx(n.code,{children:`'email'`}),`, `,c.jsx(n.code,{children:`'new-password'`}),`, `,c.jsx(n.code,{children:`'tel'`}),`, `,c.jsx(n.code,{children:`'url'`}),`, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fielduxprops`,children:`FieldUxProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' | string`}),` — Explicit virtual keyboard mode override.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`autocomplete?: string`}),` — Explicit browser autocomplete hint override.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldInputModeInclude`}),` is registered in `,c.jsx(n.code,{children:`Input`}),` and `,c.jsx(n.code,{children:`InputSearch`}),` via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed by `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` when generating `,c.jsx(n.code,{children:`<input>`}),` bindings:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};