import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldAttributesInclude - Field HTML Attributes Builder`}),`
`,c.jsx(t.h1,{id:`fieldattributesinclude-class`,children:`FieldAttributesInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` assembles normalized HTML attribute maps for `,c.jsx(t.code,{children:`<input>`}),`, `,c.jsx(t.code,{children:`<textarea>`}),`, checkbox/radio controls, and native HTML5 validation elements. It coordinates field props with optional `,c.jsx(t.code,{children:`FieldTypeInclude`}),`, `,c.jsx(t.code,{children:`FieldPatternInclude`}),`, and `,c.jsx(t.code,{children:`FieldInputModeInclude`}),` helpers and merges custom `,c.jsx(t.code,{children:`inputAttrs`}),` safely.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Specialized Attribute Sets`}),` — exposes dedicated getters (`,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`listForCheck`}),`, `,c.jsx(t.code,{children:`listForCheckbox`}),`, `,c.jsx(t.code,{children:`listForInput`}),`, `,c.jsx(t.code,{children:`listForTextarea`}),`) tailored to validation, checkboxes/switches, text inputs, and textareas (omitting `,c.jsx(t.code,{children:`type`}),` on `,c.jsx(t.code,{children:`<textarea>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Safe Constraint-Check Normalization (`,c.jsx(t.code,{children:`listForCheck`}),`)`]}),` — coerces `,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'number-format'`}),`, and `,c.jsx(t.code,{children:`'currency'`}),` to `,c.jsx(t.code,{children:`type: 'number'`}),` (while keeping `,c.jsx(t.code,{children:`'number'`}),` untouched) when resolved `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`, or `,c.jsx(t.code,{children:`step`}),` (from `,c.jsx(t.code,{children:`props`}),` or `,c.jsx(t.code,{children:`inputAttrs`}),`) is filled (including `,c.jsx(t.code,{children:`0`}),`), preserving temporal (`,c.jsx(t.code,{children:`'date'`}),`, `,c.jsx(t.code,{children:`'time'`}),`, `,c.jsx(t.code,{children:`'datetime'`}),`, `,c.jsx(t.code,{children:`'year-month'`}),`, `,c.jsx(t.code,{children:`'hour-minute'`}),`), `,c.jsx(t.code,{children:`'email'`}),`, `,c.jsx(t.code,{children:`'file'`}),`, and `,c.jsx(t.code,{children:`'checkbox'`}),` types and ignoring blank or `,c.jsx(t.code,{children:`NaN`}),` boundaries.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Non-Destructive `,c.jsx(t.code,{children:`inputAttrs`}),` Merging`]}),` — strips `,c.jsx(t.code,{children:`undefined`}),` entries and prototype-pollution keys via `,c.jsx(t.code,{children:`getObjectNoUndefined`}),` before merging with Vue `,c.jsx(t.code,{children:`mergeProps`}),`, preventing accidental overrides of computed attributes.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Flexible `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` Props & Optional Helpers`]}),` — accepts plain/reactive objects, Vue `,c.jsx(t.code,{children:`Ref`}),`, or getter callbacks for `,c.jsx(t.code,{children:`props`}),`, and safely handles omitted or `,c.jsx(t.code,{children:`undefined`}),`-returning helper callbacks (`,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`pattern`}),`, `,c.jsx(t.code,{children:`inputMode`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism & Extensibility`}),` — contains zero browser DOM dependencies and exposes protected hooks (`,c.jsx(t.code,{children:`getAttributes`}),`, `,c.jsx(t.code,{children:`getInputAttributes`}),`, `,c.jsx(t.code,{children:`getTextareaAttributes`}),`, `,c.jsx(t.code,{children:`getData`}),`) for subclass customization.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the attributes builder with field properties, optional lazy helper getters, and a fallback default `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Readonly<FieldAllProps>>`}),` — Field properties (plain/reactive object, `,c.jsx(t.code,{children:`Ref`}),`, or getter callback).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Optional getter callback returning the `,c.jsx(t.code,{children:`FieldTypeInclude`}),` helper.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern?: () => FieldPatternInclude | undefined`}),` — Optional getter callback returning the `,c.jsx(t.code,{children:`FieldPatternInclude`}),` helper.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputMode?: () => FieldInputModeInclude | undefined`}),` — Optional getter callback returning the `,c.jsx(t.code,{children:`FieldInputModeInclude`}),` helper.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeDefault: string = 'text'`}),` — Fallback input `,c.jsx(t.code,{children:`type`}),` used when no `,c.jsx(t.code,{children:`type`}),` helper or non-empty `,c.jsx(t.code,{children:`props.type`}),` is provided.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` — Initialized attributes builder instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  FieldAttributesInclude,
  FieldInputModeInclude,
  FieldPatternInclude,
  FieldTypeInclude
} from '@dxtmisha/constructor'

const props = { type: 'email', name: 'contact', required: true } as const
const type = new FieldTypeInclude(props)
const pattern = new FieldPatternInclude(props)
const inputMode = new FieldInputModeInclude(props)

const attributes = new FieldAttributesInclude(
  props,
  () => type,
  () => pattern,
  () => inputMode
)
`})}),`
`,c.jsx(t.h3,{id:`attribute-set-getters`,children:`Attribute Set Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get list(): Record<string, any>`}),` — Returns core validation attributes (`,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`required`}),`, `,c.jsx(t.code,{children:`multiple`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`, `,c.jsx(t.code,{children:`minlength`}),`, `,c.jsx(t.code,{children:`maxlength`}),`, `,c.jsx(t.code,{children:`accept`}),`, `,c.jsx(t.code,{children:`pattern`}),`) merged with sanitized `,c.jsx(t.code,{children:`inputAttrs`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForCheck(): Record<string, any>`}),` — Returns `,c.jsx(t.code,{children:`list`}),` prepared for native HTML5 constraint validation, coercing `,c.jsx(t.code,{children:`type`}),` to `,c.jsx(t.code,{children:`'number'`}),` for `,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'number-format'`}),`, and `,c.jsx(t.code,{children:`'currency'`}),` when resolved `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`, or `,c.jsx(t.code,{children:`step`}),` is filled (`,c.jsx(t.code,{children:`isFilledOrNumber`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForCheckbox(): Record<string, any>`}),` — Returns `,c.jsx(t.code,{children:`listForInput`}),` with `,c.jsx(t.code,{children:`value: props.valueVariant`}),` appended when `,c.jsx(t.code,{children:`valueVariant`}),` is defined (preserving falsy `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, and `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForInput(): Record<string, any>`}),` — Returns the full `,c.jsx(t.code,{children:`<input>`}),` attribute set (core attributes plus `,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`capture`}),`, `,c.jsx(t.code,{children:`placeholder`}),`, `,c.jsx(t.code,{children:`readonly`}),`, `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`autofocus`}),`, `,c.jsx(t.code,{children:`tabindex`}),`, `,c.jsx(t.code,{children:`form`}),`, `,c.jsx(t.code,{children:`autocomplete`}),`, `,c.jsx(t.code,{children:`autocapitalize`}),`, `,c.jsx(t.code,{children:`inputMode`}),`, `,c.jsx(t.code,{children:`enterKeyHint`}),`, `,c.jsx(t.code,{children:`spellcheck`}),`, `,c.jsx(t.code,{children:`autocorrect`}),`) merged with sanitized `,c.jsx(t.code,{children:`inputAttrs`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForTextarea(): Record<string, any>`}),` — Returns `,c.jsx(t.code,{children:`listForInput`}),` without the `,c.jsx(t.code,{children:`type`}),` attribute, tailored for native `,c.jsx(t.code,{children:`<textarea>`}),` elements.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fieldallprops-relevant-attribute-groups`,children:`FieldAllProps (Relevant Attribute Groups)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Core & Validation`}),` — `,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`required`}),`, `,c.jsx(t.code,{children:`multiple`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`, `,c.jsx(t.code,{children:`minlength`}),`, `,c.jsx(t.code,{children:`maxlength`}),`, `,c.jsx(t.code,{children:`accept`}),`, `,c.jsx(t.code,{children:`pattern`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Input & UX`}),` — `,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`capture`}),`, `,c.jsx(t.code,{children:`placeholder`}),`, `,c.jsx(t.code,{children:`readonly`}),`, `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`autofocus`}),`, `,c.jsx(t.code,{children:`tabindex`}),`, `,c.jsx(t.code,{children:`form`}),`, `,c.jsx(t.code,{children:`autocomplete`}),`, `,c.jsx(t.code,{children:`autocapitalize`}),`, `,c.jsx(t.code,{children:`inputMode`}),`, `,c.jsx(t.code,{children:`enterKeyHint`}),`, `,c.jsx(t.code,{children:`spellcheck`}),`, `,c.jsx(t.code,{children:`autocorrect`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Checkbox & Overrides`}),` — `,c.jsx(t.code,{children:`valueVariant`}),`, `,c.jsx(t.code,{children:`inputAttrs`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldAttributesInclude`}),` is registered across `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SliderField`}),`, and `,c.jsx(t.code,{children:`InputImage`}),` via `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` and shared with `,c.jsx(t.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldInputModeInclude,
  FieldPatternInclude,
  FieldTypeInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    type: {
      item: FieldTypeInclude,
      parameters: () => [this.props]
    },
    pattern: {
      item: FieldPatternInclude,
      parameters: () => [this.props]
    },
    inputMode: {
      item: FieldInputModeInclude,
      parameters: () => [this.props]
    },
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        this.props,
        () => this.i('type'),
        () => this.i('pattern'),
        () => this.i('inputMode')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};