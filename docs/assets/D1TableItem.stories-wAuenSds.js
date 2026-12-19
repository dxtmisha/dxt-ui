import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{vr as n,yr as r}from"./iframe-DVSrIVEG.js";import{t as i}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as a,f as o,n as s,o as c,s as l,t as u}from"./wiki-DjMatuzr.js";import{n as d,t as f}from"./D1Skeleton-F1XB6x8C.js";import{i as p,n as m,r as h,t as g}from"./D1TableItem-Ch57lPyf.js";var _,v,y,b;function x(){return(x=e((()=>{u(),p(),_=[{name:`align`,type:`string`,option:[`left`,`center`,`right`]},{name:`alignVertical`,type:`string`,option:[`center`,`top`,`bottom`]},{name:`colspan`,type:`string | number`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`disabled`,type:`boolean`},{name:`dividerX`,type:`boolean`},{name:`dividerY`,type:`boolean`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`keyItem`,type:`string`},{name:`label`,type:`NumberOrString`},{name:`labelClamp`,type:`boolean`},{name:`labelId`,type:`string`},{name:`rowspan`,type:`string | number`},{name:`selected`,type:`boolean`},{name:`stickyLeft`,type:`boolean`},{name:`stickyTop`,type:`boolean`},{name:`tag`,type:`string`},{name:`value`,type:`string`}],v=[{name:`context`,description:`Slot for custom cell context / Слот для пользовательского контекста ячейки`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[],b={component:`TableItem`,props:_,slots:v,events:y,defaults:h,wikiDesign:s}})))()}var S;function C(){return(C=e((()=>{o(),c(),x(),S=new a(b.component,b.props,b.defaults,b.wikiDesign,l,i)})))()}var w=t({TableItem:()=>O,TableItemAlignAndSpan:()=>k,TableItemSkeleton:()=>j,TableItemSlots:()=>A,TableItemTestStatesStickyAndTag:()=>M,__namedExportsOrder:()=>N,default:()=>D}),T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),m(),C(),d(),r(),{expect:T,within:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/TableItem`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:e=>({components:{D1TableItem:g},setup:()=>({args:e}),template:`
      <table>
      <tbody>
        <tr>
          <D1TableItem v-bind="args"/>
          <D1TableItem v-bind="args"/>
          <D1TableItem v-bind="args"/>
        </tr>
      </tbody>
    </table>
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableItem`);await T(t.length).toBe(3),await T(t[0].tagName).toBe(`TD`)}},k={name:`Выравнивание, разделители, обрезка текста и объединение ячеек`,render:()=>({components:{D1TableItem:g},template:`
        
        <table style="border-collapse: collapse; width: 100%;">
          <tbody>
            <tr>
              <D1TableItem
                label="Left / Top"
                description="Default left alignment"
                align="left"
                alignVertical="top"
                :dividerX="true"
                :dividerY="true"
              />
              <D1TableItem
                label="Center / Center"
                align="center"
                alignVertical="center"
                :dividerX="true"
                :dividerY="true"
              />
              <D1TableItem
                label="Right / Bottom"
                align="right"
                alignVertical="bottom"
                :dividerY="true"
                :rowspan="2"
              />
            </tr>
            <tr>
              <D1TableItem
                label="Very long label text that demonstrates multi-line clamping across two spanned columns inside a dense data table cell"
                :colspan="2"
                :labelClamp="true"
                :dividerX="true"
                :dividerY="true"
              />
            </tr>
          </tbody>
        </table>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableItem`);await T(t.length).toBe(4),await T(t[0]).toHaveClass(`d1-tableItem--align--left`),await T(t[0]).toHaveClass(`d1-tableItem--alignVertical--top`),await T(t[0]).toHaveClass(`d1-tableItem--dividerX`),await T(t[0]).toHaveClass(`d1-tableItem--dividerY`),await T(t[1]).toHaveClass(`d1-tableItem--align--center`),await T(t[1]).toHaveClass(`d1-tableItem--alignVertical--center`),await T(t[1]).toHaveClass(`d1-tableItem--dividerX`),await T(t[2]).toHaveClass(`d1-tableItem--align--right`),await T(t[2]).toHaveClass(`d1-tableItem--alignVertical--bottom`),await T(t[2]).toHaveAttribute(`rowspan`,`2`),await T(t[3]).toHaveAttribute(`colspan`,`2`),await T(t[3]).toHaveClass(`d1-tableItem--labelClamp`),await T(t[3]).toHaveClass(`d1-tableItem--dividerX`),await T(t[3]).toHaveClass(`d1-tableItem--dividerY`)}},A={name:`Использование слотов`,render:()=>({components:{D1TableItem:g},template:`
        
        <table style="border-collapse: collapse; width: 100%;">
          <tbody>
            <tr>
              <D1TableItem
                labelId="custom-cell-label"
                descriptionId="custom-cell-description"
              >
                <template #default>
                  <strong data-testid="table-item-default-slot">Primary Slot Content</strong>
                </template>
                <template #description>
                  <span data-testid="table-item-description-slot">Secondary description slot</span>
                </template>
                <template #context>
                  <em data-testid="table-item-context-slot">Extra context slot</em>
                </template>
              </D1TableItem>
            </tr>
          </tbody>
        </table>
      
    `}),play:async({canvasElement:e})=>{let t=E(e),n=e.querySelector(`.d1-tableItem`);await T(n).toBeInTheDocument();let r=n?.querySelector(`.d1-tableItem__label`),i=n?.querySelector(`.d1-tableItem__description`);await T(r).toHaveAttribute(`id`,`custom-cell-label`),await T(i).toHaveAttribute(`id`,`custom-cell-description`),await T(t.getByTestId(`table-item-default-slot`)).toHaveTextContent(`Primary Slot Content`),await T(t.getByTestId(`table-item-description-slot`)).toHaveTextContent(`Secondary description slot`),await T(t.getByTestId(`table-item-context-slot`)).toHaveTextContent(`Extra context slot`)}},j={name:`Загрузка скелетона`,render:()=>({components:{D1TableItem:g,D1Skeleton:f},template:`
        
        <D1Skeleton :active="true">
          <table style="border-collapse: collapse; width: 100%;">
            <tbody>
              <tr>
                <D1TableItem
                  :isSkeleton="true"
                  label="Label"
                  description="Description"
                />
                <D1TableItem
                  :isSkeleton="true"
                  label="Second Label"
                  description="Second Description"
                />
              </tr>
            </tbody>
          </table>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableItem`);await T(t.length).toBe(2);let n=e.querySelectorAll(`[class*="skeleton__textVariant"]`);await T(n.length).toBeGreaterThanOrEqual(4)}},M={name:`Тест: Состояния, липкое позиционирование, кастомный тег и метаданные индекса`,render:()=>({components:{D1TableItem:g},template:`
        
        <table style="border-collapse: collapse; width: 100%;">
          <tbody>
            <tr>
              <D1TableItem
                :label="0"
                index="default"
                keyItem="key-default"
                value="raw-default"
              />
              <D1TableItem
                label="Selected"
                index="selected"
                :selected="true"
              />
              <D1TableItem
                label="Disabled"
                index="disabled"
                :disabled="true"
              />
              <D1TableItem
                label="Selected + Disabled"
                index="combined"
                :selected="true"
                :disabled="true"
              />
              <D1TableItem
                label="Sticky Top"
                index="sticky-top"
                :stickyTop="true"
              />
              <D1TableItem
                label="Sticky Left"
                index="sticky-left"
                :stickyLeft="true"
              />
              <D1TableItem
                label="Sticky Both + Header Tag"
                tag="th"
                index="header-tag"
                :stickyTop="true"
                :stickyLeft="true"
              />
            </tr>
          </tbody>
        </table>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tableItem`);await T(t.length).toBe(7),await T(t[0].tagName).toBe(`TD`),await T(t[0]).toHaveAttribute(`data-index`,`default`),await T(t[0]).toHaveTextContent(/^0$/),await T(t[0]).not.toHaveAttribute(`aria-selected`),await T(t[0]).not.toHaveAttribute(`aria-disabled`),await T(t[1]).toHaveClass(`d1-tableItem--selected`),await T(t[1]).toHaveAttribute(`aria-selected`,`true`),await T(t[1]).not.toHaveAttribute(`aria-disabled`),await T(t[2]).toHaveClass(`d1-tableItem--disabled`),await T(t[2]).toHaveAttribute(`aria-disabled`,`true`),await T(t[2]).not.toHaveAttribute(`aria-selected`),await T(t[3]).toHaveClass(`d1-tableItem--selected`),await T(t[3]).toHaveClass(`d1-tableItem--disabled`),await T(t[3]).toHaveAttribute(`aria-selected`,`true`),await T(t[3]).toHaveAttribute(`aria-disabled`,`true`),await T(t[4]).toHaveClass(`d1-tableItem--stickyTop`),await T(t[4]).not.toHaveClass(`d1-tableItem--stickyLeft`),await T(t[5]).toHaveClass(`d1-tableItem--stickyLeft`),await T(t[5]).not.toHaveClass(`d1-tableItem--stickyTop`),await T(t[6].tagName).toBe(`TH`),await T(t[6]).toHaveAttribute(`data-index`,`header-tag`),await T(t[6]).toHaveClass(`d1-tableItem--stickyTop`),await T(t[6]).toHaveClass(`d1-tableItem--stickyLeft`)}},N=[`TableItem`,`TableItemAlignAndSpan`,`TableItemSlots`,`TableItemSkeleton`,`TableItemTestStatesStickyAndTag`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TableItem },
    setup: () => ({ args }),
    template: \`
      <table>
      <tbody>
        <tr>
          <D1TableItem v-bind="args"/>
          <D1TableItem v-bind="args"/>
          <D1TableItem v-bind="args"/>
        </tr>
      </tbody>
    </table>
    \`
  }),
  play: async ({ canvasElement }) => {
    const tableCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableItem')
    await expect(tableCells.length).toBe(3)
    await expect(tableCells[0].tagName).toBe('TD')
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Выравнивание, разделители, обрезка текста и объединение ячеек',
  render: () => ({
    components: { D1TableItem },
    template: \`
        
        <table style="border-collapse: collapse; width: 100%;">
          <tbody>
            <tr>
              <D1TableItem
                label="Left / Top"
                description="Default left alignment"
                align="left"
                alignVertical="top"
                :dividerX="true"
                :dividerY="true"
              />
              <D1TableItem
                label="Center / Center"
                align="center"
                alignVertical="center"
                :dividerX="true"
                :dividerY="true"
              />
              <D1TableItem
                label="Right / Bottom"
                align="right"
                alignVertical="bottom"
                :dividerY="true"
                :rowspan="2"
              />
            </tr>
            <tr>
              <D1TableItem
                label="Very long label text that demonstrates multi-line clamping across two spanned columns inside a dense data table cell"
                :colspan="2"
                :labelClamp="true"
                :dividerX="true"
                :dividerY="true"
              />
            </tr>
          </tbody>
        </table>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const tableCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableItem')
    await expect(tableCells.length).toBe(4)

    await expect(tableCells[0]).toHaveClass('d1-tableItem--align--left')
    await expect(tableCells[0]).toHaveClass('d1-tableItem--alignVertical--top')
    await expect(tableCells[0]).toHaveClass('d1-tableItem--dividerX')
    await expect(tableCells[0]).toHaveClass('d1-tableItem--dividerY')

    await expect(tableCells[1]).toHaveClass('d1-tableItem--align--center')
    await expect(tableCells[1]).toHaveClass('d1-tableItem--alignVertical--center')
    await expect(tableCells[1]).toHaveClass('d1-tableItem--dividerX')

    await expect(tableCells[2]).toHaveClass('d1-tableItem--align--right')
    await expect(tableCells[2]).toHaveClass('d1-tableItem--alignVertical--bottom')
    await expect(tableCells[2]).toHaveAttribute('rowspan', '2')

    await expect(tableCells[3]).toHaveAttribute('colspan', '2')
    await expect(tableCells[3]).toHaveClass('d1-tableItem--labelClamp')
    await expect(tableCells[3]).toHaveClass('d1-tableItem--dividerX')
    await expect(tableCells[3]).toHaveClass('d1-tableItem--dividerY')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1TableItem },
    template: \`
        
        <table style="border-collapse: collapse; width: 100%;">
          <tbody>
            <tr>
              <D1TableItem
                labelId="custom-cell-label"
                descriptionId="custom-cell-description"
              >
                <template #default>
                  <strong data-testid="table-item-default-slot">Primary Slot Content</strong>
                </template>
                <template #description>
                  <span data-testid="table-item-description-slot">Secondary description slot</span>
                </template>
                <template #context>
                  <em data-testid="table-item-context-slot">Extra context slot</em>
                </template>
              </D1TableItem>
            </tr>
          </tbody>
        </table>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const tableCell = canvasElement.querySelector<HTMLElement>('.d1-tableItem')
    await expect(tableCell).toBeInTheDocument()

    const labelElement = tableCell?.querySelector('.d1-tableItem__label')
    const descriptionElement = tableCell?.querySelector('.d1-tableItem__description')

    await expect(labelElement).toHaveAttribute('id', 'custom-cell-label')
    await expect(descriptionElement).toHaveAttribute('id', 'custom-cell-description')
    await expect(canvas.getByTestId('table-item-default-slot')).toHaveTextContent('Primary Slot Content')
    await expect(canvas.getByTestId('table-item-description-slot')).toHaveTextContent('Secondary description slot')
    await expect(canvas.getByTestId('table-item-context-slot')).toHaveTextContent('Extra context slot')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка скелетона',
  render: () => ({
    components: { D1TableItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <table style="border-collapse: collapse; width: 100%;">
            <tbody>
              <tr>
                <D1TableItem
                  :isSkeleton="true"
                  label="Label"
                  description="Description"
                />
                <D1TableItem
                  :isSkeleton="true"
                  label="Second Label"
                  description="Second Description"
                />
              </tr>
            </tbody>
          </table>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const tableCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableItem')
    await expect(tableCells.length).toBe(2)

    const skeletonLabels = canvasElement.querySelectorAll('[class*="skeleton__textVariant"]')
    await expect(skeletonLabels.length).toBeGreaterThanOrEqual(4)
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, липкое позиционирование, кастомный тег и метаданные индекса',
  render: () => ({
    components: { D1TableItem },
    template: \`
        
        <table style="border-collapse: collapse; width: 100%;">
          <tbody>
            <tr>
              <D1TableItem
                :label="0"
                index="default"
                keyItem="key-default"
                value="raw-default"
              />
              <D1TableItem
                label="Selected"
                index="selected"
                :selected="true"
              />
              <D1TableItem
                label="Disabled"
                index="disabled"
                :disabled="true"
              />
              <D1TableItem
                label="Selected + Disabled"
                index="combined"
                :selected="true"
                :disabled="true"
              />
              <D1TableItem
                label="Sticky Top"
                index="sticky-top"
                :stickyTop="true"
              />
              <D1TableItem
                label="Sticky Left"
                index="sticky-left"
                :stickyLeft="true"
              />
              <D1TableItem
                label="Sticky Both + Header Tag"
                tag="th"
                index="header-tag"
                :stickyTop="true"
                :stickyLeft="true"
              />
            </tr>
          </tbody>
        </table>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const tableCells = canvasElement.querySelectorAll<HTMLElement>('.d1-tableItem')
    await expect(tableCells.length).toBe(7)

    // 0. Default cell
    await expect(tableCells[0].tagName).toBe('TD')
    await expect(tableCells[0]).toHaveAttribute('data-index', 'default')
    await expect(tableCells[0]).toHaveTextContent(/^0$/)
    await expect(tableCells[0]).not.toHaveAttribute('aria-selected')
    await expect(tableCells[0]).not.toHaveAttribute('aria-disabled')

    // 1. Selected state
    await expect(tableCells[1]).toHaveClass('d1-tableItem--selected')
    await expect(tableCells[1]).toHaveAttribute('aria-selected', 'true')
    await expect(tableCells[1]).not.toHaveAttribute('aria-disabled')

    // 2. Disabled state
    await expect(tableCells[2]).toHaveClass('d1-tableItem--disabled')
    await expect(tableCells[2]).toHaveAttribute('aria-disabled', 'true')
    await expect(tableCells[2]).not.toHaveAttribute('aria-selected')

    // 3. Combined selected + disabled
    await expect(tableCells[3]).toHaveClass('d1-tableItem--selected')
    await expect(tableCells[3]).toHaveClass('d1-tableItem--disabled')
    await expect(tableCells[3]).toHaveAttribute('aria-selected', 'true')
    await expect(tableCells[3]).toHaveAttribute('aria-disabled', 'true')

    // 4. Sticky top
    await expect(tableCells[4]).toHaveClass('d1-tableItem--stickyTop')
    await expect(tableCells[4]).not.toHaveClass('d1-tableItem--stickyLeft')

    // 5. Sticky left
    await expect(tableCells[5]).toHaveClass('d1-tableItem--stickyLeft')
    await expect(tableCells[5]).not.toHaveClass('d1-tableItem--stickyTop')

    // 6. Sticky both + custom th tag
    await expect(tableCells[6].tagName).toBe('TH')
    await expect(tableCells[6]).toHaveAttribute('data-index', 'header-tag')
    await expect(tableCells[6]).toHaveClass('d1-tableItem--stickyTop')
    await expect(tableCells[6]).toHaveClass('d1-tableItem--stickyLeft')
  }
}`,...M.parameters?.docs?.source}}}})))()}export{A as a,C as c,j as i,O as n,P as o,k as r,S as s,w as t};