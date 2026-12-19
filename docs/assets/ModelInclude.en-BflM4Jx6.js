import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/ModelInclude - Two-Way v-model Synchronization Helper`}),`
`,c.jsx(n.h1,{id:`modelinclude-class`,children:`ModelInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ModelInclude<Value = string>`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` provides reactive two-way `,c.jsx(n.code,{children:`v-model`}),` synchronization, event emission (`,c.jsx(n.code,{children:`update:<name>`}),` and `,c.jsx(n.code,{children:`update:model<Name>`}),`), and binding generation for component constructors.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dual Event Naming Convention`}),` — automatically normalizes the model index once in the constructor and emits both `,c.jsx(n.code,{children:`update:<camelCase>`}),` and `,c.jsx(n.code,{children:`update:model<PascalCase>`}),` events for seamless compatibility with `,c.jsx(n.code,{children:`v-model:<name>`}),` and `,c.jsx(n.code,{children:`v-model:model<Name>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mutable vs Readonly Ref Detection`}),` — uses Vue's `,c.jsx(n.code,{children:`isRef`}),` and `,c.jsx(n.code,{children:`isReadonly`}),` inside `,c.jsx(n.code,{children:`isValue()`}),` to allow writes and `,c.jsx(n.code,{children:`v-model`}),` bindings only on mutable `,c.jsx(n.code,{children:`Ref`}),` or writable `,c.jsx(n.code,{children:`ComputedRef`}),` sources while still observing `,c.jsx(n.code,{children:`readonly(ref(...))`}),` and read-only `,c.jsx(n.code,{children:`computed()`}),` changes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Stable Bound Handler`}),` — exposes `,c.jsx(n.code,{children:`update`}),` as a `,c.jsx(n.code,{children:`readonly`}),` arrow-function property so passing `,c.jsx(n.code,{children:`getBinds()`}),` into VNodes preserves `,c.jsx(n.code,{children:`this`}),` context and reference stability.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Resource Cleanup`}),` — automatically disposes its watcher inside Vue `,c.jsx(n.code,{children:`effectScope()`}),` / `,c.jsx(n.code,{children:`DesignLogicAbstract`}),`, and provides an explicit idempotent `,c.jsx(n.code,{children:`destroy()`}),` method for standalone usage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — registers its watcher without `,c.jsx(n.code,{children:`{ immediate: true }`}),` and performs zero browser API calls during server-side rendering.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes model synchronization for the specified index, precomputes camelCase event/prop names, and subscribes a reactive watcher when `,c.jsx(n.code,{children:`syncValue`}),` is a Vue `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Model property key (e.g., `,c.jsx(n.code,{children:`'value'`}),`, `,c.jsx(n.code,{children:`'open'`}),`, `,c.jsx(n.code,{children:`'user-name'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: (...args: never[]) => unknown`}),` — Optional Vue component emit function (`,c.jsx(n.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`syncValue?: RefType<Value> | Readonly<Ref<Value>>`}),` — Optional reactive reference (`,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),`, or `,c.jsx(n.code,{children:`Readonly<Ref>`}),`) to watch and synchronize.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ModelInclude<Value>`}),` — Initialized model synchronization helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ModelInclude } from '@dxtmisha/constructor'

const open = ref(false)
const model = new ModelInclude<boolean>('open', emits, open)
`})}),`
`,c.jsx(n.h3,{id:`state--binding`,children:`State & Binding`}),`
`,c.jsx(n.h4,{id:`isvalue`,children:c.jsx(n.code,{children:`isValue`})}),`
`,c.jsxs(n.p,{children:[`Type guard that checks whether `,c.jsx(n.code,{children:`syncValue`}),` is a mutable Vue `,c.jsx(n.code,{children:`Ref`}),` (i.e., `,c.jsx(n.code,{children:`isRef(this.syncValue) && !isReadonly(this.syncValue)`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this is { syncValue: Ref<Value> }`}),` — `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`syncValue`}),` can be mutated safely; `,c.jsx(n.code,{children:`false`}),` for `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`readonly(ref(...))`}),`, or read-only `,c.jsx(n.code,{children:`computed()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (model.isValue()) {
  console.log(model.syncValue.value)
}
`})}),`
`,c.jsx(n.h4,{id:`getbinds`,children:c.jsx(n.code,{children:`getBinds`})}),`
`,c.jsxs(n.p,{children:[`Generates an attribute/listener binding map (`,c.jsx(n.code,{children:`model<Name>`}),`, `,c.jsx(n.code,{children:`onUpdate:<name>`}),`, `,c.jsx(n.code,{children:`onUpdate:model<Name>`}),`) for forwarding two-way `,c.jsx(n.code,{children:`v-model`}),` state to child components.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ConstrBind`}),` — Binding object when `,c.jsx(n.code,{children:`isValue()`}),` is `,c.jsx(n.code,{children:`true`}),`; otherwise an empty object `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const binds = model.getBinds()
// { modelOpen: false, 'onUpdate:open': model.update, 'onUpdate:modelOpen': model.update }
`})}),`
`,c.jsx(n.h3,{id:`synchronization--lifecycle`,children:`Synchronization & Lifecycle`}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Bound arrow-function callback that updates `,c.jsx(n.code,{children:`syncValue.value`}),` when `,c.jsx(n.code,{children:`isValue()`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — New value to assign to the synchronized `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.update(true)
`})}),`
`,c.jsx(n.h4,{id:`emit`,children:c.jsx(n.code,{children:`emit`})}),`
`,c.jsxs(n.p,{children:[`Emits both `,c.jsx(n.code,{children:`update:<camelCase>`}),` and `,c.jsx(n.code,{children:`update:model<PascalCase>`}),` events when `,c.jsx(n.code,{children:`emits`}),` is a function.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Value payload to emit.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.emit(true)
`})}),`
`,c.jsx(n.h4,{id:`destroy`,children:c.jsx(n.code,{children:`destroy`})}),`
`,c.jsxs(n.p,{children:[`Stops the internal reactive watcher on `,c.jsx(n.code,{children:`syncValue`}),` and releases the `,c.jsx(n.code,{children:`WatchStopHandle`}),`. Safe to call multiple times.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ModelInclude`}),` is registered inside `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` subclasses (such as `,c.jsx(n.code,{children:`Accordion`}),`, `,c.jsx(n.code,{children:`Bars`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`ModalAbstract`}),`, `,c.jsx(n.code,{children:`Pagination`}),`, `,c.jsx(n.code,{children:`Tabs`}),`, and `,c.jsx(n.code,{children:`Window`}),`) so its watcher automatically binds to the component's captured `,c.jsx(n.code,{children:`effectScope`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};