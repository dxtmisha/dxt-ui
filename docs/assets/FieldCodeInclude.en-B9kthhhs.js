import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FieldCodeInclude - Custom Validation Code Resolver`}),`
`,c.jsx(n.h1,{id:`fieldcodeinclude-class`,children:`FieldCodeInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldCodeInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` resolves custom validation error messages configured via `,c.jsx(n.code,{children:`props.validationCode`}),` from a browser `,c.jsx(n.code,{children:`ValidityState`}),` object. It supports both a single global error message string and a per-flag `,c.jsx(n.code,{children:`ValidityState`}),` lookup dictionary, traversing native Web IDL prototype getters reliably.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global String & Per-Flag Map Support`}),` — returns a string `,c.jsx(n.code,{children:`validationCode`}),` directly for any invalid state, or resolves the matching custom message from a `,c.jsx(n.code,{children:`FieldValidityCodeItem`}),` map (`,c.jsx(n.code,{children:`valueMissing`}),`, `,c.jsx(n.code,{children:`typeMismatch`}),`, `,c.jsx(n.code,{children:`patternMismatch`}),`, `,c.jsx(n.code,{children:`tooShort`}),`, `,c.jsx(n.code,{children:`tooLong`}),`, `,c.jsx(n.code,{children:`rangeUnderflow`}),`, `,c.jsx(n.code,{children:`rangeOverflow`}),`, `,c.jsx(n.code,{children:`stepMismatch`}),`, `,c.jsx(n.code,{children:`badInput`}),`, `,c.jsx(n.code,{children:`customError`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Web IDL `,c.jsx(n.code,{children:`ValidityState`}),` Compatibility`]}),` — iterates `,c.jsx(n.code,{children:`state`}),` with `,c.jsx(n.code,{children:`for...in`}),` and strict `,c.jsx(n.code,{children:`=== true`}),` checks so prototype-defined getters on real `,c.jsx(n.code,{children:`HTMLInputElement.validity`}),` instances are read accurately.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multi-Flag Fallback & Prototype Safety`}),` — skips `,c.jsx(n.code,{children:`undefined`}),` map entries so subsequent active flags still resolve, verifies own keys via `,c.jsx(n.code,{children:`hasKey`}),`, and guards against non-object/array runtime values via `,c.jsx(n.code,{children:`isObject`}),`, `,c.jsx(n.code,{children:`isObjectNotArray`}),`, and `,c.jsx(n.code,{children:`isString`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ergonomic Partial State Typing`}),` — accepts `,c.jsx(n.code,{children:`Readonly<Partial<ValidityState>>`}),`, supporting both native `,c.jsx(n.code,{children:`HTMLInputElement.validity`}),` objects and lightweight test/mock validity states without casts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — contains zero browser DOM dependencies and executes deterministically in Node.js SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the validation message resolver with read-only field properties containing `,c.jsx(n.code,{children:`validationCode`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties holding the optional `,c.jsx(n.code,{children:`validationCode`}),` string or `,c.jsx(n.code,{children:`ValidityState`}),` map.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldCodeInclude`}),` — Initialized validation code resolver instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldCodeInclude } from '@dxtmisha/constructor'

const codeInclude = new FieldCodeInclude({
  validationCode: {
    valueMissing: 'This field is required',
    typeMismatch: 'Please enter a valid email'
  }
})
`})}),`
`,c.jsx(n.h3,{id:`error-message-resolution`,children:`Error Message Resolution`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Resolves the custom validation message for an invalid `,c.jsx(n.code,{children:`ValidityState`}),`. Returns `,c.jsx(n.code,{children:`undefined`}),` when `,c.jsx(n.code,{children:`state`}),` is missing, `,c.jsx(n.code,{children:`state.valid`}),` is `,c.jsx(n.code,{children:`true`}),`, `,c.jsx(n.code,{children:`props.validationCode`}),` is absent, or no active flag matches a configured string message.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`state?: Readonly<Partial<ValidityState>>`}),` — Native `,c.jsx(n.code,{children:`HTMLInputElement.validity`}),` object or partial validity state.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Custom error message string (including explicit empty string `,c.jsx(n.code,{children:`''`}),` overrides in map mode), or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const message = codeInclude.get(inputElement.validity)
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fieldvaliditycodeitem`,children:`FieldValidityCodeItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[K in keyof ValidityState]?: string`}),` — Map of `,c.jsx(n.code,{children:`ValidityState`}),` error flags to custom validation messages.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldvaliditycode`,children:`FieldValidityCode`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | FieldValidityCodeItem`}),` — Global custom error string or per-flag message map passed via `,c.jsx(n.code,{children:`props.validationCode`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldCodeInclude`}),` is registered across field orchestrators (`,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),`, `,c.jsx(n.code,{children:`SliderField`}),`) via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed lazily by `,c.jsx(n.code,{children:`FieldValidationInclude`}),` and `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};