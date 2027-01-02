import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldValueInclude - Field Value State Manager`}),`
`,c.jsx(t.h1,{id:`fieldvalueinclude-class`,children:`FieldValueInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldValueInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` extends `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` to manage reactive field value state across all input controls. It coordinates `,c.jsx(t.code,{children:`props.value`}),` and `,c.jsx(t.code,{children:`props.modelValue`}),` synchronization, tracks value completeness (`,c.jsx(t.code,{children:`isFull`}),`) and temporary edit state (`,c.jsx(t.code,{children:`hasEdit`}),`), supports single/multiple selection toggling via `,c.jsx(t.code,{children:`setValues`}),`, resolves `,c.jsx(t.code,{children:`valueVariant`}),` outputs for checkbox/radio controls, and cleanly disposes its prop watcher on unmount.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reactive Value & Completeness State`}),` — maintains `,c.jsx(t.code,{children:`item`}),` (`,c.jsx(t.code,{children:`Ref<Value | undefined>`}),`), `,c.jsx(t.code,{children:`isFull`}),` (`,c.jsx(t.code,{children:`Ref<boolean>`}),`), and computed `,c.jsx(t.code,{children:`itemByFull`}),` (supporting `,c.jsx(t.code,{children:`isValueVariant`}),` projection).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lossless Comparison & Multiple Toggling`}),` — preserves leading/trailing whitespace, distinguishes `,c.jsx(t.code,{children:`0`}),`/`,c.jsx(t.code,{children:`false`}),` and `,c.jsx(t.code,{children:`1`}),`/`,c.jsx(t.code,{children:`true`}),`, and allows toggling the last remaining selected item off in `,c.jsx(t.code,{children:`multiple`}),` mode.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Full External Prop Synchronization (`,c.jsx(t.code,{children:`onMounted`}),` / `,c.jsx(t.code,{children:`stopWatch`}),`)`]}),` — syncs external updates to `,c.jsx(t.code,{children:`props.value`}),` and `,c.jsx(t.code,{children:`props.modelValue`}),` (including clearing to `,c.jsx(t.code,{children:`''`}),` or `,c.jsx(t.code,{children:`undefined`}),`), deduplicates repeated mounts via `,c.jsx(t.code,{children:`registerWatch()`}),`, and cleans up automatically through `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` calling `,c.jsx(t.code,{children:`stopWatch()`}),` on unmount.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Type Conversions & Zero Control (`,c.jsx(t.code,{children:`isZeroTrue`}),`)`]}),` — exposes `,c.jsx(t.code,{children:`number`}),`, `,c.jsx(t.code,{children:`string`}),`, `,c.jsx(t.code,{children:`boolean`}),`, `,c.jsx(t.code,{children:`length`}),`, `,c.jsx(t.code,{children:`is()`}),`, `,c.jsx(t.code,{children:`isValue()`}),`, and `,c.jsx(t.code,{children:`getToArray()`}),`, with configurable handling of numeric `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`'0'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Standard Expose API (`,c.jsx(t.code,{children:`expose()`}),`)`]}),` — returns `,c.jsx(t.code,{children:`{ value, getValue, setValue, clear }`}),` ready for component `,c.jsx(t.code,{children:`defineExpose`}),` and `,c.jsx(t.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the reactive value manager from `,c.jsx(t.code,{children:`props.value`}),`, `,c.jsx(t.code,{children:`props.modelValue`}),`, or `,c.jsx(t.code,{children:`original`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldValueProps<Value> & { valueVariant?: NumberOrStringOrBoolean }>`}),` — Read-only field value properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: () => FieldElementInclude | undefined`}),` — Optional lazy getter for syncing wrapped component `,c.jsx(t.code,{children:`setValue()`}),` / `,c.jsx(t.code,{children:`clear()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`original?: RefOrNormal<Value>`}),` — Fallback default value used when both `,c.jsx(t.code,{children:`value`}),` and `,c.jsx(t.code,{children:`modelValue`}),` are `,c.jsx(t.code,{children:`undefined`}),`, or after `,c.jsx(t.code,{children:`clear()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMultiple: RefOrNormalOrFunction<boolean | undefined> = true`}),` — Enables `,c.jsx(t.code,{children:`props.multiple`}),` array toggling in `,c.jsx(t.code,{children:`setValues()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValueVariant: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Projects truthy boolean values to `,c.jsx(t.code,{children:`props.valueVariant`}),` in `,c.jsx(t.code,{children:`itemByFull`}),` and delegates `,c.jsx(t.code,{children:`expose().setValue()`}),` to `,c.jsx(t.code,{children:`setValueByRadio()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isZeroTrue: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Treats numeric `,c.jsx(t.code,{children:`0`}),` and string `,c.jsx(t.code,{children:`'0'`}),` as filled in `,c.jsx(t.code,{children:`boolean`}),`, `,c.jsx(t.code,{children:`is()`}),`, and `,c.jsx(t.code,{children:`isValue()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldValueInclude<Value>`}),` — Initialized field value manager instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldValueInclude } from '@dxtmisha/constructor'

const valueItem = new FieldValueInclude<string>(
  props,
  () => elementItem,
  undefined,
  true,
  false,
  true
)
`})}),`
`,c.jsx(t.h3,{id:`reactive-properties--getters`,children:`Reactive Properties & Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: Ref<Value | undefined>`}),` — Current raw reactive value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly isFull: Ref<boolean>`}),` — Whether the current value is complete (used by masks and partial phone inputs).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly itemByFull: ComputedRef<Value | undefined>`}),` — Current value (or `,c.jsx(t.code,{children:`props.valueVariant`}),` when `,c.jsx(t.code,{children:`isValueVariant`}),` is enabled) if `,c.jsx(t.code,{children:`isFull`}),` is `,c.jsx(t.code,{children:`true`}),`, otherwise `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get boolean(): boolean`}),` — Filled state respecting `,c.jsx(t.code,{children:`isZeroTrue`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get length(): number`}),` — Length of string/array/collection via `,c.jsx(t.code,{children:`getLength(item.value)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get number(): number`}),` — Numeric conversion of the current value, or `,c.jsx(t.code,{children:`0`}),` when empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get string(): string`}),` — String representation via `,c.jsx(t.code,{children:`anyToString(item.value)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`state--accessors`,children:`State & Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`hasEdit`}),`, `,c.jsx(t.code,{children:`boolean`}),`, or `,c.jsx(t.code,{children:`props.placeholder`}),` is active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValue(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`hasEdit`}),` or `,c.jsx(t.code,{children:`boolean`}),` is active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Value | undefined`}),` — Returns `,c.jsx(t.code,{children:`item.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getToArray(): Value[]`}),` — Returns `,c.jsx(t.code,{children:`item.value`}),` wrapped as an array via `,c.jsx(t.code,{children:`toArray()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`value-mutations--actions`,children:`Value Mutations & Actions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value: unknown): this`}),` — Updates `,c.jsx(t.code,{children:`item.value`}),` via `,c.jsx(t.code,{children:`setValues()`}),` (respecting `,c.jsx(t.code,{children:`multiple`}),` and `,c.jsx(t.code,{children:`maxlength`}),`) and forwards `,c.jsx(t.code,{children:`setValue()`}),` to wrapped element components.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByChecked(event: Event): this`}),` — Sets `,c.jsx(t.code,{children:`input.checked`}),` from `,c.jsx(t.code,{children:`event.target`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByEvent(eventValue: unknown): this`}),` — Applies value, `,c.jsx(t.code,{children:`hasEdit`}),`, and `,c.jsx(t.code,{children:`isFull`}),` from an event object, data payload, or primitive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByRadio(event: Event): this`}),` — Sets `,c.jsx(t.code,{children:`input.value`}),` when checked or `,c.jsx(t.code,{children:`''`}),` when unchecked.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByTarget(target?: FieldElementDom | HTMLSelectElement | null): this`}),` — Sets `,c.jsx(t.code,{children:`target.checked`}),` for checkboxes or `,c.jsx(t.code,{children:`target.value`}),` for other input, textarea, and select elements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setFull(isFull: boolean): void`}),` — Updates `,c.jsx(t.code,{children:`isFull.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHasEdit(hasEdit: boolean): void`}),` — Updates `,c.jsx(t.code,{children:`hasEdit.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setToOriginal(): this`}),` — Resets `,c.jsx(t.code,{children:`item.value`}),` to `,c.jsx(t.code,{children:`getOriginal()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueByRadio(value: unknown): this`}),` — Sets boolean `,c.jsx(t.code,{children:`value === props.valueVariant`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Resets `,c.jsx(t.code,{children:`item.value`}),` to `,c.jsx(t.code,{children:`unref(original)`}),`, calls `,c.jsx(t.code,{children:`element?.()?.clear()`}),`, and restores `,c.jsx(t.code,{children:`hasEdit = false`}),` and `,c.jsx(t.code,{children:`isFull = true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expose(): Pick<FieldBasicExpose<Value | undefined>, 'value' | 'getValue' | 'setValue' | 'clear'>`}),` — Returns the standard field value expose interface.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lifecycle-hooks`,children:`Lifecycle Hooks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onMounted(): void`}),` — Deduplicates and starts watching `,c.jsx(t.code,{children:`props.value`}),` and `,c.jsx(t.code,{children:`props.modelValue`}),` via `,c.jsx(t.code,{children:`registerWatch()`}),` to sync external updates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWatch(): this`}),` — Inherited from `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`; stops and clears the active props watcher (automatically invoked by `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` on unmount).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fieldvalueprops`,children:`FieldValueProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Value`}),` — Controlled value without `,c.jsx(t.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelValue?: Value`}),` — Bound `,c.jsx(t.code,{children:`v-model`}),` value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`placeholder?: string`}),` — Placeholder hint affecting `,c.jsx(t.code,{children:`is()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiple?: boolean`}),` — Enables array toggling when `,c.jsx(t.code,{children:`isMultiple`}),` is enabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxlength?: NumberOrString`}),` — Maximum selection count in `,c.jsx(t.code,{children:`multiple`}),` mode.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldValueInclude`}),` is registered in `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` across all field components (`,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Radio`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` via `,c.jsx(t.code,{children:`InputPhoneValue`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),`, and `,c.jsx(t.code,{children:`SliderField`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, type NumberOrString } from '@dxtmisha/functional'
import { FieldElementInclude, FieldValueInclude } from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    elementItem: {
      item: FieldElementInclude,
      parameters: () => [this.props, this.element]
    },
    value: {
      item: FieldValueInclude<NumberOrString>,
      parameters: () => [
        this.props,
        () => this.i('elementItem'),
        undefined,
        true,
        false,
        true
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};