import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/ListDataRef - Data List Management`}),`
`,c.jsx(n.h1,{id:`listdataref-class`,children:`ListDataRef Class`}),`
`,c.jsx(n.p,{children:`Reactive list model for normalization, nested groups, selection, focus and search matching. It exposes computed top-level and flattened views without rendering UI or mutating the selected input.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Normalization`}),` — accepts arrays of labels, object arrays and records.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nested groups`}),` — `,c.jsx(n.code,{children:`group`}),` and `,c.jsx(n.code,{children:`menu`}),` recurse through cached sublists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reactive state`}),` — refs control selection, focus, search and limits.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( list: RefOrNormal<ListListInput | undefined>, focus?: RefType<ListSelectedItem | undefined>, highlight?: RefType<string | undefined>, highlightLengthStart?: RefType<number | undefined>, filterMode?: RefType<boolean | undefined>, selected?: RefType<ListSelectedList | undefined>, keyValue?: RefType<string | undefined>, keyLabel?: RefType<string | undefined>, lite?: RefType<number | undefined>, min: RefOrNormal<number | string | undefined> = 0, max: RefOrNormal<number | string | undefined> = 9_999_999, parent?: string )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: RefOrNormal<ListListInput | undefined>`}),` — Input list or record, optionally reactive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus?: RefType<ListSelectedItem | undefined>`}),` — Focused index ref.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlight?: RefType<string | undefined>`}),` — Search query ref.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlightLengthStart?: RefType<number | undefined>`}),` — Minimum search-length ref; defaults to 2 when omitted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filterMode?: RefType<boolean | undefined>`}),` — Filter-mode ref copied into fullData.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: RefType<ListSelectedList | undefined>`}),` — Ref with a single selected identifier or an array.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyValue?: RefType<string | undefined>`}),` — Value-field name ref; defaults to value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyLabel?: RefType<string | undefined>`}),` — Label-field name ref; defaults to label.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lite?: RefType<number | undefined>`}),` — Ref for the simplified-list threshold.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min: RefOrNormal<number | string | undefined> = 0`}),` — Selection minimum; defaults to 0.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max: RefOrNormal<number | string | undefined> = 9_999_999`}),` — Selection maximum; defaults to 9_999_999.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parent?: string`}),` — Parent index, or undefined for the root level.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[`Only `,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`min`}),` and `,c.jsx(n.code,{children:`max`}),` accept ordinary values or refs; focus, highlight, selected, key names, lite threshold and filter mode are ref parameters. Simple label arrays use string positions as indexes and numeric positions as values. Object items prefer explicit `,c.jsx(n.code,{children:`index`}),`, then a primitive `,c.jsx(n.code,{children:`value`}),`. `,c.jsx(n.code,{children:`map`}),` flattens `,c.jsx(n.code,{children:`item`}),`, `,c.jsx(n.code,{children:`group`}),` and `,c.jsx(n.code,{children:`menu`}),`; `,c.jsx(n.code,{children:`mapItems`}),` includes only leaf items. Navigation wraps to the first or last item when a step goes out of range. Limits affect computed state; this class does not enforce selection mutations. The minimum flag means the minimum has been reached. `,c.jsx(n.code,{children:`getFocusItem()`}),` searches only the current level. Replacing a list ref clears sublist caches; replacing a group source recreates its cached sublist. Use an owning effect scope to dispose the list-ref watcher.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ListDataRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const selected = /*#__PURE__*/ ref(['a'])
const focus = /*#__PURE__*/ ref('a')
const highlight = /*#__PURE__*/ ref('Ap')
const list = /*#__PURE__*/ new ListDataRef(
  [{ label: 'Apple', value: 'a' }, { label: 'Banana', value: 'b' }],
  focus, highlight, ref(2), ref(false), selected
)
list.selectedNames.value // ['Apple']
list.getSelectedNext() // 'b'
selected.value = ['b']
`})}),`
`,c.jsx(n.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ListList>`}),` — Normalized entries at the current level.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`liteData: ComputedRef<ListList>`}),` — Reduced entries only when the lite threshold is exceeded; otherwise the full normalized data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fullData: ComputedRef<ListDataFull>`}),` — Current-level entries enriched with focus, highlight, filterMode, selected and disabled. An explicit disabled value takes precedence.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`map: ComputedRef<ListList>`}),` — Flattened item/group/menu entries, retaining group headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mapItems: ComputedRef<ListList>`}),` — Leaf item entries from the flattened map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: ComputedRef<ListList>`}),` — Item/group/menu entries from the flattened map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlightFirstItem: ComputedRef<number>`}),` — First matching map position, or -1 for no match or a query below the threshold. Matches label, index or search.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelected: ComputedRef<boolean>`}),` — Whether at least one leaf matches the selected input.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelectedMin: ComputedRef<boolean>`}),` — True when a positive minimum is reached by current-group selections.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelectedMax: ComputedRef<boolean>`}),` — True when a positive maximum is reached by current-group selections. A falsy maximum uses the default limit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedList: ComputedRef<ListList>`}),` — Selected leaves across the flattened map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedListInGroup: ComputedRef<ListList>`}),` — Selected entries at the current level.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedNames: ComputedRef<ListNames>`}),` — Labels of selected leaves.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedValues: ComputedRef<Array<ListDataItem['value']>>`}),` — Values of selected leaves, preserving zero and false.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state-checks`,children:`State checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isLite(): boolean`}),` — True when the nonzero lite threshold is exceeded by the current-level length.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isFocus(): boolean`}),` — Checks the focused index against the flattened map.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isHighlight(): boolean`}),` — Reports whether search found a map entry.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isHighlightActive(): boolean`}),` — True when the query is below the minimum length or at least one match exists.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`counts-and-state-values`,children:`Counts and state values`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLength(): number`}),` — Returns the current-level item count.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLengthByMap(): number`}),` — Returns the flattened map count, including group and menu entries.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLengthByItems(): number`}),` — Returns the item/group/menu count from the flattened map.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFocus(): ListSelectedItem | undefined`}),` — Returns the supplied focus value.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFocusItem(): ListDataItem | undefined`}),` — Finds the focused entry at the current level only.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHighlight(): string | undefined`}),` — Returns the search text.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHighlightLengthStart(): number`}),` — Returns the search-length threshold, defaulting to 2.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getSelected(): ListSelectedList | undefined`}),` — Returns the single selection or selection array supplied to the model.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lookup`,children:`Lookup`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getItemByIndex(index?: string): { key: number, item: ListDataItem } | undefined`}),` — Looks up an entry in the flattened map and returns its map key and item.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getItemByKey(key: number): ListDataItem | undefined`}),` — Returns the entry at a flattened-map position, or undefined.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFirstItemByParent(parent: string | undefined): ListDataItem | undefined`}),` — Returns the first item/group/menu entry with the supplied parent.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLastItemByParent(parent: string | undefined): ListDataItem | undefined`}),` — Returns the last item/group/menu entry with the supplied parent.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`navigation`,children:`Navigation`}),`
`,c.jsx(n.h4,{id:`getselectedbystep`,children:c.jsx(n.code,{children:`getSelectedByStep`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSelectedByStep(step: number): ListSelectedItem | undefined`})}),`
`,c.jsxs(n.p,{children:[`Moves from the first selected leaf by the supplied step. Without a selected leaf, returns the first leaf index. An empty list returns `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step: number`}),` — Signed navigation step.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ListSelectedItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const index = /*#__PURE__*/ list.getSelectedByStep(1)
`})}),`
`,c.jsx(n.h4,{id:`getselectednext`,children:c.jsx(n.code,{children:`getSelectedNext`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSelectedNext(): ListSelectedItem | undefined`})}),`
`,c.jsx(n.p,{children:`Returns the next selected-relative leaf index, with boundary wrapping.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ListSelectedItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getSelectedNext()
`})}),`
`,c.jsx(n.h4,{id:`getselectedprev`,children:c.jsx(n.code,{children:`getSelectedPrev`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSelectedPrev(): ListSelectedItem | undefined`})}),`
`,c.jsx(n.p,{children:`Returns the previous selected-relative leaf index, with boundary wrapping.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ListSelectedItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getSelectedPrev()
`})}),`
`,c.jsx(n.h4,{id:`getitembystep`,children:c.jsx(n.code,{children:`getItemByStep`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getItemByStep(item: ListDataItem, step: number): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Moves in the leaf-only map. An out-of-range positive step returns the first leaf; a negative step returns the last. A zero step keeps a known item.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Current list entry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step: number`}),` — Signed navigation step.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const current = /*#__PURE__*/ list.getItemByIndex('a')
const next = current && list.getItemByStep(current.item, 1)
`})}),`
`,c.jsx(n.h4,{id:`getitemnext`,children:c.jsx(n.code,{children:`getItemNext`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getItemNext(item: ListDataItem): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Returns the next leaf after an item, wrapping to the first.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Item or output array as specified by the signature.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getItemNext(list.data.value[0]!)
`})}),`
`,c.jsx(n.h4,{id:`getitemprev`,children:c.jsx(n.code,{children:`getItemPrev`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getItemPrev(item: ListDataItem): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Returns the previous leaf before an item, wrapping to the last.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Item or output array as specified by the signature.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getItemPrev(list.data.value[0]!)
`})}),`
`,c.jsx(n.h4,{id:`getindexbystep`,children:c.jsx(n.code,{children:`getIndexByStep`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getIndexByStep(index: string, step: number): ListDataItem | undefined`})}),`
`,c.jsxs(n.p,{children:[`Looks up an index in the map, then applies leaf navigation. An unknown index returns `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Entry or modification index.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step: number`}),` — Signed navigation step.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const next = /*#__PURE__*/ list.getIndexByStep('a', 1)
`})}),`
`,c.jsx(n.h4,{id:`getindexnext`,children:c.jsx(n.code,{children:`getIndexNext`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getIndexNext(index: string): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Resolves an index and returns its next leaf.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Entry or modification index.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getIndexNext('a')
`})}),`
`,c.jsx(n.h4,{id:`getindexprev`,children:c.jsx(n.code,{children:`getIndexPrev`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getIndexPrev(index: string): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Resolves an index and returns its previous leaf.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Entry or modification index.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — The requested value or object as declared in the signature.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getIndexPrev('a')
`})}),`
`,c.jsx(n.h3,{id:`nested-lists`,children:`Nested lists`}),`
`,c.jsx(n.h4,{id:`getsublist`,children:c.jsx(n.code,{children:`getSubList`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSubList(item: ListDataItem): ListDataRef`})}),`
`,c.jsx(n.p,{children:`Returns a cached child model sharing state refs and limits. Recreates it when the group’s source identity changes; the parent is the group index.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Item or output array as specified by the signature.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ListDataRef`}),` — Cached child list model.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const grouped = /*#__PURE__*/ new ListDataRef([{ type: 'group', index: 'fruit', label: 'Fruit', value: ['Apple'] }])
const group = grouped.data.value[0]
const children = group && grouped.getSubList(group)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};