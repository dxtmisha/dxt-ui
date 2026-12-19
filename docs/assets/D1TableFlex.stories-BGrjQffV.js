import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,Tn as r,gn as i,mn as a,vn as o,vr as s,yr as c}from"./iframe-DVSrIVEG.js";import{t as l}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as u,t as ee}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{d,f,n as p,o as m,s as h,t as g}from"./wiki-DjMatuzr.js";import{a as _,i as te,n as ne,r as re,t as v}from"./ScrollSticky-Ds1GzqcJ.js";import{n as ie,t as ae}from"./D1Skeleton-F1XB6x8C.js";import{n as oe,t as y}from"./D1TableFlexRecord-C5jhGD-u.js";var b,x,S;function C(){return(C=e((()=>{ee(),te(),b={lazy:!0,page:1,stickyScrollBottom:!0},x=class extends re{get aria(){return u.role(`table`)}get ariaSection(){return u.role(`rowgroup`)}get binds(){return{...super.binds,...this.aria}}get bindsSection(){return{...super.bindsSection,...this.ariaSection}}get tag(){return`div`}get tagCaption(){return`div`}get tagColgroup(){}get tagFoot(){return`div`}get tagHeader(){return`div`}get tagItems(){return`div`}},S=class extends _{constructor(e,t,n,r=x){super(e,t,n,r)}initClasses(){return{main:{},table:this.naming.getSubClass(`table`),colgroup:this.naming.getSubClass(`colgroup`),col:this.naming.getSubClass(`col`),header:this.naming.getSubClass(`header`),foot:this.naming.getSubClass(`foot`),items:this.naming.getSubClass(`items`),caption:this.naming.getSubClass(`caption`)}}}})))()}var w;function T(){return(T=e((()=>{oe(),w=y})))()}var E;function D(){return(D=e((()=>{C(),E={...b}})))()}var O;function k(){return(k=e((()=>{a(),C(),ne(),T(),D(),O=o({name:`D1TableFlex`,inheritAttrs:!1,__name:`D1TableFlex`,props:r({caption:{},captionDecorative:{type:Boolean},list:{},search:{},searchColumns:{},searchOptions:{},sort:{},sortDir:{},sortFunction:{type:Function},page:{},rows:{},stickyScrollBottom:{type:Boolean},isSkeleton:{type:Boolean},stickyLeft:{},tableItemAttrs:{},tableItemColumnAttrs:{},selected:{},stickyTop:{},keyValue:{},lazy:{type:Boolean},defaultHeight:{},tableRecordAttrs:{},tableRowAttrs:{},columns:{},columnsWidth:{},header:{},foot:{},headerTop:{type:Boolean},captionBottom:{type:Boolean},bleed:{type:Boolean}},E),emits:[`sort`],setup(e,{expose:t,emit:n}){let r=n,a=e,o=i(()=>({main:{"d1-tableFlex":!0,"d1-tableFlex--headerTop":a.headerTop,"d1-tableFlex--captionBottom":a.captionBottom,"d1-tableFlex--bleed":a.bleed}})),s=i(()=>({})),c=new S(`d1.tableFlex`,a,{emits:r,classes:o,styles:s,components:{tableRecord:w,scrollSticky:v}}),l=c.render();return t(c.expose()),l}})})))()}var A;function j(){return(j=e((()=>{k(),A=O})))()}var M,N,P,F;function I(){return(I=e((()=>{g(),D(),M=[{name:`bleed`,type:`boolean`},{name:`caption`,type:`string | number`},{name:`captionBottom`,type:`boolean`},{name:`captionDecorative`,type:`boolean`},{name:`columns`,type:`string[]`},{name:`columnsWidth`,type:`Record<string, string | number>`},{name:`defaultHeight`,type:`string | number`},{name:`foot`,type:`TableHeader<TableFlexHeaderItemProps> | TableHeaders<TableFlexHeaderItemProps>`},{name:`header`,type:`TableHeader<TableFlexHeaderItemProps> | TableHeaders<TableFlexHeaderItemProps>`},{name:`headerTop`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`keyValue`,type:`string`},{name:`lazy`,type:`boolean`},{name:`list`,type:`(TableFlexItemProps[] & TableList<TableFlexItemProps>)`},{name:`page`,type:`string | number`},{name:`rows`,type:`string | number`},{name:`search`,type:`string`},{name:`searchColumns`,type:`string[]`},{name:`searchOptions`,type:`SearchOptions`},{name:`selected`,type:`string | string[]`},{name:`sort`,type:`SortColumn`},{name:`sortDir`,type:`string`,option:[`asc`,`desc`]},{name:`sortFunction`,type:`SortFunction<TableFlexItemProps>`},{name:`stickyLeft`,type:`string[]`},{name:`stickyScrollBottom`,type:`boolean`},{name:`stickyTop`,type:`string[]`},{name:`tableItemAttrs`,type:`ConstrBind<TableFlexItemProps>`},{name:`tableItemColumnAttrs`,type:`Record<string, ConstrBind<TableFlexItemProps>>`},{name:`tableRecordAttrs`,type:`ConstrBind<TableFlexRecordProps>`},{name:`tableRowAttrs`,type:`Record<string, ConstrBind<TableFlexRecordProps>>`}],N=[{name:`body`,description:`Slot for custom table body content /
Слот для пользовательского содержимого тела таблицы`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`foot`,description:`Slot for custom table footer content /
Слот для пользовательского содержимого подвала таблицы`,properties:[{name:`props`,type:`({ columns: string[]; }) | undefined`}]},{name:`header`,description:`Slot for custom table header content /
Слот для пользовательского содержимого шапки таблицы`,properties:[{name:`props`,type:`({ columns: string[]; }) | undefined`}]},{name:`items`,description:`Slot for custom table items content /
Слот для пользовательского содержимого элементов таблицы`,properties:[{name:`props`,type:`({ columns: string[]; }) | undefined`}]}],P=[{name:`sort`,description:`Event triggered when sort button is clicked / Событие, вызываемое при клике по кнопке сортировки`,properties:[{name:`item`,type:`SortColumnItem`}]}],F={component:`TableFlex`,props:M,slots:N,events:P,defaults:E,wikiDesign:p}})))()}var L;function R(){return(R=e((()=>{f(),m(),I(),L=new d(F.component,F.props,F.defaults,F.wikiDesign,h,l)})))()}var se=t({TableFlex:()=>W,TableFlexBasic:()=>G,TableFlexSearch:()=>J,TableFlexSlots:()=>K,TableFlexSort:()=>q,TableFlexTestCaptionFootAndSlots:()=>Y,TableFlexTestPaginationAndLazy:()=>X,TableFlexTestSelectionSkeletonAndRowAttrs:()=>Z,__namedExportsOrder:()=>Q,default:()=>U}),z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{s(),j(),R(),ie(),a(),c(),{expect:z,within:B,userEvent:V,waitFor:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/TableFlex`,component:A,parameters:{design:`d1`,docs:{description:{component:L.getDescription()}}},argTypes:L.getWiki(),args:L.getValues()},W={render:e=>({components:{D1TableFlex:A},setup:()=>({args:e}),template:`
      <D1TableFlex v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-tableFlex`);await z(t).toBeInTheDocument();let n=t?.querySelector(`.d1-tableFlex__table`);await z(n).toBeInTheDocument(),await z(n?.tagName).toBe(`DIV`),await z(n).toHaveAttribute(`role`,`table`),await z(t?.querySelector(`table, thead, tbody, tfoot, colgroup, col, tr, th, td`)).toBeNull()}},G={name:`Базовый`,render:()=>({components:{D1TableFlex:A},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--padding" style="max-height: 360px;">
          <D1TableFlex
            :columns="['id', 'name', 'status', 'role', 'email', 'age', 'country', 'city', 'salary']"
            :headerTop="true"
            :stickyLeft="['name']"
            :header="[
              {
                id: 'ID',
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
            :tableItemColumnAttrs="{
              id: { align: 'right' },
              email: { colspan: '3' },
              age: { align: 'right' },
              salary: { align: 'right' }
            }"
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-tableFlex`),n=t?.querySelector(`.d1-tableFlex__table`);await z(t).toBeInTheDocument(),await z(t).toHaveClass(`d1-tableFlex--headerTop`),await z(n?.tagName).toBe(`DIV`),await z(n).toHaveAttribute(`role`,`table`),await z(t?.querySelector(`table, thead, tbody, tfoot, colgroup, col, tr, th, td`)).toBeNull();let r=n?.querySelectorAll(`.d1-tableFlex__header [role="columnheader"]`);await z(r?.length).toBe(9),await z(r?.[4]).toHaveAttribute(`data-colspan`,`3`),await H(async()=>{let e=n?.querySelectorAll(`.d1-tableFlex__items [role="row"]`);await z(e?.length).toBe(24),await z(e?.[0].querySelectorAll(`[role="cell"]`).length).toBe(9)})}},K={name:`Использование слотов`,render:()=>({components:{D1TableFlex:A},template:`
        
        <D1TableFlex
          caption="Table Caption"
          :lazy="false"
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
            <span data-testid="flex-slot-caption">Caption Slot: Users List</span>
          </template>
          <template #body>
            <div data-testid="flex-slot-body" style="padding: 8px;">
              Body Slot (custom flex table body content)
            </div>
          </template>
          <template #header="{ columns }">
            <div data-testid="flex-slot-header">
              Header Slot ({{ columns.length }} columns)
            </div>
          </template>
          <template #header-name="{ value }">
            <span data-testid="flex-slot-header-name">Header Cell Slot: {{ value }}</span>
          </template>
          <template #name="{ value }">
            <span class="flex-slot-cell-name">Cell Slot: {{ value }}</span>
          </template>
          <template #items="{ columns }">
            <div data-testid="flex-slot-items">
              Items Slot ({{ columns.length }} columns)
            </div>
          </template>
          <template #foot="{ columns }">
            <div data-testid="flex-slot-foot" style="padding: 8px;">
              Foot Slot ({{ columns.length }} columns)
            </div>
          </template>
          <template #foot-name="{ value }">
            <span data-testid="flex-slot-foot-name">Foot Cell Slot: {{ value }}</span>
          </template>
        </D1TableFlex>
      
    `}),play:async({canvasElement:e})=>{let t=B(e),n=e.querySelector(`.d1-tableFlex`);await z(n?.querySelector(`table, colgroup`)).toBeNull(),await z(t.getByTestId(`flex-slot-caption`)).toHaveTextContent(`Caption Slot: Users List`),await z(t.getByTestId(`flex-slot-body`)).toHaveTextContent(`Body Slot`),await z(t.getByTestId(`flex-slot-header`)).toHaveTextContent(`Header Slot (3 columns)`),await z(t.getByTestId(`flex-slot-header-name`)).toHaveTextContent(`Header Cell Slot: Name`),await z(t.getByTestId(`flex-slot-items`)).toHaveTextContent(`Items Slot (3 columns)`),await z(t.getByTestId(`flex-slot-foot`)).toHaveTextContent(`Foot Slot (3 columns)`),await z(t.getByTestId(`flex-slot-foot-name`)).toHaveTextContent(`Foot Cell Slot: 2 users`);let r=e.querySelectorAll(`.flex-slot-cell-name`);await z(r.length).toBe(2),await z(r[0]).toHaveTextContent(`Cell Slot: Alice`),await z(r[1]).toHaveTextContent(`Cell Slot: Bob`)}},q={name:`Сортировка`,render:()=>({components:{D1TableFlex:A},setup(){let e=n(`age:desc`);return{lastSortPayload:e,handleTableSort:t=>{e.value=(t.column??`none`)+`:`+(t.dir??`none`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">
            <span data-testid="flex-table-sort-status">{{ lastSortPayload }}</span>
          </div>
          <D1TableFlex
            :lazy="false"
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
            @sort="handleTableSort"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e),r=()=>e.querySelector(`.d1-tableFlex__items [role="row"]`)?.querySelectorAll(`[role="cell"]`)[1]?.textContent?.trim(),i=e.querySelectorAll(`.d1-tableFlex__header [role="columnheader"]`);await z(i.length).toBe(5);let a=i[1],o=i[3],s=a.querySelector(`[role="button"], button`);await z(o).toHaveAttribute(`aria-sort`,`descending`),await z(a).not.toHaveAttribute(`aria-sort`),await z(r()).toBe(`Charlie Brown`),await t(`First click on Name sorts ascending`,async()=>{await V.click(s),await z(n.getByTestId(`flex-table-sort-status`)).toHaveTextContent(`name:asc`),await z(a).toHaveAttribute(`aria-sort`,`ascending`),await z(o).not.toHaveAttribute(`aria-sort`),await z(r()).toBe(`Alice Smith`)}),await t(`Second click on Name sorts descending`,async()=>{await V.click(s),await z(n.getByTestId(`flex-table-sort-status`)).toHaveTextContent(`name:desc`),await z(a).toHaveAttribute(`aria-sort`,`descending`),await z(r()).toBe(`Edward Norton`)}),await t(`Third click on Name resets sorting to source order`,async()=>{await V.click(s),await z(n.getByTestId(`flex-table-sort-status`)).toHaveTextContent(`none:none`),await z(a).not.toHaveAttribute(`aria-sort`),await z(o).not.toHaveAttribute(`aria-sort`),await z(r()).toBe(`Alice Smith`)})}},J={name:`Поиск`,render:()=>({components:{D1TableFlex:A},setup(){return{searchValue:n(`an`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <input
              data-testid="flex-table-search-input"
              class="wiki-storybook-input"
              type="text"
              v-model="searchValue"
              placeholder="Search name or role..."
            />
          </div>
          <D1TableFlex
            :lazy="false"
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
          </D1TableFlex>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e).getByTestId(`flex-table-search-input`),r=()=>e.querySelectorAll(`.d1-tableFlex__items [role="row"]`).length;await z(r()).toBeLessThan(12),await z(r()).toBeGreaterThan(0),await t(`Filter by Developer role`,async()=>{await V.clear(n),await V.type(n,`Developer`),await H(async()=>{await z(r()).toBe(2)})}),await t(`Clear search restores all 12 rows`,async()=>{await V.clear(n),await H(async()=>{await z(r()).toBe(12)})})}},Y={name:`Тест: Caption, captionBottom, bleed, слоты foot и отсутствие colgroup`,render:()=>({components:{D1TableFlex:A},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlex
            caption="Financial Summary"
            :captionBottom="true"
            :captionDecorative="true"
            :bleed="true"
            :lazy="false"
            :stickyScrollBottom="false"
            :columns="['item', 'amount', 'currency']"
            :columnsWidth="{ item: 180, amount: '120px', currency: 90 }"
            :header="{ item: 'Item', amount: 'Amount', currency: 'Currency' }"
            :list="[
              { item: 'Core License', amount: 0, currency: 'USD' },
              { item: 'Support Plan', amount: 1200, currency: 'USD' }
            ]"
            :foot="{ item: 'Total', amount: 1200, currency: 'USD' }"
          >
            <template #header-default="{ index, value }">
              <span :data-testid="'table-header-default-' + index">H:{{ value }}</span>
            </template>
            <template #foot-amount="{ value }">
              <strong data-testid="table-foot-amount">F:{{ value }}</strong>
            </template>
            <template #foot-default="{ index, value }">
              <em :data-testid="'table-foot-default-' + index">FD:{{ value }}</em>
            </template>
          </D1TableFlex>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=B(e),n=e.querySelector(`.d1-tableFlex`),r=n?.querySelector(`.d1-tableFlex__table`);await z(n).toBeInTheDocument(),await z(n).toHaveClass(`d1-tableFlex--captionBottom`),await z(n).toHaveClass(`d1-tableFlex--bleed`),await z(n?.firstElementChild).toBe(r),await z(r?.tagName).toBe(`DIV`),await z(r).toHaveAttribute(`role`,`table`),await z(n?.querySelector(`table, thead, tbody, tfoot, colgroup, col, tr, th, td`)).toBeNull();let i=r?.querySelector(`.d1-tableFlex__caption`);await z(i).toBeInTheDocument(),await z(i?.tagName).toBe(`DIV`),await z(i).toHaveTextContent(`Financial Summary`),await z(t.getByTestId(`table-header-default-item`)).toHaveTextContent(`H:Item`),await z(t.getByTestId(`table-header-default-amount`)).toHaveTextContent(`H:Amount`);let a=r?.querySelector(`.d1-tableFlex__foot`);await z(a).toBeInTheDocument(),await z(a?.tagName).toBe(`DIV`),await z(t.getByTestId(`table-foot-amount`)).toHaveTextContent(`F:1200`),await z(t.getByTestId(`table-foot-default-item`)).toHaveTextContent(`FD:Total`),await z(t.getByTestId(`table-foot-default-currency`)).toHaveTextContent(`FD:USD`);let o=a?.querySelectorAll(`[role="columnheader"]`);await z(o?.length).toBe(3);for(let e of o??[])await z(e).not.toHaveAttribute(`scope`)}},X={name:`Тест: Пагинация (page/rows) и ленивая виртуализация (lazy/defaultHeight)`,render:()=>({components:{D1TableFlex:A},setup(){return{currentPage:n(1),isLazyEnabled:n(!0),dataset:[{id:`1`,title:`Alpha`},{id:`2`,title:`Beta`},{id:`3`,title:`Gamma`},{id:`4`,title:`Delta`},{id:`5`,title:`Epsilon`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="currentPage = 1">Page 1</button>
            <button class="wiki-storybook-button" @click="currentPage = 2">Page 2</button>
            <button class="wiki-storybook-button" @click="currentPage = 3">Page 3</button>
            <button class="wiki-storybook-button" @click="isLazyEnabled = !isLazyEnabled">Toggle Lazy</button>
            <span data-testid="flex-table-page-indicator">Page {{ currentPage }}</span>
          </div>
          <D1TableFlex
            :columns="['id', 'title']"
            :header="{ id: 'ID', title: 'Title' }"
            :foot="{ id: 'Total', title: '5 items' }"
            :list="dataset"
            :page="currentPage"
            :rows="2"
            :lazy="isLazyEnabled"
            :defaultHeight="52"
            keyValue="id"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e),r=()=>Array.from(e.querySelectorAll(`.d1-tableFlex__items [role="row"]`)).map(e=>e.querySelectorAll(`[role="cell"]`)[1]?.textContent?.trim());await H(async()=>{let t=e.querySelector(`.d1-tableFlex__header [role="row"]`),n=e.querySelector(`.d1-tableFlex__foot [role="row"]`),i=e.querySelectorAll(`.d1-tableFlex__items [role="row"]`);await z(t?.className).not.toContain(`--lazy`),await z(n?.className).not.toContain(`--lazy`),await z(i.length).toBe(2),await z(i[0].className).toContain(`--lazy`),await z(i[0].getAttribute(`style`)).toContain(`-sys-minHeight: 52px`),await z(r()).toEqual([`Alpha`,`Beta`])}),await t(`Navigate to page 2`,async()=>{await V.click(n.getByRole(`button`,{name:`Page 2`})),await H(async()=>{await z(n.getByTestId(`flex-table-page-indicator`)).toHaveTextContent(`Page 2`),await z(r()).toEqual([`Gamma`,`Delta`])})}),await t(`Navigate to page 3 (last partial page)`,async()=>{await V.click(n.getByRole(`button`,{name:`Page 3`})),await H(async()=>{await z(r()).toEqual([`Epsilon`])})}),await t(`Disable lazy dynamically removes lazy class and minHeight token`,async()=>{await V.click(n.getByRole(`button`,{name:`Toggle Lazy`})),await H(async()=>{let t=e.querySelector(`.d1-tableFlex__items [role="row"]`);await z(t?.className).not.toContain(`--lazy`),await z(t?.getAttribute(`style`)??``).not.toContain(`-sys-minHeight`)})})}},Z={name:`Тест: Выделение, stickyScrollBottom, скелетон, атрибуты строк/ячеек и кастомная сортировка`,render:()=>({components:{D1TableFlex:A,D1Skeleton:ae},setup(){return{comparePriority:(e,t)=>Number(e.priority??0)-Number(t.priority??0)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlex
            data-testid="flex-table-configured"
            :lazy="false"
            :stickyScrollBottom="true"
            :columns="['code', 'label', 'priority']"
            :header="{ code: 'Code', label: 'Task', priority: 'Priority' }"
            :list="[
              { code: 't-3', label: 'Third', priority: 3 },
              { code: 't-1', label: 'First', priority: 1 },
              { code: 't-2', label: 'Second', priority: 2, disabled: true }
            ]"
            keyValue="code"
            :selected="['t-1']"
            :stickyTop="['t-1']"
            :stickyLeft="['code']"
            sort="priority"
            sortDir="asc"
            :sortFunction="comparePriority"
            :searchOptions="{ limit: 10 }"
            :tableItemAttrs="{ dividerX: true }"
            :tableRecordAttrs="{ 'data-record-shared': 'yes' }"
            :tableRowAttrs="{ 't-3': { 'data-row-special': 'true' } }"
          />
          <D1Skeleton :active="true">
            <D1TableFlex
              data-testid="flex-table-skeleton"
              :lazy="false"
              :stickyScrollBottom="false"
              :isSkeleton="true"
              :columns="['code', 'label']"
              :header="{ code: 'Code', label: 'Task' }"
              :list="[
                { code: 's-1', label: 'Loading row' }
              ]"
            />
          </D1Skeleton>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableFlex`);await z(t.length).toBe(2);let n=t[0],r=t[1];await z(n.children.length).toBe(2),await z(n.firstElementChild?.querySelector(`.d1-tableFlex__table`)).toBeInTheDocument();let i=n.querySelectorAll(`.d1-tableFlex__items [role="row"]`);await z(i.length).toBe(3),await z(i[0]).toHaveAttribute(`data-key`,`t-1`),await z(i[0]).toHaveAttribute(`aria-selected`,`true`),await z(i[0]).toHaveAttribute(`data-record-shared`,`yes`);let a=i[0].querySelectorAll(`[role="cell"]`);await z(a[0].className).toContain(`--stickyLeft`),await z(a[0].className).toContain(`--stickyTop`),await z(a[0].className).toContain(`--dividerX`),await z(i[1]).toHaveAttribute(`data-key`,`t-2`),await z(i[1]).toHaveAttribute(`aria-disabled`,`true`),await z(i[1]).not.toHaveAttribute(`aria-selected`),await z(i[2]).toHaveAttribute(`data-key`,`t-3`),await z(i[2]).toHaveAttribute(`data-row-special`,`true`);let o=r.querySelectorAll(`[class*="skeleton__textVariant"]`);await z(o.length).toBeGreaterThan(0)}},Q=[`TableFlex`,`TableFlexBasic`,`TableFlexSlots`,`TableFlexSort`,`TableFlexSearch`,`TableFlexTestCaptionFootAndSlots`,`TableFlexTestPaginationAndLazy`,`TableFlexTestSelectionSkeletonAndRowAttrs`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TableFlex },
    setup: () => ({ args }),
    template: \`
      <D1TableFlex v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const tableRoot = canvasElement.querySelector<HTMLElement>('.d1-tableFlex')
    await expect(tableRoot).toBeInTheDocument()

    const tableElement = tableRoot?.querySelector<HTMLElement>('.d1-tableFlex__table')
    await expect(tableElement).toBeInTheDocument()
    await expect(tableElement?.tagName).toBe('DIV')
    await expect(tableElement).toHaveAttribute('role', 'table')
    await expect(tableRoot?.querySelector('table, thead, tbody, tfoot, colgroup, col, tr, th, td')).toBeNull()
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Базовый',
  render: () => ({
    components: { D1TableFlex },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--padding" style="max-height: 360px;">
          <D1TableFlex
            :columns="['id', 'name', 'status', 'role', 'email', 'age', 'country', 'city', 'salary']"
            :headerTop="true"
            :stickyLeft="['name']"
            :header="[
              {
                id: 'ID',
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
            :tableItemColumnAttrs="{
              id: { align: 'right' },
              email: { colspan: '3' },
              age: { align: 'right' },
              salary: { align: 'right' }
            }"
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
    const tableRoot = canvasElement.querySelector<HTMLElement>('.d1-tableFlex')
    const tableElement = tableRoot?.querySelector<HTMLElement>('.d1-tableFlex__table')

    await expect(tableRoot).toBeInTheDocument()
    await expect(tableRoot).toHaveClass('d1-tableFlex--headerTop')
    await expect(tableElement?.tagName).toBe('DIV')
    await expect(tableElement).toHaveAttribute('role', 'table')
    await expect(tableRoot?.querySelector('table, thead, tbody, tfoot, colgroup, col, tr, th, td')).toBeNull()

    const headerCells = tableElement?.querySelectorAll<HTMLElement>('.d1-tableFlex__header [role="columnheader"]')
    await expect(headerCells?.length).toBe(9)
    await expect(headerCells?.[4]).toHaveAttribute('data-colspan', '3')

    await waitFor(async () => {
      const dataRows = tableElement?.querySelectorAll<HTMLElement>('.d1-tableFlex__items [role="row"]')
      await expect(dataRows?.length).toBe(24)
      await expect(dataRows?.[0].querySelectorAll('[role="cell"]').length).toBe(9)
    })
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1TableFlex },
    template: \`
        
        <D1TableFlex
          caption="Table Caption"
          :lazy="false"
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
            <span data-testid="flex-slot-caption">Caption Slot: Users List</span>
          </template>
          <template #body>
            <div data-testid="flex-slot-body" style="padding: 8px;">
              Body Slot (custom flex table body content)
            </div>
          </template>
          <template #header="{ columns }">
            <div data-testid="flex-slot-header">
              Header Slot ({{ columns.length }} columns)
            </div>
          </template>
          <template #header-name="{ value }">
            <span data-testid="flex-slot-header-name">Header Cell Slot: {{ value }}</span>
          </template>
          <template #name="{ value }">
            <span class="flex-slot-cell-name">Cell Slot: {{ value }}</span>
          </template>
          <template #items="{ columns }">
            <div data-testid="flex-slot-items">
              Items Slot ({{ columns.length }} columns)
            </div>
          </template>
          <template #foot="{ columns }">
            <div data-testid="flex-slot-foot" style="padding: 8px;">
              Foot Slot ({{ columns.length }} columns)
            </div>
          </template>
          <template #foot-name="{ value }">
            <span data-testid="flex-slot-foot-name">Foot Cell Slot: {{ value }}</span>
          </template>
        </D1TableFlex>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const tableRoot = canvasElement.querySelector<HTMLElement>('.d1-tableFlex')

    await expect(tableRoot?.querySelector('table, colgroup')).toBeNull()
    await expect(canvas.getByTestId('flex-slot-caption')).toHaveTextContent('Caption Slot: Users List')
    await expect(canvas.getByTestId('flex-slot-body')).toHaveTextContent('Body Slot')
    await expect(canvas.getByTestId('flex-slot-header')).toHaveTextContent('Header Slot (3 columns)')
    await expect(canvas.getByTestId('flex-slot-header-name')).toHaveTextContent('Header Cell Slot: Name')
    await expect(canvas.getByTestId('flex-slot-items')).toHaveTextContent('Items Slot (3 columns)')
    await expect(canvas.getByTestId('flex-slot-foot')).toHaveTextContent('Foot Slot (3 columns)')
    await expect(canvas.getByTestId('flex-slot-foot-name')).toHaveTextContent('Foot Cell Slot: 2 users')

    const cellNameSlots = canvasElement.querySelectorAll<HTMLElement>('.flex-slot-cell-name')
    await expect(cellNameSlots.length).toBe(2)
    await expect(cellNameSlots[0]).toHaveTextContent('Cell Slot: Alice')
    await expect(cellNameSlots[1]).toHaveTextContent('Cell Slot: Bob')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка',
  render: () => ({
    components: { D1TableFlex },
    setup() {
      const lastSortPayload = ref<string>('age:desc')
      const handleTableSort = (item: SortColumnItem) => {
        lastSortPayload.value = (item.column ?? 'none') + ':' + (item.dir ?? 'none')
      }

      return {
        lastSortPayload,
        handleTableSort
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">
            <span data-testid="flex-table-sort-status">{{ lastSortPayload }}</span>
          </div>
          <D1TableFlex
            :lazy="false"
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
            @sort="handleTableSort"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const getFirstRowName = () => {
      const firstRow = canvasElement.querySelector<HTMLElement>('.d1-tableFlex__items [role="row"]')
      return firstRow?.querySelectorAll<HTMLElement>('[role="cell"]')[1]?.textContent?.trim()
    }

    const headerCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlex__header [role="columnheader"]')
    await expect(headerCells.length).toBe(5)

    const nameHeader = headerCells[1]
    const ageHeader = headerCells[3]
    const nameSortButton = nameHeader.querySelector<HTMLElement>('[role="button"], button')

    // Initial sort="age" + sortDir="desc" syncs aria-sort and DOM order
    await expect(ageHeader).toHaveAttribute('aria-sort', 'descending')
    await expect(nameHeader).not.toHaveAttribute('aria-sort')
    await expect(getFirstRowName()).toBe('Charlie Brown')

    // 3-click cycle on Name column: asc -> desc -> reset
    await step('First click on Name sorts ascending', async () => {
      await userEvent.click(nameSortButton!)
      await expect(canvas.getByTestId('flex-table-sort-status')).toHaveTextContent('name:asc')
      await expect(nameHeader).toHaveAttribute('aria-sort', 'ascending')
      await expect(ageHeader).not.toHaveAttribute('aria-sort')
      await expect(getFirstRowName()).toBe('Alice Smith')
    })

    await step('Second click on Name sorts descending', async () => {
      await userEvent.click(nameSortButton!)
      await expect(canvas.getByTestId('flex-table-sort-status')).toHaveTextContent('name:desc')
      await expect(nameHeader).toHaveAttribute('aria-sort', 'descending')
      await expect(getFirstRowName()).toBe('Edward Norton')
    })

    await step('Third click on Name resets sorting to source order', async () => {
      await userEvent.click(nameSortButton!)
      await expect(canvas.getByTestId('flex-table-sort-status')).toHaveTextContent('none:none')
      await expect(nameHeader).not.toHaveAttribute('aria-sort')
      await expect(ageHeader).not.toHaveAttribute('aria-sort')
      await expect(getFirstRowName()).toBe('Alice Smith')
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Поиск',
  render: () => ({
    components: { D1TableFlex },
    setup() {
      return {
        searchValue: ref('an')
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <input
              data-testid="flex-table-search-input"
              class="wiki-storybook-input"
              type="text"
              v-model="searchValue"
              placeholder="Search name or role..."
            />
          </div>
          <D1TableFlex
            :lazy="false"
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
          </D1TableFlex>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const searchInput = canvas.getByTestId('flex-table-search-input')
    const getVisibleRowCount = () => canvasElement.querySelectorAll('.d1-tableFlex__items [role="row"]').length

    // Initial query "an" matches subset of records (Manager, Analyst, Diana, Hannah, Ian)
    await expect(getVisibleRowCount()).toBeLessThan(12)
    await expect(getVisibleRowCount()).toBeGreaterThan(0)

    await step('Filter by Developer role', async () => {
      await userEvent.clear(searchInput)
      await userEvent.type(searchInput, 'Developer')
      await waitFor(async () => {
        await expect(getVisibleRowCount()).toBe(2)
      })
    })

    await step('Clear search restores all 12 rows', async () => {
      await userEvent.clear(searchInput)
      await waitFor(async () => {
        await expect(getVisibleRowCount()).toBe(12)
      })
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Caption, captionBottom, bleed, слоты foot и отсутствие colgroup',
  render: () => ({
    components: { D1TableFlex },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlex
            caption="Financial Summary"
            :captionBottom="true"
            :captionDecorative="true"
            :bleed="true"
            :lazy="false"
            :stickyScrollBottom="false"
            :columns="['item', 'amount', 'currency']"
            :columnsWidth="{ item: 180, amount: '120px', currency: 90 }"
            :header="{ item: 'Item', amount: 'Amount', currency: 'Currency' }"
            :list="[
              { item: 'Core License', amount: 0, currency: 'USD' },
              { item: 'Support Plan', amount: 1200, currency: 'USD' }
            ]"
            :foot="{ item: 'Total', amount: 1200, currency: 'USD' }"
          >
            <template #header-default="{ index, value }">
              <span :data-testid="'table-header-default-' + index">H:{{ value }}</span>
            </template>
            <template #foot-amount="{ value }">
              <strong data-testid="table-foot-amount">F:{{ value }}</strong>
            </template>
            <template #foot-default="{ index, value }">
              <em :data-testid="'table-foot-default-' + index">FD:{{ value }}</em>
            </template>
          </D1TableFlex>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const tableRoot = canvasElement.querySelector<HTMLElement>('.d1-tableFlex')
    const tableElement = tableRoot?.querySelector<HTMLElement>('.d1-tableFlex__table')

    await expect(tableRoot).toBeInTheDocument()
    await expect(tableRoot).toHaveClass('d1-tableFlex--captionBottom')
    await expect(tableRoot).toHaveClass('d1-tableFlex--bleed')

    // stickyScrollBottom=false renders table directly inside root without ScrollSticky wrapper
    await expect(tableRoot?.firstElementChild).toBe(tableElement)
    await expect(tableElement?.tagName).toBe('DIV')
    await expect(tableElement).toHaveAttribute('role', 'table')

    // Zero native HTML table or colgroup tags even when columnsWidth is provided
    await expect(tableRoot?.querySelector('table, thead, tbody, tfoot, colgroup, col, tr, th, td')).toBeNull()

    // Caption rendered as div
    const captionElement = tableElement?.querySelector<HTMLElement>('.d1-tableFlex__caption')
    await expect(captionElement).toBeInTheDocument()
    await expect(captionElement?.tagName).toBe('DIV')
    await expect(captionElement).toHaveTextContent('Financial Summary')

    // Header default slot
    await expect(canvas.getByTestId('table-header-default-item')).toHaveTextContent('H:Item')
    await expect(canvas.getByTestId('table-header-default-amount')).toHaveTextContent('H:Amount')

    // Foot container rendered as div with #foot-<col> and #foot-default slots, zero scope
    const footContainer = tableElement?.querySelector<HTMLElement>('.d1-tableFlex__foot')
    await expect(footContainer).toBeInTheDocument()
    await expect(footContainer?.tagName).toBe('DIV')
    await expect(canvas.getByTestId('table-foot-amount')).toHaveTextContent('F:1200')
    await expect(canvas.getByTestId('table-foot-default-item')).toHaveTextContent('FD:Total')
    await expect(canvas.getByTestId('table-foot-default-currency')).toHaveTextContent('FD:USD')

    const footCells = footContainer?.querySelectorAll<HTMLElement>('[role="columnheader"]')
    await expect(footCells?.length).toBe(3)
    for (const footCell of footCells ?? []) {
      await expect(footCell).not.toHaveAttribute('scope')
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пагинация (page/rows) и ленивая виртуализация (lazy/defaultHeight)',
  render: () => ({
    components: { D1TableFlex },
    setup() {
      const currentPage = ref<number>(1)
      const isLazyEnabled = ref<boolean>(true)
      const dataset = [
        { id: '1', title: 'Alpha' },
        { id: '2', title: 'Beta' },
        { id: '3', title: 'Gamma' },
        { id: '4', title: 'Delta' },
        { id: '5', title: 'Epsilon' }
      ]

      return {
        currentPage,
        isLazyEnabled,
        dataset
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="currentPage = 1">Page 1</button>
            <button class="wiki-storybook-button" @click="currentPage = 2">Page 2</button>
            <button class="wiki-storybook-button" @click="currentPage = 3">Page 3</button>
            <button class="wiki-storybook-button" @click="isLazyEnabled = !isLazyEnabled">Toggle Lazy</button>
            <span data-testid="flex-table-page-indicator">Page {{ currentPage }}</span>
          </div>
          <D1TableFlex
            :columns="['id', 'title']"
            :header="{ id: 'ID', title: 'Title' }"
            :foot="{ id: 'Total', title: '5 items' }"
            :list="dataset"
            :page="currentPage"
            :rows="2"
            :lazy="isLazyEnabled"
            :defaultHeight="52"
            keyValue="id"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const getRenderedTitles = () => Array.from(
      canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlex__items [role="row"]')
    ).map(row => row.querySelectorAll<HTMLElement>('[role="cell"]')[1]?.textContent?.trim())

    // Verify header & footer rows are NOT lazy while data rows ARE lazy with 52px minHeight token
    await waitFor(async () => {
      const headerRow = canvasElement.querySelector<HTMLElement>('.d1-tableFlex__header [role="row"]')
      const footRow = canvasElement.querySelector<HTMLElement>('.d1-tableFlex__foot [role="row"]')
      const dataRows = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlex__items [role="row"]')

      await expect(headerRow?.className).not.toContain('--lazy')
      await expect(footRow?.className).not.toContain('--lazy')
      await expect(dataRows.length).toBe(2)
      await expect(dataRows[0].className).toContain('--lazy')
      await expect(dataRows[0].getAttribute('style')).toContain('-sys-minHeight: 52px')
      await expect(getRenderedTitles()).toEqual(['Alpha', 'Beta'])
    })

    await step('Navigate to page 2', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Page 2' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('flex-table-page-indicator')).toHaveTextContent('Page 2')
        await expect(getRenderedTitles()).toEqual(['Gamma', 'Delta'])
      })
    })

    await step('Navigate to page 3 (last partial page)', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Page 3' }))
      await waitFor(async () => {
        await expect(getRenderedTitles()).toEqual(['Epsilon'])
      })
    })

    await step('Disable lazy dynamically removes lazy class and minHeight token', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Toggle Lazy' }))
      await waitFor(async () => {
        const dataRow = canvasElement.querySelector<HTMLElement>('.d1-tableFlex__items [role="row"]')
        await expect(dataRow?.className).not.toContain('--lazy')
        await expect(dataRow?.getAttribute('style') ?? '').not.toContain('-sys-minHeight')
      })
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выделение, stickyScrollBottom, скелетон, атрибуты строк/ячеек и кастомная сортировка',
  render: () => ({
    components: { D1TableFlex, D1Skeleton },
    setup() {
      const comparePriority = (
        firstRecord: Record<string, unknown>,
        secondRecord: Record<string, unknown>
      ): number => {
        return Number(firstRecord.priority ?? 0) - Number(secondRecord.priority ?? 0)
      }

      return {
        comparePriority
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TableFlex
            data-testid="flex-table-configured"
            :lazy="false"
            :stickyScrollBottom="true"
            :columns="['code', 'label', 'priority']"
            :header="{ code: 'Code', label: 'Task', priority: 'Priority' }"
            :list="[
              { code: 't-3', label: 'Third', priority: 3 },
              { code: 't-1', label: 'First', priority: 1 },
              { code: 't-2', label: 'Second', priority: 2, disabled: true }
            ]"
            keyValue="code"
            :selected="['t-1']"
            :stickyTop="['t-1']"
            :stickyLeft="['code']"
            sort="priority"
            sortDir="asc"
            :sortFunction="comparePriority"
            :searchOptions="{ limit: 10 }"
            :tableItemAttrs="{ dividerX: true }"
            :tableRecordAttrs="{ 'data-record-shared': 'yes' }"
            :tableRowAttrs="{ 't-3': { 'data-row-special': 'true' } }"
          />
          <D1Skeleton :active="true">
            <D1TableFlex
              data-testid="flex-table-skeleton"
              :lazy="false"
              :stickyScrollBottom="false"
              :isSkeleton="true"
              :columns="['code', 'label']"
              :header="{ code: 'Code', label: 'Task' }"
              :list="[
                { code: 's-1', label: 'Loading row' }
              ]"
            />
          </D1Skeleton>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const tables = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlex')
    await expect(tables.length).toBe(2)

    const configuredTable = tables[0]
    const skeletonTable = tables[1]

    // stickyScrollBottom=true wraps table inside ScrollSticky (2 children: context + scroll)
    await expect(configuredTable.children.length).toBe(2)
    await expect(configuredTable.firstElementChild?.querySelector('.d1-tableFlex__table')).toBeInTheDocument()

    // Custom sortFunction orders rows by priority: t-1, t-2, t-3
    const rows = configuredTable.querySelectorAll<HTMLElement>('.d1-tableFlex__items [role="row"]')
    await expect(rows.length).toBe(3)
    await expect(rows[0]).toHaveAttribute('data-key', 't-1')
    await expect(rows[0]).toHaveAttribute('aria-selected', 'true')
    await expect(rows[0]).toHaveAttribute('data-record-shared', 'yes')

    const firstRowCells = rows[0].querySelectorAll<HTMLElement>('[role="cell"]')
    await expect(firstRowCells[0].className).toContain('--stickyLeft')
    await expect(firstRowCells[0].className).toContain('--stickyTop')
    await expect(firstRowCells[0].className).toContain('--dividerX')

    await expect(rows[1]).toHaveAttribute('data-key', 't-2')
    await expect(rows[1]).toHaveAttribute('aria-disabled', 'true')
    await expect(rows[1]).not.toHaveAttribute('aria-selected')

    await expect(rows[2]).toHaveAttribute('data-key', 't-3')
    await expect(rows[2]).toHaveAttribute('data-row-special', 'true')

    // Skeleton table renders skeleton text classes on cells
    const skeletonLabels = skeletonTable.querySelectorAll<HTMLElement>('[class*="skeleton__textVariant"]')
    await expect(skeletonLabels.length).toBeGreaterThan(0)
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{K as a,L as c,J as i,R as l,W as n,q as o,G as r,$ as s,se as t};