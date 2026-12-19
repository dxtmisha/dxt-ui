import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FieldAttributesInclude - Field HTML Attributes Builder`}),`
`,c.jsx(n.h1,{id:`fieldattributesinclude-class`,children:`FieldAttributesInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` assembles normalized HTML attribute maps for `,c.jsx(n.code,{children:`<input>`}),`, `,c.jsx(n.code,{children:`<textarea>`}),`, checkbox/radio controls, and native HTML5 validation elements. It coordinates field props with optional `,c.jsx(n.code,{children:`FieldTypeInclude`}),`, `,c.jsx(n.code,{children:`FieldPatternInclude`}),`, and `,c.jsx(n.code,{children:`FieldInputModeInclude`}),` helpers and merges custom `,c.jsx(n.code,{children:`inputAttrs`}),` safely.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Specialized Attribute Sets`}),` — exposes dedicated getters (`,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`listForCheck`}),`, `,c.jsx(n.code,{children:`listForCheckbox`}),`, `,c.jsx(n.code,{children:`listForInput`}),`, `,c.jsx(n.code,{children:`listForTextarea`}),`) tailored to validation, checkboxes/switches, text inputs, and textareas (omitting `,c.jsx(n.code,{children:`type`}),` on `,c.jsx(n.code,{children:`<textarea>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Safe Constraint-Check Normalization (`,c.jsx(n.code,{children:`listForCheck`}),`)`]}),` — coerces `,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'number-format'`}),`, and `,c.jsx(n.code,{children:`'currency'`}),` to `,c.jsx(n.code,{children:`type: 'number'`}),` (while keeping `,c.jsx(n.code,{children:`'number'`}),` untouched) when resolved `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`, or `,c.jsx(n.code,{children:`step`}),` (from `,c.jsx(n.code,{children:`props`}),` or `,c.jsx(n.code,{children:`inputAttrs`}),`) is filled (including `,c.jsx(n.code,{children:`0`}),`), preserving temporal (`,c.jsx(n.code,{children:`'date'`}),`, `,c.jsx(n.code,{children:`'time'`}),`, `,c.jsx(n.code,{children:`'datetime'`}),`, `,c.jsx(n.code,{children:`'year-month'`}),`, `,c.jsx(n.code,{children:`'hour-minute'`}),`), `,c.jsx(n.code,{children:`'email'`}),`, `,c.jsx(n.code,{children:`'file'`}),`, and `,c.jsx(n.code,{children:`'checkbox'`}),` types and ignoring blank or `,c.jsx(n.code,{children:`NaN`}),` boundaries.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Non-Destructive `,c.jsx(n.code,{children:`inputAttrs`}),` Merging`]}),` — strips `,c.jsx(n.code,{children:`undefined`}),` entries and prototype-pollution keys via `,c.jsx(n.code,{children:`getObjectNoUndefined`}),` before merging with Vue `,c.jsx(n.code,{children:`mergeProps`}),`, preventing accidental overrides of computed attributes.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Flexible `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` Props & Optional Helpers`]}),` — accepts plain/reactive objects, Vue `,c.jsx(n.code,{children:`Ref`}),`, or getter callbacks for `,c.jsx(n.code,{children:`props`}),`, and safely handles omitted or `,c.jsx(n.code,{children:`undefined`}),`-returning helper callbacks (`,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`pattern`}),`, `,c.jsx(n.code,{children:`inputMode`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism & Extensibility`}),` — contains zero browser DOM dependencies and exposes protected hooks (`,c.jsx(n.code,{children:`getAttributes`}),`, `,c.jsx(n.code,{children:`getInputAttributes`}),`, `,c.jsx(n.code,{children:`getTextareaAttributes`}),`, `,c.jsx(n.code,{children:`getData`}),`) for subclass customization.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the attributes builder with field properties, optional lazy helper getters, and a fallback default `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Readonly<FieldAllProps>>`}),` — Field properties (plain/reactive object, `,c.jsx(n.code,{children:`Ref`}),`, or getter callback).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Optional getter callback returning the `,c.jsx(n.code,{children:`FieldTypeInclude`}),` helper.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern?: () => FieldPatternInclude | undefined`}),` — Optional getter callback returning the `,c.jsx(n.code,{children:`FieldPatternInclude`}),` helper.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputMode?: () => FieldInputModeInclude | undefined`}),` — Optional getter callback returning the `,c.jsx(n.code,{children:`FieldInputModeInclude`}),` helper.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeDefault: string = 'text'`}),` — Fallback input `,c.jsx(n.code,{children:`type`}),` used when no `,c.jsx(n.code,{children:`type`}),` helper or non-empty `,c.jsx(n.code,{children:`props.type`}),` is provided.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` — Initialized attributes builder instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h3,{id:`attribute-set-getters`,children:`Attribute Set Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get list(): Record<string, any>`}),` — Returns core validation attributes (`,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`required`}),`, `,c.jsx(n.code,{children:`multiple`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`minlength`}),`, `,c.jsx(n.code,{children:`maxlength`}),`, `,c.jsx(n.code,{children:`accept`}),`, `,c.jsx(n.code,{children:`pattern`}),`) merged with sanitized `,c.jsx(n.code,{children:`inputAttrs`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForCheck(): Record<string, any>`}),` — Returns `,c.jsx(n.code,{children:`list`}),` prepared for native HTML5 constraint validation, coercing `,c.jsx(n.code,{children:`type`}),` to `,c.jsx(n.code,{children:`'number'`}),` for `,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'number-format'`}),`, and `,c.jsx(n.code,{children:`'currency'`}),` when resolved `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`, or `,c.jsx(n.code,{children:`step`}),` is filled (`,c.jsx(n.code,{children:`isFilledOrNumber`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForCheckbox(): Record<string, any>`}),` — Returns `,c.jsx(n.code,{children:`listForInput`}),` with `,c.jsx(n.code,{children:`value: props.valueVariant`}),` appended when `,c.jsx(n.code,{children:`valueVariant`}),` is defined (preserving falsy `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, and `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForInput(): Record<string, any>`}),` — Returns the full `,c.jsx(n.code,{children:`<input>`}),` attribute set (core attributes plus `,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`capture`}),`, `,c.jsx(n.code,{children:`placeholder`}),`, `,c.jsx(n.code,{children:`readonly`}),`, `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`autofocus`}),`, `,c.jsx(n.code,{children:`tabindex`}),`, `,c.jsx(n.code,{children:`form`}),`, `,c.jsx(n.code,{children:`autocomplete`}),`, `,c.jsx(n.code,{children:`autocapitalize`}),`, `,c.jsx(n.code,{children:`inputMode`}),`, `,c.jsx(n.code,{children:`enterKeyHint`}),`, `,c.jsx(n.code,{children:`spellcheck`}),`, `,c.jsx(n.code,{children:`autocorrect`}),`) merged with sanitized `,c.jsx(n.code,{children:`inputAttrs`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForTextarea(): Record<string, any>`}),` — Returns `,c.jsx(n.code,{children:`listForInput`}),` without the `,c.jsx(n.code,{children:`type`}),` attribute, tailored for native `,c.jsx(n.code,{children:`<textarea>`}),` elements.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fieldallprops-relevant-attribute-groups`,children:`FieldAllProps (Relevant Attribute Groups)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Core & Validation`}),` — `,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`required`}),`, `,c.jsx(n.code,{children:`multiple`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`minlength`}),`, `,c.jsx(n.code,{children:`maxlength`}),`, `,c.jsx(n.code,{children:`accept`}),`, `,c.jsx(n.code,{children:`pattern`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Input & UX`}),` — `,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`capture`}),`, `,c.jsx(n.code,{children:`placeholder`}),`, `,c.jsx(n.code,{children:`readonly`}),`, `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`autofocus`}),`, `,c.jsx(n.code,{children:`tabindex`}),`, `,c.jsx(n.code,{children:`form`}),`, `,c.jsx(n.code,{children:`autocomplete`}),`, `,c.jsx(n.code,{children:`autocapitalize`}),`, `,c.jsx(n.code,{children:`inputMode`}),`, `,c.jsx(n.code,{children:`enterKeyHint`}),`, `,c.jsx(n.code,{children:`spellcheck`}),`, `,c.jsx(n.code,{children:`autocorrect`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Checkbox & Overrides`}),` — `,c.jsx(n.code,{children:`valueVariant`}),`, `,c.jsx(n.code,{children:`inputAttrs`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldAttributesInclude`}),` is registered across `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Switch`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SliderField`}),`, and `,c.jsx(n.code,{children:`InputImage`}),` via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` and shared with `,c.jsx(n.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};