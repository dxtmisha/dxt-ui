import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FieldArrowInclude - Input Arrow Controls`}),`
`,c.jsx(n.h1,{id:`fieldarrowinclude-class`,children:`FieldArrowInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FieldArrowInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` manages input arrow controls (`,c.jsx(n.code,{children:`stepper`}),` and `,c.jsx(n.code,{children:`carousel`}),`) for numeric and stepped fields. It resolves the effective arrow mode (`,c.jsx(n.code,{children:`auto`}),`, `,c.jsx(n.code,{children:`stepper`}),`, `,c.jsx(n.code,{children:`carousel`}),`, `,c.jsx(n.code,{children:`none`}),`), tracks `,c.jsx(n.code,{children:`min`}),`/`,c.jsx(n.code,{children:`max`}),` disabled states, and performs precision-safe step increments and decrements.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Mode Resolution`}),` — resolves `,c.jsx(n.code,{children:`arrow="auto"`}),` to `,c.jsx(n.code,{children:`'stepper'`}),` when `,c.jsx(n.code,{children:`FieldTypeInclude.item`}),` is `,c.jsx(n.code,{children:`'number'`}),` or `,c.jsx(n.code,{children:`'number-format'`}),`, and keeps `,c.jsx(n.code,{children:`is`}),` disabled (`,c.jsx(n.code,{children:`false`}),`) for non-numeric input types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`IEEE-754 Precision-Safe Stepping`}),` — calculates decimal precision across both the current value and step delta (including scientific notation) so decimal increments (`,c.jsx(n.code,{children:`0.1`}),`, `,c.jsx(n.code,{children:`0.01`}),`, `,c.jsx(n.code,{children:`0.05`}),`) never drift to `,c.jsx(n.code,{children:`'0.30000000000000004'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Resilient Step & Boundary Parsing`}),` — prioritizes `,c.jsx(n.code,{children:`arrowStep`}),` over `,c.jsx(n.code,{children:`step`}),` with a safe fallback to `,c.jsx(n.code,{children:`1`}),` when values are `,c.jsx(n.code,{children:`'any'`}),`, empty, non-positive, or non-finite; parses numeric and formatted string `,c.jsx(n.code,{children:`min`}),`/`,c.jsx(n.code,{children:`max`}),` boundaries while ignoring blank or invalid inputs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clamped Bounds & Direct Jumps`}),` — prevents overshooting `,c.jsx(n.code,{children:`min`}),`/`,c.jsx(n.code,{children:`max`}),` in `,c.jsx(n.code,{children:`previous()`}),`/`,c.jsx(n.code,{children:`next()`}),`, exposes `,c.jsx(n.code,{children:`disabledPrevious`}),`/`,c.jsx(n.code,{children:`disabledNext`}),` flags, and provides `,c.jsx(n.code,{children:`toMin()`}),`/`,c.jsx(n.code,{children:`toMax()`}),` helpers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism & Lazy DI`}),` — consumes `,c.jsx(n.code,{children:`FieldValueInclude`}),` and `,c.jsx(n.code,{children:`FieldTypeInclude`}),` through lazy getter callbacks with zero DOM access and full Node.js SSR compatibility.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the arrow controller with read-only field properties and lazy getter callbacks for field value and optional input type.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Field properties containing `,c.jsx(n.code,{children:`arrow`}),`, `,c.jsx(n.code,{children:`arrowAlign`}),`, `,c.jsx(n.code,{children:`arrowStep`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`min`}),`, and `,c.jsx(n.code,{children:`max`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Getter callback returning the `,c.jsx(n.code,{children:`FieldValueInclude`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Optional getter callback returning the `,c.jsx(n.code,{children:`FieldTypeInclude`}),` instance (used when `,c.jsx(n.code,{children:`arrow === 'auto'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FieldArrowInclude`}),` — Initialized arrow controller instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  FieldArrowInclude,
  FieldTypeInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

const props = { type: 'number', arrow: 'auto', step: 0.1, min: 0, max: 10 } as const
const value = new FieldValueInclude(props)
const type = new FieldTypeInclude(props)
const arrow = new FieldArrowInclude(props, () => value, () => type)
`})}),`
`,c.jsx(n.h3,{id:`state-getters--mode-checks`,children:`State Getters & Mode Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when the resolved arrow mode is `,c.jsx(n.code,{children:`'carousel'`}),` or `,c.jsx(n.code,{children:`'stepper'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get disabledPrevious(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when the current numeric value cannot be decreased below `,c.jsx(n.code,{children:`min`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get disabledNext(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when the current numeric value cannot be increased above `,c.jsx(n.code,{children:`max`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCarousel(): boolean`}),` — Checks whether the resolved arrow mode is `,c.jsx(n.code,{children:`'carousel'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStepper(): boolean`}),` — Checks whether the resolved arrow mode is `,c.jsx(n.code,{children:`'stepper'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isPrevious(value: number): boolean`}),` — Checks whether `,c.jsx(n.code,{children:`value`}),` is strictly greater than `,c.jsx(n.code,{children:`min`}),` (or `,c.jsx(n.code,{children:`min`}),` is unset).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNext(value: number): boolean`}),` — Checks whether `,c.jsx(n.code,{children:`value`}),` is strictly less than `,c.jsx(n.code,{children:`max`}),` (or `,c.jsx(n.code,{children:`max`}),` is unset).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): FieldArrowProps['arrow'] | undefined`}),` — Resolves the effective arrow mode (`,c.jsx(n.code,{children:`'stepper'`}),` for `,c.jsx(n.code,{children:`'auto'`}),` on `,c.jsx(n.code,{children:`'number'`}),` / `,c.jsx(n.code,{children:`'number-format'`}),`, otherwise `,c.jsx(n.code,{children:`props.arrow`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`align(): FieldArrowProps['arrowAlign']`}),` — Returns the configured `,c.jsx(n.code,{children:`props.arrowAlign`}),` value (`,c.jsx(n.code,{children:`'center' | 'right' | 'left' | undefined`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`stepping--bounds-control`,children:`Stepping & Bounds Control`}),`
`,c.jsx(n.h4,{id:`previous`,children:c.jsx(n.code,{children:`previous`})}),`
`,c.jsxs(n.p,{children:[`Decreases the current numeric value by the resolved positive step (with floating-point precision normalization) or clamps to `,c.jsx(n.code,{children:`min`}),` via `,c.jsx(n.code,{children:`toMin()`}),` if the result reaches or falls below `,c.jsx(n.code,{children:`min`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`FieldArrowInclude`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.previous()
`})}),`
`,c.jsx(n.h4,{id:`next`,children:c.jsx(n.code,{children:`next`})}),`
`,c.jsxs(n.p,{children:[`Increases the current numeric value by the resolved positive step (with floating-point precision normalization) or clamps to `,c.jsx(n.code,{children:`max`}),` via `,c.jsx(n.code,{children:`toMax()`}),` if the result reaches or exceeds `,c.jsx(n.code,{children:`max`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`FieldArrowInclude`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.next()
`})}),`
`,c.jsx(n.h4,{id:`tomin`,children:c.jsx(n.code,{children:`toMin`})}),`
`,c.jsxs(n.p,{children:[`Sets the field value directly to `,c.jsx(n.code,{children:`min`}),` when `,c.jsx(n.code,{children:`min`}),` is defined and `,c.jsx(n.code,{children:`disabledPrevious`}),` is `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`FieldArrowInclude`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.toMin()
`})}),`
`,c.jsx(n.h4,{id:`tomax`,children:c.jsx(n.code,{children:`toMax`})}),`
`,c.jsxs(n.p,{children:[`Sets the field value directly to `,c.jsx(n.code,{children:`max`}),` when `,c.jsx(n.code,{children:`max`}),` is defined and `,c.jsx(n.code,{children:`disabledNext`}),` is `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`FieldArrowInclude`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.toMax()
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`fieldarrowprops`,children:`FieldArrowProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrow?: 'auto' | 'carousel' | 'stepper' | 'none'`}),` — Arrow control display mode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrowStep?: NumberOrString`}),` — Dedicated step size for arrow controls (takes priority over `,c.jsx(n.code,{children:`step`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrowAlign?: 'center' | 'right' | 'left'`}),` — Horizontal alignment of arrow controls.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldstepprops`,children:`FieldStepProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step?: NumberOrString`}),` — Fallback step size used when `,c.jsx(n.code,{children:`arrowStep`}),` is omitted or invalid.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: NumberOrString`}),` — Lower numeric boundary.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: NumberOrString`}),` — Upper numeric boundary.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldArrowInclude`}),` is registered inside `,c.jsx(n.code,{children:`Input`}),` via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` and consumed by `,c.jsx(n.code,{children:`FieldInclude`}),` to bind `,c.jsx(n.code,{children:`arrowCarousel`}),`, `,c.jsx(n.code,{children:`arrowStepper`}),`, `,c.jsx(n.code,{children:`arrowAlign`}),`, `,c.jsx(n.code,{children:`disabledPrevious`}),`, `,c.jsx(n.code,{children:`disabledNext`}),`, and arrow click actions:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};