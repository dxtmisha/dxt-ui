import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as u,vi as h,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{n as p,t as m}from"./D1Skeleton-Th4b0LdO.js";import{i,n as g,r as _,t as v}from"./D1TableHeaderItem-CmRhqoGe.js";var y,b,x,S;function C(){return(C=e((()=>{c(),i(),y=[{name:`align`,type:`string`,option:[`left`,`center`,`right`]},{name:`alignVertical`,type:`string`,option:[`center`,`top`,`bottom`]},{name:`chipAttrs`,type:`ConstrBind<ChipProps>`},{name:`colspan`,type:`string | number`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`disabled`,type:`boolean`},{name:`dividerX`,type:`boolean`},{name:`dividerY`,type:`boolean`},{name:`iconArrowDown`,type:`string | ConstrBind<IconProps>`},{name:`iconArrowUp`,type:`string | ConstrBind<IconProps>`},{name:`iconSort`,type:`string | ConstrBind<IconProps>`},{name:`iconTooltip`,type:`string | ConstrBind<IconProps>`},{name:`index`,type:`string | number`},{name:`isFoot`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`keyItem`,type:`string`},{name:`label`,type:`NumberOrString`},{name:`labelClamp`,type:`boolean`},{name:`labelId`,type:`string`},{name:`rowspan`,type:`string | number`},{name:`scope`,type:`string`,option:[`row`,`col`,`rowgroup`,`colgroup`]},{name:`selected`,type:`boolean`},{name:`showSort`,type:`boolean`},{name:`sortColumn`,type:`string | number`},{name:`sortDir`,type:`string`,option:[`asc`,`desc`]},{name:`stickyLeft`,type:`boolean`},{name:`stickyTop`,type:`boolean`},{name:`tag`,type:`string`},{name:`tooltipAttrs`,type:`ConstrBind<TooltipProps>`},{name:`tooltipDescription`,type:`string`},{name:`tooltipLabel`,type:`string`},{name:`value`,type:`string`}],b=[{name:`context`,description:`Slot for custom cell context / Слот для пользовательского контекста ячейки`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`tooltip`,description:`Slot for displaying custom tooltip body / Слот для отображения пользовательского содержимого подсказки`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],x=[{name:`sort`,description:`Event triggered when sort button is clicked / Событие, вызываемое при клике по кнопке сортировки`,properties:[{name:`item`,type:`SortColumnItem`}]}],S={component:`TableHeaderItem`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,t)})))()}var E=r({TableHeaderItem:()=>j,TableHeaderItemSkeleton:()=>N,TableHeaderItemSort:()=>M,TableHeaderItemTestScopeStatesAndSlots:()=>P,__namedExportsOrder:()=>F,default:()=>A}),D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{h(),g(),T(),p(),u(),a(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/TableHeaderItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={args:{showSort:!0,sortColumn:`123`,index:123},render:e=>({components:{D1TableHeaderItem:v},setup:()=>({args:e}),template:`
      <table>
      <thead>
        <tr>
          <D1TableHeaderItem v-bind="args"/>
          <D1TableHeaderItem v-bind="args"/>
          <D1TableHeaderItem v-bind="args"/>
        </tr>
      </thead>
    </table>
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-tableHeaderItem`);await D(r.length).toBe(3),await D(r[0].tagName).toBe(`TH`)}},M={name:`Интерактивная сортировка`,render:()=>({components:{D1TableHeaderItem:v},setup(){let e=n(void 0),r=n(void 0);return{sortColumn:e,sortDir:r,onSort:n=>{e.value=n.column,r.value=n.dir}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="header-sort-state">
            {{ sortColumn || 'none' }}:{{ sortDir || 'none' }}
          </div>
          <table style="border-collapse: collapse; width: 100%;">
            <thead>
              <tr>
                <D1TableHeaderItem
                  label="Name"
                  index="name"
                  scope="col"
                  :showSort="true"
                  :sortColumn="sortColumn"
                  :sortDir="sortDir"
                  @sort="onSort"
                />
                <D1TableHeaderItem
                  label="Age"
                  index="age"
                  scope="col"
                  :showSort="true"
                  :sortColumn="sortColumn"
                  :sortDir="sortDir"
                  @sort="onSort"
                />
                <D1TableHeaderItem
                  label="Role"
                  index="role"
                  scope="col"
                />
              </tr>
            </thead>
          </table>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let n=O(e),u=e.querySelector(`th[data-index="name"]`),h=e.querySelector(`th[data-index="age"]`),a=e.querySelector(`th[data-index="role"]`);await D(u).toBeInTheDocument(),await D(h).toBeInTheDocument(),await D(a).toBeInTheDocument(),await D(u).toHaveAttribute(`scope`,`col`),await D(u).not.toHaveAttribute(`aria-sort`),await D(a?.querySelector(`[role="button"], button`)).toBeNull();let t=u?.querySelector(`[role="button"], button`),d=h?.querySelector(`[role="button"], button`);await D(t).toBeInTheDocument(),await D(d).toBeInTheDocument(),await r(`First click sorts Name ascending`,async()=>{await k.click(t),await D(n.getByTestId(`header-sort-state`)).toHaveTextContent(`name:asc`),await D(u).toHaveAttribute(`aria-sort`,`ascending`),await D(h).not.toHaveAttribute(`aria-sort`)}),await r(`Second click sorts Name descending`,async()=>{await k.click(t),await D(n.getByTestId(`header-sort-state`)).toHaveTextContent(`name:desc`),await D(u).toHaveAttribute(`aria-sort`,`descending`)}),await r(`Third click resets Name sort`,async()=>{await k.click(t),await D(n.getByTestId(`header-sort-state`)).toHaveTextContent(`none:none`),await D(u).not.toHaveAttribute(`aria-sort`)}),await r(`Clicking Age switches active sort column to Age ascending`,async()=>{await k.click(d),await D(n.getByTestId(`header-sort-state`)).toHaveTextContent(`age:asc`),await D(h).toHaveAttribute(`aria-sort`,`ascending`),await D(u).not.toHaveAttribute(`aria-sort`)})}},N={name:`Загрузка скелетона`,render:()=>({components:{D1TableHeaderItem:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <table style="border-collapse: collapse; width: 100%;">
            <thead>
              <tr>
                <D1TableHeaderItem
                  :isSkeleton="true"
                  label="Column A"
                />
                <D1TableHeaderItem
                  :isSkeleton="true"
                  label="Column B"
                  description="Description"
                />
              </tr>
            </thead>
          </table>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-tableHeaderItem`);await D(r.length).toBe(2);let n=e.querySelectorAll(`[class*="skeleton__textVariant"]`);await D(n.length).toBeGreaterThanOrEqual(3)}},P={name:`Тест: Scope, объединения, состояния, иконки, атрибуты и слоты`,render:()=>({components:{D1TableHeaderItem:v},template:`
        
        <table style="border-collapse: collapse; width: 100%;">
          <thead>
            <tr>
              <D1TableHeaderItem
                label="Colgroup Span"
                scope="colgroup"
                :colspan="2"
                align="center"
                alignVertical="top"
                :dividerX="true"
                :dividerY="true"
                :stickyTop="true"
              />
              <D1TableHeaderItem
                label="Rowgroup Span"
                scope="rowgroup"
                :rowspan="2"
                align="right"
                alignVertical="bottom"
                :labelClamp="true"
                :stickyLeft="true"
              />
            </tr>
            <tr>
              <D1TableHeaderItem
                index="price"
                scope="row"
                sortDir="asc"
                :showSort="true"
                :selected="true"
                :disabled="true"
                iconSort="swap_vert"
                iconArrowUp="arrow_upward"
                iconArrowDown="arrow_downward"
                :chipAttrs="{ 'data-sort-chip': 'custom' }"
                :tooltipAttrs="{ 'data-tooltip-custom': 'yes' }"
                tooltipLabel="Price info"
              >
                <template #default>
                  <span data-testid="header-default-slot">Price Slot</span>
                </template>
                <template #description>
                  <span data-testid="header-description-slot">USD</span>
                </template>
                <template #context>
                  <span data-testid="header-context-slot">Context Info</span>
                </template>
              </D1TableHeaderItem>
              <D1TableHeaderItem
                label="Mismatched Sort Column"
                index="score"
                tag="td"
                sortColumn="other"
                sortDir="desc"
              />
            </tr>
          </thead>
        </table>
      
    `}),play:async({canvasElement:e})=>{let r=O(e),n=e.querySelectorAll(`.d1-tableHeaderItem`);await D(n.length).toBe(4),await D(n[0].tagName).toBe(`TH`),await D(n[0]).toHaveAttribute(`scope`,`colgroup`),await D(n[0]).toHaveAttribute(`colspan`,`2`),await D(n[0]).toHaveClass(`d1-tableHeaderItem--align--center`),await D(n[0]).toHaveClass(`d1-tableHeaderItem--alignVertical--top`),await D(n[0]).toHaveClass(`d1-tableHeaderItem--dividerX`),await D(n[0]).toHaveClass(`d1-tableHeaderItem--dividerY`),await D(n[0]).toHaveClass(`d1-tableHeaderItem--stickyTop`),await D(n[1]).toHaveAttribute(`scope`,`rowgroup`),await D(n[1]).toHaveAttribute(`rowspan`,`2`),await D(n[1]).toHaveClass(`d1-tableHeaderItem--align--right`),await D(n[1]).toHaveClass(`d1-tableHeaderItem--alignVertical--bottom`),await D(n[1]).toHaveClass(`d1-tableHeaderItem--labelClamp`),await D(n[1]).toHaveClass(`d1-tableHeaderItem--stickyLeft`),await D(n[2]).toHaveAttribute(`scope`,`row`),await D(n[2]).toHaveAttribute(`data-index`,`price`),await D(n[2]).toHaveAttribute(`aria-sort`,`ascending`),await D(n[2]).toHaveClass(`d1-tableHeaderItem--selected`),await D(n[2]).toHaveClass(`d1-tableHeaderItem--disabled`),await D(n[2]).toHaveAttribute(`aria-selected`,`true`),await D(n[2]).toHaveAttribute(`aria-disabled`,`true`),await D(n[2].querySelector(`[data-sort-chip="custom"]`)).toBeInTheDocument(),await D(n[2].querySelector(`.d1-tableHeaderItem__body`)).toBeInTheDocument(),await D(n[2].querySelector(`[data-event-type="tooltip"]`)).toBeInTheDocument(),await D(r.getByTestId(`header-default-slot`)).toHaveTextContent(`Price Slot`),await D(r.getByTestId(`header-description-slot`)).toHaveTextContent(`USD`),await D(r.getByTestId(`header-context-slot`)).toHaveTextContent(`Context Info`),await D(n[3].tagName).toBe(`TD`),await D(n[3]).not.toHaveAttribute(`aria-sort`)}},F=[`TableHeaderItem`,`TableHeaderItemSort`,`TableHeaderItemSkeleton`,`TableHeaderItemTestScopeStatesAndSlots`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    showSort: true,
    sortColumn: '123',
    index: 123
  },

  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TableHeaderItem },
    setup: () => ({ args }),
    template: \`
      <table>
      <thead>
        <tr>
          <D1TableHeaderItem v-bind="args"/>
          <D1TableHeaderItem v-bind="args"/>
          <D1TableHeaderItem v-bind="args"/>
        </tr>
      </thead>
    </table>
    \`
  }),
  play: async ({ canvasElement }) => {
    const headerCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableHeaderItem')
    await expect(headerCells.length).toBe(3)
    await expect(headerCells[0].tagName).toBe('TH')
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Интерактивная сортировка',
  render: () => ({
    components: { D1TableHeaderItem },
    setup() {
      const sortColumn = ref<string | number | undefined>(undefined)
      const sortDir = ref<'asc' | 'desc' | undefined>(undefined)
      const onSort = (item: SortColumnItem) => {
        sortColumn.value = item.column
        sortDir.value = item.dir
      }
      return {
        sortColumn,
        sortDir,
        onSort
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="header-sort-state">
            {{ sortColumn || 'none' }}:{{ sortDir || 'none' }}
          </div>
          <table style="border-collapse: collapse; width: 100%;">
            <thead>
              <tr>
                <D1TableHeaderItem
                  label="Name"
                  index="name"
                  scope="col"
                  :showSort="true"
                  :sortColumn="sortColumn"
                  :sortDir="sortDir"
                  @sort="onSort"
                />
                <D1TableHeaderItem
                  label="Age"
                  index="age"
                  scope="col"
                  :showSort="true"
                  :sortColumn="sortColumn"
                  :sortDir="sortDir"
                  @sort="onSort"
                />
                <D1TableHeaderItem
                  label="Role"
                  index="role"
                  scope="col"
                />
              </tr>
            </thead>
          </table>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const nameHeader = canvasElement.querySelector<HTMLElement>('th[data-index="name"]')
    const ageHeader = canvasElement.querySelector<HTMLElement>('th[data-index="age"]')
    const roleHeader = canvasElement.querySelector<HTMLElement>('th[data-index="role"]')

    await expect(nameHeader).toBeInTheDocument()
    await expect(ageHeader).toBeInTheDocument()
    await expect(roleHeader).toBeInTheDocument()
    await expect(nameHeader).toHaveAttribute('scope', 'col')
    await expect(nameHeader).not.toHaveAttribute('aria-sort')
    await expect(roleHeader?.querySelector('[role="button"], button')).toBeNull()

    const nameSortButton = nameHeader?.querySelector<HTMLElement>('[role="button"], button')
    const ageSortButton = ageHeader?.querySelector<HTMLElement>('[role="button"], button')
    await expect(nameSortButton).toBeInTheDocument()
    await expect(ageSortButton).toBeInTheDocument()

    await step('First click sorts Name ascending', async () => {
      await userEvent.click(nameSortButton as HTMLElement)
      await expect(canvas.getByTestId('header-sort-state')).toHaveTextContent('name:asc')
      await expect(nameHeader).toHaveAttribute('aria-sort', 'ascending')
      await expect(ageHeader).not.toHaveAttribute('aria-sort')
    })

    await step('Second click sorts Name descending', async () => {
      await userEvent.click(nameSortButton as HTMLElement)
      await expect(canvas.getByTestId('header-sort-state')).toHaveTextContent('name:desc')
      await expect(nameHeader).toHaveAttribute('aria-sort', 'descending')
    })

    await step('Third click resets Name sort', async () => {
      await userEvent.click(nameSortButton as HTMLElement)
      await expect(canvas.getByTestId('header-sort-state')).toHaveTextContent('none:none')
      await expect(nameHeader).not.toHaveAttribute('aria-sort')
    })

    await step('Clicking Age switches active sort column to Age ascending', async () => {
      await userEvent.click(ageSortButton as HTMLElement)
      await expect(canvas.getByTestId('header-sort-state')).toHaveTextContent('age:asc')
      await expect(ageHeader).toHaveAttribute('aria-sort', 'ascending')
      await expect(nameHeader).not.toHaveAttribute('aria-sort')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка скелетона',
  render: () => ({
    components: { D1TableHeaderItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <table style="border-collapse: collapse; width: 100%;">
            <thead>
              <tr>
                <D1TableHeaderItem
                  :isSkeleton="true"
                  label="Column A"
                />
                <D1TableHeaderItem
                  :isSkeleton="true"
                  label="Column B"
                  description="Description"
                />
              </tr>
            </thead>
          </table>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const headerCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableHeaderItem')
    await expect(headerCells.length).toBe(2)

    const skeletonElements = canvasElement.querySelectorAll('[class*="skeleton__textVariant"]')
    await expect(skeletonElements.length).toBeGreaterThanOrEqual(3)
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Scope, объединения, состояния, иконки, атрибуты и слоты',
  render: () => ({
    components: { D1TableHeaderItem },
    template: \`
        
        <table style="border-collapse: collapse; width: 100%;">
          <thead>
            <tr>
              <D1TableHeaderItem
                label="Colgroup Span"
                scope="colgroup"
                :colspan="2"
                align="center"
                alignVertical="top"
                :dividerX="true"
                :dividerY="true"
                :stickyTop="true"
              />
              <D1TableHeaderItem
                label="Rowgroup Span"
                scope="rowgroup"
                :rowspan="2"
                align="right"
                alignVertical="bottom"
                :labelClamp="true"
                :stickyLeft="true"
              />
            </tr>
            <tr>
              <D1TableHeaderItem
                index="price"
                scope="row"
                sortDir="asc"
                :showSort="true"
                :selected="true"
                :disabled="true"
                iconSort="swap_vert"
                iconArrowUp="arrow_upward"
                iconArrowDown="arrow_downward"
                :chipAttrs="{ 'data-sort-chip': 'custom' }"
                :tooltipAttrs="{ 'data-tooltip-custom': 'yes' }"
                tooltipLabel="Price info"
              >
                <template #default>
                  <span data-testid="header-default-slot">Price Slot</span>
                </template>
                <template #description>
                  <span data-testid="header-description-slot">USD</span>
                </template>
                <template #context>
                  <span data-testid="header-context-slot">Context Info</span>
                </template>
              </D1TableHeaderItem>
              <D1TableHeaderItem
                label="Mismatched Sort Column"
                index="score"
                tag="td"
                sortColumn="other"
                sortDir="desc"
              />
            </tr>
          </thead>
        </table>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const headerCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableHeaderItem')
    await expect(headerCells.length).toBe(4)

    // 0. colgroup + colspan + alignment + dividers + stickyTop
    await expect(headerCells[0].tagName).toBe('TH')
    await expect(headerCells[0]).toHaveAttribute('scope', 'colgroup')
    await expect(headerCells[0]).toHaveAttribute('colspan', '2')
    await expect(headerCells[0]).toHaveClass('d1-tableHeaderItem--align--center')
    await expect(headerCells[0]).toHaveClass('d1-tableHeaderItem--alignVertical--top')
    await expect(headerCells[0]).toHaveClass('d1-tableHeaderItem--dividerX')
    await expect(headerCells[0]).toHaveClass('d1-tableHeaderItem--dividerY')
    await expect(headerCells[0]).toHaveClass('d1-tableHeaderItem--stickyTop')

    // 1. rowgroup + rowspan + labelClamp + stickyLeft
    await expect(headerCells[1]).toHaveAttribute('scope', 'rowgroup')
    await expect(headerCells[1]).toHaveAttribute('rowspan', '2')
    await expect(headerCells[1]).toHaveClass('d1-tableHeaderItem--align--right')
    await expect(headerCells[1]).toHaveClass('d1-tableHeaderItem--alignVertical--bottom')
    await expect(headerCells[1]).toHaveClass('d1-tableHeaderItem--labelClamp')
    await expect(headerCells[1]).toHaveClass('d1-tableHeaderItem--stickyLeft')

    // 2. scope="row" + direct sortDir aria-sort + selected/disabled + chipAttrs + slots
    await expect(headerCells[2]).toHaveAttribute('scope', 'row')
    await expect(headerCells[2]).toHaveAttribute('data-index', 'price')
    await expect(headerCells[2]).toHaveAttribute('aria-sort', 'ascending')
    await expect(headerCells[2]).toHaveClass('d1-tableHeaderItem--selected')
    await expect(headerCells[2]).toHaveClass('d1-tableHeaderItem--disabled')
    await expect(headerCells[2]).toHaveAttribute('aria-selected', 'true')
    await expect(headerCells[2]).toHaveAttribute('aria-disabled', 'true')
    await expect(headerCells[2].querySelector('[data-sort-chip="custom"]')).toBeInTheDocument()
    await expect(headerCells[2].querySelector('.d1-tableHeaderItem__body')).toBeInTheDocument()
    await expect(headerCells[2].querySelector('[data-event-type="tooltip"]')).toBeInTheDocument()
    await expect(canvas.getByTestId('header-default-slot')).toHaveTextContent('Price Slot')
    await expect(canvas.getByTestId('header-description-slot')).toHaveTextContent('USD')
    await expect(canvas.getByTestId('header-context-slot')).toHaveTextContent('Context Info')

    // 3. Mismatched sortColumn suppresses aria-sort and tag="td" overrides default th
    await expect(headerCells[3].tagName).toBe('TD')
    await expect(headerCells[3]).not.toHaveAttribute('aria-sort')
  }
}`,...P.parameters?.docs?.source}}}})))()}export{I as a,M as i,j as n,w as o,N as r,T as s,E as t};