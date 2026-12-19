import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FieldInputCheckInclude - Native Input Validation Helper`}),`
`,c.jsx(n.h1,{id:`fieldinputcheckinclude-class`,children:`FieldInputCheckInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` creates a detached `,c.jsx(n.code,{children:`<input>`}),` element configured with pattern and constraint attributes and runs native HTML5 Constraint Validation against incoming values. It supports text, numeric, checkbox/radio, and file inputs (including `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`FileList`}),`, `,c.jsx(n.code,{children:`FieldFileValue`}),`, and pre-populated URLs), maps native `,c.jsx(n.code,{children:`ValidityState`}),` flags to custom messages via `,c.jsx(n.code,{children:`FieldCodeInclude`}),`, routes file assignment errors through `,c.jsx(n.code,{children:`ErrorCenter`}),`, and degrades gracefully in SSR.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Native Constraint Validation (`,c.jsx(n.code,{children:`check()`}),` / `,c.jsx(n.code,{children:`checkByInput()`}),`)`]}),` — delegates pattern, `,c.jsx(n.code,{children:`required`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`minlength`}),`, `,c.jsx(n.code,{children:`maxlength`}),`, and type validation to a detached `,c.jsx(n.code,{children:`HTMLInputElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Preserving Results`}),` — preserves checked boolean values for `,c.jsx(n.code,{children:`checkbox`}),`/`,c.jsx(n.code,{children:`radio`}),` (preventing HTML's default `,c.jsx(n.code,{children:`'on'`}),` value leak) and numeric values such as `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Rich File Support (`,c.jsx(n.code,{children:`type="file"`}),`)`]}),` — validates `,c.jsx(n.code,{children:`FileList`}),`, `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`File[]`}),`, `,c.jsx(n.code,{children:`FieldFileValue`}),` (`,c.jsx(n.code,{children:`{ file?: File, value?: string }`}),`), and existing URL strings, synchronizing `,c.jsx(n.code,{children:`DataTransfer`}),` when available and routing DOM errors via `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Error Localization`}),` — integrates optionally with `,c.jsx(n.code,{children:`FieldCodeInclude`}),` (`,c.jsx(n.code,{children:`code?: () => FieldCodeInclude | undefined`}),`) to produce `,c.jsx(n.code,{children:`validityMessage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — relies on `,c.jsx(n.code,{children:`createElement()`}),`, returning `,c.jsx(n.code,{children:`input === undefined`}),` on the server and falling back to `,c.jsx(n.code,{children:`{ group, status: true, value }`}),` without throwing.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`static-utilities`,children:`Static Utilities`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FieldInputCheckInclude.getGroupDefault(): string`}),` — Returns the default validation group name (`,c.jsx(n.code,{children:`'check'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Creates a detached `,c.jsx(n.code,{children:`<input>`}),` element using attributes resolved from `,c.jsx(n.code,{children:`pattern`}),` (string, `,c.jsx(n.code,{children:`FieldPatternElement`}),`, or factory function).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern: FieldPatternItemOrFunction`}),` — Validation pattern string, partial `,c.jsx(n.code,{children:`HTMLInputElement`}),` attribute map, or factory function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: string = FIELD_GROUP_DEFAULT`}),` — Validation group identifier (defaults to `,c.jsx(n.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Optional lazy getter returning custom error code message resolver.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldInputCheckInclude<Value>`}),` — Initialized validation helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldInputCheckInclude } from '@dxtmisha/constructor'

const checker = new FieldInputCheckInclude(
  { type: 'email', required: true },
  'check',
  () => codeInclude
)
`})}),`
`,c.jsx(n.h3,{id:`validation`,children:`Validation`}),`
`,c.jsx(n.h4,{id:`check`,children:c.jsx(n.code,{children:`check`})}),`
`,c.jsxs(n.p,{children:[`Applies `,c.jsx(n.code,{children:`value`}),` to the detached `,c.jsx(n.code,{children:`<input>`}),` according to its type (`,c.jsx(n.code,{children:`checkbox`}),`/`,c.jsx(n.code,{children:`radio`}),`, `,c.jsx(n.code,{children:`file`}),`, or standard string coercion) and returns the normalized `,c.jsx(n.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Value to validate.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldValidationItem`}),` — Validation status, native `,c.jsx(n.code,{children:`validity`}),`, `,c.jsx(n.code,{children:`validationMessage`}),`, optional `,c.jsx(n.code,{children:`validityMessage`}),`, and checked `,c.jsx(n.code,{children:`value`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = checker.check('user@example.com')
// { group: 'check', input, status: true, validationMessage: '', validity, ... }
`})}),`
`,c.jsx(n.h4,{id:`checkbyinput`,children:c.jsx(n.code,{children:`checkByInput`})}),`
`,c.jsxs(n.p,{children:[`Evaluates `,c.jsx(n.code,{children:`input.checkValidity()`}),` directly on any `,c.jsx(n.code,{children:`HTMLInputElement`}),` or `,c.jsx(n.code,{children:`HTMLTextAreaElement`}),` and builds a `,c.jsx(n.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: FieldElementDom`}),` — Native `,c.jsx(n.code,{children:`<input>`}),` or `,c.jsx(n.code,{children:`<textarea>`}),` element to validate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Value`}),` — Optional explicit value to record in the result instead of `,c.jsx(n.code,{children:`input.value`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldValidationItem`}),` — Validation result built from the element's native `,c.jsx(n.code,{children:`validity`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = checker.checkByInput(nativeInputElement)
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fieldinputchecklistinclude`,children:`FieldInputCheckListInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<string, FieldInputCheckInclude>`}),` — Dictionary mapping mask or field group names to `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),` instances (used by `,c.jsx(n.code,{children:`MaskPattern`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldpatternitemorfunction`,children:`FieldPatternItemOrFunction`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | Partial<HTMLInputElement> | ((item?: FieldMasks) => string | Partial<HTMLInputElement>)`}),` — Supported pattern/attribute source accepted by the constructor.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldInputCheckInclude`}),` is created lazily on the client by `,c.jsx(n.code,{children:`FieldValidationInclude`}),` (for standard field validation) and `,c.jsx(n.code,{children:`MaskPattern`}),` (per mask group), while its static `,c.jsx(n.code,{children:`getGroupDefault()`}),` provides the canonical `,c.jsx(n.code,{children:`'check'`}),` group key across `,c.jsx(n.code,{children:`FieldValidationInclude`}),`, `,c.jsx(n.code,{children:`FieldMatchInclude`}),`, `,c.jsx(n.code,{children:`InputPhoneValidation`}),`, `,c.jsx(n.code,{children:`MaskValidation`}),`, and `,c.jsx(n.code,{children:`MaskValue`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computed } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};