import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ModelInclude - Two-Way v-model Synchronization Helper`}),`
`,c.jsx(t.h1,{id:`modelinclude-class`,children:`ModelInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ModelInclude<Value = string>`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` provides reactive two-way `,c.jsx(t.code,{children:`v-model`}),` synchronization, event emission (`,c.jsx(t.code,{children:`update:<name>`}),` and `,c.jsx(t.code,{children:`update:model<Name>`}),`), and binding generation for component constructors.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dual Event Naming Convention`}),` — automatically normalizes the model index once in the constructor and emits both `,c.jsx(t.code,{children:`update:<camelCase>`}),` and `,c.jsx(t.code,{children:`update:model<PascalCase>`}),` events for seamless compatibility with `,c.jsx(t.code,{children:`v-model:<name>`}),` and `,c.jsx(t.code,{children:`v-model:model<Name>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mutable vs Readonly Ref Detection`}),` — uses Vue's `,c.jsx(t.code,{children:`isRef`}),` and `,c.jsx(t.code,{children:`isReadonly`}),` inside `,c.jsx(t.code,{children:`isValue()`}),` to allow writes and `,c.jsx(t.code,{children:`v-model`}),` bindings only on mutable `,c.jsx(t.code,{children:`Ref`}),` or writable `,c.jsx(t.code,{children:`ComputedRef`}),` sources while still observing `,c.jsx(t.code,{children:`readonly(ref(...))`}),` and read-only `,c.jsx(t.code,{children:`computed()`}),` changes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Stable Bound Handler`}),` — exposes `,c.jsx(t.code,{children:`update`}),` as a `,c.jsx(t.code,{children:`readonly`}),` arrow-function property so passing `,c.jsx(t.code,{children:`getBinds()`}),` into VNodes preserves `,c.jsx(t.code,{children:`this`}),` context and reference stability.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Resource Cleanup`}),` — automatically disposes its watcher inside Vue `,c.jsx(t.code,{children:`effectScope()`}),` / `,c.jsx(t.code,{children:`DesignLogicAbstract`}),`, and provides an explicit idempotent `,c.jsx(t.code,{children:`destroy()`}),` method for standalone usage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — registers its watcher without `,c.jsx(t.code,{children:`{ immediate: true }`}),` and performs zero browser API calls during server-side rendering.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes model synchronization for the specified index, precomputes camelCase event/prop names, and subscribes a reactive watcher when `,c.jsx(t.code,{children:`syncValue`}),` is a Vue `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Model property key (e.g., `,c.jsx(t.code,{children:`'value'`}),`, `,c.jsx(t.code,{children:`'open'`}),`, `,c.jsx(t.code,{children:`'user-name'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: (...args: never[]) => unknown`}),` — Optional Vue component emit function (`,c.jsx(t.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`syncValue?: RefType<Value> | Readonly<Ref<Value>>`}),` — Optional reactive reference (`,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),`, or `,c.jsx(t.code,{children:`Readonly<Ref>`}),`) to watch and synchronize.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ModelInclude<Value>`}),` — Initialized model synchronization helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ModelInclude } from '@dxtmisha/constructor'

const open = ref(false)
const model = new ModelInclude<boolean>('open', emits, open)
`})}),`
`,c.jsx(t.h3,{id:`state--binding`,children:`State & Binding`}),`
`,c.jsx(t.h4,{id:`isvalue`,children:c.jsx(t.code,{children:`isValue`})}),`
`,c.jsxs(t.p,{children:[`Type guard that checks whether `,c.jsx(t.code,{children:`syncValue`}),` is a mutable Vue `,c.jsx(t.code,{children:`Ref`}),` (i.e., `,c.jsx(t.code,{children:`isRef(this.syncValue) && !isReadonly(this.syncValue)`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this is { syncValue: Ref<Value> }`}),` — `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`syncValue`}),` can be mutated safely; `,c.jsx(t.code,{children:`false`}),` for `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`readonly(ref(...))`}),`, or read-only `,c.jsx(t.code,{children:`computed()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (model.isValue()) {
  console.log(model.syncValue.value)
}
`})}),`
`,c.jsx(t.h4,{id:`getbinds`,children:c.jsx(t.code,{children:`getBinds`})}),`
`,c.jsxs(t.p,{children:[`Generates an attribute/listener binding map (`,c.jsx(t.code,{children:`model<Name>`}),`, `,c.jsx(t.code,{children:`onUpdate:<name>`}),`, `,c.jsx(t.code,{children:`onUpdate:model<Name>`}),`) for forwarding two-way `,c.jsx(t.code,{children:`v-model`}),` state to child components.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ConstrBind`}),` — Binding object when `,c.jsx(t.code,{children:`isValue()`}),` is `,c.jsx(t.code,{children:`true`}),`; otherwise an empty object `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const binds = model.getBinds()
// { modelOpen: false, 'onUpdate:open': model.update, 'onUpdate:modelOpen': model.update }
`})}),`
`,c.jsx(t.h3,{id:`synchronization--lifecycle`,children:`Synchronization & Lifecycle`}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Bound arrow-function callback that updates `,c.jsx(t.code,{children:`syncValue.value`}),` when `,c.jsx(t.code,{children:`isValue()`}),` is `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — New value to assign to the synchronized `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.update(true)
`})}),`
`,c.jsx(t.h4,{id:`emit`,children:c.jsx(t.code,{children:`emit`})}),`
`,c.jsxs(t.p,{children:[`Emits both `,c.jsx(t.code,{children:`update:<camelCase>`}),` and `,c.jsx(t.code,{children:`update:model<PascalCase>`}),` events when `,c.jsx(t.code,{children:`emits`}),` is a function.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Value payload to emit.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.emit(true)
`})}),`
`,c.jsx(t.h4,{id:`destroy`,children:c.jsx(t.code,{children:`destroy`})}),`
`,c.jsxs(t.p,{children:[`Stops the internal reactive watcher on `,c.jsx(t.code,{children:`syncValue`}),` and releases the `,c.jsx(t.code,{children:`WatchStopHandle`}),`. Safe to call multiple times.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ModelInclude`}),` is registered inside `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` subclasses (such as `,c.jsx(t.code,{children:`Accordion`}),`, `,c.jsx(t.code,{children:`Bars`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`ModalAbstract`}),`, `,c.jsx(t.code,{children:`Pagination`}),`, `,c.jsx(t.code,{children:`Tabs`}),`, and `,c.jsx(t.code,{children:`Window`}),`) so its watcher automatically binds to the component's captured `,c.jsx(t.code,{children:`effectScope`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { ModelInclude } from '@dxtmisha/constructor'

export class CustomAccordion extends DesignLogicAbstract<...> {
  readonly open = ref(false)

  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    model: {
      item: ModelInclude<boolean>,
      parameters: () => [
        'open',
        this.emits,
        this.open
      ]
    }
  }

  get modelBinds() {
    return this.i('model').getBinds()
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};