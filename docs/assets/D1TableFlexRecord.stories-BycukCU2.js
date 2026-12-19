import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{n as p,t as m}from"./D1Skeleton-F1XB6x8C.js";import{i as h,n as g,r as _,t as v}from"./D1TableFlexRecord-C5jhGD-u.js";var y,b,x,S;function C(){return(C=e((()=>{f(),h(),y=[{name:`columns`,type:`readonly string[]`},{name:`defaultHeight`,type:`string | number`},{name:`disabled`,type:`boolean`},{name:`index`,type:`string`},{name:`isFoot`,type:`boolean`},{name:`isHeader`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`item`,type:`Record<string, any>`},{name:`lazy`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`stickyLeft`,type:`string[]`},{name:`stickyTop`,type:`boolean`},{name:`tableItemAttrs`,type:`ConstrBind<TableFlexItemProps>`},{name:`tableItemColumnAttrs`,type:`Record<string, ConstrBind<TableFlexItemProps>>`}],b=[],x=[{name:`sort`,description:`Event triggered when sort button is clicked / Событие, вызываемое при клике по кнопке сортировки`,properties:[{name:`item`,type:`SortColumnItem`}]}],S={component:`TableFlexRecord`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{c(),u(),C(),w=new s(S.component,S.props,S.defaults,S.wikiDesign,d,o)})))()}var E=t({TableFlexRecord:()=>M,TableFlexRecordIsFoot:()=>P,TableFlexRecordIsHeader:()=>N,TableFlexRecordLazy:()=>F,TableFlexRecordSkeleton:()=>I,TableFlexRecordTestSlotsAndDefaultHeightEdgeCases:()=>R,TableFlexRecordTestStatesAttrsAndSort:()=>L,__namedExportsOrder:()=>z,default:()=>j}),D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{i(),g(),T(),p(),r(),a(),{expect:D,within:O,userEvent:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/TableFlexRecord`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},M={render:e=>({components:{D1TableFlexRecord:v},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-flex-column">
      <D1TableFlexRecord v-bind="args" />
      <D1TableFlexRecord v-bind="args" />
      <D1TableFlexRecord v-bind="args" />
    </div>
    `}),play:async({canvasElement:e})=>{await A(()=>{let t=e.querySelectorAll(`.d1-tableFlexRecord`);D(t.length).toBe(3),t.forEach(e=>{D(e.tagName).toBe(`DIV`),D(e).toHaveAttribute(`role`,`row`),D(e.querySelectorAll(`[role="cell"], [role="columnheader"], [role="rowheader"]`).length).toBeGreaterThan(0)})})}},N={name:`Строка заголовка`,render:()=>({components:{D1TableFlexRecord:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlexRecord
            :isHeader="true"
            :columns="['id', 'name', 'role', 'status']"
            :item="{ id: 'ID', name: 'Name', role: 'Role', status: 'Status' }"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-tableFlexRecord`);await D(t).toBeInTheDocument(),await D(t?.tagName).toBe(`DIV`),await D(t).toHaveAttribute(`role`,`row`),await D(t).not.toHaveClass(`d1-tableFlexRecord--lazy`);let n=t?.querySelectorAll(`[role="columnheader"]`);await D(n?.length).toBe(4),await D(n?.[0]).toHaveTextContent(`ID`),await D(n?.[1]).toHaveTextContent(`Name`),await D(n?.[2]).toHaveTextContent(`Role`),await D(n?.[3]).toHaveTextContent(`Status`)}},P={name:`Строка подвала (isFoot)`,render:()=>({components:{D1TableFlexRecord:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlexRecord
            :isFoot="true"
            :columns="['id', 'name', 'role', 'status']"
            :item="{ id: 'Total', name: '4 members', role: 'Engineering', status: 'Active' }"
          >
            <template #foot-name="{ value }">
              <strong data-testid="flex-record-foot-name">Summary: {{ value }}</strong>
            </template>
            <template #foot-default="{ index, value }">
              <span :data-testid="'flex-record-foot-' + index">{{ value }}</span>
            </template>
          </D1TableFlexRecord>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=e.querySelector(`.d1-tableFlexRecord`);await D(n).toBeInTheDocument(),await D(n?.tagName).toBe(`DIV`),await D(n).toHaveAttribute(`role`,`row`),await D(n).not.toHaveClass(`d1-tableFlexRecord--lazy`);let r=n?.querySelectorAll(`[role="columnheader"]`);await D(r?.length).toBe(4),r?.forEach(e=>{D(e).not.toHaveAttribute(`scope`)}),await D(t.getByTestId(`flex-record-foot-name`)).toHaveTextContent(`Summary: 4 members`),await D(t.getByTestId(`flex-record-foot-id`)).toHaveTextContent(`Total`),await D(t.getByTestId(`flex-record-foot-role`)).toHaveTextContent(`Engineering`),await D(t.getByTestId(`flex-record-foot-status`)).toHaveTextContent(`Active`)}},F={name:`Ленивый рендеринг и defaultHeight`,render:()=>({components:{D1TableFlexRecord:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlexRecord
            index="lazy-numeric"
            :lazy="true"
            :defaultHeight="48"
            :columns="['id', 'name', 'status']"
            :item="{ id: '1', name: 'Lazy row (48px)', status: 'Active' }"
          />
          <D1TableFlexRecord
            index="lazy-rem"
            :lazy="true"
            defaultHeight="4rem"
            :columns="['id', 'name', 'status']"
            :item="{ id: '2', name: 'Lazy row (4rem)', status: 'Pending' }"
          />
          <D1TableFlexRecord
            index="eager-row"
            :lazy="false"
            :defaultHeight="48"
            :columns="['id', 'name', 'status']"
            :item="{ id: '3', name: 'Eager row (lazy=false)', status: 'Active' }"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{await A(()=>{let t=e.querySelectorAll(`.d1-tableFlexRecord`);D(t.length).toBe(3),D(t[0]).toHaveClass(`d1-tableFlexRecord--lazy`),D(t[0].style.getPropertyValue(`--d1-tableFlexRecord-sys-minHeight`)).toBe(`48px`),D(t[0].querySelectorAll(`[role="cell"]`).length).toBe(3),D(t[1]).toHaveClass(`d1-tableFlexRecord--lazy`),D(t[1].style.getPropertyValue(`--d1-tableFlexRecord-sys-minHeight`)).toBe(`4rem`),D(t[1].querySelectorAll(`[role="cell"]`).length).toBe(3),D(t[2]).not.toHaveClass(`d1-tableFlexRecord--lazy`),D(t[2].style.getPropertyValue(`--d1-tableFlexRecord-sys-minHeight`)).toBe(``),D(t[2].querySelectorAll(`[role="cell"]`).length).toBe(3)})}},I={name:`Загрузка скелетона`,render:()=>({components:{D1TableFlexRecord:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1TableFlexRecord
              :lazy="false"
              :isSkeleton="true"
              :columns="['id', 'name', 'role', 'status']"
              :item="{ id: '1', name: 'Misha', role: 'developer', status: 'active' }"
            />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-tableFlexRecord`);await D(t).toBeInTheDocument(),await D(t).toHaveAttribute(`role`,`row`);let n=t?.querySelectorAll(`[role="cell"]`);await D(n?.length).toBe(4);let r=t?.querySelectorAll(`[class*="skeleton__textVariant"]`);await D(r?.length).toBeGreaterThan(0)}},L={name:`Тест: Состояния, ключи, sticky, атрибуты ячеек, *none и событие @sort`,render:()=>({components:{D1TableFlexRecord:v},setup(){let e=n(`none`);return{lastSortedColumn:e,handleRecordSort:t=>{e.value=(t.column??`none`)+`:`+(t.dir??`none`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">
            <span data-testid="flex-record-sort-output">{{ lastSortedColumn }}</span>
          </div>
          <D1TableFlexRecord
            index="header-sort"
            :isHeader="true"
            :columns="['name', 'score']"
            :item="{ name: { label: 'Name', showSort: true }, score: 'Score' }"
            @sort="handleRecordSort"
          />
          <D1TableFlexRecord
            index="row-selected"
            :lazy="false"
            selected
            :stickyTop="true"
            :stickyLeft="['metric']"
            :tableItemAttrs="{ dividerX: true }"
            :tableItemColumnAttrs="{ score: { align: 'right', colspan: 2 } }"
            :columns="['metric', 'score', 'hidden']"
            :item="{ metric: { label: 'Revenue', isHeader: true }, score: 0, hidden: '*none' }"
          />
          <D1TableFlexRecord
            :lazy="false"
            disabled
            :columns="['name', 'status']"
            :item="{ index: 'fallback-index', name: 'Archived', status: 'Inactive' }"
          />
          <D1TableFlexRecord
            :lazy="false"
            selected
            disabled
            :columns="['name', 'status']"
            :item="{ value: 'fallback-value', name: 'Locked', status: 'Selected' }"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=e.querySelectorAll(`.d1-tableFlexRecord`);await D(r.length).toBe(4);let i=r[0].querySelector(`[role="button"], button`);await D(i).toBeInTheDocument(),await t(`Trigger @sort from header record`,async()=>{await k.click(i),await D(n.getByTestId(`flex-record-sort-output`)).toHaveTextContent(`name:asc`)}),await D(r[1]).toHaveAttribute(`data-key`,`row-selected`),await D(r[1]).toHaveClass(`d1-tableFlexRecord--selected`),await D(r[1]).toHaveAttribute(`aria-selected`,`true`),await D(r[1]).not.toHaveAttribute(`aria-disabled`);let a=r[1].querySelector(`[role="rowheader"]`);await D(a).toBeInTheDocument(),await D(a).toHaveTextContent(`Revenue`),D(a?.className).toContain(`--stickyLeft`),D(a?.className).toContain(`--stickyTop`),D(a?.className).toContain(`--dividerX`);let o=r[1].querySelectorAll(`[role="cell"]`);await D(o.length).toBe(2),await D(o[0]).toHaveTextContent(`0`),await D(o[0]).toHaveAttribute(`data-colspan`,`2`),D(o[0].className).toContain(`--align--right`),await D(o[1]).toHaveClass(`d1-tableFlexRecord--none`),await D(r[2]).toHaveAttribute(`data-key`,`fallback-index`),await D(r[2]).toHaveClass(`d1-tableFlexRecord--disabled`),await D(r[2]).toHaveAttribute(`aria-disabled`,`true`),await D(r[2]).not.toHaveAttribute(`aria-selected`),await D(r[3]).toHaveAttribute(`data-key`,`fallback-value`),await D(r[3]).toHaveClass(`d1-tableFlexRecord--selected`),await D(r[3]).toHaveClass(`d1-tableFlexRecord--disabled`),await D(r[3]).toHaveAttribute(`aria-selected`,`true`),await D(r[3]).toHaveAttribute(`aria-disabled`,`true`)}},R={name:`Тест: Слоты шапки/тела/подвала и граничные значения defaultHeight`,render:()=>({components:{D1TableFlexRecord:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlexRecord
            index="header-slots"
            :isHeader="true"
            :lazy="true"
            :defaultHeight="60"
            :columns="['name', 'role']"
            :item="{ name: 'Name', role: 'Role' }"
          >
            <template #header-name="{ value }">
              <span data-testid="record-header-named">H:{{ value }}</span>
            </template>
            <template #header-default="{ index, value }">
              <span :data-testid="'record-header-default-' + index">HD:{{ value }}</span>
            </template>
          </D1TableFlexRecord>
          <D1TableFlexRecord
            index="body-slots"
            :lazy="true"
            :defaultHeight="0"
            :columns="['name', 'role']"
            :item="{ name: 'Alice', role: 'Engineer' }"
          >
            <template #name="{ value }">
              <span data-testid="record-cell-named">C:{{ value }}</span>
            </template>
            <template #default="{ index, value }">
              <span :data-testid="'record-cell-default-' + index">CD:{{ value }}</span>
            </template>
          </D1TableFlexRecord>
          <D1TableFlexRecord
            index="negative-height"
            :lazy="true"
            :defaultHeight="-12"
            :columns="['name', 'role']"
            :item="{ name: 'Bob', role: 'Designer' }"
          />
          <D1TableFlexRecord
            index="foot-bypass-lazy"
            :isFoot="true"
            :lazy="true"
            :defaultHeight="60"
            :columns="['name', 'role']"
            :item="{ name: 'Total', role: '2' }"
          >
            <template #foot-role="{ value }">
              <span data-testid="record-foot-named">F:{{ value }}</span>
            </template>
            <template #foot-default="{ index, value }">
              <span :data-testid="'record-foot-default-' + index">FD:{{ value }}</span>
            </template>
          </D1TableFlexRecord>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e);await A(()=>{let n=e.querySelectorAll(`.d1-tableFlexRecord`);D(n.length).toBe(4),D(n[0]).not.toHaveClass(`d1-tableFlexRecord--lazy`),D(n[0].style.getPropertyValue(`--d1-tableFlexRecord-sys-minHeight`)).toBe(``),D(t.getByTestId(`record-header-named`)).toHaveTextContent(`H:Name`),D(t.getByTestId(`record-header-default-role`)).toHaveTextContent(`HD:Role`),D(n[1]).toHaveClass(`d1-tableFlexRecord--lazy`),D(n[1].style.getPropertyValue(`--d1-tableFlexRecord-sys-minHeight`)).toBe(`0px`),D(t.getByTestId(`record-cell-named`)).toHaveTextContent(`C:Alice`),D(t.getByTestId(`record-cell-default-role`)).toHaveTextContent(`CD:Engineer`),D(n[2]).toHaveClass(`d1-tableFlexRecord--lazy`),D(n[2].style.getPropertyValue(`--d1-tableFlexRecord-sys-minHeight`)).toBe(``),D(n[3]).not.toHaveClass(`d1-tableFlexRecord--lazy`),D(n[3].style.getPropertyValue(`--d1-tableFlexRecord-sys-minHeight`)).toBe(``),D(t.getByTestId(`record-foot-named`)).toHaveTextContent(`F:2`),D(t.getByTestId(`record-foot-default-name`)).toHaveTextContent(`FD:Total`)})}},z=[`TableFlexRecord`,`TableFlexRecordIsHeader`,`TableFlexRecordIsFoot`,`TableFlexRecordLazy`,`TableFlexRecordSkeleton`,`TableFlexRecordTestStatesAttrsAndSort`,`TableFlexRecordTestSlotsAndDefaultHeightEdgeCases`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TableFlexRecord },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-flex-column">
      <D1TableFlexRecord v-bind="args" />
      <D1TableFlexRecord v-bind="args" />
      <D1TableFlexRecord v-bind="args" />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const rows = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexRecord')
      expect(rows.length).toBe(3)

      rows.forEach((row) => {
        expect(row.tagName).toBe('DIV')
        expect(row).toHaveAttribute('role', 'row')
        expect(row.querySelectorAll('[role="cell"], [role="columnheader"], [role="rowheader"]').length).toBeGreaterThan(0)
      })
    })
  }
  // :story-main [!] System label / Системная метка
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Строка заголовка',
  render: () => ({
    components: { D1TableFlexRecord },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlexRecord
            :isHeader="true"
            :columns="['id', 'name', 'role', 'status']"
            :item="{ id: 'ID', name: 'Name', role: 'Role', status: 'Status' }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector<HTMLElement>('.d1-tableFlexRecord')
    await expect(row).toBeInTheDocument()
    await expect(row?.tagName).toBe('DIV')
    await expect(row).toHaveAttribute('role', 'row')
    await expect(row).not.toHaveClass('d1-tableFlexRecord--lazy')

    const headerCells = row?.querySelectorAll<HTMLElement>('[role="columnheader"]')
    await expect(headerCells?.length).toBe(4)
    await expect(headerCells?.[0]).toHaveTextContent('ID')
    await expect(headerCells?.[1]).toHaveTextContent('Name')
    await expect(headerCells?.[2]).toHaveTextContent('Role')
    await expect(headerCells?.[3]).toHaveTextContent('Status')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Строка подвала (isFoot)',
  render: () => ({
    components: { D1TableFlexRecord },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlexRecord
            :isFoot="true"
            :columns="['id', 'name', 'role', 'status']"
            :item="{ id: 'Total', name: '4 members', role: 'Engineering', status: 'Active' }"
          >
            <template #foot-name="{ value }">
              <strong data-testid="flex-record-foot-name">Summary: {{ value }}</strong>
            </template>
            <template #foot-default="{ index, value }">
              <span :data-testid="'flex-record-foot-' + index">{{ value }}</span>
            </template>
          </D1TableFlexRecord>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const row = canvasElement.querySelector<HTMLElement>('.d1-tableFlexRecord')

    await expect(row).toBeInTheDocument()
    await expect(row?.tagName).toBe('DIV')
    await expect(row).toHaveAttribute('role', 'row')
    await expect(row).not.toHaveClass('d1-tableFlexRecord--lazy')

    const footCells = row?.querySelectorAll<HTMLElement>('[role="columnheader"]')
    await expect(footCells?.length).toBe(4)
    footCells?.forEach((footCell) => {
      expect(footCell).not.toHaveAttribute('scope')
    })

    await expect(canvas.getByTestId('flex-record-foot-name')).toHaveTextContent('Summary: 4 members')
    await expect(canvas.getByTestId('flex-record-foot-id')).toHaveTextContent('Total')
    await expect(canvas.getByTestId('flex-record-foot-role')).toHaveTextContent('Engineering')
    await expect(canvas.getByTestId('flex-record-foot-status')).toHaveTextContent('Active')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Ленивый рендеринг и defaultHeight',
  render: () => ({
    components: { D1TableFlexRecord },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlexRecord
            index="lazy-numeric"
            :lazy="true"
            :defaultHeight="48"
            :columns="['id', 'name', 'status']"
            :item="{ id: '1', name: 'Lazy row (48px)', status: 'Active' }"
          />
          <D1TableFlexRecord
            index="lazy-rem"
            :lazy="true"
            defaultHeight="4rem"
            :columns="['id', 'name', 'status']"
            :item="{ id: '2', name: 'Lazy row (4rem)', status: 'Pending' }"
          />
          <D1TableFlexRecord
            index="eager-row"
            :lazy="false"
            :defaultHeight="48"
            :columns="['id', 'name', 'status']"
            :item="{ id: '3', name: 'Eager row (lazy=false)', status: 'Active' }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const rows = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexRecord')
      expect(rows.length).toBe(3)

      // 0. Lazy with numeric defaultHeight -> 48px CSS var
      expect(rows[0]).toHaveClass('d1-tableFlexRecord--lazy')
      expect(rows[0].style.getPropertyValue('--d1-tableFlexRecord-sys-minHeight')).toBe('48px')
      expect(rows[0].querySelectorAll('[role="cell"]').length).toBe(3)

      // 1. Lazy with CSS length defaultHeight -> 4rem CSS var
      expect(rows[1]).toHaveClass('d1-tableFlexRecord--lazy')
      expect(rows[1].style.getPropertyValue('--d1-tableFlexRecord-sys-minHeight')).toBe('4rem')
      expect(rows[1].querySelectorAll('[role="cell"]').length).toBe(3)

      // 2. Eager row (lazy=false) -> no lazy class, no minHeight var
      expect(rows[2]).not.toHaveClass('d1-tableFlexRecord--lazy')
      expect(rows[2].style.getPropertyValue('--d1-tableFlexRecord-sys-minHeight')).toBe('')
      expect(rows[2].querySelectorAll('[role="cell"]').length).toBe(3)
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка скелетона',
  render: () => ({
    components: { D1TableFlexRecord, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1TableFlexRecord
              :lazy="false"
              :isSkeleton="true"
              :columns="['id', 'name', 'role', 'status']"
              :item="{ id: '1', name: 'Misha', role: 'developer', status: 'active' }"
            />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector<HTMLElement>('.d1-tableFlexRecord')
    await expect(row).toBeInTheDocument()
    await expect(row).toHaveAttribute('role', 'row')

    const cells = row?.querySelectorAll<HTMLElement>('[role="cell"]')
    await expect(cells?.length).toBe(4)

    const skeletonLabels = row?.querySelectorAll<HTMLElement>('[class*="skeleton__textVariant"]')
    await expect(skeletonLabels?.length).toBeGreaterThan(0)
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, ключи, sticky, атрибуты ячеек, *none и событие @sort',
  render: () => ({
    components: { D1TableFlexRecord },
    setup() {
      const lastSortedColumn = ref<string>('none')
      const handleRecordSort = (item: SortColumnItem) => {
        lastSortedColumn.value = (item.column ?? 'none') + ':' + (item.dir ?? 'none')
      }

      return {
        lastSortedColumn,
        handleRecordSort
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">
            <span data-testid="flex-record-sort-output">{{ lastSortedColumn }}</span>
          </div>
          <D1TableFlexRecord
            index="header-sort"
            :isHeader="true"
            :columns="['name', 'score']"
            :item="{ name: { label: 'Name', showSort: true }, score: 'Score' }"
            @sort="handleRecordSort"
          />
          <D1TableFlexRecord
            index="row-selected"
            :lazy="false"
            selected
            :stickyTop="true"
            :stickyLeft="['metric']"
            :tableItemAttrs="{ dividerX: true }"
            :tableItemColumnAttrs="{ score: { align: 'right', colspan: 2 } }"
            :columns="['metric', 'score', 'hidden']"
            :item="{ metric: { label: 'Revenue', isHeader: true }, score: 0, hidden: '*none' }"
          />
          <D1TableFlexRecord
            :lazy="false"
            disabled
            :columns="['name', 'status']"
            :item="{ index: 'fallback-index', name: 'Archived', status: 'Inactive' }"
          />
          <D1TableFlexRecord
            :lazy="false"
            selected
            disabled
            :columns="['name', 'status']"
            :item="{ value: 'fallback-value', name: 'Locked', status: 'Selected' }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const rows = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexRecord')
    await expect(rows.length).toBe(4)

    // 0. Header row bubbles @sort event when clicking sort button
    const sortButton = rows[0].querySelector<HTMLElement>('[role="button"], button')
    await expect(sortButton).toBeInTheDocument()
    await step('Trigger @sort from header record', async () => {
      await userEvent.click(sortButton!)
      await expect(canvas.getByTestId('flex-record-sort-output')).toHaveTextContent('name:asc')
    })

    // 1. Selected row with mixed header cell, numeric 0, *none marker, tableItemAttrs and tableItemColumnAttrs
    await expect(rows[1]).toHaveAttribute('data-key', 'row-selected')
    await expect(rows[1]).toHaveClass('d1-tableFlexRecord--selected')
    await expect(rows[1]).toHaveAttribute('aria-selected', 'true')
    await expect(rows[1]).not.toHaveAttribute('aria-disabled')

    const inlineHeaderCell = rows[1].querySelector<HTMLElement>('[role="rowheader"]')
    await expect(inlineHeaderCell).toBeInTheDocument()
    await expect(inlineHeaderCell).toHaveTextContent('Revenue')
    expect(inlineHeaderCell?.className).toContain('--stickyLeft')
    expect(inlineHeaderCell?.className).toContain('--stickyTop')
    expect(inlineHeaderCell?.className).toContain('--dividerX')

    const dataCells = rows[1].querySelectorAll<HTMLElement>('[role="cell"]')
    await expect(dataCells.length).toBe(2)
    await expect(dataCells[0]).toHaveTextContent('0')
    await expect(dataCells[0]).toHaveAttribute('data-colspan', '2')
    expect(dataCells[0].className).toContain('--align--right')
    await expect(dataCells[1]).toHaveClass('d1-tableFlexRecord--none')

    // 2. Disabled row with fallback item.index key
    await expect(rows[2]).toHaveAttribute('data-key', 'fallback-index')
    await expect(rows[2]).toHaveClass('d1-tableFlexRecord--disabled')
    await expect(rows[2]).toHaveAttribute('aria-disabled', 'true')
    await expect(rows[2]).not.toHaveAttribute('aria-selected')

    // 3. Combined selected + disabled row with fallback item.value key
    await expect(rows[3]).toHaveAttribute('data-key', 'fallback-value')
    await expect(rows[3]).toHaveClass('d1-tableFlexRecord--selected')
    await expect(rows[3]).toHaveClass('d1-tableFlexRecord--disabled')
    await expect(rows[3]).toHaveAttribute('aria-selected', 'true')
    await expect(rows[3]).toHaveAttribute('aria-disabled', 'true')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слоты шапки/тела/подвала и граничные значения defaultHeight',
  render: () => ({
    components: { D1TableFlexRecord },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlexRecord
            index="header-slots"
            :isHeader="true"
            :lazy="true"
            :defaultHeight="60"
            :columns="['name', 'role']"
            :item="{ name: 'Name', role: 'Role' }"
          >
            <template #header-name="{ value }">
              <span data-testid="record-header-named">H:{{ value }}</span>
            </template>
            <template #header-default="{ index, value }">
              <span :data-testid="'record-header-default-' + index">HD:{{ value }}</span>
            </template>
          </D1TableFlexRecord>
          <D1TableFlexRecord
            index="body-slots"
            :lazy="true"
            :defaultHeight="0"
            :columns="['name', 'role']"
            :item="{ name: 'Alice', role: 'Engineer' }"
          >
            <template #name="{ value }">
              <span data-testid="record-cell-named">C:{{ value }}</span>
            </template>
            <template #default="{ index, value }">
              <span :data-testid="'record-cell-default-' + index">CD:{{ value }}</span>
            </template>
          </D1TableFlexRecord>
          <D1TableFlexRecord
            index="negative-height"
            :lazy="true"
            :defaultHeight="-12"
            :columns="['name', 'role']"
            :item="{ name: 'Bob', role: 'Designer' }"
          />
          <D1TableFlexRecord
            index="foot-bypass-lazy"
            :isFoot="true"
            :lazy="true"
            :defaultHeight="60"
            :columns="['name', 'role']"
            :item="{ name: 'Total', role: '2' }"
          >
            <template #foot-role="{ value }">
              <span data-testid="record-foot-named">F:{{ value }}</span>
            </template>
            <template #foot-default="{ index, value }">
              <span :data-testid="'record-foot-default-' + index">FD:{{ value }}</span>
            </template>
          </D1TableFlexRecord>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await waitFor(() => {
      const rows = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexRecord')
      expect(rows.length).toBe(4)

      // 0. Header row ignores lazy & defaultHeight and projects #header-* / #header-default
      expect(rows[0]).not.toHaveClass('d1-tableFlexRecord--lazy')
      expect(rows[0].style.getPropertyValue('--d1-tableFlexRecord-sys-minHeight')).toBe('')
      expect(canvas.getByTestId('record-header-named')).toHaveTextContent('H:Name')
      expect(canvas.getByTestId('record-header-default-role')).toHaveTextContent('HD:Role')

      // 1. Data row with defaultHeight=0 normalizes to 0px and projects #<col> / #default
      expect(rows[1]).toHaveClass('d1-tableFlexRecord--lazy')
      expect(rows[1].style.getPropertyValue('--d1-tableFlexRecord-sys-minHeight')).toBe('0px')
      expect(canvas.getByTestId('record-cell-named')).toHaveTextContent('C:Alice')
      expect(canvas.getByTestId('record-cell-default-role')).toHaveTextContent('CD:Engineer')

      // 2. Negative defaultHeight is ignored (empty CSS var)
      expect(rows[2]).toHaveClass('d1-tableFlexRecord--lazy')
      expect(rows[2].style.getPropertyValue('--d1-tableFlexRecord-sys-minHeight')).toBe('')

      // 3. Footer row ignores lazy & defaultHeight and projects #foot-* / #foot-default
      expect(rows[3]).not.toHaveClass('d1-tableFlexRecord--lazy')
      expect(rows[3].style.getPropertyValue('--d1-tableFlexRecord-sys-minHeight')).toBe('')
      expect(canvas.getByTestId('record-foot-named')).toHaveTextContent('F:2')
      expect(canvas.getByTestId('record-foot-default-name')).toHaveTextContent('FD:Total')
    })
  }
}`,...R.parameters?.docs?.source}}}})))()}export{F as a,w as c,N as i,T as l,M as n,I as o,P as r,B as s,E as t};