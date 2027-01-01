import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as u,Vn as h,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t as c}from"./wiki-B-HQl-Q9.js";import{i,n as m,r,t as g}from"./D1CalendarSelect-B47MvOZW.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`allowOutsideSelection`,type:`boolean`},{name:`buttonAttrs`,type:`ConstrBind<ButtonPropsBasic>`},{name:`calendarAttrs`,type:`ConstrBind<CalendarProps>`},{name:`defaultViewMode`,type:`string`,option:[`days`,`months`,`years`]},{name:`disabled`,type:`boolean`},{name:`disabledDates`,type:`CalendarDisabledDates`},{name:`firstDayOfWeek`,type:`string`,option:[`0`,`1`,`6`,`5`]},{name:`fixedWeeks`,type:`boolean`},{name:`hoveredDate`,type:`string`},{name:`iconChevron`,type:`IconValue`},{name:`iconNext`,type:`IconValue`},{name:`iconPrevious`,type:`IconValue`},{name:`iconToday`,type:`IconValue`},{name:`isSkeleton`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<CalendarItemProps>`},{name:`locale`,type:`string`},{name:`max`,type:`NumberOrStringOrDate`},{name:`maxYear`,type:`number`},{name:`min`,type:`NumberOrStringOrDate`},{name:`minYear`,type:`number`},{name:`modelValue`,type:`CalendarValue`},{name:`motionAxisAttrs`,type:`ConstrBind<MotionAxisPropsBasic>`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<CalendarValue>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<CalendarValue>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`range`,type:`boolean`},{name:`readonly`,type:`boolean`},{name:`scrollbarAttrs`,type:`ConstrBind<ScrollbarPropsBasic>`},{name:`selected`,type:`MotionAxisSelectedValue`},{name:`showOutsideDays`,type:`boolean`},{name:`showToday`,type:`boolean`},{name:`showWeekdays`,type:`boolean`},{name:`textCalendar`,type:`TextValue`},{name:`textNextMonth`,type:`TextValue`},{name:`textPreviousMonth`,type:`TextValue`},{name:`textSelectMonth`,type:`TextValue`},{name:`textSelectYear`,type:`TextValue`},{name:`textToday`,type:`TextValue`},{name:`today`,type:`NumberOrStringOrDate`},{name:`value`,type:`CalendarValue`},{name:`viewDate`,type:`NumberOrStringOrDate`},{name:`viewMode`,type:`string`,option:[`days`,`months`,`years`]},{name:`weekdayFormat`,type:`string`,option:[`long`,`short`,`narrow`]},{name:`weekdaysAttrs`,type:`ConstrBind<CalendarWeekdaysProps>`}],v=[{name:`day`,description:`Custom day cell content slot / Пользовательский слот содержимого ячейки дня`,properties:[{name:`props`,type:`(CalendarDaySlot) | undefined`}]},{name:`dayExtra`,description:`Extra content slot rendered inside each day cell / Дополнительный слот внутри ячейки дня`,properties:[{name:`props`,type:`(CalendarDaySlot) | undefined`}]},{name:`header`,description:`Custom header slot overriding default month/year switcher and controls / Пользовательский слот заголовка`,properties:[{name:`props`,type:`(CalendarSelectViewEvent) | undefined`}]},{name:`weekday`,description:`Custom weekday header cell slot / Пользовательский слот ячейки дня недели`,properties:[{name:`props`,type:`(CalendarWeekdaySlot) | undefined`}]}],y=[{name:`change`,description:`Emitted when the value is committed / Генерируется при подтверждении значения`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`value`,type:`CalendarValue`}]},{name:`hover`,description:`Emitted when the hovered date changes in range mode / Генерируется при изменении даты наведения`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`date`,type:`string | undefined`}]},{name:`input`,description:`Emitted when the value changes from interaction / Генерируется при изменении значения пользователем`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`value`,type:`CalendarValue`}]},{name:`select`,description:`Emitted when a date is selected / Генерируется при выборе даты`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`value`,type:`CalendarValue`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`CalendarValue`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`CalendarValue`}]},{name:`update:viewDate`,description:`Emitted to update viewDate binding / Генерируется для обновления привязки viewDate`,properties:[{name:`viewDate`,type:`string`}]},{name:`update:viewMode`,description:`Emitted to update viewMode binding / Генерируется для обновления привязки viewMode`,properties:[{name:`viewMode`,type:`CalendarSelectViewMode`}]},{name:`viewChange`,description:`Emitted when viewed month, year, or mode changes / Генерируется при смене месяца, года или режима`,properties:[{name:`event`,type:`CalendarSelectViewEvent`}]}],b={component:`CalendarSelect`,props:_,slots:v,events:y,defaults:r,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,n)})))()}var w=t({CalendarSelect:()=>A,CalendarSelectEventViewChange:()=>M,CalendarSelectExposedMethods:()=>N,CalendarSelectTestStatesAndBounds:()=>P,CalendarSelectViewModes:()=>j,__namedExportsOrder:()=>F,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{p(),m(),C(),h(),a(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/CalendarSelect`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1CalendarSelect:g},setup:()=>({args:e}),template:`
      <div style="max-width: 320px;">
      <D1CalendarSelect
        v-bind="args"
        :view-date="args.viewDate || '2026-05-01'"
        :today="args.today || '2026-05-14'"
        locale="en-GB"
      />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-calendarSelect`),u=e.querySelector(`.d1-calendarSelect__header`);await T(t).toBeInTheDocument(),await T(u).toBeInTheDocument()}},j={name:`Режимы отображения (days, months, years)`,render:()=>({components:{D1CalendarSelect:g},setup(){return{viewMode:u(`days`)}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="viewMode = 'days'">days</button>
            <button class="wiki-storybook-button" @click="viewMode = 'months'">months</button>
            <button class="wiki-storybook-button" @click="viewMode = 'years'">years</button>
          </div>
          <D1CalendarSelect
            v-model:view-mode="viewMode"
            view-date="2026-05-01"
            today="2026-05-14"
            :min-year="2020"
            :max-year="2030"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">Mode: {{ viewMode }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e),u=e.querySelector(`.wiki-storybook-card`);await D.click(t.getByRole(`button`,{name:`years`})),await T(u).toHaveTextContent(`Mode: years`),await D.click(t.getByRole(`button`,{name:`months`})),await T(u).toHaveTextContent(`Mode: months`),await D.click(t.getByRole(`button`,{name:`days`})),await T(u).toHaveTextContent(`Mode: days`)}},M={name:`Событие viewChange`,render:()=>({components:{D1CalendarSelect:g},setup(){let e=u(`none`);return{lastView:e,onViewChange:t=>{e.value=t.viewMode+` `+t.year+`-`+t.month}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1CalendarSelect
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @view-change="onViewChange"
          />
          <div class="wiki-storybook-card">Last view: {{ lastView }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-calendarSelect__controls button`),u=e.querySelector(`.wiki-storybook-card`);t[1]&&await D.click(t[1]),await O(()=>{T(u).toHaveTextContent(`2026-6`)})}},N={name:`Экспортируемые методы`,render:()=>({components:{D1CalendarSelect:g},setup(){let e=u(),t=u(`ready`);return{selectReference:e,readout:t,nextMonth:()=>{e.value?.nextMonth(),t.value=String(e.value?.getViewDate())},prevMonth:()=>{e.value?.previousMonth(),t.value=String(e.value?.getViewDate())},goToday:()=>{e.value?.goToToday(),t.value=String(e.value?.getViewDate())}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="prevMonth">prev</button>
            <button class="wiki-storybook-button" @click="nextMonth">next</button>
            <button class="wiki-storybook-button" @click="goToday">today</button>
          </div>
          <D1CalendarSelect ref="selectReference" view-date="2026-05-01" today="2026-05-14" locale="en-GB"/>
          <div class="wiki-storybook-card">ViewDate: {{ readout }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e),u=e.querySelector(`.wiki-storybook-card`);await D.click(t.getByRole(`button`,{name:`next`})),await T(u).toHaveTextContent(`2026-06-01`),await D.click(t.getByRole(`button`,{name:`prev`})),await T(u).toHaveTextContent(`2026-05-01`)}},P={name:`Тест: Режим диапазона, границы min/max и disabled/readonly`,render:()=>({components:{D1CalendarSelect:g},setup(){return{rangeValue:u([`2026-05-10`,`2026-05-16`])}},template:`
        
        <div class="wiki-storybook-group">
          <D1CalendarSelect
            v-model="rangeValue"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            min="2026-05-01"
            max="2026-05-31"
            fixed-weeks
            locale="en-GB"
            class="test-bounded-select"
            style="width: 280px;"
          />
          <D1CalendarSelect
            view-date="2026-05-01"
            today="2026-05-14"
            disabled
            readonly
            :show-today="false"
            :show-weekdays="false"
            :show-outside-days="false"
            allow-outside-selection
            locale="en-GB"
            class="test-disabled-select"
            style="width: 280px;"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-bounded-select`),u=e.querySelector(`.test-disabled-select`),h=t?.querySelectorAll(`.d1-calendarSelect__controls button`);await T(h?.[0]).toBeDisabled(),await T(h?.[1]).toBeDisabled(),await T(u).toHaveClass(`d1-calendarSelect--disabled`),await T(u).toHaveClass(`d1-calendarSelect--readonly`)}},F=[`CalendarSelect`,`CalendarSelectViewModes`,`CalendarSelectEventViewChange`,`CalendarSelectExposedMethods`,`CalendarSelectTestStatesAndBounds`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarSelect },
    setup: () => ({ args }),
    template: \`
      <div style="max-width: 320px;">
      <D1CalendarSelect
        v-bind="args"
        :view-date="args.viewDate || '2026-05-01'"
        :today="args.today || '2026-05-14'"
        locale="en-GB"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-calendarSelect')
    const header = canvasElement.querySelector('.d1-calendarSelect__header')
    await expect(root).toBeInTheDocument()
    await expect(header).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Режимы отображения (days, months, years)',
  render: () => ({
    components: { D1CalendarSelect },
    setup() {
      const viewMode: Ref<CalendarSelectViewMode> = ref('days')
      return { viewMode }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="viewMode = 'days'">days</button>
            <button class="wiki-storybook-button" @click="viewMode = 'months'">months</button>
            <button class="wiki-storybook-button" @click="viewMode = 'years'">years</button>
          </div>
          <D1CalendarSelect
            v-model:view-mode="viewMode"
            view-date="2026-05-01"
            today="2026-05-14"
            :min-year="2020"
            :max-year="2030"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">Mode: {{ viewMode }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'years' }))
    await expect(card).toHaveTextContent('Mode: years')
    await userEvent.click(canvas.getByRole('button', { name: 'months' }))
    await expect(card).toHaveTextContent('Mode: months')
    await userEvent.click(canvas.getByRole('button', { name: 'days' }))
    await expect(card).toHaveTextContent('Mode: days')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Событие viewChange',
  render: () => ({
    components: { D1CalendarSelect },
    setup() {
      const lastView: Ref<string> = ref('none')

      const onViewChange = (event: CalendarSelectViewEvent): void => {
        lastView.value = event.viewMode + ' ' + event.year + '-' + event.month
      }

      return { lastView, onViewChange }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1CalendarSelect
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @view-change="onViewChange"
          />
          <div class="wiki-storybook-card">Last view: {{ lastView }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll<HTMLButtonElement>('.d1-calendarSelect__controls button')
    const card = canvasElement.querySelector('.wiki-storybook-card')
    if (buttons[1]) {
      await userEvent.click(buttons[1])
    }
    await waitFor(() => {
      expect(card).toHaveTextContent('2026-6')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1CalendarSelect },
    setup() {
      const selectReference: Ref<CalendarSelectExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const nextMonth = (): void => {
        selectReference.value?.nextMonth()
        readout.value = String(selectReference.value?.getViewDate())
      }

      const prevMonth = (): void => {
        selectReference.value?.previousMonth()
        readout.value = String(selectReference.value?.getViewDate())
      }

      const goToday = (): void => {
        selectReference.value?.goToToday()
        readout.value = String(selectReference.value?.getViewDate())
      }

      return { selectReference, readout, nextMonth, prevMonth, goToday }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="prevMonth">prev</button>
            <button class="wiki-storybook-button" @click="nextMonth">next</button>
            <button class="wiki-storybook-button" @click="goToday">today</button>
          </div>
          <D1CalendarSelect ref="selectReference" view-date="2026-05-01" today="2026-05-14" locale="en-GB"/>
          <div class="wiki-storybook-card">ViewDate: {{ readout }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'next' }))
    await expect(card).toHaveTextContent('2026-06-01')
    await userEvent.click(canvas.getByRole('button', { name: 'prev' }))
    await expect(card).toHaveTextContent('2026-05-01')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режим диапазона, границы min/max и disabled/readonly',
  render: () => ({
    components: { D1CalendarSelect },
    setup() {
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-16'])
      return { rangeValue }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1CalendarSelect
            v-model="rangeValue"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            min="2026-05-01"
            max="2026-05-31"
            fixed-weeks
            locale="en-GB"
            class="test-bounded-select"
            style="width: 280px;"
          />
          <D1CalendarSelect
            view-date="2026-05-01"
            today="2026-05-14"
            disabled
            readonly
            :show-today="false"
            :show-weekdays="false"
            :show-outside-days="false"
            allow-outside-selection
            locale="en-GB"
            class="test-disabled-select"
            style="width: 280px;"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const bounded = canvasElement.querySelector('.test-bounded-select')
    const disabled = canvasElement.querySelector('.test-disabled-select')
    const navButtons = bounded?.querySelectorAll<HTMLButtonElement>('.d1-calendarSelect__controls button')
    await expect(navButtons?.[0]).toBeDisabled()
    await expect(navButtons?.[1]).toBeDisabled()
    await expect(disabled).toHaveClass('d1-calendarSelect--disabled')
    await expect(disabled).toHaveClass('d1-calendarSelect--readonly')
  }
}`,...P.parameters?.docs?.source}}}})))()}export{w as a,C as c,j as i,M as n,I as o,N as r,S as s,A as t};