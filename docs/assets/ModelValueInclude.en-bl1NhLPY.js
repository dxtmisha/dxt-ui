import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ModelValueInclude - Reactive Model Value & Selection Helper`}),`
`,c.jsx(t.h1,{id:`modelvalueinclude-class`,children:`ModelValueInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ModelValueInclude<Value = unknown>`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` manages reactive component selection/model state, synchronizes external input refs (`,c.jsx(t.code,{children:`inputValue`}),`) with local state (`,c.jsx(t.code,{children:`value`}),`), emits two-way `,c.jsx(t.code,{children:`v-model`}),` updates via `,c.jsx(t.code,{children:`ModelInclude`}),`, and handles single or multiple click selection with `,c.jsx(t.code,{children:`readonly`}),` protection.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Controlled & Local State`}),` — synchronously initializes `,c.jsx(t.code,{children:`value`}),` from `,c.jsx(t.code,{children:`inputValue`}),` and watches subsequent changes without triggering premature initial emits.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Built-in `,c.jsx(t.code,{children:`ModelInclude`}),` Synchronization`]}),` — delegates outgoing `,c.jsx(t.code,{children:`update:<name>`}),` and `,c.jsx(t.code,{children:`update:model<Name>`}),` events to an internal `,c.jsx(t.code,{children:`ModelInclude`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Single & Multiple Selection via `,c.jsx(t.code,{children:`setValues`})]}),` — handles item clicks non-destructively (never mutating source arrays) and supports dynamic `,c.jsx(t.code,{children:`multiple`}),` and `,c.jsx(t.code,{children:`readonly`}),` flags passed as primitives, Vue `,c.jsx(t.code,{children:`Ref`}),`, or getter functions (`,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bound Event Callbacks`}),` — exposes all accessors and handlers (`,c.jsx(t.code,{children:`isMultiple`}),`, `,c.jsx(t.code,{children:`isReadonly`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`onClick`}),`, `,c.jsx(t.code,{children:`onUpdate`}),`) as `,c.jsx(t.code,{children:`readonly`}),` arrow functions safe to pass directly as callbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clean Resource Disposal & SSR Safety`}),` — disposes both the `,c.jsx(t.code,{children:`inputValue`}),` watcher and the internal `,c.jsx(t.code,{children:`ModelInclude`}),` watcher via Vue `,c.jsx(t.code,{children:`effectScope()`}),` or explicit idempotent `,c.jsx(t.code,{children:`destroy()`}),`, with zero browser API calls during SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly value: Ref<Value | undefined>`}),` — Internal reactive reference storing the current model value.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the internal reactive `,c.jsx(t.code,{children:`value`}),` from `,c.jsx(t.code,{children:`inputValue`}),` (when provided as a `,c.jsx(t.code,{children:`Ref`}),`), registers the input watcher, and wires an internal `,c.jsx(t.code,{children:`ModelInclude`}),` instance for outgoing `,c.jsx(t.code,{children:`v-model`}),` emits.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Unique property key used for emitted `,c.jsx(t.code,{children:`update:*`}),` events (e.g., `,c.jsx(t.code,{children:`'selected'`}),`, `,c.jsx(t.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: (...args: never[]) => unknown`}),` — Optional Vue component emit function (`,c.jsx(t.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: EventClickInclude`}),` — Optional click event helper delegated to from `,c.jsx(t.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputValue?: RefType<unknown> | Readonly<Ref<unknown>>`}),` — Optional external reactive reference (`,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),`, or `,c.jsx(t.code,{children:`Readonly<Ref>`}),`) to sync from.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly?: RefOrNormalOrFunction<boolean | undefined>`}),` — Optional readonly flag, `,c.jsx(t.code,{children:`Ref`}),`, or getter blocking value mutations in `,c.jsx(t.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiple?: RefOrNormalOrFunction<boolean | undefined>`}),` — Optional multiple-selection flag, `,c.jsx(t.code,{children:`Ref`}),`, or getter forwarded to `,c.jsx(t.code,{children:`setValues`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ModelValueInclude<Value>`}),` — Initialized model value helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed } from 'vue'
import { ModelValueInclude } from '@dxtmisha/constructor'

const model = new ModelValueInclude<string | string[] | undefined>(
  'selected',
  emits,
  eventClick,
  computed(() => props.modelSelected ?? props.selected),
  () => props.readonly,
  () => props.multiple
)
`})}),`
`,c.jsx(t.h3,{id:`state-checks--accessors`,children:`State Checks & Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMultiple(): boolean`}),` — Resolves whether multiple-selection mode is currently active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isReadonly(): boolean`}),` — Resolves whether readonly mode is currently active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Value | undefined`}),` — Returns the current `,c.jsx(t.code,{children:`value.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: Value): void`}),` — Assigns a new value to `,c.jsx(t.code,{children:`value.value`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`interaction--lifecycle`,children:`Interaction & Lifecycle`}),`
`,c.jsx(t.h4,{id:`onclick`,children:c.jsx(t.code,{children:`onClick`})}),`
`,c.jsxs(t.p,{children:[`Handles click events from selectable child items. When `,c.jsx(t.code,{children:`options`}),` contains a `,c.jsx(t.code,{children:`value`}),` key and `,c.jsx(t.code,{children:`isReadonly()`}),` is `,c.jsx(t.code,{children:`false`}),`, updates `,c.jsx(t.code,{children:`value.value`}),` using `,c.jsx(t.code,{children:`setValues`}),` (respecting `,c.jsx(t.code,{children:`isMultiple()`}),`), then delegates the click to `,c.jsx(t.code,{children:`event?.onClick(event, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: MouseEvent`}),` — Native mouse click event.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventClickValue`}),` — Click payload carrying the clicked item's `,c.jsx(t.code,{children:`value`}),` and metadata.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.onClick(mouseEvent, { type: 'item', value: 'option-a', detail: undefined })
`})}),`
`,c.jsx(t.h4,{id:`onupdate`,children:c.jsx(t.code,{children:`onUpdate`})}),`
`,c.jsxs(t.p,{children:[`Directly replaces `,c.jsx(t.code,{children:`value.value`}),` with the given value (useful as an `,c.jsx(t.code,{children:`onUpdate:*`}),` callback).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — New model value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.onUpdate('option-b')
`})}),`
`,c.jsx(t.h4,{id:`destroy`,children:c.jsx(t.code,{children:`destroy`})}),`
`,c.jsxs(t.p,{children:[`Stops the reactive `,c.jsx(t.code,{children:`inputValue`}),` watcher and destroys the internal `,c.jsx(t.code,{children:`ModelInclude`}),` instance. Safe to invoke multiple times. Calling `,c.jsx(t.code,{children:`destroy()`}),` before the next Vue tick also cancels pending synchronization and model events. The local value remains available through `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ModelValueInclude`}),` is used inside interactive constructors such as `,c.jsx(t.code,{children:`ChipGroup`}),`, `,c.jsx(t.code,{children:`ClockDial`}),`, `,c.jsx(t.code,{children:`Collage`}),`, `,c.jsx(t.code,{children:`InputPhoneDialCode`}),`, and `,c.jsx(t.code,{children:`Slider`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed } from 'vue'
import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { ModelValueInclude, type ListSelectedList } from '@dxtmisha/constructor'

export class CustomChipGroup extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    model: {
      item: ModelValueInclude<ListSelectedList | undefined>,
      parameters: () => [
        'selected',
        this.emits,
        undefined,
        computed(() => this.props.modelSelected ?? this.props.selected),
        () => this.props.readonly,
        () => this.props.multiple
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};