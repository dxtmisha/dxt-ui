import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldElementInclude - Field DOM Element Manager`}),`
`,c.jsx(n.h1,{id:`fieldelementinclude-class`,children:`FieldElementInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldElementInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` resolves and manages access to the underlying `,c.jsx(n.code,{children:`<input>`}),` / `,c.jsx(n.code,{children:`<textarea>`}),` DOM element of a field component. It transparently unwraps component exposes (`,c.jsx(n.code,{children:`input`}),` or `,c.jsx(n.code,{children:`elementHtml`}),` as raw nodes or Vue `,c.jsx(n.code,{children:`Ref`}),`), delegates `,c.jsx(n.code,{children:`clear()`}),` calls safely, and provides SSR-safe lookup of related inputs within a parent `,c.jsx(n.code,{children:`<form>`}),` or document.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Unified Element Unwrapping (`,c.jsx(n.code,{children:`get()`}),`)`]}),` — extracts the underlying `,c.jsx(n.code,{children:`HTMLInputElement`}),` from a direct DOM element or from component wrapper exposes containing `,c.jsx(n.code,{children:`input`}),` or `,c.jsx(n.code,{children:`elementHtml`}),` (automatically unwrapping Vue `,c.jsx(n.code,{children:`Ref`}),` values via `,c.jsx(n.code,{children:`unref`}),`, normalizing `,c.jsx(n.code,{children:`null`}),` to `,c.jsx(n.code,{children:`undefined`}),`, and guarding non-object values via `,c.jsx(n.code,{children:`isObject`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Safe Wrapper Clearing (`,c.jsx(n.code,{children:`clear()`}),`)`]}),` — verifies `,c.jsx(n.code,{children:`isObject(element)`}),` and `,c.jsx(n.code,{children:`isFunction(element.clear)`}),` before invoking `,c.jsx(n.code,{children:`clear()`}),` on wrapped components (such as `,c.jsx(n.code,{children:`Mask`}),`), safely no-oping on native elements or non-function properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Form-First & Global Element Lookup (`,c.jsx(n.code,{children:`findByName()`}),`)`]}),` — accepts an existing `,c.jsx(n.code,{children:`HTMLInputElement`}),`, a form control `,c.jsx(n.code,{children:`name`}),`, or a CSS selector; safely escapes quotes, backslashes, and newlines in `,c.jsx(n.code,{children:`[name="..."]`}),` form lookups to prevent CSS selector breakout, and falls back to `,c.jsx(n.code,{children:`document`}),` when `,c.jsx(n.code,{children:`isGlobal`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Exception-Safe & SSR Isomorphic`}),` — guards DOM queries with `,c.jsx(n.code,{children:`isDomRuntime()`}),` and `,c.jsx(n.code,{children:`typeof Element !== 'undefined'`}),`, fast-exits empty selectors, and catches invalid CSS selector `,c.jsx(n.code,{children:`DOMException`}),` errors gracefully without throwing.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the element manager with read-only field properties and a Vue `,c.jsx(n.code,{children:`Ref`}),` holding the input element or wrapper component instance.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<FieldElementInput>`}),` — Reactive template ref pointing to an `,c.jsx(n.code,{children:`HTMLInputElement`}),`, `,c.jsx(n.code,{children:`HTMLTextAreaElement`}),`, wrapper component expose, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldElementInclude`}),` — Initialized field element manager instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FieldElementInclude, type FieldElementInput } from '@dxtmisha/constructor'

const inputRef = ref<FieldElementInput>()
const elementItem = new FieldElementInclude({ name: 'password' }, inputRef)
`})}),`
`,c.jsx(n.h3,{id:`element-access--actions`,children:`Element Access & Actions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): HTMLInputElement | undefined`}),` — Returns the unwrapped native `,c.jsx(n.code,{children:`HTMLInputElement`}),` from `,c.jsx(n.code,{children:`element.input`}),`, `,c.jsx(n.code,{children:`element.elementHtml`}),`, or the direct DOM node, or `,c.jsx(n.code,{children:`undefined`}),` when unmounted (`,c.jsx(n.code,{children:`null`}),` is normalized to `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): Ref<FieldElementInput>`}),` — Returns the original Vue `,c.jsx(n.code,{children:`Ref<FieldElementInput>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): this`}),` — Calls `,c.jsx(n.code,{children:`element.clear()`}),` when the wrapped ref exposes a `,c.jsx(n.code,{children:`clear`}),` function and returns `,c.jsx(n.code,{children:`this`}),` for chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus(selector?: string): void`}),` — Moves keyboard focus to the field control.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static focusElement(target: FieldElementInput, selector?: string): void`}),` — Focuses the resolved DOM control or the first matching descendant.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static resolveElement(target: FieldElementInput): HTMLInputElement | undefined`}),` — Unwraps the native input from a DOM node or component expose (`,c.jsx(n.code,{children:`input`}),` or `,c.jsx(n.code,{children:`elementHtml`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`element-lookup`,children:`Element Lookup`}),`
`,c.jsx(n.h4,{id:`findbyname`,children:c.jsx(n.code,{children:`findByName`})}),`
`,c.jsxs(n.p,{children:[`Finds a target `,c.jsx(n.code,{children:`HTMLInputElement`}),` by returning a passed `,c.jsx(n.code,{children:`Element`}),` directly, searching an escaped `,c.jsx(n.code,{children:`[name="..."]`}),` selector inside the current element's parent `,c.jsx(n.code,{children:`<form>`}),`, and optionally falling back to a global `,c.jsx(n.code,{children:`document.querySelector`}),` lookup.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nameSelectors?: string | HTMLInputElement`}),` — Input `,c.jsx(n.code,{children:`name`}),`, CSS selector, or direct `,c.jsx(n.code,{children:`HTMLInputElement`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isGlobal: boolean = true`}),` — Whether to fall back to a global `,c.jsx(n.code,{children:`document.querySelector`}),` lookup when not found inside the parent `,c.jsx(n.code,{children:`<form>`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`HTMLInputElement | undefined`}),` — Matched input element or `,c.jsx(n.code,{children:`undefined`}),` (including in SSR or on invalid selectors).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const passwordField = elementItem.findByName('password')
const formOnlyMatch = elementItem.findByName('confirmPassword', false)
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fieldelementinput`,children:`FieldElementInput`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`HTMLInputElement | HTMLTextAreaElement | HTMLElement | Record<string, any> | undefined`}),` — Supported element or component expose reference stored in the Vue `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldElementInclude`}),` is registered across `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, and `,c.jsx(n.code,{children:`MenuChip`}),` via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` and shared with `,c.jsx(n.code,{children:`FieldValueInclude`}),` and `,c.jsx(n.code,{children:`FieldMatchInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};