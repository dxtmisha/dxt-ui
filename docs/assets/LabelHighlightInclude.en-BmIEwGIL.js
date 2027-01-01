import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/LabelHighlightInclude - Highlighted Label Rendering Helper`}),`
`,c.jsx(t.h1,{id:`labelhighlightinclude-class`,children:`LabelHighlightInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LabelHighlightInclude`}),` class extends `,c.jsx(t.code,{children:`LabelInclude`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` to provide case-insensitive substring matching, search metadata matching (`,c.jsx(t.code,{children:`value`}),` and `,c.jsx(t.code,{children:`search`}),`), filter visibility checks (`,c.jsx(t.code,{children:`isHighlight`}),`), and reactive highlighted label rendering.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Warning (Raw HTML & XSS):`}),` When highlighting is active, `,c.jsx(t.code,{children:`props.label`}),` is interpolated directly into raw HTML and rendered via `,c.jsx(t.code,{children:`innerHTML`}),` (through `,c.jsx(t.code,{children:`LabelInclude`}),`) without automatic escaping or sanitization. The developer must independently validate and sanitize untrusted input before passing it to prevent XSS vulnerabilities.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Inherits Full `,c.jsx(t.code,{children:`LabelInclude`}),` Capabilities`]}),` — retains static presence checks (`,c.jsx(t.code,{children:`is`}),`), stable `,c.jsx(t.code,{children:`id`}),`, slot rendering, extra elements, lazy `,c.jsx(t.code,{children:`skeleton`}),` integration, and SSR isomorphism.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trimmed Threshold Guard`}),` — normalizes `,c.jsx(t.code,{children:`props.highlight`}),` with `,c.jsx(t.code,{children:`.trim()`}),` and activates filtering/highlighting only when the trimmed query reaches `,c.jsx(t.code,{children:`highlightLengthStart`}),` (default `,c.jsx(t.code,{children:`2`}),`), preventing whitespace-only queries from hiding items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Regex Escaping`}),` — builds case-insensitive expressions via `,c.jsx(t.code,{children:`getExp(highlight, 'i')`}),`, safely escaping regex metacharacters (`,c.jsx(t.code,{children:`C++`}),`, `,c.jsx(t.code,{children:`$10`}),`, `,c.jsx(t.code,{children:`a.b`}),`, `,c.jsx(t.code,{children:`+84`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Metadata Fallback Highlighting`}),` — matches against `,c.jsx(t.code,{children:`props.label`}),`, and falls back to highlighting the entire label when `,c.jsx(t.code,{children:`props.value`}),` (including numeric `,c.jsx(t.code,{children:`0`}),`) or `,c.jsx(t.code,{children:`props.search`}),` matches the query.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Reactive `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` Support`]}),` — resolves plain objects, Vue `,c.jsx(t.code,{children:`Ref`}),`, or getter functions seamlessly via inherited generic `,c.jsx(t.code,{children:`LabelInclude<LabelHighlightProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the highlighted label helper and wires a reactive `,c.jsx(t.code,{children:`computed(() => this.getLabel())`}),` replacement ref into the parent `,c.jsx(t.code,{children:`LabelInclude`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<LabelHighlightProps & SkeletonPropsInclude>`}),` — Component properties (plain object, `,c.jsx(t.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve the `,c.jsx(t.code,{children:`__label`}),` and `,c.jsx(t.code,{children:`__highlight`}),` subclasses.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classesExtra?: ConstrClass`}),` — Additional CSS classes applied to the label wrapper.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: LabelHighlightSlots`}),` — Optional Vue slots object containing the `,c.jsx(t.code,{children:`default`}),` slot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementsExtra?: () => VNode[]`}),` — Optional callback returning extra VNode elements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Optional loading skeleton include or resolver.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`LabelHighlightInclude`}),` — Initialized highlighted label helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { LabelHighlightInclude } from '@dxtmisha/constructor'

const label = new LabelHighlightInclude(
  props,
  new DesignName('d1.listItem'),
  undefined,
  slots,
  undefined,
  () => skeletonInstance
)
`})}),`
`,c.jsx(t.h3,{id:`matching--filtering`,children:`Matching & Filtering`}),`
`,c.jsx(t.h4,{id:`ishighlight`,children:c.jsx(t.code,{children:`isHighlight`})}),`
`,c.jsxs(t.p,{children:[`Determines whether the item matches the active highlight query (or whether highlighting is inactive because the trimmed query is empty or shorter than `,c.jsx(t.code,{children:`highlightLengthStart`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if highlighting is inactive or if `,c.jsx(t.code,{children:`props.label`}),`, `,c.jsx(t.code,{children:`props.value`}),`, or `,c.jsx(t.code,{children:`props.search`}),` matches; `,c.jsx(t.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const visibleInFilter = label.isHighlight()
`})}),`
`,c.jsxs(t.h3,{id:`inherited-api-labelinclude`,children:[`Inherited API (`,c.jsx(t.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Checks whether label or slot content is present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Checks active label visibility.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Returns `,c.jsx(t.code,{children:`props.labelId`}),` or the generated fallback ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Renders the label wrapper containing either the highlighted span or plain label text.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`labelhighlightprops`,children:`LabelHighlightProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: NumberOrString`}),` — Label text or numeric value (inherited from `,c.jsx(t.code,{children:`LabelProps`}),`). Rendered directly as raw HTML via `,c.jsx(t.code,{children:`innerHTML`}),` when highlighting is active — caller must sanitize untrusted input.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelId?: string`}),` — Custom identifier for the label element (inherited from `,c.jsx(t.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlight?: string`}),` — Search query string to match and highlight.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlightLengthStart?: number`}),` — Minimum trimmed query length to activate highlighting (defaults to `,c.jsx(t.code,{children:`2`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: any`}),` — Associated item value checked when `,c.jsx(t.code,{children:`label`}),` itself does not match.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Additional searchable metadata string (e.g., aliases, country codes, localized names).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`labelhighlightslots`,children:`LabelHighlightSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`default?(props: any): any`}),` — Default slot for custom label markup (extends `,c.jsx(t.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LabelHighlightInclude`}),` is integrated into `,c.jsx(t.code,{children:`ListItem`}),` (and derived `,c.jsx(t.code,{children:`NavigationItem`}),`) to combine visual match highlighting with `,c.jsx(t.code,{children:`filterMode`}),` item visibility:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { LabelHighlightInclude } from '@dxtmisha/constructor'

export class CustomListItem extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    label: {
      item: LabelHighlightInclude,
      canCreate: () => LabelHighlightInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        () => this.callInstance('skeleton', item => item)
      ]
    }
  }

  isRender(): boolean {
    if (!this.props.filterMode) {
      return true
    }

    return this.callInstance('label', item => item.isHighlight(), true)
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};