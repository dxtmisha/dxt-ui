import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldValidationInclude - Field Validation Coordinator`}),`
`,c.jsx(t.h1,{id:`fieldvalidationinclude-class`,children:`FieldValidationInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldValidationInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` orchestrates reactive validation state for field components. It combines explicit `,c.jsx(t.code,{children:`props.validationMessage`}),` overrides, manual/native `,c.jsx(t.code,{children:`set()`}),` updates (such as live `,c.jsx(t.code,{children:`minlength`}),` checks), native HTML5 Constraint Validation across single or multiple values via `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),`, cross-field matching via `,c.jsx(t.code,{children:`FieldMatchInclude`}),`, and localized error messages via `,c.jsx(t.code,{children:`FieldCodeInclude`}),`, while deferring DOM validation until client mount for hydration-safe SSR.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Priority Validation Pipeline (`,c.jsx(t.code,{children:`item`}),`)`]}),` — evaluates `,c.jsx(t.code,{children:`props.validationMessage`}),` / cached `,c.jsx(t.code,{children:`set()`}),` errors first, then per-item native checks (`,c.jsx(t.code,{children:`checkItem()`}),`, including empty array `,c.jsx(t.code,{children:`[]`}),` required checks for `,c.jsx(t.code,{children:`multiple`}),` fields), then `,c.jsx(t.code,{children:`match?.()?.check()`}),`, falling back to a valid state.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Pristine Message Gating (`,c.jsx(t.code,{children:`message`}),`)`]}),` — suppresses validation error text until `,c.jsx(t.code,{children:`change?.()?.is()`}),` becomes `,c.jsx(t.code,{children:`true`}),` (unless an explicit `,c.jsx(t.code,{children:`props.validationMessage`}),` is provided).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Non-Shadowing `,c.jsx(t.code,{children:`minLength`}),` Checks (`,c.jsx(t.code,{children:`set()`}),`)`]}),` — caches only failing native `,c.jsx(t.code,{children:`minlength`}),` checks so passing lengths never block `,c.jsx(t.code,{children:`FieldMatchInclude`}),` or subsequent reactive updates.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`SSR Hydration Safety (`,c.jsx(t.code,{children:`isMounted`}),`)`]}),` — defers hidden `,c.jsx(t.code,{children:`<input>`}),` creation and DOM match checks until `,c.jsx(t.code,{children:`isMounted.value === true`}),` (or `,c.jsx(t.code,{children:`isDomRuntime()`}),` when omitted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Extensible Architecture`}),` — exposes `,c.jsx(t.code,{children:`protected`}),` hooks (`,c.jsx(t.code,{children:`isClient`}),`, `,c.jsx(t.code,{children:`getValidationItemNone`}),`, `,c.jsx(t.code,{children:`checkByInput`}),`, `,c.jsx(t.code,{children:`checkGlobal`}),`, `,c.jsx(t.code,{children:`checkItem`}),`) extended by specialized validators like `,c.jsx(t.code,{children:`InputPhoneValidation`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the validation coordinator with read-only field props and lazy dependency getters.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Read-only field properties (reads `,c.jsx(t.code,{children:`validationMessage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attributes: () => FieldAttributesInclude`}),` — Lazy getter providing `,c.jsx(t.code,{children:`listForCheck`}),` validation attributes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Lazy getter providing current value and `,c.jsx(t.code,{children:`getToArray()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`change?: () => FieldChangeInclude | undefined`}),` — Optional lazy getter tracking whether the field was touched/changed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Optional lazy getter resolving custom `,c.jsx(t.code,{children:`ValidityState`}),` error messages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`match?: () => FieldMatchInclude | undefined`}),` — Optional lazy getter for cross-field value match checks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMounted?: Ref<boolean>`}),` — Optional reactive mount flag preventing SSR hydration mismatches.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldValidationInclude`}),` — Initialized field validation coordinator.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FieldValidationInclude } from '@dxtmisha/constructor'

const validation = new FieldValidationInclude(
  props,
  () => attributesItem,
  () => valueItem,
  () => changeItem,
  () => codeItem,
  () => matchItem,
  ref(true)
)
`})}),`
`,c.jsx(t.h3,{id:`reactive-state--getters`,children:`Reactive State & Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: ComputedRef<FieldValidationItem>`}),` — Computed active validation result combining global, native, and match checks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get message(): string`}),` — Returns `,c.jsx(t.code,{children:`props.validationMessage`}),`, or the active `,c.jsx(t.code,{children:`validityMessage`}),` / `,c.jsx(t.code,{children:`validationMessage`}),` once `,c.jsx(t.code,{children:`change?.()?.is()`}),` is `,c.jsx(t.code,{children:`true`}),`, otherwise `,c.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`validation-actions--expose`,children:`Validation Actions & Expose`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`!item.value.status`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(validation: Event | Record<string, unknown> | FieldValidationItem): this`}),` — Applies a manual `,c.jsx(t.code,{children:`FieldValidationItem`}),`, evaluates a native `,c.jsx(t.code,{children:`minLength`}),` `,c.jsx(t.code,{children:`HTMLInputElement`}),`/`,c.jsx(t.code,{children:`HTMLTextAreaElement`}),` target (caching only errors), or clears the cached state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`checkValidity(): boolean`}),` — Returns `,c.jsx(t.code,{children:`!isError()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expose(): Pick<FieldBasicExpose, 'checkValidity' | 'getValidationMessage' | 'isChanged'>`}),` — Returns the standard validation methods for component `,c.jsx(t.code,{children:`defineExpose`}),` and `,c.jsx(t.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor-item`,children:`Constructor Item`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, ...)`}),` — Returns the `,c.jsx(t.code,{children:`constructorItems`}),` entry that creates `,c.jsx(t.code,{children:`FieldValidationInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string`}),` — Validation group key (defaults to `,c.jsx(t.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: boolean`}),` — `,c.jsx(t.code,{children:`true`}),` when valid, `,c.jsx(t.code,{children:`false`}),` when invalid.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validationMessage?: string`}),` — Native or custom error message.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validityMessage?: string`}),` — Localized error message resolved by `,c.jsx(t.code,{children:`FieldCodeInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validity?: ValidityState`}),` — Native DOM `,c.jsx(t.code,{children:`ValidityState`}),` snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Validated value.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldValidationInclude`}),` is registered in `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` across `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` (via `,c.jsx(t.code,{children:`InputPhoneValidation`}),`), `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),`, and `,c.jsx(t.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldChangeInclude,
  FieldCodeInclude,
  FieldMatchInclude,
  FieldValidationInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    validation: {
      item: FieldValidationInclude,
      parameters: () => [
        this.props,
        () => this.i('attributes'),
        () => this.i('value'),
        () => this.i('change'),
        () => this.i('code'),
        () => this.i('match'),
        this.isMounted
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};