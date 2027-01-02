import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldElementInclude - Field DOM Element Manager`}),`
`,c.jsx(t.h1,{id:`fieldelementinclude-class`,children:`FieldElementInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldElementInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` resolves and manages access to the underlying `,c.jsx(t.code,{children:`<input>`}),` / `,c.jsx(t.code,{children:`<textarea>`}),` DOM element of a field component. It transparently unwraps component exposes (`,c.jsx(t.code,{children:`input`}),` or `,c.jsx(t.code,{children:`elementHtml`}),` as raw nodes or Vue `,c.jsx(t.code,{children:`Ref`}),`), delegates `,c.jsx(t.code,{children:`clear()`}),` calls safely, and provides SSR-safe lookup of related inputs within a parent `,c.jsx(t.code,{children:`<form>`}),` or document.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Unified Element Unwrapping (`,c.jsx(t.code,{children:`get()`}),`)`]}),` — extracts the underlying `,c.jsx(t.code,{children:`HTMLInputElement`}),` from a direct DOM element or from component wrapper exposes containing `,c.jsx(t.code,{children:`input`}),` or `,c.jsx(t.code,{children:`elementHtml`}),` (automatically unwrapping Vue `,c.jsx(t.code,{children:`Ref`}),` values via `,c.jsx(t.code,{children:`unref`}),`, normalizing `,c.jsx(t.code,{children:`null`}),` to `,c.jsx(t.code,{children:`undefined`}),`, and guarding non-object values via `,c.jsx(t.code,{children:`isObject`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Safe Wrapper Clearing (`,c.jsx(t.code,{children:`clear()`}),`)`]}),` — verifies `,c.jsx(t.code,{children:`isObject(element)`}),` and `,c.jsx(t.code,{children:`isFunction(element.clear)`}),` before invoking `,c.jsx(t.code,{children:`clear()`}),` on wrapped components (such as `,c.jsx(t.code,{children:`Mask`}),`), safely no-oping on native elements or non-function properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Form-First & Global Element Lookup (`,c.jsx(t.code,{children:`findByName()`}),`)`]}),` — accepts an existing `,c.jsx(t.code,{children:`HTMLInputElement`}),`, a form control `,c.jsx(t.code,{children:`name`}),`, or a CSS selector; safely escapes quotes, backslashes, and newlines in `,c.jsx(t.code,{children:`[name="..."]`}),` form lookups to prevent CSS selector breakout, and falls back to `,c.jsx(t.code,{children:`document`}),` when `,c.jsx(t.code,{children:`isGlobal`}),` is `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Exception-Safe & SSR Isomorphic`}),` — guards DOM queries with `,c.jsx(t.code,{children:`isDomRuntime()`}),` and `,c.jsx(t.code,{children:`typeof Element !== 'undefined'`}),`, fast-exits empty selectors, and catches invalid CSS selector `,c.jsx(t.code,{children:`DOMException`}),` errors gracefully without throwing.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the element manager with read-only field properties and a Vue `,c.jsx(t.code,{children:`Ref`}),` holding the input element or wrapper component instance.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<FieldElementInput>`}),` — Reactive template ref pointing to an `,c.jsx(t.code,{children:`HTMLInputElement`}),`, `,c.jsx(t.code,{children:`HTMLTextAreaElement`}),`, wrapper component expose, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldElementInclude`}),` — Initialized field element manager instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FieldElementInclude, type FieldElementInput } from '@dxtmisha/constructor'

const inputRef = ref<FieldElementInput>()
const elementItem = new FieldElementInclude({ name: 'password' }, inputRef)
`})}),`
`,c.jsx(t.h3,{id:`element-access--actions`,children:`Element Access & Actions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): HTMLInputElement | undefined`}),` — Returns the unwrapped native `,c.jsx(t.code,{children:`HTMLInputElement`}),` from `,c.jsx(t.code,{children:`element.input`}),`, `,c.jsx(t.code,{children:`element.elementHtml`}),`, or the direct DOM node, or `,c.jsx(t.code,{children:`undefined`}),` when unmounted (`,c.jsx(t.code,{children:`null`}),` is normalized to `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): Ref<FieldElementInput>`}),` — Returns the original Vue `,c.jsx(t.code,{children:`Ref<FieldElementInput>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Calls `,c.jsx(t.code,{children:`element.clear()`}),` when the wrapped ref exposes a `,c.jsx(t.code,{children:`clear`}),` function and returns `,c.jsx(t.code,{children:`this`}),` for chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus(selector?: string): void`}),` — Moves keyboard focus to the field control.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static focusElement(target: FieldElementInput, selector?: string): void`}),` — Focuses the resolved DOM control or the first matching descendant.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static resolveElement(target: FieldElementInput): HTMLInputElement | undefined`}),` — Unwraps the native input from a DOM node or component expose (`,c.jsx(t.code,{children:`input`}),` or `,c.jsx(t.code,{children:`elementHtml`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`element-lookup`,children:`Element Lookup`}),`
`,c.jsx(t.h4,{id:`findbyname`,children:c.jsx(t.code,{children:`findByName`})}),`
`,c.jsxs(t.p,{children:[`Finds a target `,c.jsx(t.code,{children:`HTMLInputElement`}),` by returning a passed `,c.jsx(t.code,{children:`Element`}),` directly, searching an escaped `,c.jsx(t.code,{children:`[name="..."]`}),` selector inside the current element's parent `,c.jsx(t.code,{children:`<form>`}),`, and optionally falling back to a global `,c.jsx(t.code,{children:`document.querySelector`}),` lookup.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nameSelectors?: string | HTMLInputElement`}),` — Input `,c.jsx(t.code,{children:`name`}),`, CSS selector, or direct `,c.jsx(t.code,{children:`HTMLInputElement`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isGlobal: boolean = true`}),` — Whether to fall back to a global `,c.jsx(t.code,{children:`document.querySelector`}),` lookup when not found inside the parent `,c.jsx(t.code,{children:`<form>`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`HTMLInputElement | undefined`}),` — Matched input element or `,c.jsx(t.code,{children:`undefined`}),` (including in SSR or on invalid selectors).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const passwordField = elementItem.findByName('password')
const formOnlyMatch = elementItem.findByName('confirmPassword', false)
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fieldelementinput`,children:`FieldElementInput`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`HTMLInputElement | HTMLTextAreaElement | HTMLElement | Record<string, any> | undefined`}),` — Supported element or component expose reference stored in the Vue `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldElementInclude`}),` is registered across `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, and `,c.jsx(t.code,{children:`MenuChip`}),` via `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` and shared with `,c.jsx(t.code,{children:`FieldValueInclude`}),` and `,c.jsx(t.code,{children:`FieldMatchInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldElementInclude,
  FieldMatchInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    elementItem: {
      item: FieldElementInclude,
      parameters: () => [
        this.props,
        this.element
      ]
    },
    value: {
      item: FieldValueInclude,
      parameters: () => [
        this.props,
        () => this.i('elementItem')
      ]
    },
    match: {
      item: FieldMatchInclude,
      parameters: () => [
        this.props,
        () => this.i('elementItem'),
        () => this.i('value')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};