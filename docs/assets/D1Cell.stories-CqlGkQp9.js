import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as r,vi as h,yi as a}from"./iframe-BzIxgMt0.js";import{n as m}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{i,n as c,r as l,t as u}from"./D1Cell-DYmd_ELz.js";import{d,f,n as p,o,s,t as g}from"./wiki-B-HQl-Q9.js";import{n as _,t as v}from"./D1Skeleton-CPlE4ah8.js";var y,b,x,S;function C(){return(C=e((()=>{g(),i(),y=[{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`dividerLabel`,type:`string`,option:[`always`,`none`,`adaptiveSm`,`adaptiveMd`,`adaptiveLg`,`adaptiveXl`,`adaptive2xl`,`containerSm`,`containerMd`,`containerLg`,`containerXl`,`container2xl`]},{name:`dynamic`,type:`boolean`},{name:`dynamicHover`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTop`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`padding`,type:`string`,option:[`none`,`sm`,`md`,`lg`,`ySm`,`yMd`,`yLg`]},{name:`paddingByIndent`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`role`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`}],b=[{name:`body`,description:`Slot for displaying the main body content of the cell / Слот для отображения основного содержимого тела ячейки`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]},{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for displaying additional content on the left side of the cell / Слот для отображения дополнительного контента в левой части ячейки`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]},{name:`trailing`,description:`Slot for displaying additional content on the right side of the cell / Слот для отображения дополнительного контента в правой части ячейки`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],S={component:`Cell`,props:y,slots:b,events:x,defaults:l,wikiDesign:p}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,m)})))()}var E=t({Cell:()=>j,CellDynamic:()=>P,CellEventClick:()=>R,CellExpose:()=>L,CellIcons:()=>N,CellSkeleton:()=>I,CellSlots:()=>F,CellStructure:()=>M,CellTestCombinations:()=>W,CellTestDividers:()=>B,CellTestProgress:()=>U,CellTestRolesAndAria:()=>H,CellTestStates:()=>z,CellTestTagsAndLinks:()=>V,__namedExportsOrder:()=>G,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{h(),c(),T(),_(),r(),a(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/Cell`,component:u,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:e=>({components:{D1Cell:u},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--compact">
      <D1Cell v-bind="args"/>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-cell`);await D(t).toBeInTheDocument()}},M={name:`Иерархия типографики и структура`,render:()=>({components:{D1Cell:u},template:`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Simple Label Only"
          />
          <D1Cell
            label="Storage Space"
            caption="75% used"
          />
          <D1Cell
            label="Account Security"
            description="Two-factor authentication is active on all recognized devices"
          />
          <D1Cell
            label="Cloud Backup"
            caption="Synchronized"
            description="Last backup completed today at 14:30 from primary workstation"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-cell`);await D(t.length).toBe(4);let n=O(e);await D(n.getByText(`Simple Label Only`)).toBeInTheDocument(),await D(n.getByText(`Storage Space`)).toBeInTheDocument(),await D(n.getByText(`75% used`)).toBeInTheDocument(),await D(n.getByText(`Account Security`)).toBeInTheDocument(),await D(n.getByText(`Two-factor authentication is active on all recognized devices`)).toBeInTheDocument(),await D(n.getByText(`Cloud Backup`)).toBeInTheDocument(),await D(n.getByText(`Synchronized`)).toBeInTheDocument(),await D(n.getByText(`Last backup completed today at 14:30 from primary workstation`)).toBeInTheDocument()}},N={name:`Иконки и выравнивание по верху`,render:()=>({components:{D1Cell:u},template:`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Leading Icon"
            description="Primary navigation item with start icon"
            icon="home"
          />
          <D1Cell
            label="Trailing Accessory"
            description="Row with trailing navigation chevron accessory"
            iconTrailing="chevron_right"
          />
          <D1Cell
            label="Dual Icons"
            description="Both leading and trailing accessories configured"
            icon="mail"
            iconTrailing="open_in_new"
          />
          <D1Cell
            label="Top Aligned Icon"
            description="Multi-line extended description showing that the leading icon stays pinned to the top line instead of centering vertically"
            icon="account_circle"
            iconTop
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e);await D(t.getByText(`Leading Icon`)).toBeInTheDocument(),await D(t.getByText(`Trailing Accessory`)).toBeInTheDocument(),await D(t.getByText(`Dual Icons`)).toBeInTheDocument(),await D(t.getByText(`Top Aligned Icon`)).toBeInTheDocument();let n=e.querySelectorAll(`.d1-cell`);await D(n[0].querySelector(`.d1-cell__icon`)).toBeInTheDocument(),await D(n[1].querySelector(`.d1-cell__trailing`)).toBeInTheDocument(),await D(n[2].querySelector(`.d1-cell__icon`)).toBeInTheDocument(),await D(n[2].querySelector(`.d1-cell__trailing`)).toBeInTheDocument(),await D(n[3]).toHaveClass(`d1-cell--iconTop`)}},P={name:`Динамическое поведение и hover-эффект`,render:()=>({components:{D1Cell:u},setup(){let e=n(0);return{clickCount:e,onCellClick:()=>{e.value++}}},template:`
        
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <D1Cell
            label="Actionable Dynamic Cell"
            description="Clickable row with hover feedback, keyboard focus outline and ripple response"
            dynamic
            dynamicHover
            @click="onCellClick"
          />
          <div data-testid="cell-click-counter" class="wiki-storybook-card" style="font-size: 13px;">
            Total Clicks: {{ clickCount }}
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByText(`Actionable Dynamic Cell`).closest(`.d1-cell`);await D(n).not.toBeNull(),await D(n).toHaveClass(`d1-cell--dynamic`),await D(n).toHaveClass(`d1-cell--dynamicHover`),await D(n).toHaveAttribute(`role`,`button`),await D(n).toHaveAttribute(`tabindex`,`0`),await k.click(n);let r=t.getByTestId(`cell-click-counter`);await D(r.textContent).toContain(`Total Clicks: 1`)}},F={name:`Композируемые слоты шаблона`,render:()=>({components:{D1Cell:u},template:`
        
        <D1Cell icon="widgets">
          <template #leading>
            <span style="font-size: 12px; font-weight: 600; opacity: 0.7;">LEAD</span>
          </template>
          <template #default>Default Slot Title</template>
          <template #caption>Custom Caption Badge</template>
          <template #description>Custom description content rendered via dedicated description slot</template>
          <template #trailing>
            <span style="font-size: 12px; font-weight: 600; opacity: 0.7;">EXTRA ACTION</span>
          </template>
          <template #body>
            <div style="padding-top: 6px; font-size: 12px; opacity: 0.8; border-top: 1px dashed rgba(128,128,128,0.3); margin-top: 6px;">
              Expandable body slot with supplementary metadata or nested components
            </div>
          </template>
        </D1Cell>
      
    `}),play:async({canvasElement:e})=>{let t=O(e);await D(t.getByText(`LEAD`)).toBeInTheDocument(),await D(t.getByText(`Default Slot Title`)).toBeInTheDocument(),await D(t.getByText(`Custom Caption Badge`)).toBeInTheDocument(),await D(t.getByText(`Custom description content rendered via dedicated description slot`)).toBeInTheDocument(),await D(t.getByText(`EXTRA ACTION`)).toBeInTheDocument(),await D(t.getByText(`Expandable body slot with supplementary metadata or nested components`)).toBeInTheDocument()}},I={name:`Состояние загрузки со скелетоном`,render:()=>({components:{D1Cell:u,D1Skeleton:v},template:`
        
        <D1Skeleton :active="true">
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <D1Cell
              :isSkeleton="true"
              label="Primary Account Name"
              description="Billing and invoice management summary"
              caption="Active"
            />
            <D1Cell
              :isSkeleton="true"
              label="Extended Network Setting"
              description="Detailed network topology and configuration parameters for data synchronization"
              caption="Pending"
            />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-cell`);await D(t.length).toBe(2)}},L={name:`Программные методы и инспекция`,render:()=>({components:{D1Cell:u},setup(){let e=n(),t=n(``),r=n(``);return{cellReference:e,inspectedValue:t,inspectedDetail:r,onInspect:()=>{t.value=String(e.value?.getValue?.()??`none`),r.value=JSON.stringify(e.value?.getDetail?.()??{})}}},template:`
        
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <D1Cell
            ref="cellReference"
            label="Inspection Target Row"
            description="Provides programmatic getValue() and getDetail() access"
            value="account-9482"
            :detail="{ role: 'manager', permission: 'admin' }"
          />
          <button
            type="button"
            class="wiki-storybook-button"
            @click="onInspect"
          >
            Inspect Cell Expose
          </button>
          <div class="wiki-storybook-card" style="font-size: 13px;">
            <div><strong>Value:</strong> <span data-testid="expose-value">{{ inspectedValue }}</span></div>
            <div><strong>Detail:</strong> <span data-testid="expose-detail">{{ inspectedDetail }}</span></div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByRole(`button`,{name:`Inspect Cell Expose`});await k.click(n);let r=t.getByTestId(`expose-value`);await D(r.textContent).toBe(`account-9482`);let h=t.getByTestId(`expose-detail`);await D(h.textContent).toContain(`manager`),await D(h.textContent).toContain(`admin`)}},R={name:`События click и clickLite`,render:()=>({components:{D1Cell:u},setup(){let e=n(`none`),t=n(``);return{lastEventName:e,lastEventValue:t,handleClick:(n,r)=>{e.value=`click`,t.value=String(r.value)},handleClickLite:n=>{e.value=`clickLite`,t.value=String(n.value)}}},template:`
        
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <D1Cell
            label="Click Event Dispatcher"
            description="Triggers both onClick and onClickLite when clicked"
            value="cell-payload-123"
            dynamic
            @click="handleClick"
            @clickLite="handleClickLite"
          />
          <div class="wiki-storybook-card" style="font-size: 13px;">
            <div><strong>Last Event:</strong> <span data-testid="event-name">{{ lastEventName }}</span></div>
            <div><strong>Payload Value:</strong> <span data-testid="event-value">{{ lastEventValue }}</span></div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByText(`Click Event Dispatcher`).closest(`.d1-cell`);await D(n).not.toBeNull(),await k.click(n);let r=t.getByTestId(`event-name`),h=t.getByTestId(`event-value`);await D(r.textContent).not.toBe(`none`),await D(h.textContent).toBe(`cell-payload-123`)}},z={name:`Тест: Отключенное, выбранное, только чтение и состояние фокуса`,render:()=>({components:{D1Cell:u},template:`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Disabled Cell"
            description="Disabled interaction state"
            disabled
          />
          <D1Cell
            label="Selected Cell"
            description="Selected active item state"
            selected
          />
          <D1Cell
            label="Readonly Cell"
            description="Readonly non-editable display state"
            readonly
          />
          <D1Cell
            label="Focus Cell"
            description="Focus highlight state"
            focus
          />
          <D1Cell
            label="Disabled + Selected"
            description="Simultaneously disabled and selected"
            disabled
            selected
          />
          <D1Cell
            label="Disabled + Readonly"
            description="Simultaneously disabled and readonly"
            disabled
            readonly
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByText(`Disabled Cell`).closest(`.d1-cell`);await D(n).toHaveClass(`d1-cell--disabled`);let r=t.getByText(`Selected Cell`).closest(`.d1-cell`);await D(r).toHaveClass(`d1-cell--selected`);let h=t.getByText(`Readonly Cell`).closest(`.d1-cell`);await D(h).toHaveClass(`d1-cell--readonly`);let a=t.getByText(`Focus Cell`).closest(`.d1-cell`);await D(a).toHaveClass(`d1-cell--focus`);let m=t.getByText(`Disabled + Selected`).closest(`.d1-cell`);await D(m).toHaveClass(`d1-cell--disabled`),await D(m).toHaveClass(`d1-cell--selected`);let i=t.getByText(`Disabled + Readonly`).closest(`.d1-cell`);await D(i).toHaveClass(`d1-cell--disabled`),await D(i).toHaveClass(`d1-cell--readonly`)}},B={name:`Тест: Варианты разделителей и разделители меток`,render:()=>({components:{D1Cell:u},template:`
        
        <div style="display: flex; flex-direction: column;">
          <D1Cell
            label="Default Active Divider"
            divider
          />
          <D1Cell
            label="Adjacent Active Divider"
            divider
          />
          <D1Cell
            label="Disabled Divider"
            :divider="false"
          />
          <D1Cell
            label="Always Label Divider"
            dividerLabel="always"
          />
          <D1Cell
            label="None Label Divider"
            dividerLabel="none"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByText(`Default Active Divider`).closest(`.d1-cell`);await D(n).toHaveAttribute(`data-divider`,`active`);let r=t.getByText(`Adjacent Active Divider`).closest(`.d1-cell`);await D(r).toHaveAttribute(`data-divider`,`active`);let h=t.getByText(`Disabled Divider`).closest(`.d1-cell`);await D(h?.getAttribute(`data-divider`)).toBeNull();let a=t.getByText(`Always Label Divider`).closest(`.d1-cell`);await D(a).toHaveClass(`d1-cell--dividerLabel--always`);let m=t.getByText(`None Label Divider`).closest(`.d1-cell`);await D(m).toHaveClass(`d1-cell--dividerLabel--none`)}},V={name:`Тест: Полиморфные теги и рендеринг ссылок anchor`,render:()=>({components:{D1Cell:u},template:`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Default Div Tag"
            tag="div"
          />
          <D1Cell
            label="Semantic Section Tag"
            tag="section"
          />
          <D1Cell
            label="Native Button Tag"
            tag="button"
          />
          <D1Cell
            label="Anchor Element Link"
            description="Anchor link reset without default blue color or underline"
            tag="a"
            href="https://example.com"
            target="_blank"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByText(`Default Div Tag`).closest(`.d1-cell`);await D(n?.tagName).toBe(`DIV`);let r=t.getByText(`Semantic Section Tag`).closest(`section`);await D(r).not.toBeNull();let h=t.getByText(`Native Button Tag`).closest(`button`);await D(h).not.toBeNull();let a=t.getByText(`Anchor Element Link`).closest(`a`);await D(a).not.toBeNull(),await D(a).toHaveAttribute(`href`,`https://example.com`),await D(a).toHaveAttribute(`target`,`_blank`)}},H={name:`Тест: Кастомные роли и атрибуты доступности`,render:()=>({components:{D1Cell:u},template:`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="List Item Role"
            role="listitem"
          />
          <D1Cell
            label="Custom Button Role"
            role="button"
          />
          <D1Cell
            label="Accessible Aria Label"
            ariaLabel="Custom accessibility label for screen readers"
          />
          <D1Cell
            label="Dynamic Automatic Button Role"
            dynamic
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByText(`List Item Role`).closest(`[role="listitem"]`);await D(n).not.toBeNull();let r=t.getByText(`Custom Button Role`).closest(`[role="button"]`);await D(r).not.toBeNull();let h=t.getByText(`Accessible Aria Label`).closest(`[aria-label="Custom accessibility label for screen readers"]`);await D(h).not.toBeNull();let a=t.getByText(`Dynamic Automatic Button Role`).closest(`.d1-cell`);await D(a).toHaveAttribute(`role`,`button`),await D(a).toHaveAttribute(`tabindex`,`0`)}},U={name:`Тест: Индикатор выполнения прогресс-бара`,render:()=>({components:{D1Cell:u},template:`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Cell with Active Progress"
            description="In-flight asynchronous process"
            loading
          />
          <D1Cell
            label="Progress with Disabled State"
            description="Combined loading and disabled states"
            loading
            disabled
          />
          <D1Cell
            label="Progress with Custom Attrs"
            description="Circular variant inside cell progress"
            :loading="{ visible: true, circular: true }"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByText(`Cell with Active Progress`).closest(`.d1-cell`);await D(n).not.toBeNull();let r=t.getByText(`Progress with Disabled State`).closest(`.d1-cell`);await D(r).toHaveClass(`d1-cell--disabled`);let h=t.getByText(`Progress with Custom Attrs`).closest(`.d1-cell`);await D(h).not.toBeNull()}},W={name:`Тест: Связанные свойства и интерактивные комбинации`,render:()=>({components:{D1Cell:u},template:`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Dynamic + Disabled"
            description="Disabled precedence over dynamic interaction"
            dynamic
            disabled
          />
          <D1Cell
            label="Dynamic + Readonly"
            description="Readonly non-editable dynamic row"
            dynamic
            readonly
          />
          <D1Cell
            label="DynamicHover + Selected"
            description="Combined hover and selected visual indicators"
            dynamicHover
            selected
          />
          <D1Cell
            label="Full Accessory Alignment"
            caption="Caption Text"
            description="Long multi-line description text combined with icon, trailing accessory, and iconTop alignment"
            icon="settings"
            iconTrailing="arrow_forward"
            iconTop
          >
            <template #body>
              <div style="font-size: 12px; opacity: 0.7; margin-top: 4px;">Nested sub-information</div>
            </template>
          </D1Cell>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByText(`Dynamic + Disabled`).closest(`.d1-cell`);await D(n).toHaveClass(`d1-cell--disabled`),await D(n).toHaveClass(`d1-cell--dynamic`);let r=t.getByText(`Dynamic + Readonly`).closest(`.d1-cell`);await D(r).toHaveClass(`d1-cell--readonly`),await D(r).toHaveClass(`d1-cell--dynamic`);let h=t.getByText(`DynamicHover + Selected`).closest(`.d1-cell`);await D(h).toHaveClass(`d1-cell--dynamicHover`),await D(h).toHaveClass(`d1-cell--selected`);let a=t.getByText(`Full Accessory Alignment`).closest(`.d1-cell`);await D(a).toHaveClass(`d1-cell--iconTop`),await D(t.getByText(`Nested sub-information`)).toBeInTheDocument()}},G=[`Cell`,`CellStructure`,`CellIcons`,`CellDynamic`,`CellSlots`,`CellSkeleton`,`CellExpose`,`CellEventClick`,`CellTestStates`,`CellTestDividers`,`CellTestTagsAndLinks`,`CellTestRolesAndAria`,`CellTestProgress`,`CellTestCombinations`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Cell },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--compact">
      <D1Cell v-bind="args"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-cell')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Иерархия типографики и структура',
  render: () => ({
    components: { D1Cell },
    template: \`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Simple Label Only"
          />
          <D1Cell
            label="Storage Space"
            caption="75% used"
          />
          <D1Cell
            label="Account Security"
            description="Two-factor authentication is active on all recognized devices"
          />
          <D1Cell
            label="Cloud Backup"
            caption="Synchronized"
            description="Last backup completed today at 14:30 from primary workstation"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-cell')
    await expect(items.length).toBe(4)

    const canvas = within(canvasElement)
    await expect(canvas.getByText('Simple Label Only')).toBeInTheDocument()
    await expect(canvas.getByText('Storage Space')).toBeInTheDocument()
    await expect(canvas.getByText('75% used')).toBeInTheDocument()
    await expect(canvas.getByText('Account Security')).toBeInTheDocument()
    await expect(canvas.getByText('Two-factor authentication is active on all recognized devices')).toBeInTheDocument()
    await expect(canvas.getByText('Cloud Backup')).toBeInTheDocument()
    await expect(canvas.getByText('Synchronized')).toBeInTheDocument()
    await expect(canvas.getByText('Last backup completed today at 14:30 from primary workstation')).toBeInTheDocument()
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Иконки и выравнивание по верху',
  render: () => ({
    components: { D1Cell },
    template: \`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Leading Icon"
            description="Primary navigation item with start icon"
            icon="home"
          />
          <D1Cell
            label="Trailing Accessory"
            description="Row with trailing navigation chevron accessory"
            iconTrailing="chevron_right"
          />
          <D1Cell
            label="Dual Icons"
            description="Both leading and trailing accessories configured"
            icon="mail"
            iconTrailing="open_in_new"
          />
          <D1Cell
            label="Top Aligned Icon"
            description="Multi-line extended description showing that the leading icon stays pinned to the top line instead of centering vertically"
            icon="account_circle"
            iconTop
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Leading Icon')).toBeInTheDocument()
    await expect(canvas.getByText('Trailing Accessory')).toBeInTheDocument()
    await expect(canvas.getByText('Dual Icons')).toBeInTheDocument()
    await expect(canvas.getByText('Top Aligned Icon')).toBeInTheDocument()

    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-cell')
    await expect(items[0].querySelector('.d1-cell__icon')).toBeInTheDocument()
    await expect(items[1].querySelector('.d1-cell__trailing')).toBeInTheDocument()
    await expect(items[2].querySelector('.d1-cell__icon')).toBeInTheDocument()
    await expect(items[2].querySelector('.d1-cell__trailing')).toBeInTheDocument()
    await expect(items[3]).toHaveClass('d1-cell--iconTop')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Динамическое поведение и hover-эффект',
  render: () => ({
    components: { D1Cell },
    setup() {
      const clickCount = ref(0)
      const onCellClick = () => {
        clickCount.value++
      }

      return {
        clickCount,
        onCellClick
      }
    },
    template: \`
        
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <D1Cell
            label="Actionable Dynamic Cell"
            description="Clickable row with hover feedback, keyboard focus outline and ripple response"
            dynamic
            dynamicHover
            @click="onCellClick"
          />
          <div data-testid="cell-click-counter" class="wiki-storybook-card" style="font-size: 13px;">
            Total Clicks: {{ clickCount }}
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dynamicCell = canvas.getByText('Actionable Dynamic Cell').closest<HTMLElement>('.d1-cell')
    await expect(dynamicCell).not.toBeNull()
    await expect(dynamicCell).toHaveClass('d1-cell--dynamic')
    await expect(dynamicCell).toHaveClass('d1-cell--dynamicHover')
    await expect(dynamicCell).toHaveAttribute('role', 'button')
    await expect(dynamicCell).toHaveAttribute('tabindex', '0')

    await userEvent.click(dynamicCell!)
    const counter = canvas.getByTestId('cell-click-counter')
    await expect(counter.textContent).toContain('Total Clicks: 1')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Композируемые слоты шаблона',
  render: () => ({
    components: { D1Cell },
    template: \`
        
        <D1Cell icon="widgets">
          <template #leading>
            <span style="font-size: 12px; font-weight: 600; opacity: 0.7;">LEAD</span>
          </template>
          <template #default>Default Slot Title</template>
          <template #caption>Custom Caption Badge</template>
          <template #description>Custom description content rendered via dedicated description slot</template>
          <template #trailing>
            <span style="font-size: 12px; font-weight: 600; opacity: 0.7;">EXTRA ACTION</span>
          </template>
          <template #body>
            <div style="padding-top: 6px; font-size: 12px; opacity: 0.8; border-top: 1px dashed rgba(128,128,128,0.3); margin-top: 6px;">
              Expandable body slot with supplementary metadata or nested components
            </div>
          </template>
        </D1Cell>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('LEAD')).toBeInTheDocument()
    await expect(canvas.getByText('Default Slot Title')).toBeInTheDocument()
    await expect(canvas.getByText('Custom Caption Badge')).toBeInTheDocument()
    await expect(canvas.getByText('Custom description content rendered via dedicated description slot')).toBeInTheDocument()
    await expect(canvas.getByText('EXTRA ACTION')).toBeInTheDocument()
    await expect(canvas.getByText('Expandable body slot with supplementary metadata or nested components')).toBeInTheDocument()
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Состояние загрузки со скелетоном',
  render: () => ({
    components: { D1Cell, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <D1Cell
              :isSkeleton="true"
              label="Primary Account Name"
              description="Billing and invoice management summary"
              caption="Active"
            />
            <D1Cell
              :isSkeleton="true"
              label="Extended Network Setting"
              description="Detailed network topology and configuration parameters for data synchronization"
              caption="Pending"
            />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-cell')
    await expect(items.length).toBe(2)
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Программные методы и инспекция',
  render: () => ({
    components: { D1Cell },
    setup() {
      const cellReference = ref<CellExposeType>()
      const inspectedValue = ref<string>('')
      const inspectedDetail = ref<string>('')

      const onInspect = () => {
        inspectedValue.value = String(cellReference.value?.getValue?.() ?? 'none')
        inspectedDetail.value = JSON.stringify(cellReference.value?.getDetail?.() ?? {})
      }

      return {
        cellReference,
        inspectedValue,
        inspectedDetail,
        onInspect
      }
    },
    template: \`
        
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <D1Cell
            ref="cellReference"
            label="Inspection Target Row"
            description="Provides programmatic getValue() and getDetail() access"
            value="account-9482"
            :detail="{ role: 'manager', permission: 'admin' }"
          />
          <button
            type="button"
            class="wiki-storybook-button"
            @click="onInspect"
          >
            Inspect Cell Expose
          </button>
          <div class="wiki-storybook-card" style="font-size: 13px;">
            <div><strong>Value:</strong> <span data-testid="expose-value">{{ inspectedValue }}</span></div>
            <div><strong>Detail:</strong> <span data-testid="expose-detail">{{ inspectedDetail }}</span></div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: 'Inspect Cell Expose' })
    await userEvent.click(button)

    const valueElement = canvas.getByTestId('expose-value')
    await expect(valueElement.textContent).toBe('account-9482')

    const detailElement = canvas.getByTestId('expose-detail')
    await expect(detailElement.textContent).toContain('manager')
    await expect(detailElement.textContent).toContain('admin')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'События click и clickLite',
  render: () => ({
    components: { D1Cell },
    setup() {
      const lastEventName = ref<string>('none')
      const lastEventValue = ref<string>('')

      const handleClick = (_event: MouseEvent, value: EventClickValue) => {
        lastEventName.value = 'click'
        lastEventValue.value = String(value.value)
      }

      const handleClickLite = (value: EventClickValue) => {
        lastEventName.value = 'clickLite'
        lastEventValue.value = String(value.value)
      }

      return {
        lastEventName,
        lastEventValue,
        handleClick,
        handleClickLite
      }
    },
    template: \`
        
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <D1Cell
            label="Click Event Dispatcher"
            description="Triggers both onClick and onClickLite when clicked"
            value="cell-payload-123"
            dynamic
            @click="handleClick"
            @clickLite="handleClickLite"
          />
          <div class="wiki-storybook-card" style="font-size: 13px;">
            <div><strong>Last Event:</strong> <span data-testid="event-name">{{ lastEventName }}</span></div>
            <div><strong>Payload Value:</strong> <span data-testid="event-value">{{ lastEventValue }}</span></div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const cell = canvas.getByText('Click Event Dispatcher').closest<HTMLElement>('.d1-cell')
    await expect(cell).not.toBeNull()

    await userEvent.click(cell!)
    const eventName = canvas.getByTestId('event-name')
    const eventValue = canvas.getByTestId('event-value')
    await expect(eventName.textContent).not.toBe('none')
    await expect(eventValue.textContent).toBe('cell-payload-123')
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключенное, выбранное, только чтение и состояние фокуса',
  render: () => ({
    components: { D1Cell },
    template: \`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Disabled Cell"
            description="Disabled interaction state"
            disabled
          />
          <D1Cell
            label="Selected Cell"
            description="Selected active item state"
            selected
          />
          <D1Cell
            label="Readonly Cell"
            description="Readonly non-editable display state"
            readonly
          />
          <D1Cell
            label="Focus Cell"
            description="Focus highlight state"
            focus
          />
          <D1Cell
            label="Disabled + Selected"
            description="Simultaneously disabled and selected"
            disabled
            selected
          />
          <D1Cell
            label="Disabled + Readonly"
            description="Simultaneously disabled and readonly"
            disabled
            readonly
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const disabledCell = canvas.getByText('Disabled Cell').closest<HTMLElement>('.d1-cell')
    await expect(disabledCell).toHaveClass('d1-cell--disabled')

    const selectedCell = canvas.getByText('Selected Cell').closest<HTMLElement>('.d1-cell')
    await expect(selectedCell).toHaveClass('d1-cell--selected')

    const readonlyCell = canvas.getByText('Readonly Cell').closest<HTMLElement>('.d1-cell')
    await expect(readonlyCell).toHaveClass('d1-cell--readonly')

    const focusCell = canvas.getByText('Focus Cell').closest<HTMLElement>('.d1-cell')
    await expect(focusCell).toHaveClass('d1-cell--focus')

    const disabledSelectedCell = canvas.getByText('Disabled + Selected').closest<HTMLElement>('.d1-cell')
    await expect(disabledSelectedCell).toHaveClass('d1-cell--disabled')
    await expect(disabledSelectedCell).toHaveClass('d1-cell--selected')

    const disabledReadonlyCell = canvas.getByText('Disabled + Readonly').closest<HTMLElement>('.d1-cell')
    await expect(disabledReadonlyCell).toHaveClass('d1-cell--disabled')
    await expect(disabledReadonlyCell).toHaveClass('d1-cell--readonly')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Варианты разделителей и разделители меток',
  render: () => ({
    components: { D1Cell },
    template: \`
        
        <div style="display: flex; flex-direction: column;">
          <D1Cell
            label="Default Active Divider"
            divider
          />
          <D1Cell
            label="Adjacent Active Divider"
            divider
          />
          <D1Cell
            label="Disabled Divider"
            :divider="false"
          />
          <D1Cell
            label="Always Label Divider"
            dividerLabel="always"
          />
          <D1Cell
            label="None Label Divider"
            dividerLabel="none"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const firstCell = canvas.getByText('Default Active Divider').closest<HTMLElement>('.d1-cell')
    await expect(firstCell).toHaveAttribute('data-divider', 'active')

    const secondCell = canvas.getByText('Adjacent Active Divider').closest<HTMLElement>('.d1-cell')
    await expect(secondCell).toHaveAttribute('data-divider', 'active')

    const thirdCell = canvas.getByText('Disabled Divider').closest<HTMLElement>('.d1-cell')
    await expect(thirdCell?.getAttribute('data-divider')).toBeNull()

    const fourthCell = canvas.getByText('Always Label Divider').closest<HTMLElement>('.d1-cell')
    await expect(fourthCell).toHaveClass('d1-cell--dividerLabel--always')

    const fifthCell = canvas.getByText('None Label Divider').closest<HTMLElement>('.d1-cell')
    await expect(fifthCell).toHaveClass('d1-cell--dividerLabel--none')
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Полиморфные теги и рендеринг ссылок anchor',
  render: () => ({
    components: { D1Cell },
    template: \`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Default Div Tag"
            tag="div"
          />
          <D1Cell
            label="Semantic Section Tag"
            tag="section"
          />
          <D1Cell
            label="Native Button Tag"
            tag="button"
          />
          <D1Cell
            label="Anchor Element Link"
            description="Anchor link reset without default blue color or underline"
            tag="a"
            href="https://example.com"
            target="_blank"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const divCell = canvas.getByText('Default Div Tag').closest('.d1-cell')
    await expect(divCell?.tagName).toBe('DIV')

    const sectionCell = canvas.getByText('Semantic Section Tag').closest('section')
    await expect(sectionCell).not.toBeNull()

    const buttonCell = canvas.getByText('Native Button Tag').closest('button')
    await expect(buttonCell).not.toBeNull()

    const anchorCell = canvas.getByText('Anchor Element Link').closest('a')
    await expect(anchorCell).not.toBeNull()
    await expect(anchorCell).toHaveAttribute('href', 'https://example.com')
    await expect(anchorCell).toHaveAttribute('target', '_blank')
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Кастомные роли и атрибуты доступности',
  render: () => ({
    components: { D1Cell },
    template: \`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="List Item Role"
            role="listitem"
          />
          <D1Cell
            label="Custom Button Role"
            role="button"
          />
          <D1Cell
            label="Accessible Aria Label"
            ariaLabel="Custom accessibility label for screen readers"
          />
          <D1Cell
            label="Dynamic Automatic Button Role"
            dynamic
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const listitemCell = canvas.getByText('List Item Role').closest('[role="listitem"]')
    await expect(listitemCell).not.toBeNull()

    const customButtonCell = canvas.getByText('Custom Button Role').closest('[role="button"]')
    await expect(customButtonCell).not.toBeNull()

    const ariaCell = canvas.getByText('Accessible Aria Label').closest('[aria-label="Custom accessibility label for screen readers"]')
    await expect(ariaCell).not.toBeNull()

    const dynamicCell = canvas.getByText('Dynamic Automatic Button Role').closest<HTMLElement>('.d1-cell')
    await expect(dynamicCell).toHaveAttribute('role', 'button')
    await expect(dynamicCell).toHaveAttribute('tabindex', '0')
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Индикатор выполнения прогресс-бара',
  render: () => ({
    components: { D1Cell },
    template: \`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Cell with Active Progress"
            description="In-flight asynchronous process"
            loading
          />
          <D1Cell
            label="Progress with Disabled State"
            description="Combined loading and disabled states"
            loading
            disabled
          />
          <D1Cell
            label="Progress with Custom Attrs"
            description="Circular variant inside cell progress"
            :loading="{ visible: true, circular: true }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const firstCell = canvas.getByText('Cell with Active Progress').closest<HTMLElement>('.d1-cell')
    await expect(firstCell).not.toBeNull()

    const secondCell = canvas.getByText('Progress with Disabled State').closest<HTMLElement>('.d1-cell')
    await expect(secondCell).toHaveClass('d1-cell--disabled')

    const thirdCell = canvas.getByText('Progress with Custom Attrs').closest<HTMLElement>('.d1-cell')
    await expect(thirdCell).not.toBeNull()
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Связанные свойства и интерактивные комбинации',
  render: () => ({
    components: { D1Cell },
    template: \`
        
        <div style="display: flex; flex-direction: column; gap: 8px;">
          <D1Cell
            label="Dynamic + Disabled"
            description="Disabled precedence over dynamic interaction"
            dynamic
            disabled
          />
          <D1Cell
            label="Dynamic + Readonly"
            description="Readonly non-editable dynamic row"
            dynamic
            readonly
          />
          <D1Cell
            label="DynamicHover + Selected"
            description="Combined hover and selected visual indicators"
            dynamicHover
            selected
          />
          <D1Cell
            label="Full Accessory Alignment"
            caption="Caption Text"
            description="Long multi-line description text combined with icon, trailing accessory, and iconTop alignment"
            icon="settings"
            iconTrailing="arrow_forward"
            iconTop
          >
            <template #body>
              <div style="font-size: 12px; opacity: 0.7; margin-top: 4px;">Nested sub-information</div>
            </template>
          </D1Cell>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dynamicDisabledCell = canvas.getByText('Dynamic + Disabled').closest<HTMLElement>('.d1-cell')
    await expect(dynamicDisabledCell).toHaveClass('d1-cell--disabled')
    await expect(dynamicDisabledCell).toHaveClass('d1-cell--dynamic')

    const dynamicReadonlyCell = canvas.getByText('Dynamic + Readonly').closest<HTMLElement>('.d1-cell')
    await expect(dynamicReadonlyCell).toHaveClass('d1-cell--readonly')
    await expect(dynamicReadonlyCell).toHaveClass('d1-cell--dynamic')

    const dynamicSelectedCell = canvas.getByText('DynamicHover + Selected').closest<HTMLElement>('.d1-cell')
    await expect(dynamicSelectedCell).toHaveClass('d1-cell--dynamicHover')
    await expect(dynamicSelectedCell).toHaveClass('d1-cell--selected')

    const fullCell = canvas.getByText('Full Accessory Alignment').closest<HTMLElement>('.d1-cell')
    await expect(fullCell).toHaveClass('d1-cell--iconTop')
    await expect(canvas.getByText('Nested sub-information')).toBeInTheDocument()
  }
}`,...W.parameters?.docs?.source}}}})))()}export{N as a,M as c,w as d,T as f,L as i,E as l,P as n,I as o,R as r,F as s,j as t,K as u};