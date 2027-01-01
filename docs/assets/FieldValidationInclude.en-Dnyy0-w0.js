import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldValidationInclude - Field Validation Coordinator`}),`
`,c.jsx(n.h1,{id:`fieldvalidationinclude-class`,children:`FieldValidationInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldValidationInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` orchestrates reactive validation state for field components. It combines explicit `,c.jsx(n.code,{children:`props.validationMessage`}),` overrides, manual/native `,c.jsx(n.code,{children:`set()`}),` updates (such as live `,c.jsx(n.code,{children:`minlength`}),` checks), native HTML5 Constraint Validation across single or multiple values via `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),`, cross-field matching via `,c.jsx(n.code,{children:`FieldMatchInclude`}),`, and localized error messages via `,c.jsx(n.code,{children:`FieldCodeInclude`}),`, while deferring DOM validation until client mount for hydration-safe SSR.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Priority Validation Pipeline (`,c.jsx(n.code,{children:`item`}),`)`]}),` — evaluates `,c.jsx(n.code,{children:`props.validationMessage`}),` / cached `,c.jsx(n.code,{children:`set()`}),` errors first, then per-item native checks (`,c.jsx(n.code,{children:`checkItem()`}),`, including empty array `,c.jsx(n.code,{children:`[]`}),` required checks for `,c.jsx(n.code,{children:`multiple`}),` fields), then `,c.jsx(n.code,{children:`match?.()?.check()`}),`, falling back to a valid state.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Pristine Message Gating (`,c.jsx(n.code,{children:`message`}),`)`]}),` — suppresses validation error text until `,c.jsx(n.code,{children:`change?.()?.is()`}),` becomes `,c.jsx(n.code,{children:`true`}),` (unless an explicit `,c.jsx(n.code,{children:`props.validationMessage`}),` is provided).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Non-Shadowing `,c.jsx(n.code,{children:`minLength`}),` Checks (`,c.jsx(n.code,{children:`set()`}),`)`]}),` — caches only failing native `,c.jsx(n.code,{children:`minlength`}),` checks so passing lengths never block `,c.jsx(n.code,{children:`FieldMatchInclude`}),` or subsequent reactive updates.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`SSR Hydration Safety (`,c.jsx(n.code,{children:`isMounted`}),`)`]}),` — defers hidden `,c.jsx(n.code,{children:`<input>`}),` creation and DOM match checks until `,c.jsx(n.code,{children:`isMounted.value === true`}),` (or `,c.jsx(n.code,{children:`isDomRuntime()`}),` when omitted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Extensible Architecture`}),` — exposes `,c.jsx(n.code,{children:`protected`}),` hooks (`,c.jsx(n.code,{children:`isClient`}),`, `,c.jsx(n.code,{children:`getValidationItemNone`}),`, `,c.jsx(n.code,{children:`checkByInput`}),`, `,c.jsx(n.code,{children:`checkGlobal`}),`, `,c.jsx(n.code,{children:`checkItem`}),`) extended by specialized validators like `,c.jsx(n.code,{children:`InputPhoneValidation`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the validation coordinator with read-only field props and lazy dependency getters.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Read-only field properties (reads `,c.jsx(n.code,{children:`validationMessage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attributes: () => FieldAttributesInclude`}),` — Lazy getter providing `,c.jsx(n.code,{children:`listForCheck`}),` validation attributes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Lazy getter providing current value and `,c.jsx(n.code,{children:`getToArray()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`change?: () => FieldChangeInclude | undefined`}),` — Optional lazy getter tracking whether the field was touched/changed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Optional lazy getter resolving custom `,c.jsx(n.code,{children:`ValidityState`}),` error messages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`match?: () => FieldMatchInclude | undefined`}),` — Optional lazy getter for cross-field value match checks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMounted?: Ref<boolean>`}),` — Optional reactive mount flag preventing SSR hydration mismatches.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldValidationInclude`}),` — Initialized field validation coordinator.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(n.h3,{id:`reactive-state--getters`,children:`Reactive State & Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: ComputedRef<FieldValidationItem>`}),` — Computed active validation result combining global, native, and match checks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get message(): string`}),` — Returns `,c.jsx(n.code,{children:`props.validationMessage`}),`, or the active `,c.jsx(n.code,{children:`validityMessage`}),` / `,c.jsx(n.code,{children:`validationMessage`}),` once `,c.jsx(n.code,{children:`change?.()?.is()`}),` is `,c.jsx(n.code,{children:`true`}),`, otherwise `,c.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`validation-actions--expose`,children:`Validation Actions & Expose`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`!item.value.status`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(validation: Event | Record<string, unknown> | FieldValidationItem): this`}),` — Applies a manual `,c.jsx(n.code,{children:`FieldValidationItem`}),`, evaluates a native `,c.jsx(n.code,{children:`minLength`}),` `,c.jsx(n.code,{children:`HTMLInputElement`}),`/`,c.jsx(n.code,{children:`HTMLTextAreaElement`}),` target (caching only errors), or clears the cached state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`checkValidity(): boolean`}),` — Returns `,c.jsx(n.code,{children:`!isError()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expose(): Pick<FieldBasicExpose, 'checkValidity' | 'getValidationMessage' | 'isChanged'>`}),` — Returns the standard validation methods for component `,c.jsx(n.code,{children:`defineExpose`}),` and `,c.jsx(n.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor-item`,children:`Constructor Item`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Returns the `,c.jsx(n.code,{children:`constructorItems`}),` entry that creates `,c.jsx(n.code,{children:`FieldValidationInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string`}),` — Validation group key (defaults to `,c.jsx(n.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: boolean`}),` — `,c.jsx(n.code,{children:`true`}),` when valid, `,c.jsx(n.code,{children:`false`}),` when invalid.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validationMessage?: string`}),` — Native or custom error message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validityMessage?: string`}),` — Localized error message resolved by `,c.jsx(n.code,{children:`FieldCodeInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validity?: ValidityState`}),` — Native DOM `,c.jsx(n.code,{children:`ValidityState`}),` snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Validated value.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldValidationInclude`}),` is registered in `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` across `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),` (via `,c.jsx(n.code,{children:`InputPhoneValidation`}),`), `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),`, and `,c.jsx(n.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};