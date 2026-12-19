import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,Tn as r,gn as i,mn as a,vn as o,vr as s,yr as c}from"./iframe-DVSrIVEG.js";import{t as l}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as u,f as d,n as f,o as ee,s as te,t as ne}from"./wiki-DjMatuzr.js";import{a as p,i as m,n as h,t as g}from"./ScrollSticky-Ds1GzqcJ.js";import{n as _,t as v}from"./D1Skeleton-F1XB6x8C.js";import{n as y,t as b}from"./D1TableRecord-C-IJ8QxR.js";var x;function S(){return(S=e((()=>{m(),x={lazy:!0,page:1,stickyScrollBottom:!0}})))()}var C;function w(){return(w=e((()=>{y(),C=b})))()}var T;function E(){return(E=e((()=>{S(),T={...x}})))()}var D;function O(){return(O=e((()=>{a(),S(),h(),w(),E(),D=o({name:`D1Table`,inheritAttrs:!1,__name:`D1Table`,props:r({caption:{},captionDecorative:{type:Boolean},list:{},search:{},searchColumns:{},searchOptions:{},sort:{},sortDir:{},sortFunction:{type:Function},page:{},rows:{},stickyScrollBottom:{type:Boolean},isSkeleton:{type:Boolean},stickyLeft:{},tableItemAttrs:{},tableItemColumnAttrs:{},selected:{},stickyTop:{},keyValue:{},lazy:{type:Boolean},defaultHeight:{},tableRecordAttrs:{},tableRowAttrs:{},columns:{},columnsWidth:{},header:{},foot:{},headerTop:{type:Boolean},captionBottom:{type:Boolean},bleed:{type:Boolean}},T),emits:[`sort`],setup(e,{expose:t,emit:n}){let r=n,a=e,o=i(()=>({main:{"d1-table":!0,"d1-table--headerTop":a.headerTop,"d1-table--captionBottom":a.captionBottom,"d1-table--bleed":a.bleed}})),s=i(()=>({})),c=new p(`d1.table`,a,{emits:r,classes:o,styles:s,components:{tableRecord:C,scrollSticky:g}}),l=c.render();return t(c.expose()),l}})})))()}var k;function A(){return(A=e((()=>{O(),k=D})))()}var j,M,N,P;function F(){return(F=e((()=>{ne(),E(),j=[{name:`bleed`,type:`boolean`},{name:`caption`,type:`string | number`},{name:`captionBottom`,type:`boolean`},{name:`captionDecorative`,type:`boolean`},{name:`columns`,type:`string[]`},{name:`columnsWidth`,type:`Record<string, string | number>`},{name:`defaultHeight`,type:`string | number`},{name:`foot`,type:`TableHeader<TableHeaderItemProps> | TableHeaders<TableHeaderItemProps>`},{name:`header`,type:`TableHeader<TableHeaderItemProps> | TableHeaders<TableHeaderItemProps>`},{name:`headerTop`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`keyValue`,type:`string`},{name:`lazy`,type:`boolean`},{name:`list`,type:`(TableItemProps[] & TableList<TableItemProps>)`},{name:`page`,type:`string | number`},{name:`rows`,type:`string | number`},{name:`search`,type:`string`},{name:`searchColumns`,type:`string[]`},{name:`searchOptions`,type:`SearchOptions`},{name:`selected`,type:`string | string[]`},{name:`sort`,type:`SortColumn`},{name:`sortDir`,type:`string`,option:[`asc`,`desc`]},{name:`sortFunction`,type:`SortFunction<TableItemProps>`},{name:`stickyLeft`,type:`string[]`},{name:`stickyScrollBottom`,type:`boolean`},{name:`stickyTop`,type:`string[]`},{name:`tableItemAttrs`,type:`ConstrBind<TableItemProps>`},{name:`tableItemColumnAttrs`,type:`Record<string, ConstrBind<TableItemProps>>`},{name:`tableRecordAttrs`,type:`ConstrBind<TableRecordProps>`},{name:`tableRowAttrs`,type:`Record<string, ConstrBind<TableRecordProps>>`}],M=[{name:`body`,description:`Slot for custom table body content /
Слот для пользовательского содержимого тела таблицы`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`foot`,description:`Slot for custom table footer content /
Слот для пользовательского содержимого подвала таблицы`,properties:[{name:`props`,type:`({ columns: string[]; }) | undefined`}]},{name:`header`,description:`Slot for custom table header content /
Слот для пользовательского содержимого шапки таблицы`,properties:[{name:`props`,type:`({ columns: string[]; }) | undefined`}]},{name:`items`,description:`Slot for custom table items content /
Слот для пользовательского содержимого элементов таблицы`,properties:[{name:`props`,type:`({ columns: string[]; }) | undefined`}]}],N=[{name:`sort`,description:`Event triggered when sort button is clicked / Событие, вызываемое при клике по кнопке сортировки`,properties:[{name:`item`,type:`SortColumnItem`}]}],P={component:`Table`,props:j,slots:M,events:N,defaults:T,wikiDesign:f}})))()}var I;function L(){return(L=e((()=>{d(),ee(),F(),I=new u(P.component,P.props,P.defaults,P.wikiDesign,te,l)})))()}var R=t({Table:()=>W,TableBasic:()=>G,TableSearch:()=>J,TableSlots:()=>K,TableSort:()=>q,TableTestCaptionColgroupAndFoot:()=>Y,TableTestPaginationAndSortOptions:()=>X,TableTestSelectionAttrsDefaultSlotsAndSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>U}),z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{s(),A(),L(),_(),a(),c(),{expect:z,within:B,userEvent:V,waitFor:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/Table`,component:k,parameters:{design:`d1`,docs:{description:{component:I.getDescription()}}},argTypes:I.getWiki(),args:I.getValues()},W={render:e=>({components:{D1Table:k},setup:()=>({args:e}),template:`
      <D1Table v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-table`);await z(t).toBeInTheDocument();let n=e.querySelector(`table.d1-table__table`);await z(n).toBeInTheDocument()}},G={name:`Базовый`,render:()=>({components:{D1Table:k},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--padding" style="max-height: 360px;">
          <D1Table
            :columns="['id', 'name', 'status', 'role', 'email', 'age', 'country', 'city', 'salary']"
            :headerTop="true"
            :stickyLeft="['name']"
            :header="[
              {
                id: { label: 'ID', rowspan: 2, description: 'Index', tooltipLabel: 'Identifier', tooltipDescription: 'Unique number of the record.' },
                name: { label: 'Main info', colspan: 2, align: 'center', tooltipLabel: 'General info', tooltipDescription: 'Full name and active status.' },
                status: { style: { display: 'none' } },
                role: { label: 'Work', colspan: 3, align: 'center', tooltipLabel: 'Employment details', tooltipDescription: 'Job title, contact email, and age.' },
                email: { style: { display: 'none' } },
                age: { style: { display: 'none' } },
                country: { label: 'Address', colspan: 3, align: 'center', tooltipLabel: 'Location & Compensation', tooltipDescription: 'Location details and current salary.' },
                city: { style: { display: 'none' } },
                salary: { style: { display: 'none' } }
              },
              {
                id: '*none',
                name: 'Name',
                status: 'Status',
                role: 'Role',
                email: 'Email',
                age: 'Age',
                country: 'Country',
                city: 'City',
                salary: 'Salary'
              }
            ]"
            :tableItemColumnAttrs="{ id: { align: 'right' }, age: { align: 'right' }, salary: { align: 'right' } }"
            :list="[
              { id: '1', name: 'Alice Smith', status: 'Active', role: 'Developer', email: 'alice.smith@example.com', age: 28, country: 'USA', city: 'New York', salary: '$9,500' },
              { id: '2', name: 'Bob Johnson', status: 'Pending', role: 'Designer', email: 'bob.johnson@example.com', age: 34, country: 'UK', city: 'London', salary: '$8,500' },
              { id: '3', name: 'Charlie Brown', status: 'Inactive', role: 'Manager', email: 'charlie.brown@example.com', age: 42, country: 'France', city: 'Paris', salary: '$12,000' },
              { id: '4', name: 'Diana Prince', status: 'Active', role: 'Analyst', email: 'diana.prince@example.com', age: 30, country: 'Germany', city: 'Berlin', salary: '$9,000' },
              { id: '5', name: 'Edward Norton', status: 'Pending', role: 'Tester', email: 'edward.norton@example.com', age: 26, country: 'Japan', city: 'Tokyo', salary: '$7,000' },
              { id: '6', name: 'Fiona Gallagher', status: 'Active', role: 'DevOps Engineer', email: 'fiona.gallagher@example.com', age: 31, country: 'Australia', city: 'Sydney', salary: '$10,500' },
              { id: '7', name: 'George Clark', status: 'Inactive', role: 'Architect', email: 'george.clark@example.com', age: 45, country: 'Canada', city: 'Toronto', salary: '$14,000' },
              { id: '8', name: 'Hannah Abbott', status: 'Active', role: 'Support Specialist', email: 'hannah.abbott@example.com', age: 25, country: 'Singapore', city: 'Singapore', salary: '$6,000' },
              { id: '9', name: 'Ian Wright', status: 'Pending', role: 'Developer', email: 'ian.wright@example.com', age: 29, country: 'USA', city: 'New York', salary: '$9,200' },
              { id: '10', name: 'Julia Roberts', status: 'Active', role: 'Designer', email: 'julia.roberts@example.com', age: 37, country: 'UK', city: 'London', salary: '$8,800' },
              { id: '11', name: 'Kevin Bacon', status: 'Inactive', role: 'Manager', email: 'kevin.bacon@example.com', age: 50, country: 'France', city: 'Paris', salary: '$13,000' },
              { id: '12', name: 'Laura Croft', status: 'Active', role: 'Analyst', email: 'laura.croft@example.com', age: 32, country: 'Germany', city: 'Berlin', salary: '$9,400' },
              { id: '13', name: 'Michael Scott', status: 'Pending', role: 'Tester', email: 'michael.scott@example.com', age: 41, country: 'Japan', city: 'Tokyo', salary: '$7,500' },
              { id: '14', name: 'Nina Williams', status: 'Active', role: 'DevOps Engineer', email: 'nina.williams@example.com', age: 27, country: 'Australia', city: 'Sydney', salary: '$10,000' },
              { id: '15', name: 'Oliver Twist', status: 'Inactive', role: 'Architect', email: 'oliver.twist@example.com', age: 38, country: 'Canada', city: 'Toronto', salary: '$13,500' },
              { id: '16', name: 'Paula Abdul', status: 'Active', role: 'Support Specialist', email: 'paula.abdul@example.com', age: 33, country: 'Singapore', city: 'Singapore', salary: '$6,200' },
              { id: '17', name: 'Quinn Fabray', status: 'Pending', role: 'Developer', email: 'quinn.fabray@example.com', age: 24, country: 'USA', city: 'New York', salary: '$8,800' },
              { id: '18', name: 'Rachel Green', status: 'Active', role: 'Designer', email: 'rachel.green@example.com', age: 29, country: 'UK', city: 'London', salary: '$8,600' },
              { id: '19', name: 'Sam Winchester', status: 'Inactive', role: 'Manager', email: 'sam.winchester@example.com', age: 36, country: 'France', city: 'Paris', salary: '$11,500' },
              { id: '20', name: 'Tina Fey', status: 'Active', role: 'Analyst', email: 'tina.fey@example.com', age: 39, country: 'Germany', city: 'Berlin', salary: '$9,800' },
              { id: '21', name: 'Uriel Septim', status: 'Pending', role: 'Tester', email: 'uriel.septim@example.com', age: 48, country: 'Japan', city: 'Tokyo', salary: '$7,800' },
              { id: '22', name: 'Victoria Beckham', status: 'Active', role: 'DevOps Engineer', email: 'victoria.beckham@example.com', age: 35, country: 'Australia', city: 'Sydney', salary: '$11,000' },
              { id: '23', name: 'Will Smith', status: 'Inactive', role: 'Architect', email: 'will.smith@example.com', age: 43, country: 'Canada', city: 'Toronto', salary: '$14,500' },
              { id: '24', name: 'Xena Warrior', status: 'Active', role: 'Support Specialist', email: 'xena.warrior@example.com', age: 30, country: 'Singapore', city: 'Singapore', salary: '$6,500' }
            ]"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-table`);await z(t).toBeInTheDocument(),await z(t).toHaveClass(`d1-table--headerTop`);let n=e.querySelectorAll(`colgroup.d1-table__colgroup col.d1-table__col`);await z(n.length).toBe(9);let r=e.querySelectorAll(`thead.d1-table__header tr`);await z(r.length).toBe(2);let i=r[0].querySelector(`th[data-index="id"]`),a=r[0].querySelector(`th[data-index="name"]`),o=r[0].querySelector(`th[data-index="role"]`),s=r[0].querySelector(`th[data-index="country"]`);await z(i).toHaveAttribute(`rowspan`,`2`),await z(a).toHaveAttribute(`colspan`,`2`),await z(o).toHaveAttribute(`colspan`,`3`),await z(s).toHaveAttribute(`colspan`,`3`);let c=r[1].querySelector(`th[data-index="id"]`);await z(c?.className).toContain(`--none`);let l=e.querySelectorAll(`tbody.d1-table__items tr`);await z(l.length).toBe(24);let u=l[0].querySelector(`td[data-index="name"]`),d=l[0].querySelector(`td[data-index="salary"]`);await z(u?.className).toContain(`--stickyLeft`),await z(d?.className).toContain(`--align--right`)}},K={name:`Использование слотов`,render:()=>({components:{D1Table:k},template:`
        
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
              <th :colspan="columns.length">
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`table.d1-table__table`);await z(t).toBeInTheDocument();let n=t?.querySelector(`caption.d1-table__caption`);await z(n).toHaveTextContent(`Table Caption`),await z(n).toHaveTextContent(`Caption Slot: Users List`),await z(t).toHaveTextContent(`Body Slot (custom table body content)`);let r=t?.querySelector(`thead.d1-table__header`);await z(r).toHaveTextContent(`Header Slot (custom header row)`),await z(r?.querySelector(`th[data-index="name"]`)).toHaveTextContent(`Header Cell Slot: Name`),await z(r?.querySelector(`th[data-index="name"]`)).toHaveAttribute(`scope`,`col`);let i=t?.querySelector(`tbody.d1-table__items`);await z(i).toHaveTextContent(`Cell Slot: Alice`),await z(i).toHaveTextContent(`Cell Slot: Bob`),await z(i).toHaveTextContent(`Items Slot (inside tbody)`);let a=t?.querySelector(`tfoot.d1-table__foot`);await z(a).toHaveTextContent(`Foot Slot (custom footer row)`);let o=a?.querySelector(`th[data-index="name"]`);await z(o).toHaveTextContent(`Foot Cell Slot: 2 users`),await z(o).not.toHaveAttribute(`scope`)}},q={name:`Сортировка`,render:()=>({components:{D1Table:k},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`thead th[data-index="age"]`),r=e.querySelector(`thead th[data-index="name"]`),i=()=>e.querySelector(`tbody tr td[data-index="name"]`)?.textContent?.trim();await z(n).toHaveAttribute(`aria-sort`,`descending`),await z(r).not.toHaveAttribute(`aria-sort`),await z(i()).toBe(`Charlie Brown`);let a=n?.querySelector(`[role="button"], button`),o=r?.querySelector(`[role="button"], button`);await z(a).toBeInTheDocument(),await z(o).toBeInTheDocument(),await t(`Clicking active descending Age sort resets sorting to original order`,async()=>{await V.click(a),await z(n).not.toHaveAttribute(`aria-sort`),await z(i()).toBe(`Alice Smith`)}),await t(`First click on Name sorts ascending`,async()=>{await V.click(o),await z(r).toHaveAttribute(`aria-sort`,`ascending`),await z(i()).toBe(`Alice Smith`)}),await t(`Second click on Name sorts descending`,async()=>{await V.click(o),await z(r).toHaveAttribute(`aria-sort`,`descending`),await z(i()).toBe(`Edward Norton`)}),await t(`Third click on Name resets sorting`,async()=>{await V.click(o),await z(r).not.toHaveAttribute(`aria-sort`),await z(i()).toBe(`Alice Smith`)})}},J={name:`Поиск`,render:()=>({components:{D1Table:k},setup(){return{searchValue:n(`an`)}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e).getByPlaceholderText(`Search name or role...`);await H(()=>{let t=e.querySelectorAll(`tbody.d1-table__items tr`);z(t.length).toBeGreaterThan(0),z(t.length).toBeLessThan(12)}),await t(`Filter rows down to a single match by role`,async()=>{await V.clear(n),await V.type(n,`Director`),await H(()=>{let t=e.querySelectorAll(`tbody.d1-table__items tr`);z(t.length).toBe(1),z(t[0]).toHaveTextContent(`Liam Neeson`)})}),await t(`Clearing search restores all rows`,async()=>{await V.clear(n),await H(()=>{let t=e.querySelectorAll(`tbody.d1-table__items tr`);z(t.length).toBe(12)})})}},Y={name:`Тест: Режимы подписи, bleed, ширины colgroup, автоопределение колонок и слоты подвала`,render:()=>({components:{D1Table:k},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=B(e),n=t.getByTestId(`table-caption-bottom-wrapper`),r=n.querySelector(`.d1-table`);await z(r).toBeInTheDocument(),await z(r?.tagName).toBe(`DIV`),await z(r).toHaveClass(`d1-table--captionBottom`),await z(r).toHaveClass(`d1-table--bleed`);let i=n.querySelector(`caption.d1-table__caption`);await z(i).toHaveTextContent(`Quarterly Revenue`),await z(i).toHaveAttribute(`aria-live`,`polite`),await z(i).toHaveAttribute(`aria-atomic`,`true`),await z(i).not.toHaveAttribute(`aria-hidden`);let a=n.querySelector(`col[data-col="quarter"]`),o=n.querySelector(`col[data-col="revenue"]`);await z(a?.style.width).toBe(`120px`),await z(o?.style.width).toBe(`45%`);let s=n.querySelectorAll(`tfoot.d1-table__foot tr`);await z(s.length).toBe(2),n.querySelectorAll(`tfoot.d1-table__foot th`).forEach(e=>{z(e).not.toHaveAttribute(`scope`)}),await z(n.querySelectorAll(`[data-testid="foot-revenue-slot"]`).length).toBe(2),await z(n.querySelectorAll(`[data-testid="foot-default-slot"]`).length).toBe(2);let c=t.getByTestId(`table-caption-decorative-wrapper`).querySelector(`caption.d1-table__caption`);await z(c).toHaveTextContent(`Decorative caption`),await z(c).toHaveAttribute(`aria-hidden`,`true`),await z(c).not.toHaveAttribute(`aria-live`)}},X={name:`Тест: Пагинация, кастомная sortFunction, мультисортировка и событие @sort`,render:()=>({components:{D1Table:k},setup(){let e=n(1),t=n(`none`);return{currentPage:e,lastSortEvent:t,onSort:e=>{t.value=(e.column||`none`)+`:`+(e.dir||`none`)},sortByPriority:(e,t)=>Number(e.priority??0)-Number(t.priority??0)}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e),r=n.getByTestId(`table-pagination-wrapper`),i=()=>Array.from(r.querySelectorAll(`tbody tr td[data-index="name"]`)).map(e=>e.textContent?.trim());await z(i()).toEqual([`Row One`,`Row Two`]),await t(`Switch to Page 2 slices rows 3 and 4`,async()=>{await V.click(n.getByRole(`button`,{name:`Page 2`})),await z(i()).toEqual([`Row Three`,`Row Four`])}),await t(`Out-of-range page caps at last available page (row 5)`,async()=>{await V.click(n.getByRole(`button`,{name:`Page 5 (Capped)`})),await z(i()).toEqual([`Row Five`])}),await t(`Clicking sortable column header emits @sort payload`,async()=>{let e=r.querySelector(`thead th[data-index="name"] [role="button"], thead th[data-index="name"] button`);await z(e).toBeInTheDocument(),await V.click(e),await z(n.getByTestId(`table-sort-emitted`)).toHaveTextContent(`name:asc`)});let a=n.getByTestId(`table-custom-sort-wrapper`),o=Array.from(a.querySelectorAll(`tbody tr td[data-index="name"]`)).map(e=>e.textContent?.trim());await z(o).toEqual([`High`,`Medium`,`Low`])}},Z={name:`Тест: Выделение, отключенные строки, stickyTop, атрибуты, слоты по умолчанию и скелетон`,render:()=>({components:{D1Table:k,D1Skeleton:v},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=B(e),n=t.getByTestId(`table-selection-wrapper`),r=n.querySelector(`tbody tr[data-key="1"]`),i=n.querySelector(`tbody tr[data-key="2"]`),a=n.querySelector(`tbody tr[data-key="3"]`);await z(r).toHaveAttribute(`data-record-shared`,`yes`),await z(r?.querySelector(`td[data-index="id"]`)?.className).toContain(`--stickyTop`),await z(r?.querySelector(`td[data-index="id"]`)).toHaveAttribute(`data-cell-shared`,`yes`),await z(i).toHaveAttribute(`aria-selected`,`true`),await z(i).toHaveAttribute(`data-row-target`,`selected-row`),await z(i).toHaveAttribute(`data-record-shared`,`yes`),await z(a).toHaveAttribute(`aria-disabled`,`true`),await z(n.querySelectorAll(`[data-testid="table-header-default-slot"]`).length).toBe(2),await z(n.querySelectorAll(`[data-testid="table-cell-default-slot"]`).length).toBe(6);let o=t.getByTestId(`table-skeleton-wrapper`).querySelectorAll(`[class*="skeleton__textVariant"]`);await z(o.length).toBeGreaterThanOrEqual(4)}},Q=[`Table`,`TableBasic`,`TableSlots`,`TableSort`,`TableSearch`,`TableTestCaptionColgroupAndFoot`,`TableTestPaginationAndSortOptions`,`TableTestSelectionAttrsDefaultSlotsAndSkeleton`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Базовый',
  render: () => ({
    components: { D1Table },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--padding" style="max-height: 360px;">
          <D1Table
            :columns="['id', 'name', 'status', 'role', 'email', 'age', 'country', 'city', 'salary']"
            :headerTop="true"
            :stickyLeft="['name']"
            :header="[
              {
                id: { label: 'ID', rowspan: 2, description: 'Index', tooltipLabel: 'Identifier', tooltipDescription: 'Unique number of the record.' },
                name: { label: 'Main info', colspan: 2, align: 'center', tooltipLabel: 'General info', tooltipDescription: 'Full name and active status.' },
                status: { style: { display: 'none' } },
                role: { label: 'Work', colspan: 3, align: 'center', tooltipLabel: 'Employment details', tooltipDescription: 'Job title, contact email, and age.' },
                email: { style: { display: 'none' } },
                age: { style: { display: 'none' } },
                country: { label: 'Address', colspan: 3, align: 'center', tooltipLabel: 'Location & Compensation', tooltipDescription: 'Location details and current salary.' },
                city: { style: { display: 'none' } },
                salary: { style: { display: 'none' } }
              },
              {
                id: '*none',
                name: 'Name',
                status: 'Status',
                role: 'Role',
                email: 'Email',
                age: 'Age',
                country: 'Country',
                city: 'City',
                salary: 'Salary'
              }
            ]"
            :tableItemColumnAttrs="{ id: { align: 'right' }, age: { align: 'right' }, salary: { align: 'right' } }"
            :list="[
              { id: '1', name: 'Alice Smith', status: 'Active', role: 'Developer', email: 'alice.smith@example.com', age: 28, country: 'USA', city: 'New York', salary: '$9,500' },
              { id: '2', name: 'Bob Johnson', status: 'Pending', role: 'Designer', email: 'bob.johnson@example.com', age: 34, country: 'UK', city: 'London', salary: '$8,500' },
              { id: '3', name: 'Charlie Brown', status: 'Inactive', role: 'Manager', email: 'charlie.brown@example.com', age: 42, country: 'France', city: 'Paris', salary: '$12,000' },
              { id: '4', name: 'Diana Prince', status: 'Active', role: 'Analyst', email: 'diana.prince@example.com', age: 30, country: 'Germany', city: 'Berlin', salary: '$9,000' },
              { id: '5', name: 'Edward Norton', status: 'Pending', role: 'Tester', email: 'edward.norton@example.com', age: 26, country: 'Japan', city: 'Tokyo', salary: '$7,000' },
              { id: '6', name: 'Fiona Gallagher', status: 'Active', role: 'DevOps Engineer', email: 'fiona.gallagher@example.com', age: 31, country: 'Australia', city: 'Sydney', salary: '$10,500' },
              { id: '7', name: 'George Clark', status: 'Inactive', role: 'Architect', email: 'george.clark@example.com', age: 45, country: 'Canada', city: 'Toronto', salary: '$14,000' },
              { id: '8', name: 'Hannah Abbott', status: 'Active', role: 'Support Specialist', email: 'hannah.abbott@example.com', age: 25, country: 'Singapore', city: 'Singapore', salary: '$6,000' },
              { id: '9', name: 'Ian Wright', status: 'Pending', role: 'Developer', email: 'ian.wright@example.com', age: 29, country: 'USA', city: 'New York', salary: '$9,200' },
              { id: '10', name: 'Julia Roberts', status: 'Active', role: 'Designer', email: 'julia.roberts@example.com', age: 37, country: 'UK', city: 'London', salary: '$8,800' },
              { id: '11', name: 'Kevin Bacon', status: 'Inactive', role: 'Manager', email: 'kevin.bacon@example.com', age: 50, country: 'France', city: 'Paris', salary: '$13,000' },
              { id: '12', name: 'Laura Croft', status: 'Active', role: 'Analyst', email: 'laura.croft@example.com', age: 32, country: 'Germany', city: 'Berlin', salary: '$9,400' },
              { id: '13', name: 'Michael Scott', status: 'Pending', role: 'Tester', email: 'michael.scott@example.com', age: 41, country: 'Japan', city: 'Tokyo', salary: '$7,500' },
              { id: '14', name: 'Nina Williams', status: 'Active', role: 'DevOps Engineer', email: 'nina.williams@example.com', age: 27, country: 'Australia', city: 'Sydney', salary: '$10,000' },
              { id: '15', name: 'Oliver Twist', status: 'Inactive', role: 'Architect', email: 'oliver.twist@example.com', age: 38, country: 'Canada', city: 'Toronto', salary: '$13,500' },
              { id: '16', name: 'Paula Abdul', status: 'Active', role: 'Support Specialist', email: 'paula.abdul@example.com', age: 33, country: 'Singapore', city: 'Singapore', salary: '$6,200' },
              { id: '17', name: 'Quinn Fabray', status: 'Pending', role: 'Developer', email: 'quinn.fabray@example.com', age: 24, country: 'USA', city: 'New York', salary: '$8,800' },
              { id: '18', name: 'Rachel Green', status: 'Active', role: 'Designer', email: 'rachel.green@example.com', age: 29, country: 'UK', city: 'London', salary: '$8,600' },
              { id: '19', name: 'Sam Winchester', status: 'Inactive', role: 'Manager', email: 'sam.winchester@example.com', age: 36, country: 'France', city: 'Paris', salary: '$11,500' },
              { id: '20', name: 'Tina Fey', status: 'Active', role: 'Analyst', email: 'tina.fey@example.com', age: 39, country: 'Germany', city: 'Berlin', salary: '$9,800' },
              { id: '21', name: 'Uriel Septim', status: 'Pending', role: 'Tester', email: 'uriel.septim@example.com', age: 48, country: 'Japan', city: 'Tokyo', salary: '$7,800' },
              { id: '22', name: 'Victoria Beckham', status: 'Active', role: 'DevOps Engineer', email: 'victoria.beckham@example.com', age: 35, country: 'Australia', city: 'Sydney', salary: '$11,000' },
              { id: '23', name: 'Will Smith', status: 'Inactive', role: 'Architect', email: 'will.smith@example.com', age: 43, country: 'Canada', city: 'Toronto', salary: '$14,500' },
              { id: '24', name: 'Xena Warrior', status: 'Active', role: 'Support Specialist', email: 'xena.warrior@example.com', age: 30, country: 'Singapore', city: 'Singapore', salary: '$6,500' }
            ]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector<HTMLElement>('.d1-table')
    await expect(rootElement).toBeInTheDocument()
    await expect(rootElement).toHaveClass('d1-table--headerTop')

    const colElements = canvasElement.querySelectorAll<HTMLElement>('colgroup.d1-table__colgroup col.d1-table__col')
    await expect(colElements.length).toBe(9)

    const headerRows = canvasElement.querySelectorAll<HTMLElement>('thead.d1-table__header tr')
    await expect(headerRows.length).toBe(2)

    const identifierHeader = headerRows[0].querySelector<HTMLElement>('th[data-index="id"]')
    const mainInfoHeader = headerRows[0].querySelector<HTMLElement>('th[data-index="name"]')
    const workHeader = headerRows[0].querySelector<HTMLElement>('th[data-index="role"]')
    const addressHeader = headerRows[0].querySelector<HTMLElement>('th[data-index="country"]')

    await expect(identifierHeader).toHaveAttribute('rowspan', '2')
    await expect(mainInfoHeader).toHaveAttribute('colspan', '2')
    await expect(workHeader).toHaveAttribute('colspan', '3')
    await expect(addressHeader).toHaveAttribute('colspan', '3')

    const hiddenSecondRowIdHeader = headerRows[1].querySelector<HTMLElement>('th[data-index="id"]')
    await expect(hiddenSecondRowIdHeader?.className).toContain('--none')

    const bodyRows = canvasElement.querySelectorAll<HTMLElement>('tbody.d1-table__items tr')
    await expect(bodyRows.length).toBe(24)

    const firstNameCell = bodyRows[0].querySelector<HTMLElement>('td[data-index="name"]')
    const firstSalaryCell = bodyRows[0].querySelector<HTMLElement>('td[data-index="salary"]')
    await expect(firstNameCell?.className).toContain('--stickyLeft')
    await expect(firstSalaryCell?.className).toContain('--align--right')
  }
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
              <th :colspan="columns.length">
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
    const footerNameCell = footerSection?.querySelector<HTMLElement>('th[data-index="name"]')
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
    footerHeaderCells.forEach((footerHeaderCell) => {
      expect(footerHeaderCell).not.toHaveAttribute('scope')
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
}`,...Z.parameters?.docs?.source}}}})))()}export{K as a,I as c,J as i,L as l,W as n,q as o,G as r,$ as s,R as t};