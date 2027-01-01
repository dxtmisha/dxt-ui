import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as h,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r,t as g}from"./D1CalendarItem-C8BY67-1.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`ariaLabel`,type:`string`},{name:`disabled`,type:`boolean`},{name:`edgeEnd`,type:`boolean`},{name:`edgeStart`,type:`boolean`},{name:`focused`,type:`boolean`},{name:`hidden`,type:`boolean`},{name:`hoverEnd`,type:`boolean`},{name:`hoverStart`,type:`boolean`},{name:`inHoverRange`,type:`boolean`},{name:`inRange`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`item`,type:`CalendarDayView`},{name:`label`,type:`string | number`},{name:`loading`,type:`unknown`},{name:`outside`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`rangeEnd`,type:`boolean`},{name:`rangeStart`,type:`boolean`},{name:`readonly`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`size`,type:`string`,option:[`xs`,`sm`,`md`,`lg`,`xl`]},{name:`tabindex`,type:`number`},{name:`today`,type:`boolean`},{name:`value`,type:`string`}],v=[{name:`default`,description:`Custom day button content slot / Пользовательский слот содержимого кнопки дня`,properties:[{name:`props`,type:`(CalendarItemSlotProps) | undefined`}]},{name:`extra`,description:`Extra content slot rendered outside the button inside the gridcell / Дополнительный слот содержимого внутри ячейки gridcell`,properties:[{name:`props`,type:`(CalendarItemSlotProps) | undefined`}]}],y=[{name:`focus`,description:`Emitted when the day button receives focus / Генерируется при получении фокуса кнопкой дня`,properties:[{name:`event`,type:`FocusEvent`},{name:`value?`,type:`string | undefined`}]},{name:`hover`,description:`Emitted when the pointer enters the day cell / Генерируется при наведении указателя на ячейку дня`,properties:[{name:`event`,type:`MouseEvent`},{name:`value?`,type:`string | undefined`}]},{name:`select`,description:`Emitted when the day button is clicked / Генерируется при клике по кнопке дня`,properties:[{name:`event`,type:`MouseEvent`},{name:`value?`,type:`string | undefined`}]}],b={component:`CalendarItem`,props:_,slots:v,events:y,defaults:r,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=t({CalendarItem:()=>A,CalendarItemEventFocus:()=>F,CalendarItemEventHover:()=>P,CalendarItemEventSelect:()=>N,CalendarItemExposedMethods:()=>I,CalendarItemRange:()=>M,CalendarItemStates:()=>j,CalendarItemTestSlotsAndGuards:()=>L,__namedExportsOrder:()=>R,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{p(),m(),C(),h(),a(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/CalendarItem`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1CalendarItem:g},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding" style="width: 64px; height: 64px;">
      <D1CalendarItem
        v-bind="args"
        :value="args.value || '2026-05-14'"
        :label="args.label ?? '14'"
        :aria-label="args.ariaLabel || 'May 14, 2026'"
      />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-calendarItem`),n=e.querySelector(`.d1-calendarItem__day`);await T(t).toHaveAttribute(`role`,`gridcell`),await T(n).toBeInTheDocument()}},j={name:`Состояния дня`,render:()=>({components:{D1CalendarItem:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">default</div>
            <D1CalendarItem value="2026-05-10" label="10" aria-label="May 10, 2026"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">today</div>
            <D1CalendarItem value="2026-05-14" label="14" aria-label="May 14, 2026" today/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">selected</div>
            <D1CalendarItem value="2026-05-15" label="15" aria-label="May 15, 2026" selected/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">focused</div>
            <D1CalendarItem value="2026-05-16" label="16" aria-label="May 16, 2026" focused/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">outside</div>
            <D1CalendarItem value="2026-04-30" label="30" aria-label="April 30, 2026" outside/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1CalendarItem value="2026-05-18" label="18" aria-label="May 18, 2026" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1CalendarItem value="2026-05-19" label="19" aria-label="May 19, 2026" readonly/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">hidden</div>
            <D1CalendarItem value="2026-05-20" label="20" aria-label="May 20, 2026" hidden/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-calendarItem`);await T(t.length).toBe(8),await T(t[1]).toHaveClass(`d1-calendarItem--today`),await T(t[1].querySelector(`button`)).toHaveAttribute(`aria-current`,`date`),await T(t[2]).toHaveClass(`d1-calendarItem--selected`),await T(t[2]).toHaveAttribute(`aria-selected`,`true`),await T(t[5]).toHaveAttribute(`aria-disabled`,`true`),await T(t[5].querySelector(`button`)).toBeDisabled(),await T(t[7]).toHaveAttribute(`aria-hidden`,`true`),await T(t[7].querySelector(`button`)).toBeNull()}},M={name:`Соединители диапазона и предпросмотра`,render:()=>({components:{D1CalendarItem:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group" style="gap: 0;">
            <D1CalendarItem value="2026-05-10" label="10" aria-label="May 10, 2026" selected range-start in-range style="width: 48px;"/>
            <D1CalendarItem value="2026-05-11" label="11" aria-label="May 11, 2026" in-range style="width: 48px;"/>
            <D1CalendarItem value="2026-05-12" label="12" aria-label="May 12, 2026" in-range edge-end style="width: 48px;"/>
            <D1CalendarItem value="2026-05-13" label="13" aria-label="May 13, 2026" selected range-end in-range style="width: 48px;"/>
          </div>
          <div class="wiki-storybook-group" style="gap: 0;">
            <D1CalendarItem value="2026-05-14" label="14" aria-label="May 14, 2026" hover-start in-hover-range edge-start style="width: 48px;"/>
            <D1CalendarItem value="2026-05-15" label="15" aria-label="May 15, 2026" in-hover-range style="width: 48px;"/>
            <D1CalendarItem value="2026-05-16" label="16" aria-label="May 16, 2026" hover-end in-hover-range style="width: 48px;"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-calendarItem`);await T(t.length).toBe(7),await T(t[0]).toHaveClass(`d1-calendarItem--rangeStart`),await T(t[1]).toHaveClass(`d1-calendarItem--inRange`),await T(t[2]).toHaveClass(`d1-calendarItem--edgeEnd`),await T(t[3]).toHaveClass(`d1-calendarItem--rangeEnd`),await T(t[4]).toHaveClass(`d1-calendarItem--hoverStart`),await T(t[4]).toHaveClass(`d1-calendarItem--edgeStart`),await T(t[5]).toHaveClass(`d1-calendarItem--inHoverRange`),await T(t[6]).toHaveClass(`d1-calendarItem--hoverEnd`)}},N={name:`Событие select`,render:()=>({components:{D1CalendarItem:g},setup(){let e=n(`none`);return{selectedDate:e,onSelect:(t,n)=>{e.value=n??`undefined`}}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <D1CalendarItem value="2026-05-14" label="14" aria-label="May 14, 2026" @select="onSelect"/>
          <div class="wiki-storybook-card">Selected: {{ selectedDate }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e).getByRole(`button`,{name:`May 14, 2026`}),n=e.querySelector(`.wiki-storybook-card`);await D.click(t),await T(n).toHaveTextContent(`Selected: 2026-05-14`)}},P={name:`Событие hover`,render:()=>({components:{D1CalendarItem:g},setup(){let e=n(`none`);return{hoveredDate:e,onHover:(t,n)=>{e.value=n??`undefined`}}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <D1CalendarItem value="2026-05-21" label="21" aria-label="May 21, 2026" @hover="onHover"/>
          <div class="wiki-storybook-card">Hovered: {{ hoveredDate }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-calendarItem`),n=e.querySelector(`.wiki-storybook-card`);t&&await D.hover(t),await O(()=>{T(n).toHaveTextContent(`Hovered: 2026-05-21`)})}},F={name:`Событие focus`,render:()=>({components:{D1CalendarItem:g},setup(){let e=n(`none`);return{focusedDate:e,onFocus:(t,n)=>{e.value=n??`undefined`}}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <D1CalendarItem value="2026-05-22" label="22" aria-label="May 22, 2026" @focus="onFocus"/>
          <div class="wiki-storybook-card">Focused: {{ focusedDate }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e).getByRole(`button`,{name:`May 22, 2026`}),n=e.querySelector(`.wiki-storybook-card`);t.focus(),await O(()=>{T(n).toHaveTextContent(`Focused: 2026-05-22`)})}},I={name:`Экспортируемые методы`,render:()=>({components:{D1CalendarItem:g},setup(){let e=n(),t=n(`idle`);return{calendarItemReference:e,focusStatus:t,triggerFocus:()=>{e.value?.focus(),t.value=`focus() called`}}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <button class="wiki-storybook-button" @click="triggerFocus">Focus day</button>
          <D1CalendarItem ref="calendarItemReference" value="2026-05-25" label="25" aria-label="May 25, 2026"/>
          <div class="wiki-storybook-card">{{ focusStatus }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e),n=t.getByRole(`button`,{name:`Focus day`}),h=t.getByRole(`button`,{name:`May 25, 2026`});await D.click(n),await T(h).toHaveFocus()}},L={name:`Тест: Слоты, tabindex, скелетон и блокировки disabled/readonly`,render:()=>({components:{D1CalendarItem:g},setup(){let e=n(0);return{selectCount:e,onSelect:()=>{e.value+=1}}},template:`
        
        <div class="wiki-storybook-group">
          <D1CalendarItem
            value="2026-05-01"
            label="1"
            aria-label="May 1, 2026"
            :tabindex="-1"
            class="test-slot-item"
            @select="onSelect"
          >
            <template #default="{ label }"><strong>{{ label }}*</strong></template>
            <template #extra><span class="test-extra-dot">•</span></template>
          </D1CalendarItem>

          <D1CalendarItem
            value="2026-05-02"
            label="2"
            aria-label="May 2, 2026"
            readonly
            class="test-readonly-item"
            @select="onSelect"
          />

          <D1CalendarItem
            value="2026-05-03"
            label="3"
            aria-label="May 3, 2026"
            disabled
            selected
            class="test-disabled-selected-item"
            @select="onSelect"
          />

          <D1CalendarItem
            value="2026-05-04"
            label="4"
            aria-label="May 4, 2026"
            is-skeleton
            class="test-skeleton-item"
          />

          <div class="wiki-storybook-card">Clicks: {{ selectCount }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-slot-item`),n=e.querySelector(`.test-readonly-item button`),h=e.querySelector(`.test-disabled-selected-item`),p=e.querySelector(`.wiki-storybook-card`);await T(t?.querySelector(`button`)).toHaveAttribute(`tabindex`,`-1`),await T(t?.querySelector(`.test-extra-dot`)).toBeInTheDocument(),await T(t?.textContent).toContain(`1*`),await T(h).toHaveAttribute(`aria-disabled`,`true`),await T(h).not.toHaveAttribute(`aria-selected`),n&&await D.click(n),await T(p).toHaveTextContent(`Clicks: 0`)}},R=[`CalendarItem`,`CalendarItemStates`,`CalendarItemRange`,`CalendarItemEventSelect`,`CalendarItemEventHover`,`CalendarItemEventFocus`,`CalendarItemExposedMethods`,`CalendarItemTestSlotsAndGuards`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarItem },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding" style="width: 64px; height: 64px;">
      <D1CalendarItem
        v-bind="args"
        :value="args.value || '2026-05-14'"
        :label="args.label ?? '14'"
        :aria-label="args.ariaLabel || 'May 14, 2026'"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const cell = canvasElement.querySelector('.d1-calendarItem')
    const button = canvasElement.querySelector('.d1-calendarItem__day')
    await expect(cell).toHaveAttribute('role', 'gridcell')
    await expect(button).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Состояния дня',
  render: () => ({
    components: { D1CalendarItem },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">default</div>
            <D1CalendarItem value="2026-05-10" label="10" aria-label="May 10, 2026"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">today</div>
            <D1CalendarItem value="2026-05-14" label="14" aria-label="May 14, 2026" today/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">selected</div>
            <D1CalendarItem value="2026-05-15" label="15" aria-label="May 15, 2026" selected/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">focused</div>
            <D1CalendarItem value="2026-05-16" label="16" aria-label="May 16, 2026" focused/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">outside</div>
            <D1CalendarItem value="2026-04-30" label="30" aria-label="April 30, 2026" outside/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1CalendarItem value="2026-05-18" label="18" aria-label="May 18, 2026" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1CalendarItem value="2026-05-19" label="19" aria-label="May 19, 2026" readonly/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">hidden</div>
            <D1CalendarItem value="2026-05-20" label="20" aria-label="May 20, 2026" hidden/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const cells = canvasElement.querySelectorAll('.d1-calendarItem')
    await expect(cells.length).toBe(8)
    await expect(cells[1]).toHaveClass('d1-calendarItem--today')
    await expect(cells[1].querySelector('button')).toHaveAttribute('aria-current', 'date')
    await expect(cells[2]).toHaveClass('d1-calendarItem--selected')
    await expect(cells[2]).toHaveAttribute('aria-selected', 'true')
    await expect(cells[5]).toHaveAttribute('aria-disabled', 'true')
    await expect(cells[5].querySelector('button')).toBeDisabled()
    await expect(cells[7]).toHaveAttribute('aria-hidden', 'true')
    await expect(cells[7].querySelector('button')).toBeNull()
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Соединители диапазона и предпросмотра',
  render: () => ({
    components: { D1CalendarItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group" style="gap: 0;">
            <D1CalendarItem value="2026-05-10" label="10" aria-label="May 10, 2026" selected range-start in-range style="width: 48px;"/>
            <D1CalendarItem value="2026-05-11" label="11" aria-label="May 11, 2026" in-range style="width: 48px;"/>
            <D1CalendarItem value="2026-05-12" label="12" aria-label="May 12, 2026" in-range edge-end style="width: 48px;"/>
            <D1CalendarItem value="2026-05-13" label="13" aria-label="May 13, 2026" selected range-end in-range style="width: 48px;"/>
          </div>
          <div class="wiki-storybook-group" style="gap: 0;">
            <D1CalendarItem value="2026-05-14" label="14" aria-label="May 14, 2026" hover-start in-hover-range edge-start style="width: 48px;"/>
            <D1CalendarItem value="2026-05-15" label="15" aria-label="May 15, 2026" in-hover-range style="width: 48px;"/>
            <D1CalendarItem value="2026-05-16" label="16" aria-label="May 16, 2026" hover-end in-hover-range style="width: 48px;"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const cells = canvasElement.querySelectorAll('.d1-calendarItem')
    await expect(cells.length).toBe(7)
    await expect(cells[0]).toHaveClass('d1-calendarItem--rangeStart')
    await expect(cells[1]).toHaveClass('d1-calendarItem--inRange')
    await expect(cells[2]).toHaveClass('d1-calendarItem--edgeEnd')
    await expect(cells[3]).toHaveClass('d1-calendarItem--rangeEnd')
    await expect(cells[4]).toHaveClass('d1-calendarItem--hoverStart')
    await expect(cells[4]).toHaveClass('d1-calendarItem--edgeStart')
    await expect(cells[5]).toHaveClass('d1-calendarItem--inHoverRange')
    await expect(cells[6]).toHaveClass('d1-calendarItem--hoverEnd')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Событие select',
  render: () => ({
    components: { D1CalendarItem },
    setup() {
      const selectedDate: Ref<string> = ref('none')

      const onSelect = (_event: MouseEvent, value?: CalendarDateString): void => {
        selectedDate.value = value ?? 'undefined'
      }

      return { selectedDate, onSelect }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <D1CalendarItem value="2026-05-14" label="14" aria-label="May 14, 2026" @select="onSelect"/>
          <div class="wiki-storybook-card">Selected: {{ selectedDate }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dayButton = canvas.getByRole('button', { name: 'May 14, 2026' })
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(dayButton)
    await expect(card).toHaveTextContent('Selected: 2026-05-14')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Событие hover',
  render: () => ({
    components: { D1CalendarItem },
    setup() {
      const hoveredDate: Ref<string> = ref('none')

      const onHover = (_event: MouseEvent, value?: CalendarDateString): void => {
        hoveredDate.value = value ?? 'undefined'
      }

      return { hoveredDate, onHover }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <D1CalendarItem value="2026-05-21" label="21" aria-label="May 21, 2026" @hover="onHover"/>
          <div class="wiki-storybook-card">Hovered: {{ hoveredDate }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const cell = canvasElement.querySelector('.d1-calendarItem')
    const card = canvasElement.querySelector('.wiki-storybook-card')
    if (cell) {
      await userEvent.hover(cell)
    }
    await waitFor(() => {
      expect(card).toHaveTextContent('Hovered: 2026-05-21')
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Событие focus',
  render: () => ({
    components: { D1CalendarItem },
    setup() {
      const focusedDate: Ref<string> = ref('none')

      const onFocus = (_event: FocusEvent, value?: CalendarDateString): void => {
        focusedDate.value = value ?? 'undefined'
      }

      return { focusedDate, onFocus }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <D1CalendarItem value="2026-05-22" label="22" aria-label="May 22, 2026" @focus="onFocus"/>
          <div class="wiki-storybook-card">Focused: {{ focusedDate }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dayButton = canvas.getByRole('button', { name: 'May 22, 2026' })
    const card = canvasElement.querySelector('.wiki-storybook-card')
    dayButton.focus()
    await waitFor(() => {
      expect(card).toHaveTextContent('Focused: 2026-05-22')
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1CalendarItem },
    setup() {
      const calendarItemReference: Ref<CalendarItemExpose | undefined> = ref()
      const focusStatus: Ref<string> = ref('idle')

      const triggerFocus = (): void => {
        calendarItemReference.value?.focus()
        focusStatus.value = 'focus() called'
      }

      return { calendarItemReference, focusStatus, triggerFocus }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <button class="wiki-storybook-button" @click="triggerFocus">Focus day</button>
          <D1CalendarItem ref="calendarItemReference" value="2026-05-25" label="25" aria-label="May 25, 2026"/>
          <div class="wiki-storybook-card">{{ focusStatus }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const focusButton = canvas.getByRole('button', { name: 'Focus day' })
    const dayButton = canvas.getByRole('button', { name: 'May 25, 2026' })
    await userEvent.click(focusButton)
    await expect(dayButton).toHaveFocus()
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слоты, tabindex, скелетон и блокировки disabled/readonly',
  render: () => ({
    components: { D1CalendarItem },
    setup() {
      const selectCount: Ref<number> = ref(0)

      const onSelect = (): void => {
        selectCount.value += 1
      }

      return { selectCount, onSelect }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1CalendarItem
            value="2026-05-01"
            label="1"
            aria-label="May 1, 2026"
            :tabindex="-1"
            class="test-slot-item"
            @select="onSelect"
          >
            <template #default="{ label }"><strong>{{ label }}*</strong></template>
            <template #extra><span class="test-extra-dot">•</span></template>
          </D1CalendarItem>

          <D1CalendarItem
            value="2026-05-02"
            label="2"
            aria-label="May 2, 2026"
            readonly
            class="test-readonly-item"
            @select="onSelect"
          />

          <D1CalendarItem
            value="2026-05-03"
            label="3"
            aria-label="May 3, 2026"
            disabled
            selected
            class="test-disabled-selected-item"
            @select="onSelect"
          />

          <D1CalendarItem
            value="2026-05-04"
            label="4"
            aria-label="May 4, 2026"
            is-skeleton
            class="test-skeleton-item"
          />

          <div class="wiki-storybook-card">Clicks: {{ selectCount }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const slotCell = canvasElement.querySelector('.test-slot-item')
    const readonlyButton = canvasElement.querySelector<HTMLButtonElement>('.test-readonly-item button')
    const disabledSelectedCell = canvasElement.querySelector('.test-disabled-selected-item')
    const card = canvasElement.querySelector('.wiki-storybook-card')

    await expect(slotCell?.querySelector('button')).toHaveAttribute('tabindex', '-1')
    await expect(slotCell?.querySelector('.test-extra-dot')).toBeInTheDocument()
    await expect(slotCell?.textContent).toContain('1*')
    await expect(disabledSelectedCell).toHaveAttribute('aria-disabled', 'true')
    await expect(disabledSelectedCell).not.toHaveAttribute('aria-selected')

    if (readonlyButton) {
      await userEvent.click(readonlyButton)
    }
    await expect(card).toHaveTextContent('Clicks: 0')
  }
}`,...L.parameters?.docs?.source}}}})))()}export{I as a,w as c,C as d,N as i,z as l,F as n,M as o,P as r,j as s,A as t,S as u};