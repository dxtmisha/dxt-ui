import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldInputCheckInclude - Native Input Validation Helper`}),`
`,c.jsx(t.h1,{id:`fieldinputcheckinclude-class`,children:`FieldInputCheckInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` creates a detached `,c.jsx(t.code,{children:`<input>`}),` element configured with pattern and constraint attributes and runs native HTML5 Constraint Validation against incoming values. It supports text, numeric, checkbox/radio, and file inputs (including `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`FileList`}),`, `,c.jsx(t.code,{children:`FieldFileValue`}),`, and pre-populated URLs), maps native `,c.jsx(t.code,{children:`ValidityState`}),` flags to custom messages via `,c.jsx(t.code,{children:`FieldCodeInclude`}),`, routes file assignment errors through `,c.jsx(t.code,{children:`ErrorCenter`}),`, and degrades gracefully in SSR.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Native Constraint Validation (`,c.jsx(t.code,{children:`check()`}),` / `,c.jsx(t.code,{children:`checkByInput()`}),`)`]}),` — delegates pattern, `,c.jsx(t.code,{children:`required`}),`, `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`minlength`}),`, `,c.jsx(t.code,{children:`maxlength`}),`, and type validation to a detached `,c.jsx(t.code,{children:`HTMLInputElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type-Preserving Results`}),` — preserves checked boolean values for `,c.jsx(t.code,{children:`checkbox`}),`/`,c.jsx(t.code,{children:`radio`}),` (preventing HTML's default `,c.jsx(t.code,{children:`'on'`}),` value leak) and numeric values such as `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Rich File Support (`,c.jsx(t.code,{children:`type="file"`}),`)`]}),` — validates `,c.jsx(t.code,{children:`FileList`}),`, `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`File[]`}),`, `,c.jsx(t.code,{children:`FieldFileValue`}),` (`,c.jsx(t.code,{children:`{ file?: File, value?: string }`}),`), and existing URL strings, synchronizing `,c.jsx(t.code,{children:`DataTransfer`}),` when available and routing DOM errors via `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Error Localization`}),` — integrates optionally with `,c.jsx(t.code,{children:`FieldCodeInclude`}),` (`,c.jsx(t.code,{children:`code?: () => FieldCodeInclude | undefined`}),`) to produce `,c.jsx(t.code,{children:`validityMessage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — relies on `,c.jsx(t.code,{children:`createElement()`}),`, returning `,c.jsx(t.code,{children:`input === undefined`}),` on the server and falling back to `,c.jsx(t.code,{children:`{ group, status: true, value }`}),` without throwing.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`static-utilities`,children:`Static Utilities`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`FieldInputCheckInclude.getGroupDefault(): string`}),` — Returns the default validation group name (`,c.jsx(t.code,{children:`'check'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Creates a detached `,c.jsx(t.code,{children:`<input>`}),` element using attributes resolved from `,c.jsx(t.code,{children:`pattern`}),` (string, `,c.jsx(t.code,{children:`FieldPatternElement`}),`, or factory function).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern: FieldPatternItemOrFunction`}),` — Validation pattern string, partial `,c.jsx(t.code,{children:`HTMLInputElement`}),` attribute map, or factory function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string = FIELD_GROUP_DEFAULT`}),` — Validation group identifier (defaults to `,c.jsx(t.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Optional lazy getter returning custom error code message resolver.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldInputCheckInclude<Value>`}),` — Initialized validation helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldInputCheckInclude } from '@dxtmisha/constructor'

const checker = new FieldInputCheckInclude(
  { type: 'email', required: true },
  'check',
  () => codeInclude
)
`})}),`
`,c.jsx(t.h3,{id:`validation`,children:`Validation`}),`
`,c.jsx(t.h4,{id:`check`,children:c.jsx(t.code,{children:`check`})}),`
`,c.jsxs(t.p,{children:[`Applies `,c.jsx(t.code,{children:`value`}),` to the detached `,c.jsx(t.code,{children:`<input>`}),` according to its type (`,c.jsx(t.code,{children:`checkbox`}),`/`,c.jsx(t.code,{children:`radio`}),`, `,c.jsx(t.code,{children:`file`}),`, or standard string coercion) and returns the normalized `,c.jsx(t.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Value to validate.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldValidationItem`}),` — Validation status, native `,c.jsx(t.code,{children:`validity`}),`, `,c.jsx(t.code,{children:`validationMessage`}),`, optional `,c.jsx(t.code,{children:`validityMessage`}),`, and checked `,c.jsx(t.code,{children:`value`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = checker.check('user@example.com')
// { group: 'check', input, status: true, validationMessage: '', validity, ... }
`})}),`
`,c.jsx(t.h4,{id:`checkbyinput`,children:c.jsx(t.code,{children:`checkByInput`})}),`
`,c.jsxs(t.p,{children:[`Evaluates `,c.jsx(t.code,{children:`input.checkValidity()`}),` directly on any `,c.jsx(t.code,{children:`HTMLInputElement`}),` or `,c.jsx(t.code,{children:`HTMLTextAreaElement`}),` and builds a `,c.jsx(t.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: FieldElementDom`}),` — Native `,c.jsx(t.code,{children:`<input>`}),` or `,c.jsx(t.code,{children:`<textarea>`}),` element to validate.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Value`}),` — Optional explicit value to record in the result instead of `,c.jsx(t.code,{children:`input.value`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldValidationItem`}),` — Validation result built from the element's native `,c.jsx(t.code,{children:`validity`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = checker.checkByInput(nativeInputElement)
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fieldinputchecklistinclude`,children:`FieldInputCheckListInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<string, FieldInputCheckInclude>`}),` — Dictionary mapping mask or field group names to `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),` instances (used by `,c.jsx(t.code,{children:`MaskPattern`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldpatternitemorfunction`,children:`FieldPatternItemOrFunction`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | Partial<HTMLInputElement> | ((item?: FieldMasks) => string | Partial<HTMLInputElement>)`}),` — Supported pattern/attribute source accepted by the constructor.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldInputCheckInclude`}),` is created lazily on the client by `,c.jsx(t.code,{children:`FieldValidationInclude`}),` (for standard field validation) and `,c.jsx(t.code,{children:`MaskPattern`}),` (per mask group), while its static `,c.jsx(t.code,{children:`getGroupDefault()`}),` provides the canonical `,c.jsx(t.code,{children:`'check'`}),` group key across `,c.jsx(t.code,{children:`FieldValidationInclude`}),`, `,c.jsx(t.code,{children:`FieldMatchInclude`}),`, `,c.jsx(t.code,{children:`InputPhoneValidation`}),`, `,c.jsx(t.code,{children:`MaskValidation`}),`, and `,c.jsx(t.code,{children:`MaskValue`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional'
import { FieldInputCheckInclude } from '@dxtmisha/constructor'

const inputChecker = computed(() => {
  if (isDomRuntime()) {
    return new FieldInputCheckInclude(
      attributes.listForCheck,
      FieldInputCheckInclude.getGroupDefault(),
      () => codeInclude
    )
  }

  return undefined
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};