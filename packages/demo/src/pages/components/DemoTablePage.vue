<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SortColumnItem, SortDir, SearchOptions } from '@dxtmisha/functional'
import type { SortColumn } from '@dxtmisha/constructor'
import type { TableItemProps } from '@dxtmisha/d1/D1TableItem'
import type { TableRecordProps } from '@dxtmisha/d1/D1TableRecord'
import { useDemoEvent } from '../../composables/useDemoEvent'
import { useDemoTableRecords } from '../../composables/useDemoTableRecords'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

import {
  dataTableHeaderMulti,
  dataTableHeaderSimple,
  dataTableItemColumnAttrs,
  dataTableColumns
} from '../../media/data/dataTable'

const { eventName, onEvent } = useDemoEvent()
const { count, records, variableHeight, setCount, toggleVariableHeight, generateRecords } = useDemoTableRecords(24)
const {
  count: largeCount,
  records: largeRecords,
  variableHeight: largeVariableHeight,
  setCount: setLargeCount,
  toggleVariableHeight: toggleLargeVariableHeight
} = useDemoTableRecords(10000, true)

const basicList = generateRecords(6)
const paginationList = generateRecords(20)

// 1. Basic & Caption Controls
const isCaptionBottom = ref<boolean>(false)
const isCaptionDecorative = ref<boolean>(false)
const isDividerX = ref<boolean>(true)
const isDividerY = ref<boolean>(true)

const compactColumns = ['id', 'name', 'role', 'age', 'salary']
const compactColumnsWidth: Record<string, string | number> = {
  id: 64,
  name: '28%',
  role: '22%',
  age: 88,
  salary: 120
}
const compactHeader = {
  id: 'ID',
  name: 'Name',
  role: 'Role',
  age: 'Age',
  salary: 'Salary'
}
const basicItemAttrs = computed<TableItemProps>(() => ({
  alignVertical: 'center',
  dividerX: isDividerX.value,
  dividerY: isDividerY.value
}))
const basicRecordAttrs = computed<TableRecordProps>(() => ({
  tableItemAttrs: {
    dividerX: isDividerX.value,
    dividerY: isDividerY.value
  }
}))
const basicRowAttrs: Record<string, TableRecordProps> = {
  2: { selected: true }
}

// 2. Multi-Row Header & Footer
const multiFoot = {
  id: 'Total',
  name: '6 Records',
  status: 'Summary',
  role: 'All Roles',
  email: '—',
  age: 'Avg 38',
  country: 'Global',
  city: 'Multi-City',
  salary: '$49,200'
}

// 3. Sorting (Initial Sync + 3-Click Cycle + Custom Sort)
const sortableHeader = [
  {
    id: { label: 'ID', align: 'right' as const, showSort: true },
    name: { label: 'Name', showSort: true },
    role: { label: 'Role', showSort: true },
    age: { label: 'Age', align: 'right' as const, showSort: true },
    salary: { label: 'Salary', align: 'right' as const, showSort: true }
  }
]
const initialSortColumn = ref<SortColumn | undefined>('age')
const initialSortDir = ref<SortDir | undefined>('desc')
const sortEventPayload = ref<string>('No sort event yet')

const customSortActive = ref<boolean>(false)
const customSortFunction = (first: Record<string, unknown>, second: Record<string, unknown>): number => {
  const firstName = String(first.name ?? '')
  const secondName = String(second.name ?? '')

  return firstName.length - secondName.length
}

const onTableSort = (item: SortColumnItem): void => {
  onEvent('sort', item)
  sortEventPayload.value = JSON.stringify(item)
}

const applySortPreset = (column?: SortColumn, direction?: SortDir): void => {
  customSortActive.value = false
  initialSortColumn.value = column
  initialSortDir.value = direction
}

// 4. Search & Highlight
const searchQuery = ref<string>('Developer')
const isNameOnlySearch = ref<boolean>(false)
const isReturnEverything = ref<boolean>(false)

const searchList = [
  { id: 1, name: 'Alice Carter', role: 'Senior Developer', country: 'USA', age: 31 },
  { id: 2, name: 'Benjamin Cole', role: 'Product Designer', country: 'UK', age: 28 },
  { id: 3, name: 'Clara Nguyen', role: 'Frontend Developer', country: 'Vietnam', age: 26 },
  { id: 4, name: 'David Kim', role: 'QA Engineer', country: 'South Korea', age: 35 },
  { id: 5, name: 'Elena Rostova', role: 'Engineering Manager', country: 'Germany', age: 41 }
]
const searchHeader = {
  id: 'ID',
  name: 'Name',
  role: 'Role',
  country: 'Country',
  age: 'Age'
}
const activeSearchColumns = computed<string[] | undefined>(() => (
  isNameOnlySearch.value ? ['name'] : undefined
))
const activeSearchOptions = computed<SearchOptions>(() => ({
  returnEverything: isReturnEverything.value
}))

interface HighlightSegment {
  key: string
  text: string
  isMatch: boolean
}

const splitSearchText = (value: unknown, query?: string | null): HighlightSegment[] => {
  const source = String(value ?? '')
  const trimmed = query?.trim()

  if (!trimmed) {
    return [{ key: 'full', text: source, isMatch: false }]
  }

  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const parts = source.split(new RegExp(`(${escaped})`, 'gi'))

  return parts
    .filter(part => part.length > 0)
    .map((part, index) => ({
      key: `${index}-${part}`,
      text: part,
      isMatch: part.toLowerCase() === trimmed.toLowerCase()
    }))
}

// 5. Pagination
const currentPage = ref<number>(1)
const rowsPerPage = ref<number>(5)
const totalPages = computed<number>(() => Math.max(1, Math.ceil(paginationList.length / rowsPerPage.value)))

const goToPage = (targetPage: number): void => {
  currentPage.value = Math.min(Math.max(1, targetPage), totalPages.value)
}

const setRowsPerPage = (rowsCount: number): void => {
  rowsPerPage.value = rowsCount
  currentPage.value = 1
}

// 6. Sticky, Bleed & Scrollbar
const isHeaderTop = ref<boolean>(true)
const isStickyScrollBottom = ref<boolean>(true)
const isBleedEnabled = ref<boolean>(false)
const isStickyTopRow = ref<boolean>(true)
const stickyTopKeys = computed<string[] | undefined>(() => (
  isStickyTopRow.value ? ['1'] : undefined
))

// 7. Selection & Disabled Rows
const selectableList = [
  { id: 'row-1', name: 'Hannah Brooks', role: 'Architect', age: 39, salary: '$11,500' },
  { id: 'row-2', name: 'Isaac Turner', role: 'Developer', age: 29, salary: '$8,900' },
  { id: 'row-3', name: 'Julia Novak', role: 'Designer', age: 33, salary: '$9,200', disabled: true },
  { id: 'row-4', name: 'Kevin Adams', role: 'Analyst', age: 27, salary: '$7,400' }
]
const selectedRowKeys = ref<string | string[]>(['row-1', 'row-4'])

const toggleRowFour = (): void => {
  const currentList = Array.isArray(selectedRowKeys.value)
    ? [...selectedRowKeys.value]
    : (selectedRowKeys.value ? [selectedRowKeys.value] : [])

  if (currentList.includes('row-4')) {
    selectedRowKeys.value = currentList.filter(key => key !== 'row-4')
  } else {
    selectedRowKeys.value = [...currentList, 'row-4']
  }
}

// 8. Slots Data
const slotsColumns = ['id', 'name', 'age', 'salary']
const slotsHeader = {
  id: 'ID',
  name: 'Member',
  age: 'Age',
  salary: 'Salary'
}
const slotsFoot = {
  id: 'Sum',
  name: '2 People',
  age: 'Avg 31',
  salary: '$18,000'
}
const slotsList = [
  { id: 1, name: 'Maya Lin', age: 29, salary: '$8,800' },
  { id: 2, name: 'Noah Reid', age: 33, salary: '$9,200' }
]

// 9. Skeleton
const isSkeletonActive = ref<boolean>(true)

// 10. Virtualization Controls
const virtualInitialCount = ref<number>(40)
const virtualThreshold = ref<number>(64)
const virtualMinCount = ref<number>(12)
const virtualOverscan = ref<number>(640)
const virtualChunkSize = ref<number>(6)
const isVirtualNameWide = ref<boolean>(false)
const isVirtualRowspan = ref<boolean>(false)
const virtualColumnsWidth = computed<Record<string, string | number> | undefined>(() => (
  isVirtualNameWide.value ? { name: 420 } : undefined
))
const virtualList = computed(() => {
  if (!isVirtualRowspan.value) {
    return largeRecords.value
  }

  return largeRecords.value.map((record, index) => ({
    ...record,
    status: index % 4 === 0
      ? { label: `Group ${index / 4 + 1}`, rowspan: 4 }
      : '*none'
  }))
})

// 10. Boundary, Empty List & Lifecycle
const isMountedDemo = ref<boolean>(true)
const isShowEmptyList = ref<boolean>(false)
const isLabelClamp = ref<boolean>(false)

const boundaryColumns = ['id', 'name', 'note', 'score']
const boundaryHeader = {
  id: 'ID',
  name: 'Label',
  note: 'Notes',
  score: 'Score'
}
const boundaryItemAttrs = computed<TableItemProps>(() => ({
  labelClamp: isLabelClamp.value
}))
const boundaryList = [
  { id: 0, name: 'Zero & Empty', note: '', score: 0 },
  { id: 1, name: 'Привет · Học tiếng Việt · 🚀', note: 'Unicode text', score: 100 },
  { id: 2, name: '<img src=x onerror=alert(1)>', note: 'XSS literal', score: -15 },
  {
    id: 3,
    name: { label: 'Merged Across Name & Notes', colspan: 2, align: 'center' as const },
    note: '*none',
    score: 999
  },
  {
    id: 4,
    name: 'SupercalifragilisticexpialidociousLongUnbrokenTokenWithoutSpaces1234567890',
    note: 'Long unbroken & false',
    score: false
  }
]
const activeBoundaryList = computed(() => (
  isShowEmptyList.value ? [] : boundaryList
))
</script>

<template>
  <DemoLinkBlack/>
  <D1Page class="demo-table-page" label="Table">
    <D1Section description="Table component orchestrating grid-like column indexes and list row records">
      <D1Group label="Basic Table, Caption & Column Widths">
        <DemoFlex align="center">
          <D1Button label="Toggle Caption Bottom" @click="isCaptionBottom = !isCaptionBottom"/>
          <D1Button label="Toggle Caption Decorative" @click="isCaptionDecorative = !isCaptionDecorative"/>
          <D1Button label="Toggle Divider X" @click="isDividerX = !isDividerX"/>
          <D1Button label="Toggle Divider Y" @click="isDividerY = !isDividerY"/>
          <DemoValue label="Caption Bottom" :value="isCaptionBottom"/>
          <DemoValue label="Decorative" :value="isCaptionDecorative"/>
          <DemoValue label="dividerX" :value="isDividerX"/>
          <DemoValue label="dividerY" :value="isDividerY"/>
        </DemoFlex>
        <D1Table
          caption="Team directory with explicit column widths and right-aligned numeric columns"
          :caption-bottom="isCaptionBottom"
          :caption-decorative="isCaptionDecorative"
          :columns="compactColumns"
          :columns-width="compactColumnsWidth"
          :header="compactHeader"
          :list="basicList"
          key-value="id"
          :sticky-scroll-bottom="false"
          :table-item-attrs="basicItemAttrs"
          :table-item-column-attrs="dataTableItemColumnAttrs"
          :table-record-attrs="basicRecordAttrs"
          :table-row-attrs="basicRowAttrs"
        >
          <template #age="{ value }">
            <D1Chip :label="String(value)" readonly size="xs"/>
          </template>
        </D1Table>
      </D1Group>

      <D1Group label="Multi-Row Header (colspan, rowspan, tooltips) & Footer (foot, #foot-<col>, #foot-default)">
        <D1Table
          caption="Inferred columns from multi-row header with footer summary slots"
          :header="dataTableHeaderMulti"
          :foot="multiFoot"
          :list="basicList"
          :sticky-scroll-bottom="false"
          :table-item-column-attrs="dataTableItemColumnAttrs"
        >
          <template #foot-salary="{ value }">
            <D1Chip :label="String(value)" palette="blue" readonly size="xs"/>
          </template>
          <template #foot-default="{ value, index }">
            <span>{{ value }} ({{ index }})</span>
          </template>
        </D1Table>
      </D1Group>

      <D1Group label="Interactive Sorting (sort='age', sortDir='desc'), aria-sort & @sort Event">
        <DemoFlex align="center">
          <D1Button label="Sort Age Desc" @click="applySortPreset('age', 'desc')"/>
          <D1Button label="Sort Name Asc" @click="applySortPreset('name', 'asc')"/>
          <D1Button label="Multi-Sort [role, age]" @click="applySortPreset(['role', 'age'], 'asc')"/>
          <D1Button label="Object Sort { role: asc, age: desc }" @click="applySortPreset({ role: 'asc', age: 'desc' })"/>
          <D1Button label="Custom Length Sort" @click="customSortActive = !customSortActive"/>
          <D1Button label="Clear Sort" @click="applySortPreset(undefined, undefined)"/>
        </DemoFlex>
        <D1Table
          :columns="compactColumns"
          :header="sortableHeader"
          :list="basicList"
          :sort="initialSortColumn"
          :sort-dir="initialSortDir"
          :sort-function="customSortActive ? customSortFunction : undefined"
          :sticky-scroll-bottom="false"
          :table-item-column-attrs="dataTableItemColumnAttrs"
          @sort="onTableSort"
        />
        <DemoFlex>
          <DemoValue label="Last Event" :value="eventName"/>
          <DemoValue label="Sort Payload" :value="sortEventPayload"/>
          <DemoValue label="Custom Sort Active" :value="customSortActive"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Search, Search Columns, Search Options & Highlight">
        <DemoFlex align="center">
          <D1Input
            v-model="searchQuery"
            cancel="auto"
            label="Search query"
            name="table-search-query"
          />
          <D1Button label="Query: Developer" @click="searchQuery = 'Developer'"/>
          <D1Button label="Query: Alice" @click="searchQuery = 'Alice'"/>
          <D1Button label="Query: USA" @click="searchQuery = 'USA'"/>
          <D1Button label="Query: NoMatch" @click="searchQuery = 'NoMatch'"/>
          <D1Button label="Clear Search" @click="searchQuery = ''"/>
          <D1Button label="Toggle Name-Only" @click="isNameOnlySearch = !isNameOnlySearch"/>
          <D1Button label="Toggle Return All" @click="isReturnEverything = !isReturnEverything"/>
        </DemoFlex>
        <D1Table
          :header="searchHeader"
          :list="searchList"
          :search="searchQuery"
          :search-columns="activeSearchColumns"
          :search-options="activeSearchOptions"
          :sticky-scroll-bottom="false"
          :table-item-column-attrs="dataTableItemColumnAttrs"
        >
          <template #name="{ value }">
            <span>
              <template v-for="segment in splitSearchText(value, searchQuery)" :key="segment.key">
                <mark v-if="segment.isMatch">{{ segment.text }}</mark>
                <template v-else>{{ segment.text }}</template>
              </template>
            </span>
          </template>
          <template #role="{ value }">
            <span>
              <template v-for="segment in splitSearchText(value, searchQuery)" :key="segment.key">
                <mark v-if="segment.isMatch">{{ segment.text }}</mark>
                <template v-else>{{ segment.text }}</template>
              </template>
            </span>
          </template>
        </D1Table>
        <DemoFlex>
          <DemoValue label="Search Query" :value="searchQuery || '(empty)'"/>
          <DemoValue label="Name Only" :value="isNameOnlySearch"/>
          <DemoValue label="Return Everything" :value="isReturnEverything"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Pagination (page & rows)">
        <DemoFlex align="center">
          <D1Button label="Prev Page" :disabled="currentPage <= 1" @click="goToPage(currentPage - 1)"/>
          <D1Button label="Page 1" @click="goToPage(1)"/>
          <D1Button label="Page 2" @click="goToPage(2)"/>
          <D1Button label="Next Page" :disabled="currentPage >= totalPages" @click="goToPage(currentPage + 1)"/>
          <D1Button label="Rows: 4" @click="setRowsPerPage(4)"/>
          <D1Button label="Rows: 5" @click="setRowsPerPage(5)"/>
          <D1Button label="Rows: 10" @click="setRowsPerPage(10)"/>
        </DemoFlex>
        <D1Table
          :columns="compactColumns"
          :header="compactHeader"
          :list="paginationList"
          :page="currentPage"
          :rows="rowsPerPage"
          :sticky-scroll-bottom="false"
          :table-item-column-attrs="dataTableItemColumnAttrs"
        />
        <DemoFlex>
          <DemoValue label="Current Page" :value="`${currentPage} / ${totalPages}`"/>
          <DemoValue label="Rows Per Page" :value="rowsPerPage"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Sticky Header, Sticky Columns/Rows, Bleed & Sticky Scrollbar">
        <DemoFlex align="center">
          <D1Button label="8 Records" @click="setCount(8)"/>
          <D1Button label="24 Records" @click="setCount(24)"/>
          <D1Button label="48 Records" @click="setCount(48)"/>
          <D1Button label="1,000 Records" @click="setCount(1000)"/>
          <D1Button label="10,000 Records" @click="setCount(10000)"/>
          <D1Button label="25,000 Records" @click="setCount(25000)"/>
          <D1Button label="Toggle Variable Heights" @click="toggleVariableHeight"/>
          <D1Button label="Toggle Header Top" @click="isHeaderTop = !isHeaderTop"/>
          <D1Button label="Toggle Sticky Scrollbar" @click="isStickyScrollBottom = !isStickyScrollBottom"/>
          <D1Button label="Toggle Sticky Top Row" @click="isStickyTopRow = !isStickyTopRow"/>
          <D1Button label="Toggle Bleed" @click="isBleedEnabled = !isBleedEnabled"/>
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="Records" :value="count"/>
          <DemoValue label="Variable Heights" :value="variableHeight"/>
          <DemoValue label="headerTop" :value="isHeaderTop"/>
          <DemoValue label="stickyScrollBottom" :value="isStickyScrollBottom"/>
          <DemoValue label="stickyTop" :value="stickyTopKeys ?? 'none'"/>
          <DemoValue label="bleed" :value="isBleedEnabled"/>
        </DemoFlex>
        <D1Table
          :columns="dataTableColumns"
          :header="dataTableHeaderMulti"
          :list="records"
          key-value="id"
          :header-top="isHeaderTop"
          :sticky-scroll-bottom="isStickyScrollBottom"
          :sticky-top="stickyTopKeys"
          :sticky-left="['id', 'name']"
          :bleed="isBleedEnabled"
          :lazy="true"
          :default-height="48"
          :table-item-column-attrs="dataTableItemColumnAttrs"
        />
      </D1Group>

      <D1Group label="Row Selection & Disabled Rows (selected, keyValue, item.disabled)">
        <DemoFlex align="center">
          <D1Button label="Select Single (row-2)" @click="selectedRowKeys = 'row-2'"/>
          <D1Button label="Select Multiple (row-1, row-4)" @click="selectedRowKeys = ['row-1', 'row-4']"/>
          <D1Button label="Toggle row-4" @click="toggleRowFour"/>
          <D1Button label="Clear Selection" @click="selectedRowKeys = []"/>
        </DemoFlex>
        <D1Table
          :columns="compactColumns"
          :header="compactHeader"
          :list="selectableList"
          key-value="id"
          :selected="selectedRowKeys"
          :sticky-scroll-bottom="false"
          :table-item-column-attrs="dataTableItemColumnAttrs"
        />
        <DemoValue label="Selected Keys" :value="selectedRowKeys"/>
      </D1Group>

      <D1Group label="All Slots (#caption, #body, #header, #items, #foot, #header-<col>, #foot-<col>, #<col>, #default)">
        <D1Table
          :columns="slotsColumns"
          :header="slotsHeader"
          :foot="slotsFoot"
          :list="slotsList"
          :sticky-scroll-bottom="false"
          :table-item-column-attrs="dataTableItemColumnAttrs"
        >
          <template #caption>
            <span>Custom #caption slot content</span>
          </template>
          <template #header-name="{ value }">
            <span>#header-name: {{ value }}</span>
          </template>
          <template #header-default="{ value }">
            <span>#header-default: {{ value }}</span>
          </template>
          <template #age="{ value }">
            <D1Chip :label="`#age ${value}`" readonly size="xs"/>
          </template>
          <template #default="{ value, index }">
            <span>{{ value }} (#default:{{ index }})</span>
          </template>
          <template #foot-salary="{ value }">
            <strong>#foot-salary: {{ value }}</strong>
          </template>
        </D1Table>

        <D1Table
          :columns="slotsColumns"
          :sticky-scroll-bottom="false"
        >
          <template #body>
            <tbody>
              <tr>
                <D1TableItem label="#body slot custom row" :colspan="4" align="center"/>
              </tr>
            </tbody>
          </template>
        </D1Table>

        <D1Table
          :columns="slotsColumns"
          :sticky-scroll-bottom="false"
          tabindex="0"
        >
          <template #header="{ columns }">
            <tr>
              <D1TableHeaderItem
                v-for="columnName in columns"
                :key="columnName"
                :label="`#header:${columnName}`"
                scope="col"
              />
            </tr>
          </template>
          <template #items="{ columns }">
            <tr>
              <D1TableItem
                v-for="columnName in columns"
                :key="columnName"
                :label="`#items:${columnName}`"
              />
            </tr>
          </template>
          <template #foot="{ columns }">
            <tr>
              <D1TableHeaderItem
                :label="`#foot (${columns.length} columns)`"
                :colspan="columns.length"
                align="center"
                scope="row"
              />
            </tr>
          </template>
        </D1Table>
      </D1Group>

      <D1Group label="Skeleton State (isSkeleton)">
        <DemoFlex align="center">
          <D1Button label="Toggle Skeleton" @click="isSkeletonActive = !isSkeletonActive"/>
          <DemoValue label="Skeleton Active" :value="isSkeletonActive"/>
        </DemoFlex>
        <D1Skeleton :active="isSkeletonActive">
          <D1Table
            is-skeleton
            :columns="dataTableColumns"
            :header="dataTableHeaderSimple"
            :list="basicList"
            :sticky-scroll-bottom="false"
            :table-item-column-attrs="dataTableItemColumnAttrs"
          />
        </D1Skeleton>
      </D1Group>

      <D1Group label="Boundary Values, Empty List, Narrow Container & Lifecycle">
        <DemoFlex align="center">
          <D1Button label="Toggle Empty List" @click="isShowEmptyList = !isShowEmptyList"/>
          <D1Button label="Toggle Mount" @click="isMountedDemo = !isMountedDemo"/>
          <D1Button label="Toggle Label Clamp" @click="isLabelClamp = !isLabelClamp"/>
          <DemoValue label="Empty List" :value="isShowEmptyList"/>
          <DemoValue label="Mounted" :value="isMountedDemo"/>
          <DemoValue label="labelClamp" :value="isLabelClamp"/>
        </DemoFlex>
        <DemoBox
          aria-label="Boundary table scrollable container"
          class="demo-table-page__narrow"
          role="region"
          size="sm"
          tabindex="0"
        >
          <D1Table
            v-if="isMountedDemo"
            caption="Boundary table inside narrow DemoBox"
            :columns="boundaryColumns"
            :header="boundaryHeader"
            :list="activeBoundaryList"
            :sticky-scroll-bottom="false"
            :table-item-attrs="boundaryItemAttrs"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Large Dataset Virtualization (10,000 Records)">
        <DemoFlex align="center">
          <D1Button label="Virtual: 10 Records" @click="setLargeCount(10)"/>
          <D1Button label="Virtual: 100 Records" @click="setLargeCount(100)"/>
          <D1Button label="10,000 Records" @click="setLargeCount(10000)"/>
          <D1Button label="25,000 Records" @click="setLargeCount(25000)"/>
          <D1Button label="Toggle Variable Heights" @click="toggleLargeVariableHeight"/>
          <D1Button label="Virtual: Toggle Name Width" @click="isVirtualNameWide = !isVirtualNameWide"/>
          <D1Button label="Virtual: Toggle Body Rowspan" @click="isVirtualRowspan = !isVirtualRowspan"/>
        </DemoFlex>
        <DemoFlex align="center">
          <D1Button label="Initial: 40" @click="virtualInitialCount = 40"/>
          <D1Button label="Initial: 80" @click="virtualInitialCount = 80"/>
          <D1Button label="Initial: 120" @click="virtualInitialCount = 120"/>
          <D1Button label="Threshold: 64" @click="virtualThreshold = 64"/>
          <D1Button label="Threshold: 200" @click="virtualThreshold = 200"/>
          <D1Button label="Min: 12" @click="virtualMinCount = 12"/>
          <D1Button label="Min: 24" @click="virtualMinCount = 24"/>
          <D1Button label="Overscan: 640" @click="virtualOverscan = 640"/>
          <D1Button label="Overscan: 1200" @click="virtualOverscan = 1200"/>
          <D1Button label="Chunk: 6" @click="virtualChunkSize = 6"/>
          <D1Button label="Chunk: 12" @click="virtualChunkSize = 12"/>
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="Records" :value="largeCount"/>
          <DemoValue label="Variable Heights" :value="largeVariableHeight"/>
          <DemoValue label="Initial Count" :value="virtualInitialCount"/>
          <DemoValue label="Threshold" :value="virtualThreshold"/>
          <DemoValue label="Min Count" :value="virtualMinCount"/>
          <DemoValue label="Overscan" :value="virtualOverscan"/>
          <DemoValue label="Chunk Size" :value="virtualChunkSize"/>
          <DemoValue label="Name Width" :value="virtualColumnsWidth?.name ?? 'auto'"/>
          <DemoValue label="Body Rowspan" :value="isVirtualRowspan"/>
        </DemoFlex>
        <D1Table
          key-value="id"
          :columns="dataTableColumns"
          :columns-width="virtualColumnsWidth"
          :header="dataTableHeaderMulti"
          :list="virtualList"
          :sticky-top="['1']"
          :sticky-left="['id', 'name']"
          :default-height="48"
          :table-item-column-attrs="dataTableItemColumnAttrs"
          :virtual-initial-count="virtualInitialCount"
          :virtual-threshold="virtualThreshold"
          :virtual-min-count="virtualMinCount"
          :virtual-overscan="virtualOverscan"
          :virtual-chunk-size="virtualChunkSize"
          header-top
          lazy
          sticky-scroll-bottom
        />
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-table-page {
  &__narrow {
    max-width: 320px;
    overflow-x: auto;
  }

  .d1-table:not(.d1-scrollSticky) {
    max-width: 100%;
    overflow-x: auto;
  }

  &__narrow .d1-table:not(.d1-scrollSticky) {
    overflow-x: visible;
  }
}
</style>
