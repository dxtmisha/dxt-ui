import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FieldChangeInclude - Field Change State Tracker`}),`
`,c.jsx(n.h1,{id:`fieldchangeinclude-class`,children:`FieldChangeInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldChangeInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` tracks whether a field has been modified by user interaction or initialized with a non-empty value. It is used by `,c.jsx(n.code,{children:`FieldValidationInclude`}),` and `,c.jsx(n.code,{children:`FieldEventInclude`}),` to control when validation messages become visible so pristine fields do not display `,c.jsx(n.code,{children:`required`}),` errors prematurely.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Initial State Detection`}),` — evaluates `,c.jsx(n.code,{children:`props?.value`}),` and `,c.jsx(n.code,{children:`props?.modelValue`}),` via `,c.jsx(n.code,{children:`isFilledOrNumber`}),`, marking pre-filled values (including `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`'0'`}),`, `,c.jsx(n.code,{children:`true`}),`, and non-empty arrays/objects) as changed (`,c.jsx(n.code,{children:`true`}),`) while keeping empty collections (`,c.jsx(n.code,{children:`[]`}),`, `,c.jsx(n.code,{children:`{}`}),`), whitespace strings, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, and `,c.jsx(n.code,{children:`NaN`}),` pristine (`,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Reactive Vue State (`,c.jsx(n.code,{children:`item`}),`)`]}),` — stores the flag in a Vue `,c.jsx(n.code,{children:`Ref<boolean>`}),` so `,c.jsx(n.code,{children:`FieldValidationInclude`}),` and template bindings react automatically to state transitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Idempotent Marking (`,c.jsx(n.code,{children:`to()`}),`)`]}),` — marks the field as changed only if it is not already `,c.jsx(n.code,{children:`true`}),`, preventing redundant reactive writes during repeated blur or input events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Optional Read-Only Props`}),` — accepts `,c.jsx(n.code,{children:`props?: Readonly<FieldAllProps>`}),` safely without mutating caller inputs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — relies strictly on Vue reactivity and `,c.jsx(n.code,{children:`isFilledOrNumber`}),` with zero browser DOM dependencies.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the change state tracker, setting `,c.jsx(n.code,{children:`item.value`}),` to `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`props?.value`}),` or `,c.jsx(n.code,{children:`props?.modelValue`}),` is filled according to `,c.jsx(n.code,{children:`isFilledOrNumber`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: Readonly<FieldAllProps>`}),` — Optional read-only field properties inspected for initial `,c.jsx(n.code,{children:`value`}),` or `,c.jsx(n.code,{children:`modelValue`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldChangeInclude`}),` — Initialized change state tracker instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldChangeInclude } from '@dxtmisha/constructor'

const pristine = new FieldChangeInclude({ modelValue: [] })
pristine.is() // false

const prefilled = new FieldChangeInclude({ modelValue: 0 })
prefilled.is() // true
`})}),`
`,c.jsx(n.h3,{id:`state-control`,children:`State Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if the field is marked as changed, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(change: boolean): void`}),` — Explicitly updates `,c.jsx(n.code,{children:`item.value`}),` to the given boolean state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(): void`}),` — Marks the field as changed (`,c.jsx(n.code,{children:`true`}),`) if `,c.jsx(n.code,{children:`item.value`}),` is currently `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: Ref<boolean>`}),` — Reactive Vue ref storing the current change state.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldChangeInclude`}),` is registered across field orchestrators (`,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`SliderField`}),`) via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` and shared with `,c.jsx(n.code,{children:`FieldEventInclude`}),` and `,c.jsx(n.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};