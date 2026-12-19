import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FieldValueInclude - Field Value State Manager`}),`
`,c.jsx(n.h1,{id:`fieldvalueinclude-class`,children:`FieldValueInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldValueInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` extends `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` to manage reactive field value state across all input controls. It coordinates `,c.jsx(n.code,{children:`props.value`}),` and `,c.jsx(n.code,{children:`props.modelValue`}),` synchronization, tracks value completeness (`,c.jsx(n.code,{children:`isFull`}),`) and temporary edit state (`,c.jsx(n.code,{children:`hasEdit`}),`), supports single/multiple selection toggling via `,c.jsx(n.code,{children:`setValues`}),`, resolves `,c.jsx(n.code,{children:`valueVariant`}),` outputs for checkbox/radio controls, and cleanly disposes its prop watcher on unmount.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reactive Value & Completeness State`}),` — maintains `,c.jsx(n.code,{children:`item`}),` (`,c.jsx(n.code,{children:`Ref<Value | undefined>`}),`), `,c.jsx(n.code,{children:`isFull`}),` (`,c.jsx(n.code,{children:`Ref<boolean>`}),`), and computed `,c.jsx(n.code,{children:`itemByFull`}),` (supporting `,c.jsx(n.code,{children:`isValueVariant`}),` projection).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lossless Comparison & Multiple Toggling`}),` — preserves leading/trailing whitespace, distinguishes `,c.jsx(n.code,{children:`0`}),`/`,c.jsx(n.code,{children:`false`}),` and `,c.jsx(n.code,{children:`1`}),`/`,c.jsx(n.code,{children:`true`}),`, and allows toggling the last remaining selected item off in `,c.jsx(n.code,{children:`multiple`}),` mode.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Full External Prop Synchronization (`,c.jsx(n.code,{children:`onMounted`}),` / `,c.jsx(n.code,{children:`stopWatch`}),`)`]}),` — syncs external updates to `,c.jsx(n.code,{children:`props.value`}),` and `,c.jsx(n.code,{children:`props.modelValue`}),` (including clearing to `,c.jsx(n.code,{children:`''`}),` or `,c.jsx(n.code,{children:`undefined`}),`), deduplicates repeated mounts via `,c.jsx(n.code,{children:`registerWatch()`}),`, and cleans up automatically through `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` calling `,c.jsx(n.code,{children:`stopWatch()`}),` on unmount.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Type Conversions & Zero Control (`,c.jsx(n.code,{children:`isZeroTrue`}),`)`]}),` — exposes `,c.jsx(n.code,{children:`number`}),`, `,c.jsx(n.code,{children:`string`}),`, `,c.jsx(n.code,{children:`boolean`}),`, `,c.jsx(n.code,{children:`length`}),`, `,c.jsx(n.code,{children:`is()`}),`, `,c.jsx(n.code,{children:`isValue()`}),`, and `,c.jsx(n.code,{children:`getToArray()`}),`, with configurable handling of numeric `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`'0'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Standard Expose API (`,c.jsx(n.code,{children:`expose()`}),`)`]}),` — returns `,c.jsx(n.code,{children:`{ value, getValue, setValue, clear }`}),` ready for component `,c.jsx(n.code,{children:`defineExpose`}),` and `,c.jsx(n.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the reactive value manager from `,c.jsx(n.code,{children:`props.value`}),`, `,c.jsx(n.code,{children:`props.modelValue`}),`, or `,c.jsx(n.code,{children:`original`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldValueProps<Value> & { valueVariant?: NumberOrStringOrBoolean }>`}),` — Read-only field value properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: () => FieldElementInclude | undefined`}),` — Optional lazy getter for syncing wrapped component `,c.jsx(n.code,{children:`setValue()`}),` / `,c.jsx(n.code,{children:`clear()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`original?: RefOrNormal<Value>`}),` — Fallback default value used when both `,c.jsx(n.code,{children:`value`}),` and `,c.jsx(n.code,{children:`modelValue`}),` are `,c.jsx(n.code,{children:`undefined`}),`, or after `,c.jsx(n.code,{children:`clear()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMultiple: RefOrNormalOrFunction<boolean | undefined> = true`}),` — Enables `,c.jsx(n.code,{children:`props.multiple`}),` array toggling in `,c.jsx(n.code,{children:`setValues()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValueVariant: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Projects truthy boolean values to `,c.jsx(n.code,{children:`props.valueVariant`}),` in `,c.jsx(n.code,{children:`itemByFull`}),` and delegates `,c.jsx(n.code,{children:`expose().setValue()`}),` to `,c.jsx(n.code,{children:`setValueByRadio()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isZeroTrue: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Treats numeric `,c.jsx(n.code,{children:`0`}),` and string `,c.jsx(n.code,{children:`'0'`}),` as filled in `,c.jsx(n.code,{children:`boolean`}),`, `,c.jsx(n.code,{children:`is()`}),`, and `,c.jsx(n.code,{children:`isValue()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldValueInclude<Value>`}),` — Initialized field value manager instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldValueInclude } from '@dxtmisha/constructor'

const valueItem = new FieldValueInclude<string>(
  props,
  () => elementItem,
  undefined,
  true,
  false,
  true
)
`})}),`
`,c.jsx(n.h3,{id:`reactive-properties--getters`,children:`Reactive Properties & Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: Ref<Value | undefined>`}),` — Current raw reactive value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly isFull: Ref<boolean>`}),` — Whether the current value is complete (used by masks and partial phone inputs).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly itemByFull: ComputedRef<Value | undefined>`}),` — Current value (or `,c.jsx(n.code,{children:`props.valueVariant`}),` when `,c.jsx(n.code,{children:`isValueVariant`}),` is enabled) if `,c.jsx(n.code,{children:`isFull`}),` is `,c.jsx(n.code,{children:`true`}),`, otherwise `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get boolean(): boolean`}),` — Filled state respecting `,c.jsx(n.code,{children:`isZeroTrue`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get length(): number`}),` — Length of string/array/collection via `,c.jsx(n.code,{children:`getLength(item.value)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get number(): number`}),` — Numeric conversion of the current value, or `,c.jsx(n.code,{children:`0`}),` when empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get string(): string`}),` — String representation via `,c.jsx(n.code,{children:`anyToString(item.value)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`state--accessors`,children:`State & Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`hasEdit`}),`, `,c.jsx(n.code,{children:`boolean`}),`, or `,c.jsx(n.code,{children:`props.placeholder`}),` is active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValue(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`hasEdit`}),` or `,c.jsx(n.code,{children:`boolean`}),` is active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Value | undefined`}),` — Returns `,c.jsx(n.code,{children:`item.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getToArray(): Value[]`}),` — Returns `,c.jsx(n.code,{children:`item.value`}),` wrapped as an array via `,c.jsx(n.code,{children:`toArray()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`value-mutations--actions`,children:`Value Mutations & Actions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value: unknown): this`}),` — Updates `,c.jsx(n.code,{children:`item.value`}),` via `,c.jsx(n.code,{children:`setValues()`}),` (respecting `,c.jsx(n.code,{children:`multiple`}),` and `,c.jsx(n.code,{children:`maxlength`}),`) and forwards `,c.jsx(n.code,{children:`setValue()`}),` to wrapped element components.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByChecked(event: Event): this`}),` — Sets `,c.jsx(n.code,{children:`input.checked`}),` from `,c.jsx(n.code,{children:`event.target`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByEvent(eventValue: unknown): this`}),` — Applies value, `,c.jsx(n.code,{children:`hasEdit`}),`, and `,c.jsx(n.code,{children:`isFull`}),` from an event object, data payload, or primitive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByRadio(event: Event): this`}),` — Sets `,c.jsx(n.code,{children:`input.value`}),` when checked or `,c.jsx(n.code,{children:`''`}),` when unchecked.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByTarget(target?: FieldElementDom | HTMLSelectElement | null): this`}),` — Sets `,c.jsx(n.code,{children:`target.checked`}),` for checkboxes or `,c.jsx(n.code,{children:`target.value`}),` for other input, textarea, and select elements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setFull(isFull: boolean): void`}),` — Updates `,c.jsx(n.code,{children:`isFull.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHasEdit(hasEdit: boolean): void`}),` — Updates `,c.jsx(n.code,{children:`hasEdit.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setToOriginal(): this`}),` — Resets `,c.jsx(n.code,{children:`item.value`}),` to `,c.jsx(n.code,{children:`getOriginal()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValueByRadio(value: unknown): this`}),` — Sets boolean `,c.jsx(n.code,{children:`value === props.valueVariant`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): this`}),` — Resets `,c.jsx(n.code,{children:`item.value`}),` to `,c.jsx(n.code,{children:`unref(original)`}),`, calls `,c.jsx(n.code,{children:`element?.()?.clear()`}),`, and restores `,c.jsx(n.code,{children:`hasEdit = false`}),` and `,c.jsx(n.code,{children:`isFull = true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expose(): Pick<FieldBasicExpose<Value | undefined>, 'value' | 'getValue' | 'setValue' | 'clear'>`}),` — Returns the standard field value expose interface.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lifecycle-hooks`,children:`Lifecycle Hooks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onMounted(): void`}),` — Deduplicates and starts watching `,c.jsx(n.code,{children:`props.value`}),` and `,c.jsx(n.code,{children:`props.modelValue`}),` via `,c.jsx(n.code,{children:`registerWatch()`}),` to sync external updates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWatch(): this`}),` — Inherited from `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`; stops and clears the active props watcher (automatically invoked by `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` on unmount).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fieldvalueprops`,children:`FieldValueProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Value`}),` — Controlled value without `,c.jsx(n.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelValue?: Value`}),` — Bound `,c.jsx(n.code,{children:`v-model`}),` value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`placeholder?: string`}),` — Placeholder hint affecting `,c.jsx(n.code,{children:`is()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: boolean`}),` — Enables array toggling when `,c.jsx(n.code,{children:`isMultiple`}),` is enabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxlength?: NumberOrString`}),` — Maximum selection count in `,c.jsx(n.code,{children:`multiple`}),` mode.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldValueInclude`}),` is registered in `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` across all field components (`,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Radio`}),`, `,c.jsx(n.code,{children:`Switch`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),` via `,c.jsx(n.code,{children:`InputPhoneValue`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),`, and `,c.jsx(n.code,{children:`SliderField`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, type NumberOrString } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};