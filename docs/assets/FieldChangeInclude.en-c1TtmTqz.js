import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldChangeInclude - Field Change State Tracker`}),`
`,c.jsx(t.h1,{id:`fieldchangeinclude-class`,children:`FieldChangeInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldChangeInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` tracks whether a field has been modified by user interaction or initialized with a non-empty value. It is used by `,c.jsx(t.code,{children:`FieldValidationInclude`}),` and `,c.jsx(t.code,{children:`FieldEventInclude`}),` to control when validation messages become visible so pristine fields do not display `,c.jsx(t.code,{children:`required`}),` errors prematurely.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Initial State Detection`}),` — evaluates `,c.jsx(t.code,{children:`props?.value`}),` and `,c.jsx(t.code,{children:`props?.modelValue`}),` via `,c.jsx(t.code,{children:`isFilledOrNumber`}),`, marking pre-filled values (including `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`'0'`}),`, `,c.jsx(t.code,{children:`true`}),`, and non-empty arrays/objects) as changed (`,c.jsx(t.code,{children:`true`}),`) while keeping empty collections (`,c.jsx(t.code,{children:`[]`}),`, `,c.jsx(t.code,{children:`{}`}),`), whitespace strings, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, and `,c.jsx(t.code,{children:`NaN`}),` pristine (`,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Reactive Vue State (`,c.jsx(t.code,{children:`item`}),`)`]}),` — stores the flag in a Vue `,c.jsx(t.code,{children:`Ref<boolean>`}),` so `,c.jsx(t.code,{children:`FieldValidationInclude`}),` and template bindings react automatically to state transitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Idempotent Marking (`,c.jsx(t.code,{children:`to()`}),`)`]}),` — marks the field as changed only if it is not already `,c.jsx(t.code,{children:`true`}),`, preventing redundant reactive writes during repeated blur or input events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Optional Read-Only Props`}),` — accepts `,c.jsx(t.code,{children:`props?: Readonly<FieldAllProps>`}),` safely without mutating caller inputs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — relies strictly on Vue reactivity and `,c.jsx(t.code,{children:`isFilledOrNumber`}),` with zero browser DOM dependencies.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the change state tracker, setting `,c.jsx(t.code,{children:`item.value`}),` to `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`props?.value`}),` or `,c.jsx(t.code,{children:`props?.modelValue`}),` is filled according to `,c.jsx(t.code,{children:`isFilledOrNumber`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: Readonly<FieldAllProps>`}),` — Optional read-only field properties inspected for initial `,c.jsx(t.code,{children:`value`}),` or `,c.jsx(t.code,{children:`modelValue`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldChangeInclude`}),` — Initialized change state tracker instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldChangeInclude } from '@dxtmisha/constructor'

const pristine = new FieldChangeInclude({ modelValue: [] })
pristine.is() // false

const prefilled = new FieldChangeInclude({ modelValue: 0 })
prefilled.is() // true
`})}),`
`,c.jsx(t.h3,{id:`state-control`,children:`State Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if the field is marked as changed, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(change: boolean): void`}),` — Explicitly updates `,c.jsx(t.code,{children:`item.value`}),` to the given boolean state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(): void`}),` — Marks the field as changed (`,c.jsx(t.code,{children:`true`}),`) if `,c.jsx(t.code,{children:`item.value`}),` is currently `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: Ref<boolean>`}),` — Reactive Vue ref storing the current change state.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldChangeInclude`}),` is registered across field orchestrators (`,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`SliderField`}),`) via `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` and shared with `,c.jsx(t.code,{children:`FieldEventInclude`}),` and `,c.jsx(t.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldChangeInclude,
  FieldEventInclude,
  FieldValidationInclude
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
        this.emits
      ]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [
        this.props,
        () => this.i('attributes'),
        () => this.i('value'),
        () => this.i('change')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};