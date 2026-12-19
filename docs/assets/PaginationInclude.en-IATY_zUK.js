import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/PaginationInclude - Client-Side List Pagination Helper`}),`
`,c.jsx(n.h1,{id:`paginationinclude-class`,children:`PaginationInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`PaginationInclude<T = unknown>`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` encapsulates reactive client-side pagination logic — computing integer row limits, total pages (`,c.jsx(n.code,{children:`max`}),`), clamped current page (`,c.jsx(n.code,{children:`page`}),`), and a memoized sliced list (`,c.jsx(n.code,{children:`list`}),`) from either `,c.jsx(n.code,{children:`props.list`}),` or a chained `,c.jsx(n.code,{children:`targetList`}),` provider.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Pipeline-Ready `,c.jsx(n.code,{children:`targetList`}),` Chaining`]}),` — accepts a static array or a reactive callback (e.g., `,c.jsx(n.code,{children:`() => sort.getList()`}),` or `,c.jsx(n.code,{children:`() => search.list`}),`), preserving empty filtered arrays (`,c.jsx(n.code,{children:`[]`}),`) instead of falling back to unfiltered `,c.jsx(n.code,{children:`props.list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Memoized Slice Reference Stability`}),` — caches the paginated slice inside a Vue `,c.jsx(n.code,{children:`computed`}),` (`,c.jsx(n.code,{children:`listComputed`}),`), preventing redundant `,c.jsx(n.code,{children:`.slice()`}),` allocations and ensuring stable array references across repeated reads when inputs do not change.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Integer Boundary Clamping`}),` — parses string or numeric `,c.jsx(n.code,{children:`page`}),` and `,c.jsx(n.code,{children:`rows`}),` with `,c.jsx(n.code,{children:`toNumberPositive`}),` and floors fractional values via `,c.jsx(n.code,{children:`Math.floor`}),`, clamping `,c.jsx(n.code,{children:`page`}),` to `,c.jsx(n.code,{children:`[1, max]`}),` and disabling slicing cleanly when `,c.jsx(n.code,{children:`rows`}),` is `,c.jsx(n.code,{children:`0`}),`, negative, `,c.jsx(n.code,{children:`NaN`}),`, or `,c.jsx(n.code,{children:`Infinity`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Flexible `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` Props`]}),` — accepts plain/reactive objects, Vue `,c.jsx(n.code,{children:`Ref`}),`, or getter functions without breaking existing callers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Mutation & SSR Isomorphism`}),` — never mutates the caller's source array and executes deterministically in server-side rendering without browser globals.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes reactive pagination state bound to `,c.jsx(n.code,{children:`props`}),` and an optional `,c.jsx(n.code,{children:`targetList`}),` override.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Readonly<PaginationPropsInclude<T>>>`}),` — Pagination properties (plain/reactive object, `,c.jsx(n.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetList?: T[] | (() => T[] | undefined)`}),` — Optional overriding list array or reactive getter (e.g., filtered/sorted output).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`PaginationInclude<T>`}),` — Initialized pagination helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PaginationInclude } from '@dxtmisha/constructor'

const pagination = new PaginationInclude(
  props,
  () => sort.getList()
)
`})}),`
`,c.jsx(n.h3,{id:`reactive-getters`,children:`Reactive Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get list(): T[]`}),` — Returns the memoized paginated slice for the current `,c.jsx(n.code,{children:`page`}),` and `,c.jsx(n.code,{children:`rows`}),`, or the full source list when `,c.jsx(n.code,{children:`rows === 0`}),` or `,c.jsx(n.code,{children:`sourceList.length <= rows`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get max(): number`}),` — Returns the total number of available pages (`,c.jsx(n.code,{children:`Math.ceil(sourceList.length / rows)`}),` when `,c.jsx(n.code,{children:`rows > 0`}),` and list is non-empty; otherwise `,c.jsx(n.code,{children:`1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get page(): number`}),` — Returns the current integer page number clamped between `,c.jsx(n.code,{children:`1`}),` and `,c.jsx(n.code,{children:`max`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get rows(): number`}),` — Returns the integer number of rows per page, or `,c.jsx(n.code,{children:`0`}),` when pagination is disabled.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`paginationpropsinclude`,children:`PaginationPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[]`}),` — Input items array used when `,c.jsx(n.code,{children:`targetList`}),` is omitted or returns `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`page?: number | string`}),` — Requested 1-based page number (defaults to `,c.jsx(n.code,{children:`1`}),`, floored and clamped to `,c.jsx(n.code,{children:`[1, max]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rows?: number | string`}),` — Requested number of items per page (`,c.jsx(n.code,{children:`0`}),` or non-positive values display the full list).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PaginationInclude`}),` is chained at the end of the reactive data pipeline in `,c.jsx(n.code,{children:`Table`}),` (`,c.jsx(n.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, isFilled } from '@dxtmisha/functional'
import { PaginationInclude, type TableRowItem } from '@dxtmisha/constructor'

export class CustomTable extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    pagination: {
      item: PaginationInclude,
      canCreate: () => isFilled(this.props.list),
      parameters: () => [
        this.props,
        () => this.i('sort').getList()
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};