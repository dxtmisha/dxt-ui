import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/SearchList - Advanced Searchable List Management`}),`
`,c.jsx(n.h1,{id:`searchlist-class`,children:`SearchList Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`SearchList`}),` class is the primary entry point for implementing searchable lists. It coordinates between data storage, search item state, matching logic, and configuration options to provide a seamless search experience.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Coordinated Search`}),` — automatically updates the matcher and regenerates results when search values or data change.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Results`}),` — provides a `,c.jsx(n.code,{children:`to()`}),` method that returns either the full list or filtered results with optional HTML highlights.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Easy Integration`}),` — simple API for setting data, columns, and search values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Support for "Return Everything"`}),` — can be configured to show the full list with highlights on matches, or only the matching items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Optimized Performance`}),` — uses a global `,c.jsx(n.code,{children:`forEach`}),` utility for fast processing when search is inactive, bypassing cache generation for maximum efficiency.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`SearchList(list, columns, value, options)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: T[] | undefined`}),` — the initial array of data items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns?: K`}),` — the property paths to search in.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string`}),` — the initial search value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SearchOptions`}),` — search configuration.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

const mockData = [
  { id: 1, name: 'Search Engine', category: 'Web' },
  { id: 2, name: 'List Manager', category: 'Utility' }
]

const search = new SearchList(mockData, ['name', 'category'], 'engine')

// Get filtered and highlighted results
const results = search.to()
`})}),`
`,c.jsx(n.h2,{id:`data-management`,children:`Data Management`}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`to()`}),` method processes the current data list against the search query and returns an array of formatted results.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SearchFormatList<T, K>`}),` — a list of items where each searchable field is supplemented with a `,c.jsx(n.code,{children:`...Search`}),` property containing HTML highlights.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Behavior:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Search Active`}),`: If the search string length is greater than or equal to the `,c.jsx(n.code,{children:`limit`}),`, it filters the list (unless `,c.jsx(n.code,{children:`returnEverything`}),` is true) and applies highlight tags to matching text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Search Inactive`}),`: If the search is empty or too short, it returns the original list items formatted with their search properties, but without any highlights and with `,c.jsx(n.code,{children:`searchActive: false`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const results = search.to()

results.forEach(item => {
  if (item.searchActive) {
    console.log(\`Matched item found: \${item.nameSearch}\`)
  }
})
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information-getters`,children:`Information (Getters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getData(): SearchListData`}),` — Returns the internal data management instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): T[] | undefined`}),` — Returns the source data list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getColumns(): K | undefined`}),` — Returns the current search columns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): SearchListItem`}),` — Returns the search item state instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(): string`}),` — Returns the current search string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): SearchListOptions`}),` — Returns the options management instance.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setList(list: T[] | undefined): this`}),` — Sets a new data list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setColumns(columns?: K): this`}),` — Sets new search columns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValue(value?: string): this`}),` — Sets a new search value and triggers a matcher update.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: SearchOptions): this`}),` — Sets new search options.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`searchoptions`,children:`SearchOptions`}),`
`,c.jsxs(n.p,{children:[`Configuration object for the `,c.jsx(n.code,{children:`SearchList`}),` behavior:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — minimum character length to trigger search (default: `,c.jsx(n.code,{children:`2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`returnEverything?: boolean`}),` — if `,c.jsx(n.code,{children:`true`}),`, returns all items instead of filtering; non-matches will have `,c.jsx(n.code,{children:`searchActive: false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delay?: number`}),` — debouncing delay in milliseconds (used by higher-level components).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findExactMatch?: boolean`}),` — if `,c.jsx(n.code,{children:`true`}),`, uses "Exact Phrase" mode; otherwise uses "Contains All Words".`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classSearchName?: string`}),` — custom CSS class for the `,c.jsx(n.code,{children:`<span />`}),` highlight tags.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`searchformatitem`,children:`SearchFormatItem`}),`
`,c.jsxs(n.p,{children:[`The structure of an item returned by the `,c.jsx(n.code,{children:`to()`}),` method. It includes all original fields from the data item plus dynamic search-related fields:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[key]Search: string`}),` — (Dynamic) value of the corresponding column, potentially containing `,c.jsx(n.code,{children:`<span />`}),` tags for matches.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchActive?: boolean`}),` — boolean flag indicating if the item matched the current search criteria.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`searchformatlist`,children:`SearchFormatList`}),`
`,c.jsxs(n.p,{children:[`A list of formatted search items:
`,c.jsx(n.code,{children:`type SearchFormatList<T, K> = SearchFormatItem<T, K>[]`})]}),`
`,c.jsx(n.h3,{id:`searchitem`,children:`SearchItem`}),`
`,c.jsxs(n.p,{children:[`A generic object that can be searched:
`,c.jsx(n.code,{children:`type SearchItem = Record<string, any>`})]}),`
`,c.jsx(n.h3,{id:`searchlistvalue`,children:`SearchListValue`}),`
`,c.jsxs(n.p,{children:[`The input list value:
`,c.jsx(n.code,{children:`type SearchListValue<T> = T[] | undefined`})]}),`
`,c.jsxs(n.p,{children:[`Change lists and columns through `,c.jsx(n.code,{children:`setList()`}),` / `,c.jsx(n.code,{children:`setColumns()`}),`: these methods clear the text cache. `,c.jsx(n.code,{children:`setValue()`}),` and `,c.jsx(n.code,{children:`setOptions()`}),` update the matcher; `,c.jsx(n.code,{children:`to()`}),` computes results synchronously. `,c.jsx(n.code,{children:`getValue()`}),` returns an empty string for an unset value. The `,c.jsx(n.code,{children:`limit`}),` uses the length after `,c.jsx(n.code,{children:`trim()`}),`, while the matcher receives the original query. An empty query remains inactive even with `,c.jsx(n.code,{children:`limit: 0`}),`.`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`...Search`}),` fields contain prepared HTML: user text is escaped and highlighting creates the `,c.jsx(n.code,{children:`span`}),` tags. This also applies to inactive search and `,c.jsx(n.code,{children:`returnEverything`}),`. Original fields remain source data; use the prepared fields for HTML rendering. In all-words mode, the `,c.jsx(n.code,{children:`getSearchExp`}),` helper limit applies: queries longer than 128 characters use `,c.jsx(n.code,{children:`/^/`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};