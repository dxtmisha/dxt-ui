import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Table from './D1Table.vue'
import { TableWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import type { SortColumnItem } from '@dxtmisha/functional'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Table',
  component: D1Table,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: TableWikiStorybook.getDescription()
      }
    }
  },
  argTypes: TableWikiStorybook.getWiki(),
  args: TableWikiStorybook.getValues()
} satisfies Meta<typeof D1Table>

export default meta

type Story = StoryObj<typeof meta>

export const Table: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Table },
    setup: () => ({ args }),
    template: `
      <D1Table v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector<HTMLElement>('.d1-table')
    await expect(rootElement).toBeInTheDocument()

    const tableElement = canvasElement.querySelector<HTMLTableElement>('table.d1-table__table')
    await expect(tableElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const TableSlots: Story = {
  name: 'Использование слотов',
  render: () => ({
    components: { D1Table },
    template: `
        
        <D1Table
          caption="Table Caption"
          :columns="['id', 'name', 'status']"
          :header="[
            { id: 'ID', name: 'Name', status: 'Status' }
          ]"
          :foot="[
            { id: 'Total', name: '2 users', status: 'Active' }
          ]"
          :list="[
            { id: '1', name: 'Alice', status: 'Active' },
            { id: '2', name: 'Bob', status: 'Pending' }
          ]"
        >
          <template #caption>
            Caption Slot: Users List
          </template>
          <template #body>
            <tr>
              <td colspan="3" style="padding: 8px;">
                Body Slot (custom table body content)
              </td>
            </tr>
          </template>
          <template #header="{ columns }">
            <tr>
              <th :colspan="columns.length" scope="col">
                Header Slot (custom header row)
              </th>
            </tr>
          </template>
          <template #header-name="{ value }">
            Header Cell Slot: {{ value }}
          </template>
          <template #name="{ value }">
            Cell Slot: {{ value }}
          </template>
          <template #items="{ columns }">
            <tr>
              <td :colspan="columns.length">
                Items Slot (inside tbody)
              </td>
            </tr>
          </template>
          <template #foot="{ columns }">
            <tr>
              <td :colspan="columns.length" style="padding: 8px;">
                Foot Slot (custom footer row)
              </td>
            </tr>
          </template>
          <template #foot-name="{ value }">
            Foot Cell Slot: {{ value }}
          </template>
        </D1Table>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const tableElement = canvasElement.querySelector<HTMLTableElement>('table.d1-table__table')
    await expect(tableElement).toBeInTheDocument()

    const captionElement = tableElement?.querySelector<HTMLElement>('caption.d1-table__caption')
    await expect(captionElement).toHaveTextContent('Table Caption')
    await expect(captionElement).toHaveTextContent('Caption Slot: Users List')

    await expect(tableElement).toHaveTextContent('Body Slot (custom table body content)')

    const headerSection = tableElement?.querySelector<HTMLElement>('thead.d1-table__header')
    await expect(headerSection).toHaveTextContent('Header Slot (custom header row)')
    await expect(headerSection?.querySelector('th[data-index="name"]')).toHaveTextContent('Header Cell Slot: Name')
    await expect(headerSection?.querySelector('th[data-index="name"]')).toHaveAttribute('scope', 'col')

    const itemsSection = tableElement?.querySelector<HTMLElement>('tbody.d1-table__items')
    await expect(itemsSection).toHaveTextContent('Cell Slot: Alice')
    await expect(itemsSection).toHaveTextContent('Cell Slot: Bob')
    await expect(itemsSection).toHaveTextContent('Items Slot (inside tbody)')

    const footerSection = tableElement?.querySelector<HTMLElement>('tfoot.d1-table__foot')
    await expect(footerSection).toHaveTextContent('Foot Slot (custom footer row)')
    const footerHeaderCell = footerSection?.querySelector<HTMLElement>('th[data-index="id"]')
    await expect(footerHeaderCell).toHaveAttribute('scope', 'row')
    const footerNameCell = footerSection?.querySelector<HTMLElement>('td[data-index="name"]')
    await expect(footerNameCell).toHaveTextContent('Foot Cell Slot: 2 users')
    await expect(footerNameCell).not.toHaveAttribute('scope')
  }
}
export const TableSort: Story = {
  name: 'Сортировка',
  render: () => ({
    components: { D1Table },
    template: `
        
        <D1Table
          :columns="['id', 'name', 'role', 'age', 'salary']"
          :header="[
            {
              id: 'ID',
              name: { label: 'Name', showSort: true },
              role: { label: 'Role', showSort: true },
              age: { label: 'Age', showSort: true },
              salary: { label: 'Salary', showSort: true }
            }
          ]"
          sort="age"
          sortDir="desc"
          :list="[
            { id: '1', name: 'Alice Smith', role: 'Developer', age: 28, salary: 9500 },
            { id: '2', name: 'Bob Johnson', role: 'Designer', age: 34, salary: 8500 },
            { id: '3', name: 'Charlie Brown', role: 'Manager', age: 42, salary: 12000 },
            { id: '4', name: 'Diana Prince', role: 'Analyst', age: 30, salary: 9000 },
            { id: '5', name: 'Edward Norton', role: 'Tester', age: 26, salary: 7000 }
          ]"
        />
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const ageHeader = canvasElement.querySelector<HTMLElement>('thead th[data-index="age"]')
    const nameHeader = canvasElement.querySelector<HTMLElement>('thead th[data-index="name"]')
    const getFirstRowName = () => canvasElement.querySelector<HTMLElement>('tbody tr td[data-index="name"]')?.textContent?.trim()

    // Initial sort="age" sortDir="desc" synchronizes aria-sort and row order
    await expect(ageHeader).toHaveAttribute('aria-sort', 'descending')
    await expect(nameHeader).not.toHaveAttribute('aria-sort')
    await expect(getFirstRowName()).toBe('Charlie Brown')

    const ageSortButton = ageHeader?.querySelector<HTMLElement>('[role="button"], button')
    const nameSortButton = nameHeader?.querySelector<HTMLElement>('[role="button"], button')
    await expect(ageSortButton).toBeInTheDocument()
    await expect(nameSortButton).toBeInTheDocument()

    await step('Clicking active descending Age sort resets sorting to original order', async () => {
      await userEvent.click(ageSortButton as HTMLElement)
      await expect(ageHeader).not.toHaveAttribute('aria-sort')
      await expect(getFirstRowName()).toBe('Alice Smith')
    })

    await step('First click on Name sorts ascending', async () => {
      await userEvent.click(nameSortButton as HTMLElement)
      await expect(nameHeader).toHaveAttribute('aria-sort', 'ascending')
      await expect(getFirstRowName()).toBe('Alice Smith')
    })

    await step('Second click on Name sorts descending', async () => {
      await userEvent.click(nameSortButton as HTMLElement)
      await expect(nameHeader).toHaveAttribute('aria-sort', 'descending')
      await expect(getFirstRowName()).toBe('Edward Norton')
    })

    await step('Third click on Name resets sorting', async () => {
      await userEvent.click(nameSortButton as HTMLElement)
      await expect(nameHeader).not.toHaveAttribute('aria-sort')
      await expect(getFirstRowName()).toBe('Alice Smith')
    })
  }
}
export const TableSearch: Story = {
  name: 'Поиск',
  render: () => ({
    components: { D1Table },
    setup() {
      return {
        searchValue: ref('an')
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <input class="wiki-storybook-input" type="text" v-model="searchValue" placeholder="Search name or role..."/>
          </div>
          <D1Table
            :search="searchValue"
            :searchColumns="['name', 'role']"
            :columns="['id', 'name', 'nameSearch', 'role', 'age', 'salary']"
            :header="[
              {
                id: 'ID',
                name: 'Name',
                nameSearch: 'Name (Search slot)',
                role: 'Role',
                age: 'Age',
                salary: 'Salary'
              }
            ]"
            :list="[
              { id: '1', name: 'Alice Smith', role: 'Developer', age: 28, salary: 9500 },
              { id: '2', name: 'Bob Johnson', role: 'Designer', age: 34, salary: 8500 },
              { id: '3', name: 'Charlie Brown', role: 'Manager', age: 42, salary: 12000 },
              { id: '4', name: 'Diana Prince', role: 'Analyst', age: 30, salary: 9000 },
              { id: '5', name: 'Edward Norton', role: 'Tester', age: 26, salary: 7000 },
              { id: '6', name: 'Fiona Gallagher', role: 'Product Manager', age: 35, salary: 11000 },
              { id: '7', name: 'George Miller', role: 'Developer', age: 29, salary: 9200 },
              { id: '8', name: 'Hannah Abbott', role: 'Designer', age: 31, salary: 8800 },
              { id: '9', name: 'Ian Wright', role: 'DevOps', age: 38, salary: 10500 },
              { id: '10', name: 'Julia Roberts', role: 'HR Manager', age: 45, salary: 9500 },
              { id: '11', name: 'Kevin Hart', role: 'Tester', age: 27, salary: 7200 },
              { id: '12', name: 'Liam Neeson', role: 'Director', age: 52, salary: 15000 }
            ]"
            key-value="id"
          >
            <template #nameSearch="{ value }">
              <span v-html="value"/>
            </template>
          </D1Table>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const searchInput = canvas.getByPlaceholderText('Search name or role...')

    await waitFor(() => {
      const initialRows = canvasElement.querySelectorAll('tbody.d1-table__items tr')
      expect(initialRows.length).toBeGreaterThan(0)
      expect(initialRows.length).toBeLessThan(12)
    })

    await step('Filter rows down to a single match by role', async () => {
      await userEvent.clear(searchInput)
      await userEvent.type(searchInput, 'Director')

      await waitFor(() => {
        const filteredRows = canvasElement.querySelectorAll('tbody.d1-table__items tr')
        expect(filteredRows.length).toBe(1)
        expect(filteredRows[0]).toHaveTextContent('Liam Neeson')
      })
    })

    await step('Clearing search restores all rows', async () => {
      await userEvent.clear(searchInput)

      await waitFor(() => {
        const restoredRows = canvasElement.querySelectorAll('tbody.d1-table__items tr')
        expect(restoredRows.length).toBe(12)
      })
    })
  }
}
export const TableTestCaptionColgroupAndFoot: Story = {
  name: 'Тест: Режимы подписи, bleed, ширины colgroup, автоопределение колонок и слоты подвала',
  render: () => ({
    components: { D1Table },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="table-caption-bottom-wrapper">
            <D1Table
              caption="Quarterly Revenue"
              :captionBottom="true"
              :bleed="true"
              :stickyScrollBottom="false"
              :columnsWidth="{ quarter: 120, revenue: '45%' }"
              :header="{ quarter: 'Quarter', revenue: 'Revenue' }"
              :foot="[
                { quarter: 'Subtotal', revenue: '$180k' },
                { quarter: 'Total', revenue: '$200k' }
              ]"
              :list="[
                { quarter: 'Q1', revenue: '$90k' },
                { quarter: 'Q2', revenue: '$90k' }
              ]"
            >
              <template #foot-revenue="{ value }">
                <strong data-testid="foot-revenue-slot">{{ value }}</strong>
              </template>
              <template #foot-default="{ value }">
                <span data-testid="foot-default-slot">{{ value }}</span>
              </template>
            </D1Table>
          </div>

          <div data-testid="table-caption-decorative-wrapper">
            <D1Table
              caption="Decorative caption"
              :captionDecorative="true"
              :stickyScrollBottom="false"
              :columns="['item']"
              :header="{ item: 'Item' }"
              :list="[{ item: 'Sample' }]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // 1. Caption bottom, bleed, stickyScrollBottom: false, colgroup widths, inferred columns, multi-row foot
    const firstWrapper = canvas.getByTestId('table-caption-bottom-wrapper')
    const firstRoot = firstWrapper.querySelector<HTMLElement>('.d1-table')
    await expect(firstRoot).toBeInTheDocument()
    await expect(firstRoot?.tagName).toBe('DIV')
    await expect(firstRoot).toHaveClass('d1-table--captionBottom')
    await expect(firstRoot).toHaveClass('d1-table--bleed')

    const firstCaption = firstWrapper.querySelector<HTMLElement>('caption.d1-table__caption')
    await expect(firstCaption).toHaveTextContent('Quarterly Revenue')
    await expect(firstCaption).toHaveAttribute('aria-live', 'polite')
    await expect(firstCaption).toHaveAttribute('aria-atomic', 'true')
    await expect(firstCaption).not.toHaveAttribute('aria-hidden')

    const quarterColumn = firstWrapper.querySelector<HTMLElement>('col[data-col="quarter"]')
    const revenueColumn = firstWrapper.querySelector<HTMLElement>('col[data-col="revenue"]')
    await expect(quarterColumn?.style.width).toBe('120px')
    await expect(revenueColumn?.style.width).toBe('45%')

    const footerRows = firstWrapper.querySelectorAll<HTMLElement>('tfoot.d1-table__foot tr')
    await expect(footerRows.length).toBe(2)
    const footerHeaderCells = firstWrapper.querySelectorAll<HTMLElement>('tfoot.d1-table__foot th')
    await expect(footerHeaderCells.length).toBe(2)
    footerHeaderCells.forEach((footerHeaderCell) => {
      expect(footerHeaderCell).toHaveAttribute('scope', 'row')
    })
    await expect(firstWrapper.querySelectorAll('[data-testid="foot-revenue-slot"]').length).toBe(2)
    await expect(firstWrapper.querySelectorAll('[data-testid="foot-default-slot"]').length).toBe(2)

    // 2. Decorative caption sets aria-hidden="true" without aria-live
    const secondWrapper = canvas.getByTestId('table-caption-decorative-wrapper')
    const decorativeCaption = secondWrapper.querySelector<HTMLElement>('caption.d1-table__caption')
    await expect(decorativeCaption).toHaveTextContent('Decorative caption')
    await expect(decorativeCaption).toHaveAttribute('aria-hidden', 'true')
    await expect(decorativeCaption).not.toHaveAttribute('aria-live')
  }
}
export const TableTestPaginationAndSortOptions: Story = {
  name: 'Тест: Пагинация, кастомная sortFunction, мультисортировка и событие @sort',
  render: () => ({
    components: { D1Table },
    setup() {
      const currentPage = ref<number>(1)
      const lastSortEvent = ref<string>('none')
      const onSort = (item: SortColumnItem) => {
        lastSortEvent.value = (item.column || 'none') + ':' + (item.dir || 'none')
      }
      const sortByPriority = (
        firstItem: Record<string, unknown>,
        secondItem: Record<string, unknown>
      ): number => {
        return Number(firstItem.priority ?? 0) - Number(secondItem.priority ?? 0)
      }
      return {
        currentPage,
        lastSortEvent,
        onSort,
        sortByPriority
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="currentPage = 1">Page 1</button>
            <button class="wiki-storybook-button" @click="currentPage = 2">Page 2</button>
            <button class="wiki-storybook-button" @click="currentPage = 5">Page 5 (Capped)</button>
            <span data-testid="table-sort-emitted">{{ lastSortEvent }}</span>
          </div>

          <div data-testid="table-pagination-wrapper">
            <D1Table
              :columns="['id', 'name']"
              :header="{ id: 'ID', name: { label: 'Name', showSort: true } }"
              :page="currentPage"
              :rows="2"
              :list="[
                { id: '1', name: 'Row One' },
                { id: '2', name: 'Row Two' },
                { id: '3', name: 'Row Three' },
                { id: '4', name: 'Row Four' },
                { id: '5', name: 'Row Five' }
              ]"
              @sort="onSort"
            />
          </div>

          <div data-testid="table-custom-sort-wrapper">
            <D1Table
              :columns="['name', 'priority']"
              :header="{ name: 'Task', priority: 'Priority' }"
              sort="priority"
              :sortFunction="sortByPriority"
              :list="[
                { name: 'Low', priority: 30 },
                { name: 'High', priority: 10 },
                { name: 'Medium', priority: 20 }
              ]"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const paginationWrapper = canvas.getByTestId('table-pagination-wrapper')

    const getVisibleNames = () => Array.from(
      paginationWrapper.querySelectorAll<HTMLElement>('tbody tr td[data-index="name"]')
    ).map(cell => cell.textContent?.trim())

    await expect(getVisibleNames()).toEqual(['Row One', 'Row Two'])

    await step('Switch to Page 2 slices rows 3 and 4', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Page 2' }))
      await expect(getVisibleNames()).toEqual(['Row Three', 'Row Four'])
    })

    await step('Out-of-range page caps at last available page (row 5)', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Page 5 (Capped)' }))
      await expect(getVisibleNames()).toEqual(['Row Five'])
    })

    await step('Clicking sortable column header emits @sort payload', async () => {
      const nameSortButton = paginationWrapper.querySelector<HTMLElement>('thead th[data-index="name"] [role="button"], thead th[data-index="name"] button')
      await expect(nameSortButton).toBeInTheDocument()
      await userEvent.click(nameSortButton as HTMLElement)
      await expect(canvas.getByTestId('table-sort-emitted')).toHaveTextContent('name:asc')
    })

    // Custom sortFunction ordering
    const customSortWrapper = canvas.getByTestId('table-custom-sort-wrapper')
    const sortedTasks = Array.from(
      customSortWrapper.querySelectorAll<HTMLElement>('tbody tr td[data-index="name"]')
    ).map(cell => cell.textContent?.trim())
    await expect(sortedTasks).toEqual(['High', 'Medium', 'Low'])
  }
}
export const TableTestSelectionAttrsDefaultSlotsAndSkeleton: Story = {
  name: 'Тест: Выделение, отключенные строки, stickyTop, атрибуты, слоты по умолчанию и скелетон',
  render: () => ({
    components: { D1Table, D1Skeleton },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="table-selection-wrapper">
            <D1Table
              :columns="['id', 'name']"
              :header="{ id: 'ID', name: 'Name' }"
              keyValue="id"
              :selected="['2']"
              :stickyTop="['1']"
              :lazy="false"
              :defaultHeight="44"
              :tableRecordAttrs="{ 'data-record-shared': 'yes' }"
              :tableRowAttrs="{ '2': { 'data-row-target': 'selected-row' } }"
              :tableItemAttrs="{ 'data-cell-shared': 'yes' }"
              :list="[
                { id: '1', name: 'Pinned Row' },
                { id: '2', name: 'Selected Row' },
                { id: '3', name: 'Disabled Row', disabled: true }
              ]"
            >
              <template #header-default="{ value }">
                <span data-testid="table-header-default-slot">H: {{ value }}</span>
              </template>
              <template #default="{ value }">
                <span data-testid="table-cell-default-slot">C: {{ value }}</span>
              </template>
            </D1Table>
          </div>

          <div data-testid="table-skeleton-wrapper">
            <D1Skeleton :active="true">
              <D1Table
                :isSkeleton="true"
                :columns="['id', 'name']"
                :header="{ id: 'ID', name: 'Name' }"
                :list="[
                  { id: '1', name: 'Loading A' },
                  { id: '2', name: 'Loading B' }
                ]"
              />
            </D1Skeleton>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const selectionWrapper = canvas.getByTestId('table-selection-wrapper')

    const firstRow = selectionWrapper.querySelector<HTMLElement>('tbody tr[data-key="1"]')
    const secondRow = selectionWrapper.querySelector<HTMLElement>('tbody tr[data-key="2"]')
    const thirdRow = selectionWrapper.querySelector<HTMLElement>('tbody tr[data-key="3"]')

    await expect(firstRow).toHaveAttribute('data-record-shared', 'yes')
    await expect(firstRow?.querySelector<HTMLElement>('td[data-index="id"]')?.className).toContain('--stickyTop')
    await expect(firstRow?.querySelector<HTMLElement>('td[data-index="id"]')).toHaveAttribute('data-cell-shared', 'yes')

    await expect(secondRow).toHaveAttribute('aria-selected', 'true')
    await expect(secondRow).toHaveAttribute('data-row-target', 'selected-row')
    await expect(secondRow).toHaveAttribute('data-record-shared', 'yes')

    await expect(thirdRow).toHaveAttribute('aria-disabled', 'true')

    await expect(selectionWrapper.querySelectorAll('[data-testid="table-header-default-slot"]').length).toBe(2)
    await expect(selectionWrapper.querySelectorAll('[data-testid="table-cell-default-slot"]').length).toBe(6)

    const skeletonWrapper = canvas.getByTestId('table-skeleton-wrapper')
    const skeletonElements = skeletonWrapper.querySelectorAll('[class*="skeleton__textVariant"]')
    await expect(skeletonElements.length).toBeGreaterThanOrEqual(4)
  }
}
// :story-items [!] System label / Системная метка
