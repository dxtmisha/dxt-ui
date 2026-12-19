import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/LabelHighlightInclude - Highlighted Label Rendering Helper`}),`
`,c.jsx(n.h1,{id:`labelhighlightinclude-class`,children:`LabelHighlightInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LabelHighlightInclude`}),` class extends `,c.jsx(n.code,{children:`LabelInclude`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` to provide case-insensitive substring matching, search metadata matching (`,c.jsx(n.code,{children:`value`}),` and `,c.jsx(n.code,{children:`search`}),`), filter visibility checks (`,c.jsx(n.code,{children:`isHighlight`}),`), and reactive highlighted label rendering.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Warning (Raw HTML & XSS):`}),` When highlighting is active, `,c.jsx(n.code,{children:`props.label`}),` is interpolated directly into raw HTML and rendered via `,c.jsx(n.code,{children:`innerHTML`}),` (through `,c.jsx(n.code,{children:`LabelInclude`}),`) without automatic escaping or sanitization. The developer must independently validate and sanitize untrusted input before passing it to prevent XSS vulnerabilities.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Inherits Full `,c.jsx(n.code,{children:`LabelInclude`}),` Capabilities`]}),` — retains static presence checks (`,c.jsx(n.code,{children:`is`}),`), stable `,c.jsx(n.code,{children:`id`}),`, slot rendering, extra elements, lazy `,c.jsx(n.code,{children:`skeleton`}),` integration, and SSR isomorphism.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trimmed Threshold Guard`}),` — normalizes `,c.jsx(n.code,{children:`props.highlight`}),` with `,c.jsx(n.code,{children:`.trim()`}),` and activates filtering/highlighting only when the trimmed query reaches `,c.jsx(n.code,{children:`highlightLengthStart`}),` (default `,c.jsx(n.code,{children:`2`}),`), preventing whitespace-only queries from hiding items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Regex Escaping`}),` — builds case-insensitive expressions via `,c.jsx(n.code,{children:`getExp(highlight, 'i')`}),`, safely escaping regex metacharacters (`,c.jsx(n.code,{children:`C++`}),`, `,c.jsx(n.code,{children:`$10`}),`, `,c.jsx(n.code,{children:`a.b`}),`, `,c.jsx(n.code,{children:`+84`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Metadata Fallback Highlighting`}),` — matches against `,c.jsx(n.code,{children:`props.label`}),`, and falls back to highlighting the entire label when `,c.jsx(n.code,{children:`props.value`}),` (including numeric `,c.jsx(n.code,{children:`0`}),`) or `,c.jsx(n.code,{children:`props.search`}),` matches the query.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Reactive `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` Support`]}),` — resolves plain objects, Vue `,c.jsx(n.code,{children:`Ref`}),`, or getter functions seamlessly via inherited generic `,c.jsx(n.code,{children:`LabelInclude<LabelHighlightProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the highlighted label helper and wires a reactive `,c.jsx(n.code,{children:`computed(() => this.getLabel())`}),` replacement ref into the parent `,c.jsx(n.code,{children:`LabelInclude`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<LabelHighlightProps & SkeletonPropsInclude>`}),` — Component properties (plain object, `,c.jsx(n.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve the `,c.jsx(n.code,{children:`__label`}),` and `,c.jsx(n.code,{children:`__highlight`}),` subclasses.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classesExtra?: ConstrClass`}),` — Additional CSS classes applied to the label wrapper.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: LabelHighlightSlots`}),` — Optional Vue slots object containing the `,c.jsx(n.code,{children:`default`}),` slot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementsExtra?: () => VNode[]`}),` — Optional callback returning extra VNode elements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Optional loading skeleton include or resolver.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`LabelHighlightInclude`}),` — Initialized highlighted label helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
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
`,c.jsx(n.h3,{id:`matching--filtering`,children:`Matching & Filtering`}),`
`,c.jsx(n.h4,{id:`ishighlight`,children:c.jsx(n.code,{children:`isHighlight`})}),`
`,c.jsxs(n.p,{children:[`Determines whether the item matches the active highlight query (or whether highlighting is inactive because the trimmed query is empty or shorter than `,c.jsx(n.code,{children:`highlightLengthStart`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if highlighting is inactive or if `,c.jsx(n.code,{children:`props.label`}),`, `,c.jsx(n.code,{children:`props.value`}),`, or `,c.jsx(n.code,{children:`props.search`}),` matches; `,c.jsx(n.code,{children:`false`}),` otherwise.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const visibleInFilter = label.isHighlight()
`})}),`
`,c.jsxs(n.h3,{id:`inherited-api-labelinclude`,children:[`Inherited API (`,c.jsx(n.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Checks whether label or slot content is present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Checks active label visibility.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Returns `,c.jsx(n.code,{children:`props.labelId`}),` or the generated fallback ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Renders the label wrapper containing either the highlighted span or plain label text.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`labelhighlightprops`,children:`LabelHighlightProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: NumberOrString`}),` — Label text or numeric value (inherited from `,c.jsx(n.code,{children:`LabelProps`}),`). Rendered directly as raw HTML via `,c.jsx(n.code,{children:`innerHTML`}),` when highlighting is active — caller must sanitize untrusted input.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelId?: string`}),` — Custom identifier for the label element (inherited from `,c.jsx(n.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlight?: string`}),` — Search query string to match and highlight.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlightLengthStart?: number`}),` — Minimum trimmed query length to activate highlighting (defaults to `,c.jsx(n.code,{children:`2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: any`}),` — Associated item value checked when `,c.jsx(n.code,{children:`label`}),` itself does not match.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Additional searchable metadata string (e.g., aliases, country codes, localized names).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`labelhighlightslots`,children:`LabelHighlightSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`default?(props: any): any`}),` — Default slot for custom label markup (extends `,c.jsx(n.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LabelHighlightInclude`}),` is integrated into `,c.jsx(n.code,{children:`ListItem`}),` (and derived `,c.jsx(n.code,{children:`NavigationItem`}),`) to combine visual match highlighting with `,c.jsx(n.code,{children:`filterMode`}),` item visibility:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};