import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/SortInclude - Reactive Multi-Column List Sorting Helper`}),`
`,c.jsx(n.h1,{id:`sortinclude-class`,children:`SortInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`SortInclude<T = unknown>`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` wraps `,c.jsx(n.code,{children:`sortList`}),` from `,c.jsx(n.code,{children:`@dxtmisha/functional`}),` inside Vue `,c.jsx(n.code,{children:`computed`}),` properties to provide reactive single- and multi-column sorting with prefix notation (`,c.jsx(n.code,{children:`-column`}),` / `,c.jsx(n.code,{children:`+column`}),`), object direction maps, nested property paths, custom comparators, and priority constructor overrides.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Multi-Column Specifications`}),` — supports a single column key (`,c.jsx(n.code,{children:`'age'`}),`), prefix notation (`,c.jsx(n.code,{children:`'-age'`}),`, `,c.jsx(n.code,{children:`'+name'`}),`), arrays or `,c.jsx(n.code,{children:`readonly`}),` tuples (`,c.jsx(n.code,{children:`['-category', '+name'] as const`}),`), and direction maps (`,c.jsx(n.code,{children:`{ category: 'asc', age: 'desc' }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Priority Constructor Overrides`}),` — constructor `,c.jsx(n.code,{children:`sort`}),` and `,c.jsx(n.code,{children:`sortDir`}),` parameters (plain values, `,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),`, or getter callbacks) take priority over `,c.jsx(n.code,{children:`props.sort`}),` and `,c.jsx(n.code,{children:`props.sortDir`}),`, while an explicit empty string `,c.jsx(n.code,{children:`''`}),` clears active sorting without snapping back to `,c.jsx(n.code,{children:`props.sort`}),` (enabling 3-state `,c.jsx(n.code,{children:`asc -> desc -> none`}),` cycles).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Pipeline-Ready `,c.jsx(n.code,{children:`targetList`}),` Chaining`]}),` — accepts a static array, reactive `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),`, or getter callback (e.g., `,c.jsx(n.code,{children:`() => search.list`}),`), preserving empty filtered arrays (`,c.jsx(n.code,{children:`[]`}),`) instead of falling back to unfiltered `,c.jsx(n.code,{children:`props.list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Memoized Reference Stability & Non-Mutation`}),` — caches both normalized `,c.jsx(n.code,{children:`columns`}),` and `,c.jsx(n.code,{children:`sortedList`}),` in Vue `,c.jsx(n.code,{children:`computed`}),` properties; never mutates the caller's source array.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Natural & SSR-Safe Sorting`}),` — delegates comparison to `,c.jsx(n.code,{children:`sortList`}),` (`,c.jsx(n.code,{children:`Intl.Collator`}),` natural sorting, numeric/boolean/Date handling, nullish-last ordering, and prototype-pollution path protection) with deterministic SSR execution and zero browser globals.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly columns: ComputedRef<SortColumnItem[]>`}),` — Normalized list of active `,c.jsx(n.code,{children:`{ column, dir }`}),` sorting specifications.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly sortedList: ComputedRef<T[]>`}),` — Cached sorted (or shallow-copied original) list of items.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes reactive sorting state over `,c.jsx(n.code,{children:`targetList`}),` (or `,c.jsx(n.code,{children:`props.list`}),`), resolving active columns and direction from priority constructor arguments or component `,c.jsx(n.code,{children:`props`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<SortPropsInclude<T>>`}),` — Component sort properties (`,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`sort`}),`, `,c.jsx(n.code,{children:`sortDir`}),`, `,c.jsx(n.code,{children:`sortFunction`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetList?: SortIncludeList<T>`}),` — Optional overriding list array, reactive `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),`, or getter callback returning the source list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort?: SortIncludeSort`}),` — Optional priority target column(s), reactive `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),`, or getter callback overriding `,c.jsx(n.code,{children:`props.sort`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortDir?: SortIncludeSortDir`}),` — Optional priority sort direction (`,c.jsx(n.code,{children:`'asc' | 'desc'`}),`), reactive `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),`, or getter callback overriding `,c.jsx(n.code,{children:`props.sortDir`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SortInclude<T>`}),` — Initialized sorting helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { SortInclude } from '@dxtmisha/constructor'

const activeColumn = ref<string | undefined>('age')
const activeDir = ref<'asc' | 'desc' | undefined>('desc')

const sort = new SortInclude(
  props,
  () => search.list,
  activeColumn,
  activeDir
)
`})}),`
`,c.jsx(n.h3,{id:`reactive-state--getters`,children:`Reactive State & Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get column(): string | undefined`}),` — Returns the primary active sort column key (`,c.jsx(n.code,{children:`columns.value[0]?.column`}),`), or `,c.jsx(n.code,{children:`undefined`}),` when sorting is inactive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get dir(): SortDir`}),` — Returns the primary active sort direction (`,c.jsx(n.code,{children:`'asc'`}),` or `,c.jsx(n.code,{children:`'desc'`}),`), defaulting to `,c.jsx(n.code,{children:`'asc'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSort(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when at least one valid sort column specification is active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): T[]`}),` — Returns the memoized `,c.jsx(n.code,{children:`sortedList.value`}),` array (sorted when active, or a non-mutated copy of the source list).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`sortcolumn`,children:`SortColumn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | readonly string[] | Record<string, SortDir>`}),` — Single column key (with optional `,c.jsx(n.code,{children:`-`}),`/`,c.jsx(n.code,{children:`+`}),` prefix), list/tuple of column keys, or object map of column keys to directions.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortincludelist`,children:`SortIncludeList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly T[] | Readonly<Ref<readonly T[] | undefined>> | (() => readonly T[] | Readonly<Ref<readonly T[] | undefined>> | undefined)`}),` — Source list accepted by the `,c.jsx(n.code,{children:`targetList`}),` constructor parameter.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortincludesort`,children:`SortIncludeSort`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`SortColumn | Readonly<Ref<SortColumn | undefined>> | (() => SortColumn | Readonly<Ref<SortColumn | undefined>> | undefined)`}),` — Priority column specification accepted by the `,c.jsx(n.code,{children:`sort`}),` constructor parameter.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortincludesortdir`,children:`SortIncludeSortDir`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`SortDir | Readonly<Ref<SortDir | undefined>> | (() => SortDir | Readonly<Ref<SortDir | undefined>> | undefined)`}),` — Priority sort direction accepted by the `,c.jsx(n.code,{children:`sortDir`}),` constructor parameter.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortpropsinclude`,children:`SortPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[]`}),` — Input array of items used when `,c.jsx(n.code,{children:`targetList`}),` is omitted or resolves to `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort?: SortColumn`}),` — Column(s) or property path(s) to sort by.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortDir?: SortDir`}),` — Default sorting direction (`,c.jsx(n.code,{children:`'asc'`}),` or `,c.jsx(n.code,{children:`'desc'`}),`) applied to columns without an explicit `,c.jsx(n.code,{children:`-`}),`/`,c.jsx(n.code,{children:`+`}),` prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortFunction?: SortFunction<T>`}),` — Optional custom comparator `,c.jsx(n.code,{children:`(a, b, column?, dir?) => number`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`SortInclude`}),` serves as the base sorting engine in `,c.jsx(n.code,{children:`Table`}),` (extended by `,c.jsx(n.code,{children:`TableSort`}),`) and sits in the middle of the reactive data pipeline (`,c.jsx(n.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { SortInclude, type SortPropsInclude, type SortColumn } from '@dxtmisha/constructor'
import type { SortColumnItem, SortDir } from '@dxtmisha/functional'

export class CustomTableSort<T = unknown> extends SortInclude<T> {
  readonly sortColumn = ref<SortColumn | undefined>()
  readonly sortDirection = ref<SortDir | undefined>()

  constructor(
    props: Readonly<SortPropsInclude<T>>,
    targetList?: () => readonly T[] | undefined
  ) {
    super(
      props,
      targetList,
      () => this.sortColumn.value,
      () => this.sortDirection.value
    )
  }

  readonly onSort = (item: SortColumnItem): void => {
    this.sortColumn.value = item.column ?? ''
    this.sortDirection.value = item.dir
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};