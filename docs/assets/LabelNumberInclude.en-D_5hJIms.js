import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/LabelNumberInclude - Numeric Label Formatting & Capping Helper`}),`
`,c.jsx(t.h1,{id:`labelnumberinclude-class`,children:`LabelNumberInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LabelNumberInclude`}),` class extends `,c.jsx(t.code,{children:`LabelInclude`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` to convert, cap (`,c.jsx(t.code,{children:`labelMax`}),`), and optionally locale-format numeric labels while preserving full plain-text fallback for non-numeric values.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Inherits Full `,c.jsx(t.code,{children:`LabelInclude`}),` Capabilities`]}),` — retains static presence checks (`,c.jsx(t.code,{children:`is`}),`), stable `,c.jsx(t.code,{children:`id`}),`, slot rendering, extra VNode elements, lazy `,c.jsx(t.code,{children:`skeleton`}),` integration, and SSR isomorphism.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Maximum Threshold Capping`}),` — converts finite numbers and numeric strings (including `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`'0'`}),`) through `,c.jsx(t.code,{children:`toNumberByMax`}),`, capping values exceeding `,c.jsx(t.code,{children:`labelMax`}),` with a `,c.jsx(t.code,{children:`+`}),` suffix (e.g., `,c.jsx(t.code,{children:`99+`}),`, `,c.jsx(t.code,{children:`0+`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Locale-Aware Formatting with Lazy `,c.jsx(t.code,{children:`GeoRef`})]}),` — applies localized number formatting via `,c.jsx(t.code,{children:`GeoIntl`}),` when `,c.jsx(t.code,{children:`formatting`}),` is enabled, falling back to the reactive `,c.jsx(t.code,{children:`GeoRef.getLanguage()`}),` locale without querying `,c.jsx(t.code,{children:`GeoRef`}),` when formatting is disabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Non-Numeric Fallback`}),` — bypasses `,c.jsx(t.code,{children:`toNumberByMax`}),` for non-numeric labels (including non-finite values and arbitrary text), letting `,c.jsx(t.code,{children:`LabelInclude`}),` render them safely as standard escaped Vue text nodes.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Reactive `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` Support`]}),` — resolves plain objects, Vue `,c.jsx(t.code,{children:`Ref`}),`, or getter functions seamlessly via inherited `,c.jsx(t.code,{children:`LabelInclude<LabelNumberProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the numeric label helper and wires a reactive `,c.jsx(t.code,{children:`computed(() => this.getNumber())`}),` replacement ref into the parent `,c.jsx(t.code,{children:`LabelInclude`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<LabelNumberProps & SkeletonPropsInclude>`}),` — Component properties (plain object, `,c.jsx(t.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve the `,c.jsx(t.code,{children:`__label`}),` subclass.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classesExtra?: ConstrClass`}),` — Additional CSS classes applied to the label wrapper.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: LabelNumberSlots`}),` — Optional Vue slots object containing the `,c.jsx(t.code,{children:`default`}),` slot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementsExtra?: () => VNode[]`}),` — Optional callback returning extra VNode elements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Optional loading skeleton include or resolver.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`LabelNumberInclude`}),` — Initialized numeric label helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { LabelNumberInclude } from '@dxtmisha/constructor'

const label = new LabelNumberInclude(
  props,
  new DesignName('d1.badge'),
  undefined,
  slots,
  undefined,
  () => skeletonInstance
)
`})}),`
`,c.jsxs(t.h3,{id:`inherited-api-labelinclude`,children:[`Inherited API (`,c.jsx(t.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Checks whether label or slot content is present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Checks active label visibility.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Returns `,c.jsx(t.code,{children:`props.labelId`}),` or the generated fallback ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Renders the label wrapper containing the capped/formatted number or plain fallback text.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`labelnumberprops`,children:`LabelNumberProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: NumberOrString`}),` — Label text or numeric value (inherited from `,c.jsx(t.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelId?: string`}),` — Custom identifier for the label element (inherited from `,c.jsx(t.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelMax?: NumberOrString`}),` — Maximum numeric threshold above which the label renders as `,c.jsx(t.code,{children:`<labelMax>+`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`formatting?: boolean`}),` — Enables locale-aware number formatting via `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`language?: string`}),` — Explicit locale/language code for formatting (falls back to `,c.jsx(t.code,{children:`GeoRef.getLanguage().value`}),` when `,c.jsx(t.code,{children:`formatting`}),` is enabled).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`labelnumberslots`,children:`LabelNumberSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`default?(props: any): any`}),` — Default slot for custom label markup (extends `,c.jsx(t.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LabelNumberInclude`}),` is integrated into `,c.jsx(t.code,{children:`Badge`}),` to render numeric counters with overflow capping (`,c.jsx(t.code,{children:`99+`}),`) alongside icon and auto-hide logic:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { LabelNumberInclude } from '@dxtmisha/constructor'

export class CustomBadge extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    label: {
      item: LabelNumberInclude,
      canCreate: () => LabelNumberInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};