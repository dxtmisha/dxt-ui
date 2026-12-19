import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{vr as n,yr as r}from"./iframe-DVSrIVEG.js";import{t as i}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as a,f as o,n as s,o as c,s as l,t as u}from"./wiki-DjMatuzr.js";import{n as d,t as f}from"./D1Skeleton-F1XB6x8C.js";import{i as p,n as m,r as h,t as g}from"./D1TableFlexItem-DyD-Rep-.js";var _,v,y,b;function x(){return(x=e((()=>{u(),p(),_=[{name:`align`,type:`string`,option:[`left`,`center`,`right`]},{name:`alignVertical`,type:`string`,option:[`center`,`top`,`bottom`]},{name:`colspan`,type:`string | number`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`disabled`,type:`boolean`},{name:`dividerX`,type:`boolean`},{name:`dividerY`,type:`boolean`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`keyItem`,type:`string`},{name:`label`,type:`NumberOrString`},{name:`labelClamp`,type:`boolean`},{name:`labelId`,type:`string`},{name:`rowspan`,type:`string | number`},{name:`selected`,type:`boolean`},{name:`stickyLeft`,type:`boolean`},{name:`stickyTop`,type:`boolean`},{name:`tag`,type:`string`},{name:`value`,type:`string`}],v=[{name:`context`,description:`Slot for custom cell context / Слот для пользовательского контекста ячейки`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[],b={component:`TableFlexItem`,props:_,slots:v,events:y,defaults:h,wikiDesign:s}})))()}var S;function C(){return(C=e((()=>{o(),c(),x(),S=new a(b.component,b.props,b.defaults,b.wikiDesign,l,i)})))()}var w=t({TableFlexItem:()=>O,TableFlexItemSkeleton:()=>k,TableFlexItemSlots:()=>A,TableFlexItemTestAlignmentAndDividers:()=>M,TableFlexItemTestSpansAndTag:()=>j,TableFlexItemTestStates:()=>N,__namedExportsOrder:()=>P,default:()=>D}),T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),m(),C(),d(),r(),{expect:T,within:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/TableFlexItem`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:e=>({components:{D1TableFlexItem:g},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-flex">
      <D1TableFlexItem v-bind="args"/>
      <D1TableFlexItem v-bind="args"/>
      <D1TableFlexItem v-bind="args"/>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableFlexItem`);await T(t.length).toBe(3),t.forEach(e=>{T(e.tagName).toBe(`DIV`),T(e).toHaveAttribute(`role`,`cell`),T(e).not.toHaveAttribute(`colspan`),T(e).not.toHaveAttribute(`rowspan`)})}},k={name:`Загрузка скелетона`,render:()=>({components:{D1TableFlexItem:g,D1Skeleton:f},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1TableFlexItem
              :isSkeleton="true"
              label="Label"
              description="Description"
              value="Value"
            />
            <D1TableFlexItem
              :isSkeleton="true"
              label="Second label"
              description="Second description"
            />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableFlexItem`);await T(t.length).toBe(2),t.forEach(e=>{T(e.tagName).toBe(`DIV`),T(e).toHaveAttribute(`role`,`cell`);let t=e.querySelector(`.d1-tableFlexItem__label`),n=e.querySelector(`.d1-tableFlexItem__description`);T(t).toBeInTheDocument(),T(n).toBeInTheDocument(),T(t?.className).toContain(`skeleton__textVariant`),T(n?.className).toContain(`skeleton__textVariant`)})}},A={name:`Использование слотов`,render:()=>({components:{D1TableFlexItem:g},template:`
        
        <div class="wiki-storybook-flex">
          <D1TableFlexItem index="summary">
            <template #default>
              <strong data-testid="flex-item-slot-default">Default Slot Label</strong>
            </template>
            <template #description>
              <em data-testid="flex-item-slot-description">Description Slot Text</em>
            </template>
            <template #context>
              <div data-testid="flex-item-slot-context">Context Slot Content</div>
            </template>
          </D1TableFlexItem>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e),n=e.querySelector(`.d1-tableFlexItem`);await T(n).toBeInTheDocument(),await T(n?.tagName).toBe(`DIV`),await T(n).toHaveAttribute(`role`,`cell`),await T(n).toHaveAttribute(`data-index`,`summary`),await T(t.getByTestId(`flex-item-slot-default`)).toHaveTextContent(`Default Slot Label`),await T(t.getByTestId(`flex-item-slot-description`)).toHaveTextContent(`Description Slot Text`),await T(t.getByTestId(`flex-item-slot-context`)).toHaveTextContent(`Context Slot Content`),await T(n?.querySelector(`.d1-tableFlexItem__label [data-testid="flex-item-slot-default"]`)).toBeInTheDocument(),await T(n?.querySelector(`.d1-tableFlexItem__description [data-testid="flex-item-slot-description"]`)).toBeInTheDocument()}},j={name:`Тест: Атрибуты data-colspan/rowspan, индексы, кастомный тег и ID`,render:()=>({components:{D1TableFlexItem:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1TableFlexItem
              label="Wide cell"
              description="Spans 3 columns"
              :colspan="3"
              :rowspan="2"
              index="email"
              value="user@example.com"
              keyItem="cell-email"
              labelId="flex-item-label-id"
              descriptionId="flex-item-description-id"
            />
            <D1TableFlexItem
              :label="0"
              :description="0"
              :colspan="0"
              :rowspan="0"
              :index="0"
            />
            <D1TableFlexItem
              label="Section tag"
              tag="section"
              colspan="2"
            />
            <D1TableFlexItem
              label="Empty tag fallback"
              tag=""
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableFlexItem`);await T(t.length).toBe(4),await T(t[0].tagName).toBe(`DIV`),await T(t[0]).toHaveAttribute(`role`,`cell`),await T(t[0]).toHaveAttribute(`data-colspan`,`3`),await T(t[0]).toHaveAttribute(`data-rowspan`,`2`),await T(t[0]).toHaveAttribute(`data-index`,`email`),await T(t[0]).not.toHaveAttribute(`colspan`),await T(t[0]).not.toHaveAttribute(`rowspan`),await T(t[0].querySelector(`.d1-tableFlexItem__label`)).toHaveAttribute(`id`,`flex-item-label-id`),await T(t[0].querySelector(`.d1-tableFlexItem__description`)).toHaveAttribute(`id`,`flex-item-description-id`),await T(t[1]).toHaveAttribute(`role`,`cell`),await T(t[1]).toHaveAttribute(`data-colspan`,`0`),await T(t[1]).toHaveAttribute(`data-rowspan`,`0`),await T(t[1]).toHaveAttribute(`data-index`,`0`),await T(t[1]).not.toHaveAttribute(`colspan`),await T(t[1]).not.toHaveAttribute(`rowspan`),await T(t[1].querySelector(`.d1-tableFlexItem__label`)).toHaveTextContent(`0`),await T(t[1].querySelector(`.d1-tableFlexItem__description`)).toHaveTextContent(`0`),await T(t[2].tagName).toBe(`SECTION`),await T(t[2]).toHaveAttribute(`role`,`cell`),await T(t[2]).toHaveAttribute(`data-colspan`,`2`),await T(t[2]).not.toHaveAttribute(`colspan`),await T(t[3].tagName).toBe(`DIV`),await T(t[3]).toHaveAttribute(`role`,`cell`)}},M={name:`Тест: Выравнивание, разделители, labelClamp и липкие модификаторы`,render:()=>({components:{D1TableFlexItem:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1TableFlexItem label="Left Top" align="left" alignVertical="top" dividerX :dividerY="false"/>
            <D1TableFlexItem label="Center Middle" align="center" alignVertical="center" :dividerX="false" dividerY/>
            <D1TableFlexItem
              label="Right Bottom Clamped Long Content Text"
              align="right"
              alignVertical="bottom"
              dividerX
              dividerY
              labelClamp
            />
            <D1TableFlexItem label="Sticky Both" stickyTop stickyLeft/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableFlexItem`);await T(t.length).toBe(4),await T(t[0]).toHaveClass(`d1-tableFlexItem--align--left`),await T(t[0]).toHaveClass(`d1-tableFlexItem--alignVertical--top`),await T(t[0]).toHaveClass(`d1-tableFlexItem--dividerX`),await T(t[0]).not.toHaveClass(`d1-tableFlexItem--dividerY`),await T(t[1]).toHaveClass(`d1-tableFlexItem--align--center`),await T(t[1]).toHaveClass(`d1-tableFlexItem--alignVertical--center`),await T(t[1]).toHaveClass(`d1-tableFlexItem--dividerY`),await T(t[1]).not.toHaveClass(`d1-tableFlexItem--dividerX`),await T(t[2]).toHaveClass(`d1-tableFlexItem--align--right`),await T(t[2]).toHaveClass(`d1-tableFlexItem--alignVertical--bottom`),await T(t[2]).toHaveClass(`d1-tableFlexItem--dividerX`),await T(t[2]).toHaveClass(`d1-tableFlexItem--dividerY`),await T(t[2]).toHaveClass(`d1-tableFlexItem--labelClamp`),await T(t[3]).toHaveClass(`d1-tableFlexItem--stickyTop`),await T(t[3]).toHaveClass(`d1-tableFlexItem--stickyLeft`)}},N={name:`Тест: Выбранное, отключенное и комбинированные состояния`,render:()=>({components:{D1TableFlexItem:g,D1Skeleton:f},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1TableFlexItem label="Default"/>
            <D1TableFlexItem label="Selected" selected/>
            <D1TableFlexItem label="Disabled" disabled/>
            <D1TableFlexItem label="Selected + Disabled" selected disabled/>
            <D1TableFlexItem label="Selected + Disabled + Skeleton" selected disabled :isSkeleton="true"/>
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableFlexItem`);await T(t.length).toBe(5),await T(t[0]).toHaveAttribute(`role`,`cell`),await T(t[0]).not.toHaveAttribute(`aria-selected`),await T(t[0]).not.toHaveAttribute(`aria-disabled`),await T(t[0]).not.toHaveClass(`d1-tableFlexItem--selected`),await T(t[0]).not.toHaveClass(`d1-tableFlexItem--disabled`),await T(t[1]).toHaveClass(`d1-tableFlexItem--selected`),await T(t[1]).toHaveAttribute(`aria-selected`,`true`),await T(t[1]).not.toHaveAttribute(`aria-disabled`),await T(t[2]).toHaveClass(`d1-tableFlexItem--disabled`),await T(t[2]).toHaveAttribute(`aria-disabled`,`true`),await T(t[2]).not.toHaveAttribute(`aria-selected`),await T(t[3]).toHaveClass(`d1-tableFlexItem--selected`),await T(t[3]).toHaveClass(`d1-tableFlexItem--disabled`),await T(t[3]).toHaveAttribute(`aria-selected`,`true`),await T(t[3]).toHaveAttribute(`aria-disabled`,`true`),await T(t[4]).toHaveClass(`d1-tableFlexItem--selected`),await T(t[4]).toHaveClass(`d1-tableFlexItem--disabled`),await T(t[4]).toHaveAttribute(`aria-selected`,`true`),await T(t[4]).toHaveAttribute(`aria-disabled`,`true`),T(t[4].querySelector(`.d1-tableFlexItem__label`)?.className).toContain(`skeleton__textVariant`)}},P=[`TableFlexItem`,`TableFlexItemSkeleton`,`TableFlexItemSlots`,`TableFlexItemTestSpansAndTag`,`TableFlexItemTestAlignmentAndDividers`,`TableFlexItemTestStates`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TableFlexItem },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-flex">
      <D1TableFlexItem v-bind="args"/>
      <D1TableFlexItem v-bind="args"/>
      <D1TableFlexItem v-bind="args"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const cells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexItem')
    await expect(cells.length).toBe(3)

    cells.forEach((cell) => {
      expect(cell.tagName).toBe('DIV')
      expect(cell).toHaveAttribute('role', 'cell')
      expect(cell).not.toHaveAttribute('colspan')
      expect(cell).not.toHaveAttribute('rowspan')
    })
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка скелетона',
  render: () => ({
    components: { D1TableFlexItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1TableFlexItem
              :isSkeleton="true"
              label="Label"
              description="Description"
              value="Value"
            />
            <D1TableFlexItem
              :isSkeleton="true"
              label="Second label"
              description="Second description"
            />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const cells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexItem')
    await expect(cells.length).toBe(2)

    cells.forEach((cell) => {
      expect(cell.tagName).toBe('DIV')
      expect(cell).toHaveAttribute('role', 'cell')

      const labelElement = cell.querySelector<HTMLElement>('.d1-tableFlexItem__label')
      const descriptionElement = cell.querySelector<HTMLElement>('.d1-tableFlexItem__description')

      expect(labelElement).toBeInTheDocument()
      expect(descriptionElement).toBeInTheDocument()
      expect(labelElement?.className).toContain('skeleton__textVariant')
      expect(descriptionElement?.className).toContain('skeleton__textVariant')
    })
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1TableFlexItem },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1TableFlexItem index="summary">
            <template #default>
              <strong data-testid="flex-item-slot-default">Default Slot Label</strong>
            </template>
            <template #description>
              <em data-testid="flex-item-slot-description">Description Slot Text</em>
            </template>
            <template #context>
              <div data-testid="flex-item-slot-context">Context Slot Content</div>
            </template>
          </D1TableFlexItem>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const cell = canvasElement.querySelector<HTMLElement>('.d1-tableFlexItem')

    await expect(cell).toBeInTheDocument()
    await expect(cell?.tagName).toBe('DIV')
    await expect(cell).toHaveAttribute('role', 'cell')
    await expect(cell).toHaveAttribute('data-index', 'summary')
    await expect(canvas.getByTestId('flex-item-slot-default')).toHaveTextContent('Default Slot Label')
    await expect(canvas.getByTestId('flex-item-slot-description')).toHaveTextContent('Description Slot Text')
    await expect(canvas.getByTestId('flex-item-slot-context')).toHaveTextContent('Context Slot Content')
    await expect(cell?.querySelector('.d1-tableFlexItem__label [data-testid="flex-item-slot-default"]')).toBeInTheDocument()
    await expect(cell?.querySelector('.d1-tableFlexItem__description [data-testid="flex-item-slot-description"]')).toBeInTheDocument()
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Атрибуты data-colspan/rowspan, индексы, кастомный тег и ID',
  render: () => ({
    components: { D1TableFlexItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1TableFlexItem
              label="Wide cell"
              description="Spans 3 columns"
              :colspan="3"
              :rowspan="2"
              index="email"
              value="user@example.com"
              keyItem="cell-email"
              labelId="flex-item-label-id"
              descriptionId="flex-item-description-id"
            />
            <D1TableFlexItem
              :label="0"
              :description="0"
              :colspan="0"
              :rowspan="0"
              :index="0"
            />
            <D1TableFlexItem
              label="Section tag"
              tag="section"
              colspan="2"
            />
            <D1TableFlexItem
              label="Empty tag fallback"
              tag=""
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const cells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexItem')
    await expect(cells.length).toBe(4)

    // 0. Standard div with data-colspan, data-rowspan, data-index, and zero HTML colspan/rowspan
    await expect(cells[0].tagName).toBe('DIV')
    await expect(cells[0]).toHaveAttribute('role', 'cell')
    await expect(cells[0]).toHaveAttribute('data-colspan', '3')
    await expect(cells[0]).toHaveAttribute('data-rowspan', '2')
    await expect(cells[0]).toHaveAttribute('data-index', 'email')
    await expect(cells[0]).not.toHaveAttribute('colspan')
    await expect(cells[0]).not.toHaveAttribute('rowspan')
    await expect(cells[0].querySelector('.d1-tableFlexItem__label')).toHaveAttribute('id', 'flex-item-label-id')
    await expect(cells[0].querySelector('.d1-tableFlexItem__description')).toHaveAttribute('id', 'flex-item-description-id')

    // 1. Numeric 0 boundary values rendered without dropping
    await expect(cells[1]).toHaveAttribute('role', 'cell')
    await expect(cells[1]).toHaveAttribute('data-colspan', '0')
    await expect(cells[1]).toHaveAttribute('data-rowspan', '0')
    await expect(cells[1]).toHaveAttribute('data-index', '0')
    await expect(cells[1]).not.toHaveAttribute('colspan')
    await expect(cells[1]).not.toHaveAttribute('rowspan')
    await expect(cells[1].querySelector('.d1-tableFlexItem__label')).toHaveTextContent('0')
    await expect(cells[1].querySelector('.d1-tableFlexItem__description')).toHaveTextContent('0')

    // 2. Custom semantic tag with role="cell"
    await expect(cells[2].tagName).toBe('SECTION')
    await expect(cells[2]).toHaveAttribute('role', 'cell')
    await expect(cells[2]).toHaveAttribute('data-colspan', '2')
    await expect(cells[2]).not.toHaveAttribute('colspan')

    // 3. Empty tag safely falls back to DIV
    await expect(cells[3].tagName).toBe('DIV')
    await expect(cells[3]).toHaveAttribute('role', 'cell')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выравнивание, разделители, labelClamp и липкие модификаторы',
  render: () => ({
    components: { D1TableFlexItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1TableFlexItem label="Left Top" align="left" alignVertical="top" dividerX :dividerY="false"/>
            <D1TableFlexItem label="Center Middle" align="center" alignVertical="center" :dividerX="false" dividerY/>
            <D1TableFlexItem
              label="Right Bottom Clamped Long Content Text"
              align="right"
              alignVertical="bottom"
              dividerX
              dividerY
              labelClamp
            />
            <D1TableFlexItem label="Sticky Both" stickyTop stickyLeft/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const cells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexItem')
    await expect(cells.length).toBe(4)

    await expect(cells[0]).toHaveClass('d1-tableFlexItem--align--left')
    await expect(cells[0]).toHaveClass('d1-tableFlexItem--alignVertical--top')
    await expect(cells[0]).toHaveClass('d1-tableFlexItem--dividerX')
    await expect(cells[0]).not.toHaveClass('d1-tableFlexItem--dividerY')

    await expect(cells[1]).toHaveClass('d1-tableFlexItem--align--center')
    await expect(cells[1]).toHaveClass('d1-tableFlexItem--alignVertical--center')
    await expect(cells[1]).toHaveClass('d1-tableFlexItem--dividerY')
    await expect(cells[1]).not.toHaveClass('d1-tableFlexItem--dividerX')

    await expect(cells[2]).toHaveClass('d1-tableFlexItem--align--right')
    await expect(cells[2]).toHaveClass('d1-tableFlexItem--alignVertical--bottom')
    await expect(cells[2]).toHaveClass('d1-tableFlexItem--dividerX')
    await expect(cells[2]).toHaveClass('d1-tableFlexItem--dividerY')
    await expect(cells[2]).toHaveClass('d1-tableFlexItem--labelClamp')

    await expect(cells[3]).toHaveClass('d1-tableFlexItem--stickyTop')
    await expect(cells[3]).toHaveClass('d1-tableFlexItem--stickyLeft')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выбранное, отключенное и комбинированные состояния',
  render: () => ({
    components: { D1TableFlexItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1TableFlexItem label="Default"/>
            <D1TableFlexItem label="Selected" selected/>
            <D1TableFlexItem label="Disabled" disabled/>
            <D1TableFlexItem label="Selected + Disabled" selected disabled/>
            <D1TableFlexItem label="Selected + Disabled + Skeleton" selected disabled :isSkeleton="true"/>
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const cells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableFlexItem')
    await expect(cells.length).toBe(5)

    // 0. Default clean state without false-positive ARIA
    await expect(cells[0]).toHaveAttribute('role', 'cell')
    await expect(cells[0]).not.toHaveAttribute('aria-selected')
    await expect(cells[0]).not.toHaveAttribute('aria-disabled')
    await expect(cells[0]).not.toHaveClass('d1-tableFlexItem--selected')
    await expect(cells[0]).not.toHaveClass('d1-tableFlexItem--disabled')

    // 1. Selected
    await expect(cells[1]).toHaveClass('d1-tableFlexItem--selected')
    await expect(cells[1]).toHaveAttribute('aria-selected', 'true')
    await expect(cells[1]).not.toHaveAttribute('aria-disabled')

    // 2. Disabled
    await expect(cells[2]).toHaveClass('d1-tableFlexItem--disabled')
    await expect(cells[2]).toHaveAttribute('aria-disabled', 'true')
    await expect(cells[2]).not.toHaveAttribute('aria-selected')

    // 3. Selected + Disabled combined
    await expect(cells[3]).toHaveClass('d1-tableFlexItem--selected')
    await expect(cells[3]).toHaveClass('d1-tableFlexItem--disabled')
    await expect(cells[3]).toHaveAttribute('aria-selected', 'true')
    await expect(cells[3]).toHaveAttribute('aria-disabled', 'true')

    // 4. Selected + Disabled + Skeleton combined
    await expect(cells[4]).toHaveClass('d1-tableFlexItem--selected')
    await expect(cells[4]).toHaveClass('d1-tableFlexItem--disabled')
    await expect(cells[4]).toHaveAttribute('aria-selected', 'true')
    await expect(cells[4]).toHaveAttribute('aria-disabled', 'true')
    expect(cells[4].querySelector<HTMLElement>('.d1-tableFlexItem__label')?.className).toContain('skeleton__textVariant')
  }
}`,...N.parameters?.docs?.source}}}})))()}export{F as a,A as i,O as n,S as o,k as r,C as s,w as t};