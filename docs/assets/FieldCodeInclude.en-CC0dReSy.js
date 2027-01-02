import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldCodeInclude - Custom Validation Code Resolver`}),`
`,c.jsx(t.h1,{id:`fieldcodeinclude-class`,children:`FieldCodeInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldCodeInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` resolves custom validation error messages configured via `,c.jsx(t.code,{children:`props.validationCode`}),` from a browser `,c.jsx(t.code,{children:`ValidityState`}),` object. It supports both a single global error message string and a per-flag `,c.jsx(t.code,{children:`ValidityState`}),` lookup dictionary, traversing native Web IDL prototype getters reliably.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global String & Per-Flag Map Support`}),` — returns a string `,c.jsx(t.code,{children:`validationCode`}),` directly for any invalid state, or resolves the matching custom message from a `,c.jsx(t.code,{children:`FieldValidityCodeItem`}),` map (`,c.jsx(t.code,{children:`valueMissing`}),`, `,c.jsx(t.code,{children:`typeMismatch`}),`, `,c.jsx(t.code,{children:`patternMismatch`}),`, `,c.jsx(t.code,{children:`tooShort`}),`, `,c.jsx(t.code,{children:`tooLong`}),`, `,c.jsx(t.code,{children:`rangeUnderflow`}),`, `,c.jsx(t.code,{children:`rangeOverflow`}),`, `,c.jsx(t.code,{children:`stepMismatch`}),`, `,c.jsx(t.code,{children:`badInput`}),`, `,c.jsx(t.code,{children:`customError`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Web IDL `,c.jsx(t.code,{children:`ValidityState`}),` Compatibility`]}),` — iterates `,c.jsx(t.code,{children:`state`}),` with `,c.jsx(t.code,{children:`for...in`}),` and strict `,c.jsx(t.code,{children:`=== true`}),` checks so prototype-defined getters on real `,c.jsx(t.code,{children:`HTMLInputElement.validity`}),` instances are read accurately.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multi-Flag Fallback & Prototype Safety`}),` — skips `,c.jsx(t.code,{children:`undefined`}),` map entries so subsequent active flags still resolve, verifies own keys via `,c.jsx(t.code,{children:`hasKey`}),`, and guards against non-object/array runtime values via `,c.jsx(t.code,{children:`isObject`}),`, `,c.jsx(t.code,{children:`isObjectNotArray`}),`, and `,c.jsx(t.code,{children:`isString`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ergonomic Partial State Typing`}),` — accepts `,c.jsx(t.code,{children:`Readonly<Partial<ValidityState>>`}),`, supporting both native `,c.jsx(t.code,{children:`HTMLInputElement.validity`}),` objects and lightweight test/mock validity states without casts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — contains zero browser DOM dependencies and executes deterministically in Node.js SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the validation message resolver with read-only field properties containing `,c.jsx(t.code,{children:`validationCode`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties holding the optional `,c.jsx(t.code,{children:`validationCode`}),` string or `,c.jsx(t.code,{children:`ValidityState`}),` map.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldCodeInclude`}),` — Initialized validation code resolver instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldCodeInclude } from '@dxtmisha/constructor'

const codeInclude = new FieldCodeInclude({
  validationCode: {
    valueMissing: 'This field is required',
    typeMismatch: 'Please enter a valid email'
  }
})
`})}),`
`,c.jsx(t.h3,{id:`error-message-resolution`,children:`Error Message Resolution`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Resolves the custom validation message for an invalid `,c.jsx(t.code,{children:`ValidityState`}),`. Returns `,c.jsx(t.code,{children:`undefined`}),` when `,c.jsx(t.code,{children:`state`}),` is missing, `,c.jsx(t.code,{children:`state.valid`}),` is `,c.jsx(t.code,{children:`true`}),`, `,c.jsx(t.code,{children:`props.validationCode`}),` is absent, or no active flag matches a configured string message.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`state?: Readonly<Partial<ValidityState>>`}),` — Native `,c.jsx(t.code,{children:`HTMLInputElement.validity`}),` object or partial validity state.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Custom error message string (including explicit empty string `,c.jsx(t.code,{children:`''`}),` overrides in map mode), or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const message = codeInclude.get(inputElement.validity)
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fieldvaliditycodeitem`,children:`FieldValidityCodeItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[K in keyof ValidityState]?: string`}),` — Map of `,c.jsx(t.code,{children:`ValidityState`}),` error flags to custom validation messages.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldvaliditycode`,children:`FieldValidityCode`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | FieldValidityCodeItem`}),` — Global custom error string or per-flag message map passed via `,c.jsx(t.code,{children:`props.validationCode`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldCodeInclude`}),` is registered across field orchestrators (`,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),`, `,c.jsx(t.code,{children:`SliderField`}),`) via `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed lazily by `,c.jsx(t.code,{children:`FieldValidationInclude`}),` and `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldCodeInclude,
  FieldValidationInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    code: {
      item: FieldCodeInclude,
      parameters: () => [this.props]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [
        this.props,
        () => this.i('attributes'),
        () => this.i('value'),
        () => this.i('change'),
        () => this.i('code')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};