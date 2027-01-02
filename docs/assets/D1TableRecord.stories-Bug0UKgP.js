import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as s,Vn as _,bi as h,yi as a}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as c}from"./wiki-_4Is9OVk.js";import{n as p,t as m}from"./D1Skeleton-D8JGZ40E.js";import{i,n as g,r,t as v}from"./D1TableRecord-M_XyJf6x.js";var y,b,x,S;function C(){return(C=e((()=>{c(),i(),y=[{name:`columns`,type:`readonly string[]`},{name:`defaultHeight`,type:`string | number`},{name:`disabled`,type:`boolean`},{name:`index`,type:`string`},{name:`isFoot`,type:`boolean`},{name:`isHeader`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`item`,type:`Record<string, any>`},{name:`lazy`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`stickyLeft`,type:`string[]`},{name:`stickyTop`,type:`boolean`},{name:`tableItemAttrs`,type:`ConstrBind<TableItemProps>`},{name:`tableItemColumnAttrs`,type:`Record<string, ConstrBind<TableItemProps>>`}],b=[],x=[{name:`sort`,description:`Event triggered when sort button is clicked / Событие, вызываемое при клике по кнопке сортировки`,properties:[{name:`item`,type:`SortColumnItem`}]}],S={component:`TableRecord`,props:y,slots:b,events:x,defaults:r,wikiDesign:u}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,l,n)})))()}var E=t({TableRecord:()=>j,TableRecordIsFoot:()=>N,TableRecordIsHeader:()=>M,TableRecordSkeleton:()=>F,TableRecordSlots:()=>P,TableRecordTestStatesRowHeaderAndSort:()=>I,__namedExportsOrder:()=>L,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{a(),g(),T(),p(),_(),h(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/TableRecord`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={args:{disabled:!1,isHeader:!1,selected:!1,tableItemColumnAttrs:{name:{disabled:!0}}},render:e=>({components:{D1TableRecord:v},setup:()=>({args:e}),template:`
      <table>
      <tbody>
        <D1TableRecord v-bind="args" />
        <D1TableRecord v-bind="args" />
        <D1TableRecord v-bind="args" />
      </tbody>
    </table>
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`tr.d1-tableRecord`);await D(t.length).toBe(3);let s=t[0].querySelectorAll(`td, th`);await D(s.length).toBeGreaterThan(0)}},M={name:`Строка заголовка`,render:()=>({components:{D1TableRecord:v},template:`
        
        <table style="border-collapse: collapse; width: 100%;">
          <thead>
            <D1TableRecord
              :isHeader="true"
              :columns="['id', 'name', 'role', 'status']"
              :item="{ id: 'ID', name: 'Name', role: 'Role', status: 'Status' }"
            />
          </thead>
        </table>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`tr.d1-tableRecord`);await D(t).toBeInTheDocument();let s=t?.querySelectorAll(`th`);await D(s?.length).toBe(4),await D(s?.[0]).toHaveAttribute(`scope`,`col`),await D(s?.[0]).toHaveAttribute(`data-index`,`id`),await D(s?.[0]).toHaveTextContent(`ID`),await D(s?.[1]).toHaveAttribute(`scope`,`col`),await D(s?.[1]).toHaveTextContent(`Name`)}},N={name:`Строка подвала`,render:()=>({components:{D1TableRecord:v},template:`
        
        <table style="border-collapse: collapse; width: 100%;">
          <tfoot>
            <D1TableRecord
              :isFoot="true"
              :columns="['id', 'name', 'role', 'status']"
              :item="{ id: 'Total', name: '4 records', role: '-', status: 'Active' }"
            >
              <template #foot-name="{ value }">
                <strong data-testid="record-foot-name">{{ value }}</strong>
              </template>
              <template #foot-default="{ value, index }">
                <span :data-testid="'record-foot-' + index">{{ value }}</span>
              </template>
            </D1TableRecord>
          </tfoot>
        </table>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),s=e.querySelector(`tfoot tr.d1-tableRecord`);await D(s).toBeInTheDocument();let _=s?.querySelectorAll(`th`);await D(_?.length).toBe(1),await D(_?.[0]).toHaveAttribute(`scope`,`row`);let h=s?.querySelectorAll(`td`);await D(h?.length).toBe(3),h?.forEach(e=>{D(e).not.toHaveAttribute(`scope`)}),await D(t.getByTestId(`record-foot-name`)).toHaveTextContent(`4 records`),await D(t.getByTestId(`record-foot-id`)).toHaveTextContent(`Total`),await D(t.getByTestId(`record-foot-role`)).toHaveTextContent(`-`),await D(t.getByTestId(`record-foot-status`)).toHaveTextContent(`Active`)}},P={name:`Использование слотов`,render:()=>({components:{D1TableRecord:v},template:`
        
        <table style="border-collapse: collapse; width: 100%;">
          <thead>
            <D1TableRecord
              :isHeader="true"
              :columns="['id', 'name', 'status']"
              :item="{ id: 'ID', name: 'Name', status: 'Status' }"
            >
              <template #header-name="{ value }">
                <span data-testid="record-slot-header-name">Header: {{ value }}</span>
              </template>
              <template #header-default="{ value, index }">
                <span :data-testid="'record-slot-header-' + index">{{ value }}</span>
              </template>
            </D1TableRecord>
          </thead>
          <tbody>
            <D1TableRecord
              :columns="['id', 'name', 'status']"
              :item="{ id: '1', name: 'Alice', status: 'Active' }"
            >
              <template #name="{ value }">
                <strong data-testid="record-slot-cell-name">{{ value }}</strong>
              </template>
              <template #default="{ value, index }">
                <span :data-testid="'record-slot-cell-' + index">{{ value }}</span>
              </template>
            </D1TableRecord>
          </tbody>
        </table>
      
    `}),play:async({canvasElement:e})=>{let t=O(e);await D(t.getByTestId(`record-slot-header-name`)).toHaveTextContent(`Header: Name`),await D(t.getByTestId(`record-slot-header-id`)).toHaveTextContent(`ID`),await D(t.getByTestId(`record-slot-header-status`)).toHaveTextContent(`Status`),await D(t.getByTestId(`record-slot-cell-name`)).toHaveTextContent(`Alice`),await D(t.getByTestId(`record-slot-cell-id`)).toHaveTextContent(`1`),await D(t.getByTestId(`record-slot-cell-status`)).toHaveTextContent(`Active`)}},F={name:`Загрузка скелетона`,render:()=>({components:{D1TableRecord:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <table style="border-collapse: collapse; width: 100%;">
            <tbody>
              <D1TableRecord
                :isSkeleton="true"
                :columns="['id', 'name', 'role', 'status']"
                :item="{ id: '1', name: 'Misha', role: 'developer', status: 'active' }"
              />
            </tbody>
          </table>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`tr.d1-tableRecord`);await D(t).toBeInTheDocument();let s=t?.querySelectorAll(`[class*="skeleton__textVariant"]`);await D(s?.length).toBe(4)}},I={name:`Тест: Заголовок ячейки строки, состояния, липкость, атрибуты, *none и событие sort`,render:()=>({components:{D1TableRecord:v},setup(){let e=s(`none`);return{emittedSort:e,onSort:t=>{e.value=(t.column||`none`)+`:`+(t.dir||`none`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="record-sort-event">{{ emittedSort }}</div>
          <table style="border-collapse: collapse; width: 100%;">
            <thead>
              <D1TableRecord
                index="header-row"
                :isHeader="true"
                :columns="['title', 'metric', 'hidden']"
                :item="{ title: { label: 'Title', showSort: true }, metric: 'Metric', hidden: '*none' }"
                @sort="onSort"
              />
            </thead>
            <tbody>
              <D1TableRecord
                index="row-1"
                :selected="true"
                :disabled="true"
                :stickyTop="true"
                :stickyLeft="['title']"
                :tableItemAttrs="{ 'data-common-cell': 'true' }"
                :tableItemColumnAttrs="{ metric: { align: 'right', 'data-metric-cell': 'yes' } }"
                :columns="['title', 'metric', 'hidden']"
                :item="{ title: { label: 'Q1 Summary', isHeader: true }, metric: '420', hidden: '*none' }"
              />
              <D1TableRecord
                :columns="['title', 'metric']"
                :item="{ index: 'derived-index', title: 'Row 2', metric: '180' }"
              />
            </tbody>
          </table>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let s=O(e),_=e.querySelectorAll(`tr.d1-tableRecord`);await D(_.length).toBe(3);let h=_[0];await D(h).toHaveAttribute(`data-key`,`header-row`);let a=h.querySelector(`[data-index="hidden"]`);await D(a?.className).toContain(`--none`);let n=h.querySelector(`th[data-index="title"] [role="button"], th[data-index="title"] button`);await D(n).toBeInTheDocument(),await t(`Clicking sort button in header row emits sort event from TableRecord`,async()=>{await k.click(n),await D(s.getByTestId(`record-sort-event`)).toHaveTextContent(`title:asc`)});let d=_[1];await D(d).toHaveAttribute(`data-key`,`row-1`),await D(d).toHaveClass(`d1-tableRecord--selected`),await D(d).toHaveClass(`d1-tableRecord--disabled`),await D(d).toHaveAttribute(`aria-selected`,`true`),await D(d).toHaveAttribute(`aria-disabled`,`true`);let f=d.querySelector(`[data-index="title"]`);await D(f?.tagName).toBe(`TH`),await D(f).toHaveAttribute(`scope`,`row`),await D(f).toHaveAttribute(`data-common-cell`,`true`),await D(f?.className).toContain(`--stickyTop`),await D(f?.className).toContain(`--stickyLeft`);let l=d.querySelector(`[data-index="metric"]`);await D(l?.tagName).toBe(`TD`),await D(l).toHaveAttribute(`data-common-cell`,`true`),await D(l).toHaveAttribute(`data-metric-cell`,`yes`),await D(l?.className).toContain(`--align--right`),await D(l?.className).toContain(`--stickyTop`),await D(l?.className).not.toContain(`--stickyLeft`);let u=d.querySelector(`[data-index="hidden"]`);await D(u?.className).toContain(`--none`),await D(_[2]).toHaveAttribute(`data-key`,`derived-index`)}},L=[`TableRecord`,`TableRecordIsHeader`,`TableRecordIsFoot`,`TableRecordSlots`,`TableRecordSkeleton`,`TableRecordTestStatesRowHeaderAndSort`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: false,
    isHeader: false,
    selected: false,

    tableItemColumnAttrs: {
      name: {
        disabled: true
      }
    }
  },

  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TableRecord },
    setup: () => ({ args }),
    template: \`
      <table>
      <tbody>
        <D1TableRecord v-bind="args" />
        <D1TableRecord v-bind="args" />
        <D1TableRecord v-bind="args" />
      </tbody>
    </table>
    \`
  }),
  play: async ({ canvasElement }) => {
    const tableRows = canvasElement.querySelectorAll<HTMLElement>('tr.d1-tableRecord')
    await expect(tableRows.length).toBe(3)
    const firstRowCells = tableRows[0].querySelectorAll('td, th')
    await expect(firstRowCells.length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Строка заголовка',
  render: () => ({
    components: { D1TableRecord },
    template: \`
        
        <table style="border-collapse: collapse; width: 100%;">
          <thead>
            <D1TableRecord
              :isHeader="true"
              :columns="['id', 'name', 'role', 'status']"
              :item="{ id: 'ID', name: 'Name', role: 'Role', status: 'Status' }"
            />
          </thead>
        </table>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const tableRow = canvasElement.querySelector<HTMLElement>('tr.d1-tableRecord')
    await expect(tableRow).toBeInTheDocument()

    const headerCells = tableRow?.querySelectorAll<HTMLElement>('th')
    await expect(headerCells?.length).toBe(4)
    await expect(headerCells?.[0]).toHaveAttribute('scope', 'col')
    await expect(headerCells?.[0]).toHaveAttribute('data-index', 'id')
    await expect(headerCells?.[0]).toHaveTextContent('ID')
    await expect(headerCells?.[1]).toHaveAttribute('scope', 'col')
    await expect(headerCells?.[1]).toHaveTextContent('Name')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Строка подвала',
  render: () => ({
    components: { D1TableRecord },
    template: \`
        
        <table style="border-collapse: collapse; width: 100%;">
          <tfoot>
            <D1TableRecord
              :isFoot="true"
              :columns="['id', 'name', 'role', 'status']"
              :item="{ id: 'Total', name: '4 records', role: '-', status: 'Active' }"
            >
              <template #foot-name="{ value }">
                <strong data-testid="record-foot-name">{{ value }}</strong>
              </template>
              <template #foot-default="{ value, index }">
                <span :data-testid="'record-foot-' + index">{{ value }}</span>
              </template>
            </D1TableRecord>
          </tfoot>
        </table>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const footerRow = canvasElement.querySelector<HTMLElement>('tfoot tr.d1-tableRecord')
    await expect(footerRow).toBeInTheDocument()

    const footerHeaderCells = footerRow?.querySelectorAll<HTMLElement>('th')
    await expect(footerHeaderCells?.length).toBe(1)
    await expect(footerHeaderCells?.[0]).toHaveAttribute('scope', 'row')

    const footerDataCells = footerRow?.querySelectorAll<HTMLElement>('td')
    await expect(footerDataCells?.length).toBe(3)
    footerDataCells?.forEach((footerCell) => {
      expect(footerCell).not.toHaveAttribute('scope')
    })

    await expect(canvas.getByTestId('record-foot-name')).toHaveTextContent('4 records')
    await expect(canvas.getByTestId('record-foot-id')).toHaveTextContent('Total')
    await expect(canvas.getByTestId('record-foot-role')).toHaveTextContent('-')
    await expect(canvas.getByTestId('record-foot-status')).toHaveTextContent('Active')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1TableRecord },
    template: \`
        
        <table style="border-collapse: collapse; width: 100%;">
          <thead>
            <D1TableRecord
              :isHeader="true"
              :columns="['id', 'name', 'status']"
              :item="{ id: 'ID', name: 'Name', status: 'Status' }"
            >
              <template #header-name="{ value }">
                <span data-testid="record-slot-header-name">Header: {{ value }}</span>
              </template>
              <template #header-default="{ value, index }">
                <span :data-testid="'record-slot-header-' + index">{{ value }}</span>
              </template>
            </D1TableRecord>
          </thead>
          <tbody>
            <D1TableRecord
              :columns="['id', 'name', 'status']"
              :item="{ id: '1', name: 'Alice', status: 'Active' }"
            >
              <template #name="{ value }">
                <strong data-testid="record-slot-cell-name">{{ value }}</strong>
              </template>
              <template #default="{ value, index }">
                <span :data-testid="'record-slot-cell-' + index">{{ value }}</span>
              </template>
            </D1TableRecord>
          </tbody>
        </table>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('record-slot-header-name')).toHaveTextContent('Header: Name')
    await expect(canvas.getByTestId('record-slot-header-id')).toHaveTextContent('ID')
    await expect(canvas.getByTestId('record-slot-header-status')).toHaveTextContent('Status')
    await expect(canvas.getByTestId('record-slot-cell-name')).toHaveTextContent('Alice')
    await expect(canvas.getByTestId('record-slot-cell-id')).toHaveTextContent('1')
    await expect(canvas.getByTestId('record-slot-cell-status')).toHaveTextContent('Active')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка скелетона',
  render: () => ({
    components: { D1TableRecord, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <table style="border-collapse: collapse; width: 100%;">
            <tbody>
              <D1TableRecord
                :isSkeleton="true"
                :columns="['id', 'name', 'role', 'status']"
                :item="{ id: '1', name: 'Misha', role: 'developer', status: 'active' }"
              />
            </tbody>
          </table>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const tableRow = canvasElement.querySelector<HTMLElement>('tr.d1-tableRecord')
    await expect(tableRow).toBeInTheDocument()

    const skeletonElements = tableRow?.querySelectorAll('[class*="skeleton__textVariant"]')
    await expect(skeletonElements?.length).toBe(4)
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Заголовок ячейки строки, состояния, липкость, атрибуты, *none и событие sort',
  render: () => ({
    components: { D1TableRecord },
    setup() {
      const emittedSort = ref<string>('none')
      const onSort = (item: SortColumnItem) => {
        emittedSort.value = (item.column || 'none') + ':' + (item.dir || 'none')
      }
      return {
        emittedSort,
        onSort
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="record-sort-event">{{ emittedSort }}</div>
          <table style="border-collapse: collapse; width: 100%;">
            <thead>
              <D1TableRecord
                index="header-row"
                :isHeader="true"
                :columns="['title', 'metric', 'hidden']"
                :item="{ title: { label: 'Title', showSort: true }, metric: 'Metric', hidden: '*none' }"
                @sort="onSort"
              />
            </thead>
            <tbody>
              <D1TableRecord
                index="row-1"
                :selected="true"
                :disabled="true"
                :stickyTop="true"
                :stickyLeft="['title']"
                :tableItemAttrs="{ 'data-common-cell': 'true' }"
                :tableItemColumnAttrs="{ metric: { align: 'right', 'data-metric-cell': 'yes' } }"
                :columns="['title', 'metric', 'hidden']"
                :item="{ title: { label: 'Q1 Summary', isHeader: true }, metric: '420', hidden: '*none' }"
              />
              <D1TableRecord
                :columns="['title', 'metric']"
                :item="{ index: 'derived-index', title: 'Row 2', metric: '180' }"
              />
            </tbody>
          </table>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const tableRows = canvasElement.querySelectorAll<HTMLElement>('tr.d1-tableRecord')
    await expect(tableRows.length).toBe(3)

    // 0. Header row: data-key, *none cell class, and @sort forwarding
    const headerRow = tableRows[0]
    await expect(headerRow).toHaveAttribute('data-key', 'header-row')
    const hiddenHeaderCell = headerRow.querySelector<HTMLElement>('[data-index="hidden"]')
    await expect(hiddenHeaderCell?.className).toContain('--none')

    const sortButton = headerRow.querySelector<HTMLElement>('th[data-index="title"] [role="button"], th[data-index="title"] button')
    await expect(sortButton).toBeInTheDocument()
    await step('Clicking sort button in header row emits sort event from TableRecord', async () => {
      await userEvent.click(sortButton as HTMLElement)
      await expect(canvas.getByTestId('record-sort-event')).toHaveTextContent('title:asc')
    })

    // 1. Body row with per-cell isHeader (scope="row"), selected + disabled, stickyTop/stickyLeft, attrs
    const firstBodyRow = tableRows[1]
    await expect(firstBodyRow).toHaveAttribute('data-key', 'row-1')
    await expect(firstBodyRow).toHaveClass('d1-tableRecord--selected')
    await expect(firstBodyRow).toHaveClass('d1-tableRecord--disabled')
    await expect(firstBodyRow).toHaveAttribute('aria-selected', 'true')
    await expect(firstBodyRow).toHaveAttribute('aria-disabled', 'true')

    const rowHeaderCell = firstBodyRow.querySelector<HTMLElement>('[data-index="title"]')
    await expect(rowHeaderCell?.tagName).toBe('TH')
    await expect(rowHeaderCell).toHaveAttribute('scope', 'row')
    await expect(rowHeaderCell).toHaveAttribute('data-common-cell', 'true')
    await expect(rowHeaderCell?.className).toContain('--stickyTop')
    await expect(rowHeaderCell?.className).toContain('--stickyLeft')

    const metricCell = firstBodyRow.querySelector<HTMLElement>('[data-index="metric"]')
    await expect(metricCell?.tagName).toBe('TD')
    await expect(metricCell).toHaveAttribute('data-common-cell', 'true')
    await expect(metricCell).toHaveAttribute('data-metric-cell', 'yes')
    await expect(metricCell?.className).toContain('--align--right')
    await expect(metricCell?.className).toContain('--stickyTop')
    await expect(metricCell?.className).not.toContain('--stickyLeft')

    const hiddenBodyCell = firstBodyRow.querySelector<HTMLElement>('[data-index="hidden"]')
    await expect(hiddenBodyCell?.className).toContain('--none')

    // 2. Fallback data-key derived from item.index
    await expect(tableRows[2]).toHaveAttribute('data-key', 'derived-index')
  }
}`,...I.parameters?.docs?.source}}}})))()}export{F as a,w as c,M as i,T as l,j as n,P as o,N as r,R as s,E as t};