import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as h,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as c}from"./wiki-_4Is9OVk.js";import{i,n as m,r,t as g}from"./D1Calendar-CBgdvgvh.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`allowOutsideSelection`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`disabledDates`,type:`CalendarDisabledDates`},{name:`firstDayOfWeek`,type:`string`,option:[`0`,`1`,`6`,`5`]},{name:`fixedWeeks`,type:`boolean`},{name:`hoveredDate`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<CalendarItemProps>`},{name:`locale`,type:`string`},{name:`max`,type:`NumberOrStringOrDate`},{name:`min`,type:`NumberOrStringOrDate`},{name:`modelValue`,type:`CalendarValue`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<CalendarValue>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<CalendarValue>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`range`,type:`boolean`},{name:`readonly`,type:`boolean`},{name:`showDays`,type:`boolean`},{name:`showOutsideDays`,type:`boolean`},{name:`showToday`,type:`boolean`},{name:`showWeekdays`,type:`boolean`},{name:`textCalendar`,type:`TextValue`},{name:`today`,type:`NumberOrStringOrDate`},{name:`value`,type:`CalendarValue`},{name:`viewDate`,type:`NumberOrStringOrDate`},{name:`weekdayFormat`,type:`string`,option:[`long`,`short`,`narrow`]},{name:`weekdaysAttrs`,type:`ConstrBind<CalendarWeekdaysProps>`}],v=[{name:`day`,description:`Custom day cell content slot / Пользовательский слот содержимого ячейки дня`,properties:[{name:`props`,type:`(CalendarDaySlot) | undefined`}]},{name:`dayExtra`,description:`Extra content slot rendered inside the day cell / Дополнительный слот содержимого внутри ячейки дня`,properties:[{name:`props`,type:`(CalendarDaySlot) | undefined`}]},{name:`weekday`,description:`Custom weekday header cell slot / Пользовательский слот ячейки заголовка дня недели`,properties:[{name:`props`,type:`(CalendarWeekdaySlot) | undefined`}]}],y=[{name:`change`,description:`Emitted when the value is committed / Генерируется при подтверждении значения`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`value`,type:`CalendarValue`}]},{name:`hover`,description:`Emitted when the hovered date changes in range mode / Генерируется при изменении даты наведения в режиме диапазона`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`date`,type:`string | undefined`}]},{name:`input`,description:`Emitted when the value changes from user interaction / Генерируется при изменении значения пользователем`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`value`,type:`CalendarValue`}]},{name:`navigate`,description:`Emitted when keyboard navigation requests another month / Генерируется при запросе перехода на другой месяц с клавиатуры`,properties:[{name:`event`,type:`CalendarNavigateEvent`}]},{name:`select`,description:`Emitted when a date is selected / Генерируется при выборе даты`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`value`,type:`CalendarValue`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`CalendarValue`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`CalendarValue`}]}],b={component:`Calendar`,props:_,slots:v,events:y,defaults:r,wikiDesign:u}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=t({Calendar:()=>A,CalendarConstraints:()=>M,CalendarEventHover:()=>P,CalendarEventNavigate:()=>F,CalendarEventSelect:()=>N,CalendarExposedMethods:()=>I,CalendarRange:()=>j,CalendarTestOptionsAndSlots:()=>L,__namedExportsOrder:()=>R,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{a(),m(),C(),h(),p(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/Calendar`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1Calendar:g},setup:()=>({args:e}),template:`
      <div style="max-width: 320px;">
      <D1Calendar
        v-bind="args"
        :view-date="args.viewDate || '2026-05-01'"
        :today="args.today || '2026-05-14'"
        locale="en-GB"
      />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-calendar`);await T(t).toHaveAttribute(`role`,`grid`),await T(t?.querySelectorAll(`[role="gridcell"]`).length).toBeGreaterThanOrEqual(28)}},j={name:`Выбор диапазона`,render:()=>({components:{D1Calendar:g},setup(){return{selectedRange:n([`2026-05-10`,`2026-05-16`])}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            v-model="selectedRange"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">Range: {{ JSON.stringify(selectedRange) }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-calendar`);await T(t).toHaveAttribute(`aria-multiselectable`,`true`);let n=e.querySelector(`[data-value="2026-05-10"]`),h=e.querySelector(`[data-value="2026-05-13"]`),p=e.querySelector(`[data-value="2026-05-16"]`);await T(n).toHaveAttribute(`aria-selected`,`true`),await T(h).toBeInTheDocument(),await T(p).toHaveAttribute(`aria-selected`,`true`)}},M={name:`Ограничения и параметры сетки`,render:()=>({components:{D1Calendar:g},setup(){return{blockedDates:[`2026-05-12`,`2026-05-13`]}},template:`
        
        <div style="max-width: 320px;">
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            min="2026-05-05"
            max="2026-05-25"
            :disabled-dates="blockedDates"
            fixed-weeks
            :show-outside-days="false"
            locale="en-GB"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-calendar__week`);await T(t.length).toBe(6);let n=e.querySelector(`button[data-value="2026-05-04"]`),h=e.querySelector(`button[data-value="2026-05-12"]`),p=e.querySelector(`button[data-value="2026-05-26"]`);await T(n).toBeDisabled(),await T(h).toBeDisabled(),await T(p).toBeDisabled()}},N={name:`Событие select`,render:()=>({components:{D1Calendar:g},setup(){let e=n(`2026-05-10`),t=n(`none`);return{picked:e,lastEvent:t,onSelect:(e,n)=>{t.value=JSON.stringify(n)}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            v-model="picked"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @select="onSelect"
          />
          <div class="wiki-storybook-card">Selected: {{ lastEvent }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`button[data-value="2026-05-18"]`),n=e.querySelector(`.wiki-storybook-card`);t&&await D.click(t),await T(n).toHaveTextContent(`Selected: "2026-05-18"`)}},P={name:`Событие hover`,render:()=>({components:{D1Calendar:g},setup(){let e=n([`2026-05-10`]),t=n(`none`);return{rangeValue:e,hovered:t,onHover:(e,n)=>{t.value=n??`cleared`}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            v-model="rangeValue"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @hover="onHover"
          />
          <div class="wiki-storybook-card">Hover: {{ hovered }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[role="gridcell"][data-value="2026-05-15"]`),n=e.querySelector(`.wiki-storybook-card`);t&&await D.hover(t),await O(()=>{T(n).toHaveTextContent(`Hover: 2026-05-15`)})}},F={name:`Событие navigate`,render:()=>({components:{D1Calendar:g},setup(){let e=n(`none`);return{navTarget:e,onNavigate:t=>{e.value=t.month+` (`+t.date+`)`}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @navigate="onNavigate"
          />
          <div class="wiki-storybook-card">Navigate: {{ navTarget }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`button[data-value="2026-05-14"]`),n=e.querySelector(`.wiki-storybook-card`);t&&(t.focus(),await D.keyboard(`{PageDown}`)),await O(()=>{T(n).toHaveTextContent(`2026-06`)})}},I={name:`Экспортируемые методы`,render:()=>({components:{D1Calendar:g},setup(){let e=n(),t=n(`empty`);return{calendarReference:e,readout:t,pickMay20:()=>{e.value?.selectDate(`2026-05-20`),t.value=JSON.stringify(e.value?.getValue())},clearAll:()=>{e.value?.clear(),t.value=String(e.value?.getValue())}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="pickMay20">selectDate</button>
            <button class="wiki-storybook-button" @click="clearAll">clear</button>
          </div>
          <D1Calendar ref="calendarReference" view-date="2026-05-01" today="2026-05-14" locale="en-GB"/>
          <div class="wiki-storybook-card">Value: {{ readout }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e),n=e.querySelector(`.wiki-storybook-card`);await D.click(t.getByRole(`button`,{name:`selectDate`})),await T(n).toHaveTextContent(`2026-05-20`),await D.click(t.getByRole(`button`,{name:`clear`})),await T(n).toHaveTextContent(`undefined`)}},L={name:`Тест: showWeekdays false, allowOutsideSelection, hoveredDate и disabled/readonly`,render:()=>({components:{D1Calendar:g},template:`
        
        <div class="wiki-storybook-group">
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            :show-weekdays="false"
            :show-today="false"
            allow-outside-selection
            range
            :value="['2026-05-10']"
            hovered-date="2026-05-18"
            locale="en-GB"
            class="test-outside-hover"
          />
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            disabled
            readonly
            :show-days="false"
            locale="en-GB"
            class="test-disabled-nodays"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-outside-hover`),n=e.querySelector(`.test-disabled-nodays`);await T(t?.querySelector(`.d1-calendar__weekdays`)).toBeNull(),await T(t?.querySelector(`button[data-value="2026-04-30"]`)).not.toBeDisabled(),await T(n?.querySelector(`.d1-calendar__body`)).toBeNull(),await T(n).toHaveAttribute(`aria-disabled`,`true`),await T(n).toHaveAttribute(`aria-readonly`,`true`)}},R=[`Calendar`,`CalendarRange`,`CalendarConstraints`,`CalendarEventSelect`,`CalendarEventHover`,`CalendarEventNavigate`,`CalendarExposedMethods`,`CalendarTestOptionsAndSlots`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Calendar },
    setup: () => ({ args }),
    template: \`
      <div style="max-width: 320px;">
      <D1Calendar
        v-bind="args"
        :view-date="args.viewDate || '2026-05-01'"
        :today="args.today || '2026-05-14'"
        locale="en-GB"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector('.d1-calendar')
    await expect(grid).toHaveAttribute('role', 'grid')
    await expect(grid?.querySelectorAll('[role="gridcell"]').length).toBeGreaterThanOrEqual(28)
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Выбор диапазона',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const selectedRange: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-16'])
      return { selectedRange }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            v-model="selectedRange"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">Range: {{ JSON.stringify(selectedRange) }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector('.d1-calendar')
    await expect(grid).toHaveAttribute('aria-multiselectable', 'true')
    const startCell = canvasElement.querySelector('[data-value="2026-05-10"]')
    const middleCell = canvasElement.querySelector('[data-value="2026-05-13"]')
    const endCell = canvasElement.querySelector('[data-value="2026-05-16"]')
    await expect(startCell).toHaveAttribute('aria-selected', 'true')
    await expect(middleCell).toBeInTheDocument()
    await expect(endCell).toHaveAttribute('aria-selected', 'true')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Ограничения и параметры сетки',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const blockedDates: readonly CalendarDateString[] = ['2026-05-12', '2026-05-13']
      return { blockedDates }
    },
    template: \`
        
        <div style="max-width: 320px;">
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            min="2026-05-05"
            max="2026-05-25"
            :disabled-dates="blockedDates"
            fixed-weeks
            :show-outside-days="false"
            locale="en-GB"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const rows = canvasElement.querySelectorAll('.d1-calendar__week')
    await expect(rows.length).toBe(6)
    const beforeMin = canvasElement.querySelector('button[data-value="2026-05-04"]')
    const blocked = canvasElement.querySelector('button[data-value="2026-05-12"]')
    const afterMax = canvasElement.querySelector('button[data-value="2026-05-26"]')
    await expect(beforeMin).toBeDisabled()
    await expect(blocked).toBeDisabled()
    await expect(afterMax).toBeDisabled()
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Событие select',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const picked: Ref<CalendarValue> = ref('2026-05-10')
      const lastEvent: Ref<string> = ref('none')

      const onSelect = (_event: unknown, value: CalendarValue): void => {
        lastEvent.value = JSON.stringify(value)
      }

      return { picked, lastEvent, onSelect }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            v-model="picked"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @select="onSelect"
          />
          <div class="wiki-storybook-card">Selected: {{ lastEvent }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector<HTMLButtonElement>('button[data-value="2026-05-18"]')
    const card = canvasElement.querySelector('.wiki-storybook-card')
    if (button) {
      await userEvent.click(button)
    }
    await expect(card).toHaveTextContent('Selected: "2026-05-18"')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Событие hover',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10'])
      const hovered: Ref<string> = ref('none')

      const onHover = (_event: unknown, date: CalendarDateString | undefined): void => {
        hovered.value = date ?? 'cleared'
      }

      return { rangeValue, hovered, onHover }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            v-model="rangeValue"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @hover="onHover"
          />
          <div class="wiki-storybook-card">Hover: {{ hovered }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const target = canvasElement.querySelector('[role="gridcell"][data-value="2026-05-15"]')
    const card = canvasElement.querySelector('.wiki-storybook-card')
    if (target) {
      await userEvent.hover(target)
    }
    await waitFor(() => {
      expect(card).toHaveTextContent('Hover: 2026-05-15')
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Событие navigate',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const navTarget: Ref<string> = ref('none')

      const onNavigate = (event: CalendarNavigateEvent): void => {
        navTarget.value = event.month + ' (' + event.date + ')'
      }

      return { navTarget, onNavigate }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @navigate="onNavigate"
          />
          <div class="wiki-storybook-card">Navigate: {{ navTarget }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector<HTMLButtonElement>('button[data-value="2026-05-14"]')
    const card = canvasElement.querySelector('.wiki-storybook-card')
    if (button) {
      button.focus()
      await userEvent.keyboard('{PageDown}')
    }
    await waitFor(() => {
      expect(card).toHaveTextContent('2026-06')
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const calendarReference: Ref<CalendarExpose | undefined> = ref()
      const readout: Ref<string> = ref('empty')

      const pickMay20 = (): void => {
        calendarReference.value?.selectDate('2026-05-20')
        readout.value = JSON.stringify(calendarReference.value?.getValue())
      }

      const clearAll = (): void => {
        calendarReference.value?.clear()
        readout.value = String(calendarReference.value?.getValue())
      }

      return { calendarReference, readout, pickMay20, clearAll }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="pickMay20">selectDate</button>
            <button class="wiki-storybook-button" @click="clearAll">clear</button>
          </div>
          <D1Calendar ref="calendarReference" view-date="2026-05-01" today="2026-05-14" locale="en-GB"/>
          <div class="wiki-storybook-card">Value: {{ readout }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'selectDate' }))
    await expect(card).toHaveTextContent('2026-05-20')
    await userEvent.click(canvas.getByRole('button', { name: 'clear' }))
    await expect(card).toHaveTextContent('undefined')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: showWeekdays false, allowOutsideSelection, hoveredDate и disabled/readonly',
  render: () => ({
    components: { D1Calendar },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            :show-weekdays="false"
            :show-today="false"
            allow-outside-selection
            range
            :value="['2026-05-10']"
            hovered-date="2026-05-18"
            locale="en-GB"
            class="test-outside-hover"
          />
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            disabled
            readonly
            :show-days="false"
            locale="en-GB"
            class="test-disabled-nodays"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const first = canvasElement.querySelector('.test-outside-hover')
    const second = canvasElement.querySelector('.test-disabled-nodays')
    await expect(first?.querySelector('.d1-calendar__weekdays')).toBeNull()
    await expect(first?.querySelector('button[data-value="2026-04-30"]')).not.toBeDisabled()
    await expect(second?.querySelector('.d1-calendar__body')).toBeNull()
    await expect(second).toHaveAttribute('aria-disabled', 'true')
    await expect(second).toHaveAttribute('aria-readonly', 'true')
  }
}`,...L.parameters?.docs?.source}}}})))()}export{N as a,w as c,C as d,F as i,z as l,M as n,I as o,P as r,j as s,A as t,S as u};