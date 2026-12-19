import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/ModelValueInclude - Reactive Model Value & Selection Helper`}),`
`,c.jsx(n.h1,{id:`modelvalueinclude-class`,children:`ModelValueInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ModelValueInclude<Value = unknown>`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` manages reactive component selection/model state, synchronizes external input refs (`,c.jsx(n.code,{children:`inputValue`}),`) with local state (`,c.jsx(n.code,{children:`value`}),`), emits two-way `,c.jsx(n.code,{children:`v-model`}),` updates via `,c.jsx(n.code,{children:`ModelInclude`}),`, and handles single or multiple click selection with `,c.jsx(n.code,{children:`readonly`}),` protection.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Controlled & Local State`}),` — synchronously initializes `,c.jsx(n.code,{children:`value`}),` from `,c.jsx(n.code,{children:`inputValue`}),` and watches subsequent changes without triggering premature initial emits.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Built-in `,c.jsx(n.code,{children:`ModelInclude`}),` Synchronization`]}),` — delegates outgoing `,c.jsx(n.code,{children:`update:<name>`}),` and `,c.jsx(n.code,{children:`update:model<Name>`}),` events to an internal `,c.jsx(n.code,{children:`ModelInclude`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Single & Multiple Selection via `,c.jsx(n.code,{children:`setValues`})]}),` — handles item clicks non-destructively (never mutating source arrays) and supports dynamic `,c.jsx(n.code,{children:`multiple`}),` and `,c.jsx(n.code,{children:`readonly`}),` flags passed as primitives, Vue `,c.jsx(n.code,{children:`Ref`}),`, or getter functions (`,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bound Event Callbacks`}),` — exposes all accessors and handlers (`,c.jsx(n.code,{children:`isMultiple`}),`, `,c.jsx(n.code,{children:`isReadonly`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`onClick`}),`, `,c.jsx(n.code,{children:`onUpdate`}),`) as `,c.jsx(n.code,{children:`readonly`}),` arrow functions safe to pass directly as callbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clean Resource Disposal & SSR Safety`}),` — disposes both the `,c.jsx(n.code,{children:`inputValue`}),` watcher and the internal `,c.jsx(n.code,{children:`ModelInclude`}),` watcher via Vue `,c.jsx(n.code,{children:`effectScope()`}),` or explicit idempotent `,c.jsx(n.code,{children:`destroy()`}),`, with zero browser API calls during SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly value: Ref<Value | undefined>`}),` — Internal reactive reference storing the current model value.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the internal reactive `,c.jsx(n.code,{children:`value`}),` from `,c.jsx(n.code,{children:`inputValue`}),` (when provided as a `,c.jsx(n.code,{children:`Ref`}),`), registers the input watcher, and wires an internal `,c.jsx(n.code,{children:`ModelInclude`}),` instance for outgoing `,c.jsx(n.code,{children:`v-model`}),` emits.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Unique property key used for emitted `,c.jsx(n.code,{children:`update:*`}),` events (e.g., `,c.jsx(n.code,{children:`'selected'`}),`, `,c.jsx(n.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: (...args: never[]) => unknown`}),` — Optional Vue component emit function (`,c.jsx(n.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: EventClickInclude`}),` — Optional click event helper delegated to from `,c.jsx(n.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputValue?: RefType<unknown> | Readonly<Ref<unknown>>`}),` — Optional external reactive reference (`,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),`, or `,c.jsx(n.code,{children:`Readonly<Ref>`}),`) to sync from.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly?: RefOrNormalOrFunction<boolean | undefined>`}),` — Optional readonly flag, `,c.jsx(n.code,{children:`Ref`}),`, or getter blocking value mutations in `,c.jsx(n.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: RefOrNormalOrFunction<boolean | undefined>`}),` — Optional multiple-selection flag, `,c.jsx(n.code,{children:`Ref`}),`, or getter forwarded to `,c.jsx(n.code,{children:`setValues`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ModelValueInclude<Value>`}),` — Initialized model value helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computed } from 'vue'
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
`,c.jsx(n.h3,{id:`state-checks--accessors`,children:`State Checks & Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMultiple(): boolean`}),` — Resolves whether multiple-selection mode is currently active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isReadonly(): boolean`}),` — Resolves whether readonly mode is currently active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Value | undefined`}),` — Returns the current `,c.jsx(n.code,{children:`value.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: Value): void`}),` — Assigns a new value to `,c.jsx(n.code,{children:`value.value`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`interaction--lifecycle`,children:`Interaction & Lifecycle`}),`
`,c.jsx(n.h4,{id:`onclick`,children:c.jsx(n.code,{children:`onClick`})}),`
`,c.jsxs(n.p,{children:[`Handles click events from selectable child items. When `,c.jsx(n.code,{children:`options`}),` contains a `,c.jsx(n.code,{children:`value`}),` key and `,c.jsx(n.code,{children:`isReadonly()`}),` is `,c.jsx(n.code,{children:`false`}),`, updates `,c.jsx(n.code,{children:`value.value`}),` using `,c.jsx(n.code,{children:`setValues`}),` (respecting `,c.jsx(n.code,{children:`isMultiple()`}),`), then delegates the click to `,c.jsx(n.code,{children:`event?.onClick(event, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: MouseEvent`}),` — Native mouse click event.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventClickValue`}),` — Click payload carrying the clicked item's `,c.jsx(n.code,{children:`value`}),` and metadata.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.onClick(mouseEvent, { type: 'item', value: 'option-a', detail: undefined })
`})}),`
`,c.jsx(n.h4,{id:`onupdate`,children:c.jsx(n.code,{children:`onUpdate`})}),`
`,c.jsxs(n.p,{children:[`Directly replaces `,c.jsx(n.code,{children:`value.value`}),` with the given value (useful as an `,c.jsx(n.code,{children:`onUpdate:*`}),` callback).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — New model value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.onUpdate('option-b')
`})}),`
`,c.jsx(n.h4,{id:`destroy`,children:c.jsx(n.code,{children:`destroy`})}),`
`,c.jsxs(n.p,{children:[`Stops the reactive `,c.jsx(n.code,{children:`inputValue`}),` watcher and destroys the internal `,c.jsx(n.code,{children:`ModelInclude`}),` instance. Safe to invoke multiple times. Calling `,c.jsx(n.code,{children:`destroy()`}),` before the next Vue tick also cancels pending synchronization and model events. The local value remains available through `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ModelValueInclude`}),` is used inside interactive constructors such as `,c.jsx(n.code,{children:`ChipGroup`}),`, `,c.jsx(n.code,{children:`ClockDial`}),`, `,c.jsx(n.code,{children:`Collage`}),`, `,c.jsx(n.code,{children:`InputPhoneDialCode`}),`, and `,c.jsx(n.code,{children:`Slider`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computed } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};