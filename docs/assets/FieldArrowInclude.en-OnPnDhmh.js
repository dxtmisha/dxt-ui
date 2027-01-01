import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FieldArrowInclude - Input Arrow Controls`}),`
`,c.jsx(t.h1,{id:`fieldarrowinclude-class`,children:`FieldArrowInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FieldArrowInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` manages input arrow controls (`,c.jsx(t.code,{children:`stepper`}),` and `,c.jsx(t.code,{children:`carousel`}),`) for numeric and stepped fields. It resolves the effective arrow mode (`,c.jsx(t.code,{children:`auto`}),`, `,c.jsx(t.code,{children:`stepper`}),`, `,c.jsx(t.code,{children:`carousel`}),`, `,c.jsx(t.code,{children:`none`}),`), tracks `,c.jsx(t.code,{children:`min`}),`/`,c.jsx(t.code,{children:`max`}),` disabled states, and performs precision-safe step increments and decrements.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Mode Resolution`}),` — resolves `,c.jsx(t.code,{children:`arrow="auto"`}),` to `,c.jsx(t.code,{children:`'stepper'`}),` when `,c.jsx(t.code,{children:`FieldTypeInclude.item`}),` is `,c.jsx(t.code,{children:`'number'`}),` or `,c.jsx(t.code,{children:`'number-format'`}),`, and keeps `,c.jsx(t.code,{children:`is`}),` disabled (`,c.jsx(t.code,{children:`false`}),`) for non-numeric input types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`IEEE-754 Precision-Safe Stepping`}),` — calculates decimal precision across both the current value and step delta (including scientific notation) so decimal increments (`,c.jsx(t.code,{children:`0.1`}),`, `,c.jsx(t.code,{children:`0.01`}),`, `,c.jsx(t.code,{children:`0.05`}),`) never drift to `,c.jsx(t.code,{children:`'0.30000000000000004'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Resilient Step & Boundary Parsing`}),` — prioritizes `,c.jsx(t.code,{children:`arrowStep`}),` over `,c.jsx(t.code,{children:`step`}),` with a safe fallback to `,c.jsx(t.code,{children:`1`}),` when values are `,c.jsx(t.code,{children:`'any'`}),`, empty, non-positive, or non-finite; parses numeric and formatted string `,c.jsx(t.code,{children:`min`}),`/`,c.jsx(t.code,{children:`max`}),` boundaries while ignoring blank or invalid inputs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clamped Bounds & Direct Jumps`}),` — prevents overshooting `,c.jsx(t.code,{children:`min`}),`/`,c.jsx(t.code,{children:`max`}),` in `,c.jsx(t.code,{children:`previous()`}),`/`,c.jsx(t.code,{children:`next()`}),`, exposes `,c.jsx(t.code,{children:`disabledPrevious`}),`/`,c.jsx(t.code,{children:`disabledNext`}),` flags, and provides `,c.jsx(t.code,{children:`toMin()`}),`/`,c.jsx(t.code,{children:`toMax()`}),` helpers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism & Lazy DI`}),` — consumes `,c.jsx(t.code,{children:`FieldValueInclude`}),` and `,c.jsx(t.code,{children:`FieldTypeInclude`}),` through lazy getter callbacks with zero DOM access and full Node.js SSR compatibility.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the arrow controller with read-only field properties and lazy getter callbacks for field value and optional input type.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties containing `,c.jsx(t.code,{children:`arrow`}),`, `,c.jsx(t.code,{children:`arrowAlign`}),`, `,c.jsx(t.code,{children:`arrowStep`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`min`}),`, and `,c.jsx(t.code,{children:`max`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Getter callback returning the `,c.jsx(t.code,{children:`FieldValueInclude`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Optional getter callback returning the `,c.jsx(t.code,{children:`FieldTypeInclude`}),` instance (used when `,c.jsx(t.code,{children:`arrow === 'auto'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FieldArrowInclude`}),` — Initialized arrow controller instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  FieldArrowInclude,
  FieldTypeInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

const props = { type: 'number', arrow: 'auto', step: 0.1, min: 0, max: 10 } as const
const value = new FieldValueInclude(props)
const type = new FieldTypeInclude(props)
const arrow = new FieldArrowInclude(props, () => value, () => type)
`})}),`
`,c.jsx(t.h3,{id:`state-getters--mode-checks`,children:`State Getters & Mode Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when the resolved arrow mode is `,c.jsx(t.code,{children:`'carousel'`}),` or `,c.jsx(t.code,{children:`'stepper'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get disabledPrevious(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when the current numeric value cannot be decreased below `,c.jsx(t.code,{children:`min`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get disabledNext(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when the current numeric value cannot be increased above `,c.jsx(t.code,{children:`max`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCarousel(): boolean`}),` — Checks whether the resolved arrow mode is `,c.jsx(t.code,{children:`'carousel'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStepper(): boolean`}),` — Checks whether the resolved arrow mode is `,c.jsx(t.code,{children:`'stepper'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isPrevious(value: number): boolean`}),` — Checks whether `,c.jsx(t.code,{children:`value`}),` is strictly greater than `,c.jsx(t.code,{children:`min`}),` (or `,c.jsx(t.code,{children:`min`}),` is unset).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNext(value: number): boolean`}),` — Checks whether `,c.jsx(t.code,{children:`value`}),` is strictly less than `,c.jsx(t.code,{children:`max`}),` (or `,c.jsx(t.code,{children:`max`}),` is unset).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): FieldArrowProps['arrow'] | undefined`}),` — Resolves the effective arrow mode (`,c.jsx(t.code,{children:`'stepper'`}),` for `,c.jsx(t.code,{children:`'auto'`}),` on `,c.jsx(t.code,{children:`'number'`}),` / `,c.jsx(t.code,{children:`'number-format'`}),`, otherwise `,c.jsx(t.code,{children:`props.arrow`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`align(): FieldArrowProps['arrowAlign']`}),` — Returns the configured `,c.jsx(t.code,{children:`props.arrowAlign`}),` value (`,c.jsx(t.code,{children:`'center' | 'right' | 'left' | undefined`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`stepping--bounds-control`,children:`Stepping & Bounds Control`}),`
`,c.jsx(t.h4,{id:`previous`,children:c.jsx(t.code,{children:`previous`})}),`
`,c.jsxs(t.p,{children:[`Decreases the current numeric value by the resolved positive step (with floating-point precision normalization) or clamps to `,c.jsx(t.code,{children:`min`}),` via `,c.jsx(t.code,{children:`toMin()`}),` if the result reaches or falls below `,c.jsx(t.code,{children:`min`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`FieldArrowInclude`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.previous()
`})}),`
`,c.jsx(t.h4,{id:`next`,children:c.jsx(t.code,{children:`next`})}),`
`,c.jsxs(t.p,{children:[`Increases the current numeric value by the resolved positive step (with floating-point precision normalization) or clamps to `,c.jsx(t.code,{children:`max`}),` via `,c.jsx(t.code,{children:`toMax()`}),` if the result reaches or exceeds `,c.jsx(t.code,{children:`max`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`FieldArrowInclude`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.next()
`})}),`
`,c.jsx(t.h4,{id:`tomin`,children:c.jsx(t.code,{children:`toMin`})}),`
`,c.jsxs(t.p,{children:[`Sets the field value directly to `,c.jsx(t.code,{children:`min`}),` when `,c.jsx(t.code,{children:`min`}),` is defined and `,c.jsx(t.code,{children:`disabledPrevious`}),` is `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`FieldArrowInclude`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.toMin()
`})}),`
`,c.jsx(t.h4,{id:`tomax`,children:c.jsx(t.code,{children:`toMax`})}),`
`,c.jsxs(t.p,{children:[`Sets the field value directly to `,c.jsx(t.code,{children:`max`}),` when `,c.jsx(t.code,{children:`max`}),` is defined and `,c.jsx(t.code,{children:`disabledNext`}),` is `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`FieldArrowInclude`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.toMax()
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`fieldarrowprops`,children:`FieldArrowProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arrow?: 'auto' | 'carousel' | 'stepper' | 'none'`}),` — Arrow control display mode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arrowStep?: NumberOrString`}),` — Dedicated step size for arrow controls (takes priority over `,c.jsx(t.code,{children:`step`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arrowAlign?: 'center' | 'right' | 'left'`}),` — Horizontal alignment of arrow controls.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldstepprops`,children:`FieldStepProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step?: NumberOrString`}),` — Fallback step size used when `,c.jsx(t.code,{children:`arrowStep`}),` is omitted or invalid.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: NumberOrString`}),` — Lower numeric boundary.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: NumberOrString`}),` — Upper numeric boundary.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldArrowInclude`}),` is registered inside `,c.jsx(t.code,{children:`Input`}),` via `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed by `,c.jsx(t.code,{children:`FieldInclude`}),` to bind `,c.jsx(t.code,{children:`arrowCarousel`}),`, `,c.jsx(t.code,{children:`arrowStepper`}),`, `,c.jsx(t.code,{children:`arrowAlign`}),`, `,c.jsx(t.code,{children:`disabledPrevious`}),`, `,c.jsx(t.code,{children:`disabledNext`}),`, and arrow click actions:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldArrowInclude,
  FieldTypeInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    value: {
      item: FieldValueInclude,
      parameters: () => [this.props]
    },
    type: {
      item: FieldTypeInclude,
      parameters: () => [this.props]
    },
    arrow: {
      item: FieldArrowInclude,
      parameters: () => [
        this.props,
        () => this.i('value'),
        () => this.i('type')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};