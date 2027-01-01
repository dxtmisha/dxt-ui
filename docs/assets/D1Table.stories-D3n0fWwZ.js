import{n as z,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as r,Yn as i,dr as g,rr as p,vi as m,yi as c}from"./iframe-iCmjGDZ9.js";import{t as l}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as u,o,s,t as h}from"./wiki-DYkaeY2K.js";import{a,i as _,n as v,t as ee}from"./ScrollSticky-DYa3aXsy.js";import{n as te,t as y}from"./D1Skeleton-Th4b0LdO.js";import{n as b,t as x}from"./D1TableRecord-B6837qEN.js";var S;function C(){return(C=z((()=>{a(),S={page:1,stickyScrollBottom:!0}})))()}var w;function T(){return(T=z((()=>{b(),w=x})))()}var E;function D(){return(D=z((()=>{C(),E={...S}})))()}var O;function k(){return(k=z((()=>{r(),C(),v(),T(),D(),O=p({name:`D1Table`,inheritAttrs:!1,__name:`D1Table`,props:g({caption:{},captionDecorative:{type:Boolean},list:{},search:{},searchColumns:{},searchOptions:{},sort:{},sortDir:{},sortFunction:{type:Function},page:{},rows:{},stickyScrollBottom:{type:Boolean},isSkeleton:{type:Boolean},stickyLeft:{},tableItemAttrs:{},tableItemColumnAttrs:{},selected:{},stickyTop:{},keyValue:{},lazy:{type:Boolean},defaultHeight:{},tableRecordAttrs:{},tableRowAttrs:{},columns:{},columnsWidth:{},header:{},foot:{},virtualChunkSize:{},virtualInitialCount:{},virtualMinCount:{},virtualOverscan:{},virtualThreshold:{},headerTop:{type:Boolean},captionBottom:{type:Boolean},bleed:{type:Boolean}},E),emits:[`sort`],setup(e,{expose:t,emit:n}){let r=e,g=i(()=>({main:{"d1-table":!0,"d1-table--headerTop":r.headerTop,"d1-table--captionBottom":r.captionBottom,"d1-table--bleed":r.bleed}})),p=i(()=>({})),m=new _(`d1.table`,r,{emits:n,classes:g,styles:p,components:{tableRecord:w,scrollSticky:ee}}),c=m.render();return t(m.expose()),c}})})))()}var A;function j(){return(j=z((()=>{k(),A=O})))()}var M,N,P,F;function I(){return(I=z((()=>{h(),D(),M=[{name:`bleed`,type:`boolean`},{name:`caption`,type:`string | number`},{name:`captionBottom`,type:`boolean`},{name:`captionDecorative`,type:`boolean`},{name:`columns`,type:`string[]`},{name:`columnsWidth`,type:`Record<string, string | number>`},{name:`defaultHeight`,type:`string | number`},{name:`foot`,type:`TableHeader<TableHeaderItemProps> | TableHeaders<TableHeaderItemProps>`},{name:`header`,type:`TableHeader<TableHeaderItemProps> | TableHeaders<TableHeaderItemProps>`},{name:`headerTop`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`keyValue`,type:`string`},{name:`lazy`,type:`boolean`},{name:`list`,type:`(TableItemProps[] & TableList<TableItemProps>)`},{name:`page`,type:`string | number`},{name:`rows`,type:`string | number`},{name:`search`,type:`string`},{name:`searchColumns`,type:`string[]`},{name:`searchOptions`,type:`SearchOptions`},{name:`selected`,type:`string | string[]`},{name:`sort`,type:`SortColumn`},{name:`sortDir`,type:`string`,option:[`asc`,`desc`]},{name:`sortFunction`,type:`SortFunction<TableItemProps>`},{name:`stickyLeft`,type:`string[]`},{name:`stickyScrollBottom`,type:`boolean`},{name:`stickyTop`,type:`string[]`},{name:`tableItemAttrs`,type:`ConstrBind<TableItemProps>`},{name:`tableItemColumnAttrs`,type:`Record<string, ConstrBind<TableItemProps>>`},{name:`tableRecordAttrs`,type:`ConstrBind<TableRecordProps>`},{name:`tableRowAttrs`,type:`Record<string, ConstrBind<TableRecordProps>>`},{name:`virtualChunkSize`,type:`number`},{name:`virtualInitialCount`,type:`number`},{name:`virtualMinCount`,type:`number`},{name:`virtualOverscan`,type:`number`},{name:`virtualThreshold`,type:`number`}],N=[{name:`body`,description:`Slot for custom table body content /
Слот для пользовательского содержимого тела таблицы`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`foot`,description:`Slot for custom table footer content /
Слот для пользовательского содержимого подвала таблицы`,properties:[{name:`props`,type:`({ columns: string[]; }) | undefined`}]},{name:`header`,description:`Slot for custom table header content /
Слот для пользовательского содержимого шапки таблицы`,properties:[{name:`props`,type:`({ columns: string[]; }) | undefined`}]},{name:`items`,description:`Slot for custom table items content /
Слот для пользовательского содержимого элементов таблицы`,properties:[{name:`props`,type:`({ columns: string[]; }) | undefined`}]}],P=[{name:`sort`,description:`Event triggered when sort button is clicked / Событие, вызываемое при клике по кнопке сортировки`,properties:[{name:`item`,type:`SortColumnItem`}]}],F={component:`Table`,props:M,slots:N,events:P,defaults:E,wikiDesign:u}})))()}var L;function R(){return(R=z((()=>{f(),o(),I(),L=new d(F.component,F.props,F.defaults,F.wikiDesign,s,l)})))()}var t=e({Table:()=>G,TableSearch:()=>J,TableSlots:()=>K,TableSort:()=>q,TableTestCaptionColgroupAndFoot:()=>Y,TableTestPaginationAndSortOptions:()=>X,TableTestSelectionAttrsDefaultSlotsAndSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>W}),B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=z((()=>{m(),j(),R(),te(),r(),c(),{expect:B,within:V,userEvent:H,waitFor:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/Table`,component:A,parameters:{design:`d1`,docs:{description:{component:L.getDescription()}}},argTypes:L.getWiki(),args:L.getValues()},G={render:e=>({components:{D1Table:A},setup:()=>({args:e}),template:`
      <D1Table v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-table`);await B(t).toBeInTheDocument();let n=e.querySelector(`table.d1-table__table`);await B(n).toBeInTheDocument()}},K={name:`Использование слотов`,render:()=>({components:{D1Table:A},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`table.d1-table__table`);await B(t).toBeInTheDocument();let n=t?.querySelector(`caption.d1-table__caption`);await B(n).toHaveTextContent(`Table Caption`),await B(n).toHaveTextContent(`Caption Slot: Users List`),await B(t).toHaveTextContent(`Body Slot (custom table body content)`);let r=t?.querySelector(`thead.d1-table__header`);await B(r).toHaveTextContent(`Header Slot (custom header row)`),await B(r?.querySelector(`th[data-index="name"]`)).toHaveTextContent(`Header Cell Slot: Name`),await B(r?.querySelector(`th[data-index="name"]`)).toHaveAttribute(`scope`,`col`);let i=t?.querySelector(`tbody.d1-table__items`);await B(i).toHaveTextContent(`Cell Slot: Alice`),await B(i).toHaveTextContent(`Cell Slot: Bob`),await B(i).toHaveTextContent(`Items Slot (inside tbody)`);let g=t?.querySelector(`tfoot.d1-table__foot`);await B(g).toHaveTextContent(`Foot Slot (custom footer row)`);let p=g?.querySelector(`th[data-index="id"]`);await B(p).toHaveAttribute(`scope`,`row`);let m=g?.querySelector(`td[data-index="name"]`);await B(m).toHaveTextContent(`Foot Cell Slot: 2 users`),await B(m).not.toHaveAttribute(`scope`)}},q={name:`Сортировка`,render:()=>({components:{D1Table:A},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`thead th[data-index="age"]`),r=e.querySelector(`thead th[data-index="name"]`),i=()=>e.querySelector(`tbody tr td[data-index="name"]`)?.textContent?.trim();await B(n).toHaveAttribute(`aria-sort`,`descending`),await B(r).not.toHaveAttribute(`aria-sort`),await B(i()).toBe(`Charlie Brown`);let g=n?.querySelector(`[role="button"], button`),p=r?.querySelector(`[role="button"], button`);await B(g).toBeInTheDocument(),await B(p).toBeInTheDocument(),await t(`Clicking active descending Age sort resets sorting to original order`,async()=>{await H.click(g),await B(n).not.toHaveAttribute(`aria-sort`),await B(i()).toBe(`Alice Smith`)}),await t(`First click on Name sorts ascending`,async()=>{await H.click(p),await B(r).toHaveAttribute(`aria-sort`,`ascending`),await B(i()).toBe(`Alice Smith`)}),await t(`Second click on Name sorts descending`,async()=>{await H.click(p),await B(r).toHaveAttribute(`aria-sort`,`descending`),await B(i()).toBe(`Edward Norton`)}),await t(`Third click on Name resets sorting`,async()=>{await H.click(p),await B(r).not.toHaveAttribute(`aria-sort`),await B(i()).toBe(`Alice Smith`)})}},J={name:`Поиск`,render:()=>({components:{D1Table:A},setup(){return{searchValue:n(`an`)}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e).getByPlaceholderText(`Search name or role...`);await U(()=>{let t=e.querySelectorAll(`tbody.d1-table__items tr`);B(t.length).toBeGreaterThan(0),B(t.length).toBeLessThan(12)}),await t(`Filter rows down to a single match by role`,async()=>{await H.clear(n),await H.type(n,`Director`),await U(()=>{let t=e.querySelectorAll(`tbody.d1-table__items tr`);B(t.length).toBe(1),B(t[0]).toHaveTextContent(`Liam Neeson`)})}),await t(`Clearing search restores all rows`,async()=>{await H.clear(n),await U(()=>{let t=e.querySelectorAll(`tbody.d1-table__items tr`);B(t.length).toBe(12)})})}},Y={name:`Тест: Режимы подписи, bleed, ширины colgroup, автоопределение колонок и слоты подвала`,render:()=>({components:{D1Table:A},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=V(e),n=t.getByTestId(`table-caption-bottom-wrapper`),r=n.querySelector(`.d1-table`);await B(r).toBeInTheDocument(),await B(r?.tagName).toBe(`DIV`),await B(r).toHaveClass(`d1-table--captionBottom`),await B(r).toHaveClass(`d1-table--bleed`);let i=n.querySelector(`caption.d1-table__caption`);await B(i).toHaveTextContent(`Quarterly Revenue`),await B(i).toHaveAttribute(`aria-live`,`polite`),await B(i).toHaveAttribute(`aria-atomic`,`true`),await B(i).not.toHaveAttribute(`aria-hidden`);let g=n.querySelector(`col[data-col="quarter"]`),p=n.querySelector(`col[data-col="revenue"]`);await B(g?.style.width).toBe(`120px`),await B(p?.style.width).toBe(`45%`);let m=n.querySelectorAll(`tfoot.d1-table__foot tr`);await B(m.length).toBe(2);let c=n.querySelectorAll(`tfoot.d1-table__foot th`);await B(c.length).toBe(2),c.forEach(e=>{B(e).toHaveAttribute(`scope`,`row`)}),await B(n.querySelectorAll(`[data-testid="foot-revenue-slot"]`).length).toBe(2),await B(n.querySelectorAll(`[data-testid="foot-default-slot"]`).length).toBe(2);let l=t.getByTestId(`table-caption-decorative-wrapper`).querySelector(`caption.d1-table__caption`);await B(l).toHaveTextContent(`Decorative caption`),await B(l).toHaveAttribute(`aria-hidden`,`true`),await B(l).not.toHaveAttribute(`aria-live`)}},X={name:`Тест: Пагинация, кастомная sortFunction, мультисортировка и событие @sort`,render:()=>({components:{D1Table:A},setup(){let e=n(1),t=n(`none`);return{currentPage:e,lastSortEvent:t,onSort:e=>{t.value=(e.column||`none`)+`:`+(e.dir||`none`)},sortByPriority:(e,t)=>Number(e.priority??0)-Number(t.priority??0)}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e),r=n.getByTestId(`table-pagination-wrapper`),i=()=>Array.from(r.querySelectorAll(`tbody tr td[data-index="name"]`)).map(e=>e.textContent?.trim());await B(i()).toEqual([`Row One`,`Row Two`]),await t(`Switch to Page 2 slices rows 3 and 4`,async()=>{await H.click(n.getByRole(`button`,{name:`Page 2`})),await B(i()).toEqual([`Row Three`,`Row Four`])}),await t(`Out-of-range page caps at last available page (row 5)`,async()=>{await H.click(n.getByRole(`button`,{name:`Page 5 (Capped)`})),await B(i()).toEqual([`Row Five`])}),await t(`Clicking sortable column header emits @sort payload`,async()=>{let e=r.querySelector(`thead th[data-index="name"] [role="button"], thead th[data-index="name"] button`);await B(e).toBeInTheDocument(),await H.click(e),await B(n.getByTestId(`table-sort-emitted`)).toHaveTextContent(`name:asc`)});let g=n.getByTestId(`table-custom-sort-wrapper`),p=Array.from(g.querySelectorAll(`tbody tr td[data-index="name"]`)).map(e=>e.textContent?.trim());await B(p).toEqual([`High`,`Medium`,`Low`])}},Z={name:`Тест: Выделение, отключенные строки, stickyTop, атрибуты, слоты по умолчанию и скелетон`,render:()=>({components:{D1Table:A,D1Skeleton:y},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=V(e),n=t.getByTestId(`table-selection-wrapper`),r=n.querySelector(`tbody tr[data-key="1"]`),i=n.querySelector(`tbody tr[data-key="2"]`),g=n.querySelector(`tbody tr[data-key="3"]`);await B(r).toHaveAttribute(`data-record-shared`,`yes`),await B(r?.querySelector(`td[data-index="id"]`)?.className).toContain(`--stickyTop`),await B(r?.querySelector(`td[data-index="id"]`)).toHaveAttribute(`data-cell-shared`,`yes`),await B(i).toHaveAttribute(`aria-selected`,`true`),await B(i).toHaveAttribute(`data-row-target`,`selected-row`),await B(i).toHaveAttribute(`data-record-shared`,`yes`),await B(g).toHaveAttribute(`aria-disabled`,`true`),await B(n.querySelectorAll(`[data-testid="table-header-default-slot"]`).length).toBe(2),await B(n.querySelectorAll(`[data-testid="table-cell-default-slot"]`).length).toBe(6);let p=t.getByTestId(`table-skeleton-wrapper`).querySelectorAll(`[class*="skeleton__textVariant"]`);await B(p.length).toBeGreaterThanOrEqual(4)}},Q=[`Table`,`TableSlots`,`TableSort`,`TableSearch`,`TableTestCaptionColgroupAndFoot`,`TableTestPaginationAndSortOptions`,`TableTestSelectionAttrsDefaultSlotsAndSkeleton`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Table },
    setup: () => ({ args }),
    template: \`
      <D1Table v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector<HTMLElement>('.d1-table')
    await expect(rootElement).toBeInTheDocument()

    const tableElement = canvasElement.querySelector<HTMLTableElement>('table.d1-table__table')
    await expect(tableElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Table },
    template: \`
        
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
      
    \`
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка',
  render: () => ({
    components: { D1Table },
    template: \`
        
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
      
    \`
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Поиск',
  render: () => ({
    components: { D1Table },
    setup() {
      return {
        searchValue: ref('an')
      }
    },
    template: \`
        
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
      
    \`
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режимы подписи, bleed, ширины colgroup, автоопределение колонок и слоты подвала',
  render: () => ({
    components: { D1Table },
    template: \`
        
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
      
    \`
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
    template: \`
        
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
      
    \`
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выделение, отключенные строки, stickyTop, атрибуты, слоты по умолчанию и скелетон',
  render: () => ({
    components: { D1Table, D1Skeleton },
    template: \`
        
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
      
    \`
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
}`,...Z.parameters?.docs?.source}}}})))()}export{q as a,R as c,K as i,G as n,$ as o,J as r,L as s,t};