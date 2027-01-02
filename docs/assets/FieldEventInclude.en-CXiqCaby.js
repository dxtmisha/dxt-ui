import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldEventInclude - Field Event Manager`}),`
`,c.jsx(t.h1,{id:`fieldeventinclude-class`,children:`FieldEventInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldEventInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` extends `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` to coordinate all user interaction events for field components. It enforces `,c.jsx(t.code,{children:`disabled`}),`/`,c.jsx(t.code,{children:`readonly`}),` guards, delegates value updates to `,c.jsx(t.code,{children:`FieldValueInclude`}),`, synchronizes validation state via `,c.jsx(t.code,{children:`FieldValidationInclude`}),`, emits both full and lightweight (`,c.jsx(t.code,{children:`*Lite`}),`) events alongside `,c.jsx(t.code,{children:`v-model`}),` updates through `,c.jsx(t.code,{children:`ModelInclude`}),`, and propagates payload updates to an ancestor `,c.jsx(t.code,{children:`FieldFormInclude`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Event & Model Pipeline`}),` — emits `,c.jsx(t.code,{children:`update:value`}),` / `,c.jsx(t.code,{children:`update:modelValue`}),`, full DOM-paired events (`,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`change`}),`), lightweight events (`,c.jsx(t.code,{children:`inputLite`}),`, `,c.jsx(t.code,{children:`changeLite`}),`), and parent form updates (`,c.jsx(t.code,{children:`form.updateData`}),`) from a single `,c.jsx(t.code,{children:`on()`}),` dispatcher.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Strict State Guards (`,c.jsx(t.code,{children:`isEnabled()`}),`)`]}),` — blocks value-mutating handlers (`,c.jsx(t.code,{children:`onInput`}),`, `,c.jsx(t.code,{children:`onChange`}),`, `,c.jsx(t.code,{children:`onSelect`}),`, `,c.jsx(t.code,{children:`onChecked`}),`, `,c.jsx(t.code,{children:`onRadio`}),`, `,c.jsx(t.code,{children:`onClear`}),`, `,c.jsx(t.code,{children:`onValue`}),`) when `,c.jsx(t.code,{children:`disabled`}),` or `,c.jsx(t.code,{children:`readonly`}),` is `,c.jsx(t.code,{children:`true`}),`, while preserving native HTML `,c.jsx(t.code,{children:`focus`}),`/`,c.jsx(t.code,{children:`blur`}),` delivery for `,c.jsx(t.code,{children:`readonly`}),` fields.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Validation & Form Integration`}),` — tolerates optional or `,c.jsx(t.code,{children:`undefined`}),`-returning `,c.jsx(t.code,{children:`validation`}),` and `,c.jsx(t.code,{children:`form`}),` getters safely without throwing.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Lifecycle-Managed Watcher (`,c.jsx(t.code,{children:`onMounted`}),` / `,c.jsx(t.code,{children:`stopWatch`}),`)`]}),` — registers the `,c.jsx(t.code,{children:`value().itemByFull`}),` watcher on mount via `,c.jsx(t.code,{children:`DesignLifecycleAbstract.registerWatch()`}),` with automatic deduplication and automatic `,c.jsx(t.code,{children:`stopWatch()`}),` cleanup in `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` on unmount for zero memory leaks and full SSR isomorphism.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Extensible Protected Hooks`}),` — exposes `,c.jsx(t.code,{children:`isValue()`}),`, `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`getValidation()`}),`, and `,c.jsx(t.code,{children:`emitModel()`}),` so specialized subclasses (such as `,c.jsx(t.code,{children:`InputPhoneEvent`}),`) can enrich event payloads and synchronize additional models.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the field event manager with lazy dependency getters and an internal `,c.jsx(t.code,{children:`ModelInclude<unknown>`}),` instance bound to `,c.jsx(t.code,{children:`'value'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Read-only field properties (`,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`readonly`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`detail`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`change: () => FieldChangeInclude`}),` — Getter returning the field change state tracker.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Getter returning the field value manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validation?: () => FieldValidationInclude | undefined`}),` — Optional getter returning the field validation manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: ConstrEmit<FieldBasicEmits>`}),` — Vue emit dispatcher for field and model events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`form?: () => FieldFormInclude | undefined`}),` — Optional getter returning the parent form registration helper.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldEventInclude`}),` — Initialized field event manager instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldEventInclude } from '@dxtmisha/constructor'

const eventItem = new FieldEventInclude(
  props,
  () => changeItem,
  () => valueItem,
  () => validationItem,
  emits,
  () => formItem
)
`})}),`
`,c.jsx(t.h3,{id:`state-check`,children:`State Check`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isEnabled(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when neither `,c.jsx(t.code,{children:`props.disabled`}),` nor `,c.jsx(t.code,{children:`props.readonly`}),` is strictly `,c.jsx(t.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`focus--input-handlers`,children:`Focus & Input Handlers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onFocus(event?: FocusEvent): void`}),` — Emits `,c.jsx(t.code,{children:`'focus'`}),` unless `,c.jsx(t.code,{children:`props.disabled === true`}),` (still emits in `,c.jsx(t.code,{children:`readonly`}),` mode).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBlur(event?: FocusEvent): void`}),` — Marks the field as changed (`,c.jsx(t.code,{children:`change().to()`}),`) when `,c.jsx(t.code,{children:`isEnabled()`}),`, and emits `,c.jsx(t.code,{children:`'blur'`}),` unless `,c.jsx(t.code,{children:`props.disabled === true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onInput(event: InputEvent | Event, data?: Record<string, unknown>): void`}),` — When enabled, updates validation (if already changed or custom `,c.jsx(t.code,{children:`data`}),` is provided), updates value via `,c.jsx(t.code,{children:`value().setByEvent(data ?? event)`}),`, and calls `,c.jsx(t.code,{children:`on(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onChange(event?: InputEvent | Event): void`}),` — When enabled, updates validation when `,c.jsx(t.code,{children:`event`}),` is provided, marks `,c.jsx(t.code,{children:`change().to()`}),`, and calls `,c.jsx(t.code,{children:`on(event, 'change')`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onSelect(event: Event, data?: Record<string, unknown>): void`}),` — When enabled, updates value via `,c.jsx(t.code,{children:`value().setByEvent(data ?? event)`}),` and triggers `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onChecked(event: Event): void`}),` — When enabled, delegates to `,c.jsx(t.code,{children:`value().setByChecked(event)`}),` and triggers `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onRadio(event: Event): void`}),` — When enabled, delegates to `,c.jsx(t.code,{children:`value().setByRadio(event)`}),` and triggers `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onClear(event?: MouseEvent): void`}),` — When enabled, clears the value via `,c.jsx(t.code,{children:`value().clear()`}),` and triggers `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onValue(value?: unknown): void`}),` — When enabled, applies `,c.jsx(t.code,{children:`value().set(value)`}),` for any value other than `,c.jsx(t.code,{children:`undefined`}),` (including `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`null`}),`) and triggers `,c.jsx(t.code,{children:`onAndChange()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`core-event-emission`,children:`Core Event Emission`}),`
`,c.jsx(t.h4,{id:`on`,children:c.jsx(t.code,{children:`on`})}),`
`,c.jsxs(t.p,{children:[`Dispatches model updates (for `,c.jsx(t.code,{children:`'input'`}),`), merges validation and value data, emits `,c.jsx(t.code,{children:`<type>`}),` and `,c.jsx(t.code,{children:`<type>Lite`}),`, and notifies `,c.jsx(t.code,{children:`form().updateData()`}),` when `,c.jsx(t.code,{children:`props.name`}),` is set.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: E`}),` — Optional DOM event object passed to the full event listener and parent form.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string & keyof FieldBasicEmits = 'input'`}),` — Event name to emit (e.g., `,c.jsx(t.code,{children:`'input'`}),`, `,c.jsx(t.code,{children:`'change'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`FieldEventInclude`}),` instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventItem.on(inputEvent, 'input')
`})}),`
`,c.jsx(t.h4,{id:`onandchange`,children:c.jsx(t.code,{children:`onAndChange`})}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`isEnabled()`}),` is `,c.jsx(t.code,{children:`true`}),`, sequentially emits both `,c.jsx(t.code,{children:`'input'`}),` (via `,c.jsx(t.code,{children:`on(event)`}),`) and `,c.jsx(t.code,{children:`'change'`}),` (via `,c.jsx(t.code,{children:`onChange(event)`}),`). Ignored when `,c.jsx(t.code,{children:`disabled`}),` or `,c.jsx(t.code,{children:`readonly`}),` is `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: InputEvent | Event`}),` — Optional DOM event object forwarded to both emissions.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`FieldEventInclude`}),` instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventItem.onAndChange(changeEvent)
`})}),`
`,c.jsx(t.h3,{id:`lifecycle-hooks`,children:`Lifecycle Hooks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onMounted(): void`}),` — Stops any previous watcher and registers watching `,c.jsx(t.code,{children:`value().itemByFull`}),` via `,c.jsx(t.code,{children:`registerWatch()`}),` to emit model updates whenever the full value changes reactively.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWatch(): this`}),` — Inherited from `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`; stops and clears the active `,c.jsx(t.code,{children:`itemByFull`}),` watcher (automatically invoked by `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` on unmount).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor-item`,children:`Constructor Item`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, ...)`}),` — Returns the `,c.jsx(t.code,{children:`constructorItems`}),` entry that creates `,c.jsx(t.code,{children:`FieldEventInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fieldbasicemits`,children:`FieldBasicEmits`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update:value: [value: T]`}),` — Emitted for explicit `,c.jsx(t.code,{children:`:value`}),` two-way binding.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update:modelValue: [value: T]`}),` — Emitted for Vue `,c.jsx(t.code,{children:`v-model`}),` synchronization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Emitted on every value input with event and payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputLite: [value: FieldValidationItem<T>]`}),` — Lightweight input emission carrying only `,c.jsx(t.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`change: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Emitted on value commit/change.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`changeLite: [value: FieldValidationItem<T>]`}),` — Lightweight change emission carrying only `,c.jsx(t.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus: [event: FocusEvent]`}),` — Emitted when the control receives focus.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`blur: [event: FocusEvent]`}),` — Emitted when the control loses focus.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Current full value (`,c.jsx(t.code,{children:`value().itemByFull.value`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`valueInput?: Value`}),` — Current raw input value (`,c.jsx(t.code,{children:`value().item.value`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail?: Record<string, any>`}),` — Custom metadata from `,c.jsx(t.code,{children:`props.detail`}),` (or subclass enrichment).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string`}),` — Validation group key (defaults to `,c.jsx(t.code,{children:`'check'`}),` when no `,c.jsx(t.code,{children:`FieldValidationInclude`}),` is attached).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: boolean`}),` — Validation pass status from `,c.jsx(t.code,{children:`FieldValidationInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validationMessage?: string`}),` — Active validation error message, if any.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldEventInclude`}),` is registered in `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` across `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Radio`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` (via `,c.jsx(t.code,{children:`InputPhoneEvent`}),` subclass), `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),`, and `,c.jsx(t.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldChangeInclude,
  FieldEventInclude,
  FieldFormInclude,
  FieldValidationInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    change: {
      item: FieldChangeInclude,
      parameters: () => [this.props]
    },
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