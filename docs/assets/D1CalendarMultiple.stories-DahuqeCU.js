import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as u,Vn as c,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{i,n as m,r as h,t as g}from"./D1CalendarMultiple-BX3pYM4B.js";var _,v,y,b;function x(){return(x=e((()=>{t(),i(),_=[{name:`adaptive`,type:`string`,option:[`desktop`,`mobileAlways`,`mobileSm`,`mobileMd`,`mobileLg`,`mobileXl`,`mobile2xl`]},{name:`allowOutsideSelection`,type:`boolean`},{name:`buttonAttrs`,type:`ConstrBind<ButtonPropsBasic>`},{name:`calendarAttrs`,type:`ConstrBind<CalendarProps>`},{name:`columns`,type:`number`},{name:`container`,type:`string`,option:[`mobileSm`,`mobileMd`,`mobileLg`,`mobileXl`,`mobile2xl`]},{name:`disabled`,type:`boolean`},{name:`disabledDates`,type:`CalendarDisabledDates`},{name:`firstDayOfWeek`,type:`string`,option:[`0`,`1`,`6`,`5`]},{name:`fixedWeeks`,type:`boolean`},{name:`iconNext`,type:`IconValue`},{name:`iconPrevious`,type:`IconValue`},{name:`isSkeleton`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<CalendarItemProps>`},{name:`locale`,type:`string`},{name:`max`,type:`NumberOrStringOrDate`},{name:`min`,type:`NumberOrStringOrDate`},{name:`mobileWindowSize`,type:`number`},{name:`modelValue`,type:`CalendarValue`},{name:`motionAxisAttrs`,type:`ConstrBind<MotionAxisPropsBasic>`},{name:`motionScrollAttrs`,type:`ConstrBind<MotionScrollProps>`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<CalendarValue>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<CalendarValue>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`range`,type:`boolean`},{name:`readonly`,type:`boolean`},{name:`selected`,type:`MotionAxisSelectedValue`},{name:`showOutsideDays`,type:`boolean`},{name:`showToday`,type:`boolean`},{name:`showWeekdays`,type:`boolean`},{name:`ssrLayout`,type:`string`,option:[`desktop`,`mobile`]},{name:`textCalendar`,type:`TextValue`},{name:`textNextMonth`,type:`TextValue`},{name:`textPreviousMonth`,type:`TextValue`},{name:`today`,type:`NumberOrStringOrDate`},{name:`value`,type:`CalendarValue`},{name:`viewDate`,type:`NumberOrStringOrDate`},{name:`weekdayFormat`,type:`string`,option:[`long`,`short`,`narrow`]},{name:`weekdaysAttrs`,type:`ConstrBind<CalendarWeekdaysProps>`}],v=[{name:`day`,description:`Custom day cell content slot / Пользовательский слот содержимого ячейки дня`,properties:[{name:`props`,type:`(CalendarDaySlot) | undefined`}]},{name:`dayExtra`,description:`Extra content slot inside each day cell / Дополнительный слот внутри ячейки дня`,properties:[{name:`props`,type:`(CalendarDaySlot) | undefined`}]},{name:`monthTitle`,description:`Custom month title heading slot / Пользовательский слот заголовка месяца`,properties:[{name:`props`,type:`(CalendarMultipleMonthItem) | undefined`}]},{name:`weekday`,description:`Custom weekday header cell slot / Пользовательский слот ячейки дня недели`,properties:[{name:`props`,type:`(CalendarWeekdaySlot) | undefined`}]}],y=[{name:`change`,description:`Emitted when the value is committed / Генерируется при подтверждении значения`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`value`,type:`CalendarValue`}]},{name:`hover`,description:`Emitted when hovered date changes in range mode / Генерируется при изменении даты наведения`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`date`,type:`string | undefined`}]},{name:`input`,description:`Emitted when the value changes / Генерируется при изменении значения`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`value`,type:`CalendarValue`}]},{name:`layoutChange`,description:`Emitted when the resolved responsive layout switches / Генерируется при смене вычисленной раскладки`,properties:[{name:`layout`,type:`CalendarMultipleResolvedLayout`}]},{name:`select`,description:`Emitted when a date is selected / Генерируется при выборе даты`,properties:[{name:`event`,type:`CalendarDayEvent`},{name:`value`,type:`CalendarValue`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`CalendarValue`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`CalendarValue`}]},{name:`update:viewDate`,description:`Emitted to update viewDate binding / Генерируется для обновления привязки viewDate`,properties:[{name:`viewDate`,type:`string`}]}],b={component:`CalendarMultiple`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,n)})))()}var w=r({CalendarMultiple:()=>k,CalendarMultipleColumns:()=>A,CalendarMultipleEventLayoutChange:()=>M,CalendarMultipleExposedMethods:()=>N,CalendarMultipleMobileLayout:()=>j,CalendarMultipleTestStatesAndBounds:()=>P,__namedExportsOrder:()=>F,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{p(),m(),C(),c(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/CalendarMultiple`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1CalendarMultiple:g},setup:()=>({args:e}),template:`
      <div style="max-width: 660px;">
      <D1CalendarMultiple
        v-bind="args"
        :view-date="args.viewDate || '2026-05-01'"
        :today="args.today || '2026-05-14'"
        adaptive="desktop"
        locale="en-GB"
      />
    </div>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-calendarMultiple`),u=e.querySelectorAll(`.d1-calendarMultiple__month`);await T(r).toBeInTheDocument(),await T(u.length).toBeGreaterThanOrEqual(2)}},A={name:`Колонки на десктопе`,render:()=>({components:{D1CalendarMultiple:g},setup(){return{rangeValue:u([`2026-05-25`,`2026-06-05`])}},template:`
        
        <div style="max-width: 660px;">
          <D1CalendarMultiple
            v-model="rangeValue"
            adaptive="desktop"
            :columns="2"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-calendarMultiple`),u=e.querySelectorAll(`.d1-calendarMultiple__month`);await T(r).toHaveClass(`d1-calendarMultiple--adaptive--desktop`),await T(u.length).toBe(2)}},j={name:`Мобильная раскладка с бесконечным скроллом`,render:()=>({components:{D1CalendarMultiple:g},setup(){return{rangeValue:u([`2026-05-10`,`2026-05-20`])}},template:`
        
        <div style="max-width: 340px;">
          <D1CalendarMultiple
            v-model="rangeValue"
            adaptive="mobileAlways"
            :mobile-window-size="5"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-calendarMultiple`),u=e.querySelector(`.d1-calendarMultiple__scroll`),c=e.querySelector(`.d1-calendarMultiple__weekdays`);await T(r).toHaveClass(`d1-calendarMultiple--adaptive--mobileAlways`),await T(u).toBeInTheDocument(),await T(c).toBeInTheDocument()}},M={name:`Событие layoutChange`,render:()=>({components:{D1CalendarMultiple:g},setup(){let e=u(`initial`);return{resolved:e,onLayoutChange:r=>{e.value=r}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 660px;">
          <D1CalendarMultiple
            adaptive="mobileSm"
            ssr-layout="desktop"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @layout-change="onLayoutChange"
          />
          <div class="wiki-storybook-card">Layout event: {{ resolved }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-calendarMultiple`);await T(r).toBeInTheDocument()}},N={name:`Экспортируемые методы`,render:()=>({components:{D1CalendarMultiple:g},setup(){let e=u(),r=u(`ready`);return{multipleReference:e,readout:r,nextMonth:()=>{e.value?.nextMonth(),r.value=String(e.value?.getViewDate())+` (`+e.value?.getResolvedLayout()+`)`},prevMonth:()=>{e.value?.previousMonth(),r.value=String(e.value?.getViewDate())+` (`+e.value?.getResolvedLayout()+`)`}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 660px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="prevMonth">prev</button>
            <button class="wiki-storybook-button" @click="nextMonth">next</button>
          </div>
          <D1CalendarMultiple
            ref="multipleReference"
            adaptive="desktop"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">State: {{ readout }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=E(e),u=e.querySelector(`.wiki-storybook-card`);await D.click(r.getByRole(`button`,{name:`next`})),await T(u).toHaveTextContent(`2026-06-01 (desktop)`),await D.click(r.getByRole(`button`,{name:`prev`})),await T(u).toHaveTextContent(`2026-05-01 (desktop)`)}},P={name:`Тест: Disabled, readonly, границы min/max и одна колонка`,render:()=>({components:{D1CalendarMultiple:g},template:`
        
        <div style="max-width: 340px;">
          <D1CalendarMultiple
            adaptive="desktop"
            :columns="1"
            disabled
            readonly
            min="2026-05-01"
            max="2026-05-31"
            view-date="2026-05-01"
            today="2026-05-14"
            fixed-weeks
            locale="en-GB"
            class="test-multiple-bounded"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.test-multiple-bounded`);await T(r).toHaveClass(`d1-calendarMultiple--disabled`),await T(r).toHaveClass(`d1-calendarMultiple--readonly`),await T(r?.querySelectorAll(`.d1-calendarMultiple__month`).length).toBe(1)}},F=[`CalendarMultiple`,`CalendarMultipleColumns`,`CalendarMultipleMobileLayout`,`CalendarMultipleEventLayoutChange`,`CalendarMultipleExposedMethods`,`CalendarMultipleTestStatesAndBounds`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarMultiple },
    setup: () => ({ args }),
    template: \`
      <div style="max-width: 660px;">
      <D1CalendarMultiple
        v-bind="args"
        :view-date="args.viewDate || '2026-05-01'"
        :today="args.today || '2026-05-14'"
        adaptive="desktop"
        locale="en-GB"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-calendarMultiple')
    const panels = canvasElement.querySelectorAll('.d1-calendarMultiple__month')
    await expect(root).toBeInTheDocument()
    await expect(panels.length).toBeGreaterThanOrEqual(2)
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Колонки на десктопе',
  render: () => ({
    components: { D1CalendarMultiple },
    setup() {
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-25', '2026-06-05'])
      return { rangeValue }
    },
    template: \`
        
        <div style="max-width: 660px;">
          <D1CalendarMultiple
            v-model="rangeValue"
            adaptive="desktop"
            :columns="2"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-calendarMultiple')
    const monthPanels = canvasElement.querySelectorAll('.d1-calendarMultiple__month')
    await expect(root).toHaveClass('d1-calendarMultiple--adaptive--desktop')
    await expect(monthPanels.length).toBe(2)
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Мобильная раскладка с бесконечным скроллом',
  render: () => ({
    components: { D1CalendarMultiple },
    setup() {
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-20'])
      return { rangeValue }
    },
    template: \`
        
        <div style="max-width: 340px;">
          <D1CalendarMultiple
            v-model="rangeValue"
            adaptive="mobileAlways"
            :mobile-window-size="5"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-calendarMultiple')
    const scroll = canvasElement.querySelector('.d1-calendarMultiple__scroll')
    const weekdays = canvasElement.querySelector('.d1-calendarMultiple__weekdays')
    await expect(root).toHaveClass('d1-calendarMultiple--adaptive--mobileAlways')
    await expect(scroll).toBeInTheDocument()
    await expect(weekdays).toBeInTheDocument()
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Событие layoutChange',
  render: () => ({
    components: { D1CalendarMultiple },
    setup() {
      const resolved: Ref<string> = ref('initial')

      const onLayoutChange = (layout: CalendarMultipleResolvedLayout): void => {
        resolved.value = layout
      }

      return { resolved, onLayoutChange }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 660px;">
          <D1CalendarMultiple
            adaptive="mobileSm"
            ssr-layout="desktop"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @layout-change="onLayoutChange"
          />
          <div class="wiki-storybook-card">Layout event: {{ resolved }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-calendarMultiple')
    await expect(root).toBeInTheDocument()
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1CalendarMultiple },
    setup() {
      const multipleReference: Ref<CalendarMultipleExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const nextMonth = (): void => {
        multipleReference.value?.nextMonth()
        readout.value = String(multipleReference.value?.getViewDate()) + ' (' + multipleReference.value?.getResolvedLayout() + ')'
      }

      const prevMonth = (): void => {
        multipleReference.value?.previousMonth()
        readout.value = String(multipleReference.value?.getViewDate()) + ' (' + multipleReference.value?.getResolvedLayout() + ')'
      }

      return { multipleReference, readout, nextMonth, prevMonth }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 660px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="prevMonth">prev</button>
            <button class="wiki-storybook-button" @click="nextMonth">next</button>
          </div>
          <D1CalendarMultiple
            ref="multipleReference"
            adaptive="desktop"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">State: {{ readout }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'next' }))
    await expect(card).toHaveTextContent('2026-06-01 (desktop)')
    await userEvent.click(canvas.getByRole('button', { name: 'prev' }))
    await expect(card).toHaveTextContent('2026-05-01 (desktop)')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Disabled, readonly, границы min/max и одна колонка',
  render: () => ({
    components: { D1CalendarMultiple },
    template: \`
        
        <div style="max-width: 340px;">
          <D1CalendarMultiple
            adaptive="desktop"
            :columns="1"
            disabled
            readonly
            min="2026-05-01"
            max="2026-05-31"
            view-date="2026-05-01"
            today="2026-05-14"
            fixed-weeks
            locale="en-GB"
            class="test-multiple-bounded"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.test-multiple-bounded')
    await expect(root).toHaveClass('d1-calendarMultiple--disabled')
    await expect(root).toHaveClass('d1-calendarMultiple--readonly')
    await expect(root?.querySelectorAll('.d1-calendarMultiple__month').length).toBe(1)
  }
}`,...P.parameters?.docs?.source}}}})))()}export{j as a,S as c,N as i,C as l,A as n,w as o,M as r,I as s,k as t};