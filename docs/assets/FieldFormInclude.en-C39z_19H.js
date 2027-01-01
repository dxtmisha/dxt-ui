import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldFormInclude - Field Form Context Manager`}),`
`,c.jsx(n.h1,{id:`fieldforminclude-class`,children:`FieldFormInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldFormInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` extends `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` to connect a named field component with an ancestor `,c.jsx(n.code,{children:`Form`}),` via Vue `,c.jsx(n.code,{children:`provide`}),`/`,c.jsx(n.code,{children:`inject`}),` (`,c.jsx(n.code,{children:`FORM_NAME_ELEMENT`}),`). It generates an SSR-safe unique element ID, registers the field's exposed value and validation controls on creation, forwards live validation updates, and idempotently unregisters on scope disposal or component unmount.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Lazy Activation (`,c.jsx(n.code,{children:`static is()`}),`)`]}),` — allows orchestrators (`,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),`) to instantiate `,c.jsx(n.code,{children:`FieldFormInclude`}),` only when `,c.jsx(n.code,{children:`props.name`}),` is non-empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero-Cost Standalone Fallback`}),` — guards `,c.jsx(n.code,{children:`inject()`}),` with `,c.jsx(n.code,{children:`hasInjectionContext()`}),` and skips `,c.jsx(n.code,{children:`getElement()`}),` assembly and `,c.jsx(n.code,{children:`onScopeDispose`}),` registration when no ancestor `,c.jsx(n.code,{children:`Form`}),` context is injected (zero Vue warnings both inside and outside `,c.jsx(n.code,{children:`setup()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Idempotent Lifecycle Cleanup`}),` — automatically unregisters from the parent `,c.jsx(n.code,{children:`Form`}),` via both `,c.jsx(n.code,{children:`onScopeDispose`}),` and `,c.jsx(n.code,{children:`onUnmounted`}),` while preventing duplicate `,c.jsx(n.code,{children:`unregister()`}),` calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-Safe Unique Identification`}),` — assigns `,c.jsx(n.code,{children:`id`}),` via `,c.jsx(n.code,{children:`getElementId()`}),` backed by `,c.jsx(n.code,{children:`ServerStorage`}),` / `,c.jsx(n.code,{children:`useId()`}),` for isolated server rendering.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`static-predicates`,children:`Static Predicates`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FieldFormInclude.is(props?: Readonly<FieldAllProps>): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`props?.name`}),` is defined and non-empty.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Reads the parent `,c.jsx(n.code,{children:`FormElementRegistration`}),` context (`,c.jsx(n.code,{children:`FORM_NAME_ELEMENT`}),`) when `,c.jsx(n.code,{children:`hasInjectionContext()`}),` is active (component `,c.jsx(n.code,{children:`setup()`}),` or `,c.jsx(n.code,{children:`app.runWithContext()`}),`). When both context and `,c.jsx(n.code,{children:`props.name`}),` are present, registers the element descriptor and binds `,c.jsx(n.code,{children:`onScopeDispose(this.unregister)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Read-only field properties (uses `,c.jsx(n.code,{children:`props.name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Lazy getter returning the field value manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validation: () => FieldValidationInclude`}),` — Lazy getter returning the field validation manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extra?: FunctionOr<Record<string, unknown>>`}),` — Optional extra object or factory merged into the registered `,c.jsx(n.code,{children:`FormElementItem`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldFormInclude`}),` — Initialized form integration instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldFormInclude } from '@dxtmisha/constructor'

const formItem = new FieldFormInclude(
  props,
  () => valueItem,
  () => validationItem
)
`})}),`
`,c.jsx(n.h3,{id:`form-context-operations`,children:`Form Context Operations`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): FormElementItem | undefined`}),` — Builds `,c.jsx(n.code,{children:`{ id, name, data, ...value().expose(), ...validation().expose(), ...executeFunction(extra) }`}),`, or returns `,c.jsx(n.code,{children:`undefined`}),` if `,c.jsx(n.code,{children:`props.name`}),` is absent.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue<Value = unknown>(name: string): Value | undefined`}),` — Queries the value of a registered sibling field in the parent `,c.jsx(n.code,{children:`Form`}),` by `,c.jsx(n.code,{children:`name`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateData(data?: FieldValidationItem, event?: InputEvent | Event): void`}),` — Propagates updated validation and value payload to the parent `,c.jsx(n.code,{children:`Form`}),` using this element's `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unregister(): void`}),` — Idempotently removes this element from the parent `,c.jsx(n.code,{children:`Form`}),` when registered.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lifecycle-hooks`,children:`Lifecycle Hooks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onUnmounted(): void`}),` — Delegates to `,c.jsx(n.code,{children:`unregister()`}),` when the host component unmounts.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor-item`,children:`Constructor Item`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Returns the `,c.jsx(n.code,{children:`constructorItems`}),` entry that creates `,c.jsx(n.code,{children:`FieldFormInclude`}),` only when the component needs it.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`formelementitem`,children:`FormElementItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Unique registration identifier (`,c.jsx(n.code,{children:`FieldFormInclude.id`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Field `,c.jsx(n.code,{children:`name`}),` attribute used as the form data key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: FieldValidationItem<T>`}),` — Latest validation and value payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FieldBasicExpose<T>`}),` — Inherited value and validation expose methods (`,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`getValue`}),`, `,c.jsx(n.code,{children:`setValue`}),`, `,c.jsx(n.code,{children:`clear`}),`, `,c.jsx(n.code,{children:`isChanged`}),`, `,c.jsx(n.code,{children:`checkValidity`}),`, `,c.jsx(n.code,{children:`getValidationMessage`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`formelementregistration`,children:`FormElementRegistration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue: (name: string) => any`}),` — Reads a registered child field's value by name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`register: (element: FormElementItem<T>) => void`}),` — Registers a child element descriptor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unregister?: (id: string) => void`}),` — Optional callback removing a child element by `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateData: (id: string, data?: FieldValidationItem<T>, event?: InputEvent) => void`}),` — Updates a child element's validation state and triggers form input events.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldFormInclude`}),` is registered lazily via `,c.jsx(n.code,{children:`canCreate: () => FieldFormInclude.is(this.props)`}),` in `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),`, and `,c.jsx(n.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldEventInclude,
  FieldFormInclude,
  FieldValidationInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    event: {
      item: FieldEventInclude,
      parameters: () => [
        this.props,
        () => this.i('change'),
        () => this.i('value'),
        () => this.i('validation'),
        this.emits,
        () => this.callInstance('form', item => item)
      ]
    },
    form: {
      item: FieldFormInclude,
      canCreate: () => FieldFormInclude.is(this.props),
      parameters: () => [
        this.props,
        () => this.i('value'),
        () => this.i('validation')
      ]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [/* ... */]
    },
    value: {
      item: FieldValueInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};