import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as _,bi as h,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as c}from"./wiki-_4Is9OVk.js";import{n as p,t as m}from"./D1Skeleton-D8JGZ40E.js";import{i,n as g,r,t as v}from"./D1TableFlexHeaderItem-B-FHKdR0.js";var y,b,x,S;function C(){return(C=e((()=>{c(),i(),y=[{name:`align`,type:`string`,option:[`left`,`center`,`right`]},{name:`alignVertical`,type:`string`,option:[`center`,`top`,`bottom`]},{name:`chipAttrs`,type:`ConstrBind<ChipProps>`},{name:`colspan`,type:`string | number`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`disabled`,type:`boolean`},{name:`dividerX`,type:`boolean`},{name:`dividerY`,type:`boolean`},{name:`iconArrowDown`,type:`string | ConstrBind<IconProps>`},{name:`iconArrowUp`,type:`string | ConstrBind<IconProps>`},{name:`iconSort`,type:`string | ConstrBind<IconProps>`},{name:`iconTooltip`,type:`string | ConstrBind<IconProps>`},{name:`index`,type:`string | number`},{name:`isFoot`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`keyItem`,type:`string`},{name:`label`,type:`NumberOrString`},{name:`labelClamp`,type:`boolean`},{name:`labelId`,type:`string`},{name:`rowspan`,type:`string | number`},{name:`scope`,type:`string`,option:[`row`,`col`,`rowgroup`,`colgroup`]},{name:`selected`,type:`boolean`},{name:`showSort`,type:`boolean`},{name:`sortColumn`,type:`string | number`},{name:`sortDir`,type:`string`,option:[`asc`,`desc`]},{name:`stickyLeft`,type:`boolean`},{name:`stickyTop`,type:`boolean`},{name:`tag`,type:`string`},{name:`tooltipAttrs`,type:`ConstrBind<TooltipProps>`},{name:`tooltipDescription`,type:`string`},{name:`tooltipLabel`,type:`string`},{name:`value`,type:`string`}],b=[{name:`context`,description:`Slot for custom cell context / Слот для пользовательского контекста ячейки`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`tooltip`,description:`Slot for displaying custom tooltip body / Слот для отображения пользовательского содержимого подсказки`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],x=[{name:`sort`,description:`Event triggered when sort button is clicked / Событие, вызываемое при клике по кнопке сортировки`,properties:[{name:`item`,type:`SortColumnItem`}]}],S={component:`TableFlexHeaderItem`,props:y,slots:b,events:x,defaults:r,wikiDesign:u}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,l,s)})))()}var E=t({TableFlexHeaderItem:()=>j,TableFlexHeaderItemSkeleton:()=>P,TableFlexHeaderItemSort:()=>M,TableFlexHeaderItemTestAlignmentDividersAndStates:()=>L,TableFlexHeaderItemTestSortStatesAndIcons:()=>I,TableFlexHeaderItemTestSpansAttrsAndSlots:()=>F,TableFlexHeaderItemTooltip:()=>N,__namedExportsOrder:()=>R,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{a(),g(),T(),p(),_(),h(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/TableFlexHeaderItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:e=>({components:{D1TableFlexHeaderItem:v},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-flex">
      <D1TableFlexHeaderItem v-bind="args"/>
      <D1TableFlexHeaderItem v-bind="args"/>
      <D1TableFlexHeaderItem v-bind="args"/>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableFlexHeaderItem`);await D(t.length).toBe(3),t.forEach(e=>{D(e.tagName).toBe(`DIV`),D(e).toHaveAttribute(`role`,`columnheader`),D(e).not.toHaveAttribute(`scope`),D(e).not.toHaveAttribute(`colspan`),D(e).not.toHaveAttribute(`rowspan`)})}},M={name:`Интерактивная 3-состоятельная сортировка`,render:()=>({components:{D1TableFlexHeaderItem:v},setup(){let e=n(void 0),t=n(void 0),_=n(`none`);return{activeSortColumn:e,activeSortDir:t,lastSortEvent:_,handleSort:n=>{e.value=typeof n.column==`string`?n.column:void 0,t.value=n.dir,_.value=(n.column??`none`)+`:`+(n.dir??`none`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">
            <span data-testid="flex-header-sort-state">{{ lastSortEvent }}</span>
          </div>
          <div class="wiki-storybook-flex">
            <D1TableFlexHeaderItem
              label="Price"
              description="USD"
              index="price"
              :showSort="true"
              :sortColumn="activeSortColumn"
              :sortDir="activeSortDir"
              @sort="handleSort"
            />
            <D1TableFlexHeaderItem
              label="Name"
              index="name"
              :showSort="true"
              :sortColumn="activeSortColumn"
              :sortDir="activeSortDir"
              @sort="handleSort"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),_=e.querySelectorAll(`.d1-tableFlexHeaderItem`);await D(_.length).toBe(2);let h=_[0],a=_[1],s=h.querySelector(`[role="button"], button`);await D(h).toHaveAttribute(`role`,`columnheader`),await D(h).not.toHaveAttribute(`aria-sort`),await D(s).toBeInTheDocument(),await t(`First click sorts price ascending`,async()=>{await k.click(s),await D(n.getByTestId(`flex-header-sort-state`)).toHaveTextContent(`price:asc`),await D(h).toHaveAttribute(`aria-sort`,`ascending`),await D(a).not.toHaveAttribute(`aria-sort`)}),await t(`Second click sorts price descending`,async()=>{await k.click(s),await D(n.getByTestId(`flex-header-sort-state`)).toHaveTextContent(`price:desc`),await D(h).toHaveAttribute(`aria-sort`,`descending`)}),await t(`Third click clears sorting`,async()=>{await k.click(s),await D(n.getByTestId(`flex-header-sort-state`)).toHaveTextContent(`none:none`),await D(h).not.toHaveAttribute(`aria-sort`)})}},N={name:`Интеграция подсказки`,render:()=>({components:{D1TableFlexHeaderItem:v},template:`
        
        <div class="wiki-storybook-flex">
          <D1TableFlexHeaderItem
            label="Revenue"
            index="revenue"
            tooltipLabel="Monthly Revenue"
            tooltipDescription="Gross recurring revenue before refunds."
          />
          <D1TableFlexHeaderItem
            label="Margin"
            index="margin"
            iconTooltip="info"
          >
            <template #tooltip>
              <span data-testid="flex-header-tooltip-slot">Custom tooltip body content</span>
            </template>
          </D1TableFlexHeaderItem>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableFlexHeaderItem`);await D(t.length).toBe(2),t.forEach(e=>{D(e.tagName).toBe(`DIV`),D(e).toHaveAttribute(`role`,`columnheader`);let t=e.querySelector(`[data-event-type="tooltip"]`);D(t).toBeInTheDocument(),D(t).toHaveClass(`d1-tableFlexHeaderItem__tooltip`)})}},P={name:`Загрузка скелетона`,render:()=>({components:{D1TableFlexHeaderItem:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1TableFlexHeaderItem
              :isSkeleton="true"
              label="Label"
              description="Description"
              value="Value"
            />
            <D1TableFlexHeaderItem
              :isSkeleton="true"
              label="Second header"
              description="Second description"
            />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableFlexHeaderItem`);await D(t.length).toBe(2),t.forEach(e=>{D(e.tagName).toBe(`DIV`),D(e).toHaveAttribute(`role`,`columnheader`);let t=e.querySelector(`.d1-tableFlexHeaderItem__label`),n=e.querySelector(`.d1-tableFlexHeaderItem__description`);D(t).toBeInTheDocument(),D(n).toBeInTheDocument(),D(t?.className).toContain(`skeleton__textVariant`),D(n?.className).toContain(`skeleton__textVariant`)})}},F={name:`Тест: Отсутствие scope/colspan, data-атрибуты, тег и слоты`,render:()=>({components:{D1TableFlexHeaderItem:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1TableFlexHeaderItem
              label="Grouped Header"
              description="Spans 3 flex units"
              scope="col"
              :colspan="3"
              :rowspan="2"
              index="group"
              labelId="flex-header-label-id"
              descriptionId="flex-header-description-id"
            />
            <D1TableFlexHeaderItem
              tag="section"
              index="slotted"
              tooltipLabel="Slot Info"
            >
              <template #default>
                <strong data-testid="flex-header-slot-default">Slotted Title</strong>
              </template>
              <template #description>
                <em data-testid="flex-header-slot-description">Slotted Subtitle</em>
              </template>
              <template #context>
                <div data-testid="flex-header-slot-context">Extra Header Context</div>
              </template>
            </D1TableFlexHeaderItem>
            <D1TableFlexHeaderItem
              label="Empty tag fallback"
              tag=""
              scope="row"
              :colspan="0"
              :index="0"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=e.querySelectorAll(`.d1-tableFlexHeaderItem`);await D(n.length).toBe(3),await D(n[0].tagName).toBe(`DIV`),await D(n[0]).toHaveAttribute(`role`,`columnheader`),await D(n[0]).not.toHaveAttribute(`scope`),await D(n[0]).not.toHaveAttribute(`colspan`),await D(n[0]).not.toHaveAttribute(`rowspan`),await D(n[0]).toHaveAttribute(`data-colspan`,`3`),await D(n[0]).toHaveAttribute(`data-rowspan`,`2`),await D(n[0]).toHaveAttribute(`data-index`,`group`),await D(n[0].querySelector(`.d1-tableFlexHeaderItem__label`)).toHaveAttribute(`id`,`flex-header-label-id`),await D(n[0].querySelector(`.d1-tableFlexHeaderItem__description`)).toHaveAttribute(`id`,`flex-header-description-id`),await D(n[1].tagName).toBe(`SECTION`),await D(n[1]).toHaveAttribute(`role`,`columnheader`),await D(t.getByTestId(`flex-header-slot-default`)).toHaveTextContent(`Slotted Title`),await D(t.getByTestId(`flex-header-slot-description`)).toHaveTextContent(`Slotted Subtitle`),await D(t.getByTestId(`flex-header-slot-context`)).toHaveTextContent(`Extra Header Context`),await D(n[1].querySelector(`[data-event-type="tooltip"]`)).toBeInTheDocument(),await D(n[2].tagName).toBe(`DIV`),await D(n[2]).toHaveAttribute(`role`,`rowheader`),await D(n[2]).not.toHaveAttribute(`scope`),await D(n[2]).toHaveAttribute(`data-colspan`,`0`),await D(n[2]).toHaveAttribute(`data-index`,`0`)}},I={name:`Тест: Состояния сортировки, иконки сортировки, chipAttrs и tooltipAttrs`,render:()=>({components:{D1TableFlexHeaderItem:v},template:`
        
        <div class="wiki-storybook-flex">
          <D1TableFlexHeaderItem
            label="Ascending"
            index="amount"
            :showSort="true"
            sortColumn="amount"
            sortDir="asc"
            iconSort="swap_vert"
            iconArrowUp="arrow_upward"
            iconArrowDown="arrow_downward"
            :chipAttrs="{ 'data-testid': 'sort-chip-asc' }"
          />
          <D1TableFlexHeaderItem
            label="Descending"
            index="amount"
            :showSort="true"
            sortColumn="amount"
            sortDir="desc"
            iconArrowUp="arrow_upward"
            iconArrowDown="arrow_downward"
          />
          <D1TableFlexHeaderItem
            label="Other Column"
            index="status"
            :showSort="true"
            sortColumn="amount"
            sortDir="asc"
            iconSort="swap_vert"
          />
          <D1TableFlexHeaderItem
            label="Sort Disabled"
            index="plain"
            :showSort="false"
            tooltipLabel="Plain column"
            :tooltipAttrs="{ embedded: true }"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=e.querySelectorAll(`.d1-tableFlexHeaderItem`);await D(n.length).toBe(4),await D(n[0]).toHaveAttribute(`aria-sort`,`ascending`),await D(t.getByTestId(`sort-chip-asc`)).toBeInTheDocument(),await D(n[1]).toHaveAttribute(`aria-sort`,`descending`),await D(n[2]).not.toHaveAttribute(`aria-sort`),await D(n[2].querySelector(`[role="button"], button`)).toBeInTheDocument(),await D(n[3].querySelector(`[role="button"]:not([data-event-type="tooltip"])`)).toBeNull(),await D(n[3].querySelector(`[data-event-type="tooltip"]`)).toBeInTheDocument()}},L={name:`Тест: Выравнивание, разделители, labelClamp, sticky и ARIA-состояния`,render:()=>({components:{D1TableFlexHeaderItem:v},template:`
        
        <div class="wiki-storybook-flex">
          <D1TableFlexHeaderItem label="Left Top" align="left" alignVertical="top" dividerX/>
          <D1TableFlexHeaderItem label="Center Selected" align="center" alignVertical="center" dividerY selected/>
          <D1TableFlexHeaderItem label="Right Disabled" align="right" alignVertical="bottom" disabled stickyTop stickyLeft/>
          <D1TableFlexHeaderItem
            label="Combined Header States With Long Text"
            align="right"
            dividerX
            dividerY
            labelClamp
            selected
            disabled
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableFlexHeaderItem`);await D(t.length).toBe(4),await D(t[0]).toHaveClass(`d1-tableFlexHeaderItem--align--left`),await D(t[0]).toHaveClass(`d1-tableFlexHeaderItem--alignVertical--top`),await D(t[0]).toHaveClass(`d1-tableFlexHeaderItem--dividerX`),await D(t[0]).not.toHaveAttribute(`aria-selected`),await D(t[0]).not.toHaveAttribute(`aria-disabled`),await D(t[1]).toHaveClass(`d1-tableFlexHeaderItem--align--center`),await D(t[1]).toHaveClass(`d1-tableFlexHeaderItem--dividerY`),await D(t[1]).toHaveClass(`d1-tableFlexHeaderItem--selected`),await D(t[1]).toHaveAttribute(`aria-selected`,`true`),await D(t[2]).toHaveClass(`d1-tableFlexHeaderItem--align--right`),await D(t[2]).toHaveClass(`d1-tableFlexHeaderItem--alignVertical--bottom`),await D(t[2]).toHaveClass(`d1-tableFlexHeaderItem--disabled`),await D(t[2]).toHaveClass(`d1-tableFlexHeaderItem--stickyTop`),await D(t[2]).toHaveClass(`d1-tableFlexHeaderItem--stickyLeft`),await D(t[2]).toHaveAttribute(`aria-disabled`,`true`),await D(t[3]).toHaveClass(`d1-tableFlexHeaderItem--dividerX`),await D(t[3]).toHaveClass(`d1-tableFlexHeaderItem--dividerY`),await D(t[3]).toHaveClass(`d1-tableFlexHeaderItem--labelClamp`),await D(t[3]).toHaveClass(`d1-tableFlexHeaderItem--selected`),await D(t[3]).toHaveClass(`d1-tableFlexHeaderItem--disabled`),await D(t[3]).toHaveAttribute(`aria-selected`,`true`),await D(t[3]).toHaveAttribute(`aria-disabled`,`true`)}},R=[`TableFlexHeaderItem`,`TableFlexHeaderItemSort`,`TableFlexHeaderItemTooltip`,`TableFlexHeaderItemSkeleton`,`TableFlexHeaderItemTestSpansAttrsAndSlots`,`TableFlexHeaderItemTestSortStatesAndIcons`,`TableFlexHeaderItemTestAlignmentDividersAndStates`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TableFlexHeaderItem },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-flex">
      <D1TableFlexHeaderItem v-bind="args"/>
      <D1TableFlexHeaderItem v-bind="args"/>
      <D1TableFlexHeaderItem v-bind="args"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const headerCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexHeaderItem')
    await expect(headerCells.length).toBe(3)

    headerCells.forEach((headerCell) => {
      expect(headerCell.tagName).toBe('DIV')
      expect(headerCell).toHaveAttribute('role', 'columnheader')
      expect(headerCell).not.toHaveAttribute('scope')
      expect(headerCell).not.toHaveAttribute('colspan')
      expect(headerCell).not.toHaveAttribute('rowspan')
    })
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Интерактивная 3-состоятельная сортировка',
  render: () => ({
    components: { D1TableFlexHeaderItem },
    setup() {
      const activeSortColumn = ref<string | undefined>(undefined)
      const activeSortDir = ref<SortDir | undefined>(undefined)
      const lastSortEvent = ref<string>('none')

      const handleSort = (item: SortColumnItem) => {
        activeSortColumn.value = typeof item.column === 'string' ? item.column : undefined
        activeSortDir.value = item.dir
        lastSortEvent.value = (item.column ?? 'none') + ':' + (item.dir ?? 'none')
      }

      return {
        activeSortColumn,
        activeSortDir,
        lastSortEvent,
        handleSort
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">
            <span data-testid="flex-header-sort-state">{{ lastSortEvent }}</span>
          </div>
          <div class="wiki-storybook-flex">
            <D1TableFlexHeaderItem
              label="Price"
              description="USD"
              index="price"
              :showSort="true"
              :sortColumn="activeSortColumn"
              :sortDir="activeSortDir"
              @sort="handleSort"
            />
            <D1TableFlexHeaderItem
              label="Name"
              index="name"
              :showSort="true"
              :sortColumn="activeSortColumn"
              :sortDir="activeSortDir"
              @sort="handleSort"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const headerCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexHeaderItem')
    await expect(headerCells.length).toBe(2)

    const priceHeader = headerCells[0]
    const nameHeader = headerCells[1]
    const priceSortButton = priceHeader.querySelector<HTMLElement>('[role="button"], button')

    await expect(priceHeader).toHaveAttribute('role', 'columnheader')
    await expect(priceHeader).not.toHaveAttribute('aria-sort')
    await expect(priceSortButton).toBeInTheDocument()

    await step('First click sorts price ascending', async () => {
      await userEvent.click(priceSortButton!)
      await expect(canvas.getByTestId('flex-header-sort-state')).toHaveTextContent('price:asc')
      await expect(priceHeader).toHaveAttribute('aria-sort', 'ascending')
      await expect(nameHeader).not.toHaveAttribute('aria-sort')
    })

    await step('Second click sorts price descending', async () => {
      await userEvent.click(priceSortButton!)
      await expect(canvas.getByTestId('flex-header-sort-state')).toHaveTextContent('price:desc')
      await expect(priceHeader).toHaveAttribute('aria-sort', 'descending')
    })

    await step('Third click clears sorting', async () => {
      await userEvent.click(priceSortButton!)
      await expect(canvas.getByTestId('flex-header-sort-state')).toHaveTextContent('none:none')
      await expect(priceHeader).not.toHaveAttribute('aria-sort')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Интеграция подсказки',
  render: () => ({
    components: { D1TableFlexHeaderItem },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1TableFlexHeaderItem
            label="Revenue"
            index="revenue"
            tooltipLabel="Monthly Revenue"
            tooltipDescription="Gross recurring revenue before refunds."
          />
          <D1TableFlexHeaderItem
            label="Margin"
            index="margin"
            iconTooltip="info"
          >
            <template #tooltip>
              <span data-testid="flex-header-tooltip-slot">Custom tooltip body content</span>
            </template>
          </D1TableFlexHeaderItem>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const headerCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexHeaderItem')
    await expect(headerCells.length).toBe(2)

    headerCells.forEach((headerCell) => {
      expect(headerCell.tagName).toBe('DIV')
      expect(headerCell).toHaveAttribute('role', 'columnheader')
      const tooltipControl = headerCell.querySelector<HTMLElement>('[data-event-type="tooltip"]')
      expect(tooltipControl).toBeInTheDocument()
      expect(tooltipControl).toHaveClass('d1-tableFlexHeaderItem__tooltip')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка скелетона',
  render: () => ({
    components: { D1TableFlexHeaderItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1TableFlexHeaderItem
              :isSkeleton="true"
              label="Label"
              description="Description"
              value="Value"
            />
            <D1TableFlexHeaderItem
              :isSkeleton="true"
              label="Second header"
              description="Second description"
            />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const headerCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexHeaderItem')
    await expect(headerCells.length).toBe(2)

    headerCells.forEach((headerCell) => {
      expect(headerCell.tagName).toBe('DIV')
      expect(headerCell).toHaveAttribute('role', 'columnheader')

      const labelElement = headerCell.querySelector<HTMLElement>('.d1-tableFlexHeaderItem__label')
      const descriptionElement = headerCell.querySelector<HTMLElement>('.d1-tableFlexHeaderItem__description')

      expect(labelElement).toBeInTheDocument()
      expect(descriptionElement).toBeInTheDocument()
      expect(labelElement?.className).toContain('skeleton__textVariant')
      expect(descriptionElement?.className).toContain('skeleton__textVariant')
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отсутствие scope/colspan, data-атрибуты, тег и слоты',
  render: () => ({
    components: { D1TableFlexHeaderItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1TableFlexHeaderItem
              label="Grouped Header"
              description="Spans 3 flex units"
              scope="col"
              :colspan="3"
              :rowspan="2"
              index="group"
              labelId="flex-header-label-id"
              descriptionId="flex-header-description-id"
            />
            <D1TableFlexHeaderItem
              tag="section"
              index="slotted"
              tooltipLabel="Slot Info"
            >
              <template #default>
                <strong data-testid="flex-header-slot-default">Slotted Title</strong>
              </template>
              <template #description>
                <em data-testid="flex-header-slot-description">Slotted Subtitle</em>
              </template>
              <template #context>
                <div data-testid="flex-header-slot-context">Extra Header Context</div>
              </template>
            </D1TableFlexHeaderItem>
            <D1TableFlexHeaderItem
              label="Empty tag fallback"
              tag=""
              scope="row"
              :colspan="0"
              :index="0"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const headerCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexHeaderItem')
    await expect(headerCells.length).toBe(3)

    // 0. Zero HTML scope/colspan/rowspan; data-colspan/rowspan/index present
    await expect(headerCells[0].tagName).toBe('DIV')
    await expect(headerCells[0]).toHaveAttribute('role', 'columnheader')
    await expect(headerCells[0]).not.toHaveAttribute('scope')
    await expect(headerCells[0]).not.toHaveAttribute('colspan')
    await expect(headerCells[0]).not.toHaveAttribute('rowspan')
    await expect(headerCells[0]).toHaveAttribute('data-colspan', '3')
    await expect(headerCells[0]).toHaveAttribute('data-rowspan', '2')
    await expect(headerCells[0]).toHaveAttribute('data-index', 'group')
    await expect(headerCells[0].querySelector('.d1-tableFlexHeaderItem__label')).toHaveAttribute('id', 'flex-header-label-id')
    await expect(headerCells[0].querySelector('.d1-tableFlexHeaderItem__description')).toHaveAttribute('id', 'flex-header-description-id')

    // 1. Custom section tag + all slots
    await expect(headerCells[1].tagName).toBe('SECTION')
    await expect(headerCells[1]).toHaveAttribute('role', 'columnheader')
    await expect(canvas.getByTestId('flex-header-slot-default')).toHaveTextContent('Slotted Title')
    await expect(canvas.getByTestId('flex-header-slot-description')).toHaveTextContent('Slotted Subtitle')
    await expect(canvas.getByTestId('flex-header-slot-context')).toHaveTextContent('Extra Header Context')
    await expect(headerCells[1].querySelector('[data-event-type="tooltip"]')).toBeInTheDocument()

    // 2. Empty tag fallback to DIV + scope="row" -> role="rowheader" + numeric 0 boundaries
    await expect(headerCells[2].tagName).toBe('DIV')
    await expect(headerCells[2]).toHaveAttribute('role', 'rowheader')
    await expect(headerCells[2]).not.toHaveAttribute('scope')
    await expect(headerCells[2]).toHaveAttribute('data-colspan', '0')
    await expect(headerCells[2]).toHaveAttribute('data-index', '0')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния сортировки, иконки сортировки, chipAttrs и tooltipAttrs',
  render: () => ({
    components: { D1TableFlexHeaderItem },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1TableFlexHeaderItem
            label="Ascending"
            index="amount"
            :showSort="true"
            sortColumn="amount"
            sortDir="asc"
            iconSort="swap_vert"
            iconArrowUp="arrow_upward"
            iconArrowDown="arrow_downward"
            :chipAttrs="{ 'data-testid': 'sort-chip-asc' }"
          />
          <D1TableFlexHeaderItem
            label="Descending"
            index="amount"
            :showSort="true"
            sortColumn="amount"
            sortDir="desc"
            iconArrowUp="arrow_upward"
            iconArrowDown="arrow_downward"
          />
          <D1TableFlexHeaderItem
            label="Other Column"
            index="status"
            :showSort="true"
            sortColumn="amount"
            sortDir="asc"
            iconSort="swap_vert"
          />
          <D1TableFlexHeaderItem
            label="Sort Disabled"
            index="plain"
            :showSort="false"
            tooltipLabel="Plain column"
            :tooltipAttrs="{ embedded: true }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const headerCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexHeaderItem')
    await expect(headerCells.length).toBe(4)

    // 0. Matching column asc -> aria-sort="ascending" + chipAttrs forwarded
    await expect(headerCells[0]).toHaveAttribute('aria-sort', 'ascending')
    await expect(canvas.getByTestId('sort-chip-asc')).toBeInTheDocument()

    // 1. Matching column desc -> aria-sort="descending"
    await expect(headerCells[1]).toHaveAttribute('aria-sort', 'descending')

    // 2. Non-matching sortColumn -> no aria-sort, sort chip still present
    await expect(headerCells[2]).not.toHaveAttribute('aria-sort')
    await expect(headerCells[2].querySelector('[role="button"], button')).toBeInTheDocument()

    // 3. showSort=false -> no sort chip, tooltip trigger present
    await expect(headerCells[3].querySelector('[role="button"]:not([data-event-type="tooltip"])')).toBeNull()
    await expect(headerCells[3].querySelector('[data-event-type="tooltip"]')).toBeInTheDocument()
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выравнивание, разделители, labelClamp, sticky и ARIA-состояния',
  render: () => ({
    components: { D1TableFlexHeaderItem },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1TableFlexHeaderItem label="Left Top" align="left" alignVertical="top" dividerX/>
          <D1TableFlexHeaderItem label="Center Selected" align="center" alignVertical="center" dividerY selected/>
          <D1TableFlexHeaderItem label="Right Disabled" align="right" alignVertical="bottom" disabled stickyTop stickyLeft/>
          <D1TableFlexHeaderItem
            label="Combined Header States With Long Text"
            align="right"
            dividerX
            dividerY
            labelClamp
            selected
            disabled
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const headerCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexHeaderItem')
    await expect(headerCells.length).toBe(4)

    await expect(headerCells[0]).toHaveClass('d1-tableFlexHeaderItem--align--left')
    await expect(headerCells[0]).toHaveClass('d1-tableFlexHeaderItem--alignVertical--top')
    await expect(headerCells[0]).toHaveClass('d1-tableFlexHeaderItem--dividerX')
    await expect(headerCells[0]).not.toHaveAttribute('aria-selected')
    await expect(headerCells[0]).not.toHaveAttribute('aria-disabled')

    await expect(headerCells[1]).toHaveClass('d1-tableFlexHeaderItem--align--center')
    await expect(headerCells[1]).toHaveClass('d1-tableFlexHeaderItem--dividerY')
    await expect(headerCells[1]).toHaveClass('d1-tableFlexHeaderItem--selected')
    await expect(headerCells[1]).toHaveAttribute('aria-selected', 'true')

    await expect(headerCells[2]).toHaveClass('d1-tableFlexHeaderItem--align--right')
    await expect(headerCells[2]).toHaveClass('d1-tableFlexHeaderItem--alignVertical--bottom')
    await expect(headerCells[2]).toHaveClass('d1-tableFlexHeaderItem--disabled')
    await expect(headerCells[2]).toHaveClass('d1-tableFlexHeaderItem--stickyTop')
    await expect(headerCells[2]).toHaveClass('d1-tableFlexHeaderItem--stickyLeft')
    await expect(headerCells[2]).toHaveAttribute('aria-disabled', 'true')

    await expect(headerCells[3]).toHaveClass('d1-tableFlexHeaderItem--dividerX')
    await expect(headerCells[3]).toHaveClass('d1-tableFlexHeaderItem--dividerY')
    await expect(headerCells[3]).toHaveClass('d1-tableFlexHeaderItem--labelClamp')
    await expect(headerCells[3]).toHaveClass('d1-tableFlexHeaderItem--selected')
    await expect(headerCells[3]).toHaveClass('d1-tableFlexHeaderItem--disabled')
    await expect(headerCells[3]).toHaveAttribute('aria-selected', 'true')
    await expect(headerCells[3]).toHaveAttribute('aria-disabled', 'true')
  }
}`,...L.parameters?.docs?.source}}}})))()}export{N as a,T as c,M as i,j as n,z as o,P as r,w as s,E as t};