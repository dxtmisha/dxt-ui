import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldFormInclude - Field Form Context Manager`}),`
`,c.jsx(t.h1,{id:`fieldforminclude-class`,children:`FieldFormInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldFormInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` extends `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` to connect a named field component with an ancestor `,c.jsx(t.code,{children:`Form`}),` via Vue `,c.jsx(t.code,{children:`provide`}),`/`,c.jsx(t.code,{children:`inject`}),` (`,c.jsx(t.code,{children:`FORM_NAME_ELEMENT`}),`). It generates an SSR-safe unique element ID, registers the field's exposed value and validation controls on creation, forwards live validation updates, and idempotently unregisters on scope disposal or component unmount.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Lazy Activation (`,c.jsx(t.code,{children:`static is()`}),`)`]}),` — allows orchestrators (`,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`) to instantiate `,c.jsx(t.code,{children:`FieldFormInclude`}),` only when `,c.jsx(t.code,{children:`props.name`}),` is non-empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero-Cost Standalone Fallback`}),` — guards `,c.jsx(t.code,{children:`inject()`}),` with `,c.jsx(t.code,{children:`hasInjectionContext()`}),` and skips `,c.jsx(t.code,{children:`getElement()`}),` assembly and `,c.jsx(t.code,{children:`onScopeDispose`}),` registration when no ancestor `,c.jsx(t.code,{children:`Form`}),` context is injected (zero Vue warnings both inside and outside `,c.jsx(t.code,{children:`setup()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Idempotent Lifecycle Cleanup`}),` — automatically unregisters from the parent `,c.jsx(t.code,{children:`Form`}),` via both `,c.jsx(t.code,{children:`onScopeDispose`}),` and `,c.jsx(t.code,{children:`onUnmounted`}),` while preventing duplicate `,c.jsx(t.code,{children:`unregister()`}),` calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-Safe Unique Identification`}),` — assigns `,c.jsx(t.code,{children:`id`}),` via `,c.jsx(t.code,{children:`getElementId()`}),` backed by `,c.jsx(t.code,{children:`ServerStorage`}),` / `,c.jsx(t.code,{children:`useId()`}),` for isolated server rendering.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`static-predicates`,children:`Static Predicates`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`FieldFormInclude.is(props?: Readonly<FieldAllProps>): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`props?.name`}),` is defined and non-empty.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Reads the parent `,c.jsx(t.code,{children:`FormElementRegistration`}),` context (`,c.jsx(t.code,{children:`FORM_NAME_ELEMENT`}),`) when `,c.jsx(t.code,{children:`hasInjectionContext()`}),` is active (component `,c.jsx(t.code,{children:`setup()`}),` or `,c.jsx(t.code,{children:`app.runWithContext()`}),`). When both context and `,c.jsx(t.code,{children:`props.name`}),` are present, registers the element descriptor and binds `,c.jsx(t.code,{children:`onScopeDispose(this.unregister)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Read-only field properties (uses `,c.jsx(t.code,{children:`props.name`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Lazy getter returning the field value manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validation: () => FieldValidationInclude`}),` — Lazy getter returning the field validation manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extra?: FunctionOr<Record<string, unknown>>`}),` — Optional extra object or factory merged into the registered `,c.jsx(t.code,{children:`FormElementItem`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldFormInclude`}),` — Initialized form integration instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldFormInclude } from '@dxtmisha/constructor'

const formItem = new FieldFormInclude(
  props,
  () => valueItem,
  () => validationItem
)
`})}),`
`,c.jsx(t.h3,{id:`form-context-operations`,children:`Form Context Operations`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): FormElementItem | undefined`}),` — Builds `,c.jsx(t.code,{children:`{ id, name, data, ...value().expose(), ...validation().expose(), ...executeFunction(extra) }`}),`, or returns `,c.jsx(t.code,{children:`undefined`}),` if `,c.jsx(t.code,{children:`props.name`}),` is absent.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue<Value = unknown>(name: string): Value | undefined`}),` — Queries the value of a registered sibling field in the parent `,c.jsx(t.code,{children:`Form`}),` by `,c.jsx(t.code,{children:`name`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateData(data?: FieldValidationItem, event?: InputEvent | Event): void`}),` — Propagates updated validation and value payload to the parent `,c.jsx(t.code,{children:`Form`}),` using this element's `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unregister(): void`}),` — Idempotently removes this element from the parent `,c.jsx(t.code,{children:`Form`}),` when registered.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lifecycle-hooks`,children:`Lifecycle Hooks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted(): void`}),` — Delegates to `,c.jsx(t.code,{children:`unregister()`}),` when the host component unmounts.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor-item`,children:`Constructor Item`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, ...)`}),` — Returns the `,c.jsx(t.code,{children:`constructorItems`}),` entry that creates `,c.jsx(t.code,{children:`FieldFormInclude`}),` only when the component needs it.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`formelementitem`,children:`FormElementItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Unique registration identifier (`,c.jsx(t.code,{children:`FieldFormInclude.id`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Field `,c.jsx(t.code,{children:`name`}),` attribute used as the form data key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: FieldValidationItem<T>`}),` — Latest validation and value payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`FieldBasicExpose<T>`}),` — Inherited value and validation expose methods (`,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`getValue`}),`, `,c.jsx(t.code,{children:`setValue`}),`, `,c.jsx(t.code,{children:`clear`}),`, `,c.jsx(t.code,{children:`isChanged`}),`, `,c.jsx(t.code,{children:`checkValidity`}),`, `,c.jsx(t.code,{children:`getValidationMessage`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`formelementregistration`,children:`FormElementRegistration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue: (name: string) => any`}),` — Reads a registered child field's value by name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`register: (element: FormElementItem<T>) => void`}),` — Registers a child element descriptor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unregister?: (id: string) => void`}),` — Optional callback removing a child element by `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateData: (id: string, data?: FieldValidationItem<T>, event?: InputEvent) => void`}),` — Updates a child element's validation state and triggers form input events.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldFormInclude`}),` is registered lazily via `,c.jsx(t.code,{children:`canCreate: () => FieldFormInclude.is(this.props)`}),` in `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),`, and `,c.jsx(t.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};