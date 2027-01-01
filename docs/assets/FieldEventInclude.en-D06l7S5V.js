import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldEventInclude - Field Event Manager`}),`
`,c.jsx(n.h1,{id:`fieldeventinclude-class`,children:`FieldEventInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldEventInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` extends `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` to coordinate all user interaction events for field components. It enforces `,c.jsx(n.code,{children:`disabled`}),`/`,c.jsx(n.code,{children:`readonly`}),` guards, delegates value updates to `,c.jsx(n.code,{children:`FieldValueInclude`}),`, synchronizes validation state via `,c.jsx(n.code,{children:`FieldValidationInclude`}),`, emits both full and lightweight (`,c.jsx(n.code,{children:`*Lite`}),`) events alongside `,c.jsx(n.code,{children:`v-model`}),` updates through `,c.jsx(n.code,{children:`ModelInclude`}),`, and propagates payload updates to an ancestor `,c.jsx(n.code,{children:`FieldFormInclude`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Event & Model Pipeline`}),` — emits `,c.jsx(n.code,{children:`update:value`}),` / `,c.jsx(n.code,{children:`update:modelValue`}),`, full DOM-paired events (`,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`change`}),`), lightweight events (`,c.jsx(n.code,{children:`inputLite`}),`, `,c.jsx(n.code,{children:`changeLite`}),`), and parent form updates (`,c.jsx(n.code,{children:`form.updateData`}),`) from a single `,c.jsx(n.code,{children:`on()`}),` dispatcher.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Strict State Guards (`,c.jsx(n.code,{children:`isEnabled()`}),`)`]}),` — blocks value-mutating handlers (`,c.jsx(n.code,{children:`onInput`}),`, `,c.jsx(n.code,{children:`onChange`}),`, `,c.jsx(n.code,{children:`onSelect`}),`, `,c.jsx(n.code,{children:`onChecked`}),`, `,c.jsx(n.code,{children:`onRadio`}),`, `,c.jsx(n.code,{children:`onClear`}),`, `,c.jsx(n.code,{children:`onValue`}),`) when `,c.jsx(n.code,{children:`disabled`}),` or `,c.jsx(n.code,{children:`readonly`}),` is `,c.jsx(n.code,{children:`true`}),`, while preserving native HTML `,c.jsx(n.code,{children:`focus`}),`/`,c.jsx(n.code,{children:`blur`}),` delivery for `,c.jsx(n.code,{children:`readonly`}),` fields.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Validation & Form Integration`}),` — tolerates optional or `,c.jsx(n.code,{children:`undefined`}),`-returning `,c.jsx(n.code,{children:`validation`}),` and `,c.jsx(n.code,{children:`form`}),` getters safely without throwing.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Lifecycle-Managed Watcher (`,c.jsx(n.code,{children:`onMounted`}),` / `,c.jsx(n.code,{children:`stopWatch`}),`)`]}),` — registers the `,c.jsx(n.code,{children:`value().itemByFull`}),` watcher on mount via `,c.jsx(n.code,{children:`DesignLifecycleAbstract.registerWatch()`}),` with automatic deduplication and automatic `,c.jsx(n.code,{children:`stopWatch()`}),` cleanup in `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` on unmount for zero memory leaks and full SSR isomorphism.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Extensible Protected Hooks`}),` — exposes `,c.jsx(n.code,{children:`isValue()`}),`, `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`getValidation()`}),`, and `,c.jsx(n.code,{children:`emitModel()`}),` so specialized subclasses (such as `,c.jsx(n.code,{children:`InputPhoneEvent`}),`) can enrich event payloads and synchronize additional models.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the field event manager with lazy dependency getters and an internal `,c.jsx(n.code,{children:`ModelInclude<unknown>`}),` instance bound to `,c.jsx(n.code,{children:`'value'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Read-only field properties (`,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`detail`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`change: () => FieldChangeInclude`}),` — Getter returning the field change state tracker.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Getter returning the field value manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validation?: () => FieldValidationInclude | undefined`}),` — Optional getter returning the field validation manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<FieldBasicEmits>`}),` — Vue emit dispatcher for field and model events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`form?: () => FieldFormInclude | undefined`}),` — Optional getter returning the parent form registration helper.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldEventInclude`}),` — Initialized field event manager instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldEventInclude } from '@dxtmisha/constructor'

const eventItem = new FieldEventInclude(
  props,
  () => changeItem,
  () => valueItem,
  () => validationItem,
  emits,
  () => formItem
)
`})}),`
`,c.jsx(n.h3,{id:`state-check`,children:`State Check`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isEnabled(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when neither `,c.jsx(n.code,{children:`props.disabled`}),` nor `,c.jsx(n.code,{children:`props.readonly`}),` is strictly `,c.jsx(n.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`focus--input-handlers`,children:`Focus & Input Handlers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onFocus(event?: FocusEvent): void`}),` — Emits `,c.jsx(n.code,{children:`'focus'`}),` unless `,c.jsx(n.code,{children:`props.disabled === true`}),` (still emits in `,c.jsx(n.code,{children:`readonly`}),` mode).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBlur(event?: FocusEvent): void`}),` — Marks the field as changed (`,c.jsx(n.code,{children:`change().to()`}),`) when `,c.jsx(n.code,{children:`isEnabled()`}),`, and emits `,c.jsx(n.code,{children:`'blur'`}),` unless `,c.jsx(n.code,{children:`props.disabled === true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onInput(event: InputEvent | Event, data?: Record<string, unknown>): void`}),` — When enabled, updates validation (if already changed or custom `,c.jsx(n.code,{children:`data`}),` is provided), updates value via `,c.jsx(n.code,{children:`value().setByEvent(data ?? event)`}),`, and calls `,c.jsx(n.code,{children:`on(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onChange(event?: InputEvent | Event): void`}),` — When enabled, updates validation when `,c.jsx(n.code,{children:`event`}),` is provided, marks `,c.jsx(n.code,{children:`change().to()`}),`, and calls `,c.jsx(n.code,{children:`on(event, 'change')`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onSelect(event: Event, data?: Record<string, unknown>): void`}),` — When enabled, updates value via `,c.jsx(n.code,{children:`value().setByEvent(data ?? event)`}),` and triggers `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onChecked(event: Event): void`}),` — When enabled, delegates to `,c.jsx(n.code,{children:`value().setByChecked(event)`}),` and triggers `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onRadio(event: Event): void`}),` — When enabled, delegates to `,c.jsx(n.code,{children:`value().setByRadio(event)`}),` and triggers `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onClear(event?: MouseEvent): void`}),` — When enabled, clears the value via `,c.jsx(n.code,{children:`value().clear()`}),` and triggers `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onValue(value?: unknown): void`}),` — When enabled, applies `,c.jsx(n.code,{children:`value().set(value)`}),` for any value other than `,c.jsx(n.code,{children:`undefined`}),` (including `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`null`}),`) and triggers `,c.jsx(n.code,{children:`onAndChange()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`core-event-emission`,children:`Core Event Emission`}),`
`,c.jsx(n.h4,{id:`on`,children:c.jsx(n.code,{children:`on`})}),`
`,c.jsxs(n.p,{children:[`Dispatches model updates (for `,c.jsx(n.code,{children:`'input'`}),`), merges validation and value data, emits `,c.jsx(n.code,{children:`<type>`}),` and `,c.jsx(n.code,{children:`<type>Lite`}),`, and notifies `,c.jsx(n.code,{children:`form().updateData()`}),` when `,c.jsx(n.code,{children:`props.name`}),` is set.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: E`}),` — Optional DOM event object passed to the full event listener and parent form.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string & keyof FieldBasicEmits = 'input'`}),` — Event name to emit (e.g., `,c.jsx(n.code,{children:`'input'`}),`, `,c.jsx(n.code,{children:`'change'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`FieldEventInclude`}),` instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventItem.on(inputEvent, 'input')
`})}),`
`,c.jsx(n.h4,{id:`onandchange`,children:c.jsx(n.code,{children:`onAndChange`})}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`isEnabled()`}),` is `,c.jsx(n.code,{children:`true`}),`, sequentially emits both `,c.jsx(n.code,{children:`'input'`}),` (via `,c.jsx(n.code,{children:`on(event)`}),`) and `,c.jsx(n.code,{children:`'change'`}),` (via `,c.jsx(n.code,{children:`onChange(event)`}),`). Ignored when `,c.jsx(n.code,{children:`disabled`}),` or `,c.jsx(n.code,{children:`readonly`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: InputEvent | Event`}),` — Optional DOM event object forwarded to both emissions.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`FieldEventInclude`}),` instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventItem.onAndChange(changeEvent)
`})}),`
`,c.jsx(n.h3,{id:`lifecycle-hooks`,children:`Lifecycle Hooks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onMounted(): void`}),` — Stops any previous watcher and registers watching `,c.jsx(n.code,{children:`value().itemByFull`}),` via `,c.jsx(n.code,{children:`registerWatch()`}),` to emit model updates whenever the full value changes reactively.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWatch(): this`}),` — Inherited from `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`; stops and clears the active `,c.jsx(n.code,{children:`itemByFull`}),` watcher (automatically invoked by `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` on unmount).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor-item`,children:`Constructor Item`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Returns the `,c.jsx(n.code,{children:`constructorItems`}),` entry that creates `,c.jsx(n.code,{children:`FieldEventInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fieldbasicemits`,children:`FieldBasicEmits`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update:value: [value: T]`}),` — Emitted for explicit `,c.jsx(n.code,{children:`:value`}),` two-way binding.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update:modelValue: [value: T]`}),` — Emitted for Vue `,c.jsx(n.code,{children:`v-model`}),` synchronization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Emitted on every value input with event and payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputLite: [value: FieldValidationItem<T>]`}),` — Lightweight input emission carrying only `,c.jsx(n.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`change: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Emitted on value commit/change.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`changeLite: [value: FieldValidationItem<T>]`}),` — Lightweight change emission carrying only `,c.jsx(n.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus: [event: FocusEvent]`}),` — Emitted when the control receives focus.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`blur: [event: FocusEvent]`}),` — Emitted when the control loses focus.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Current full value (`,c.jsx(n.code,{children:`value().itemByFull.value`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`valueInput?: Value`}),` — Current raw input value (`,c.jsx(n.code,{children:`value().item.value`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: Record<string, any>`}),` — Custom metadata from `,c.jsx(n.code,{children:`props.detail`}),` (or subclass enrichment).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string`}),` — Validation group key (defaults to `,c.jsx(n.code,{children:`'check'`}),` when no `,c.jsx(n.code,{children:`FieldValidationInclude`}),` is attached).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: boolean`}),` — Validation pass status from `,c.jsx(n.code,{children:`FieldValidationInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validationMessage?: string`}),` — Active validation error message, if any.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldEventInclude`}),` is registered in `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` across `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Radio`}),`, `,c.jsx(n.code,{children:`Switch`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),` (via `,c.jsx(n.code,{children:`InputPhoneEvent`}),` subclass), `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),`, and `,c.jsx(n.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};