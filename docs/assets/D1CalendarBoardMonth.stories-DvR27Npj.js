import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as u,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r as h,t as g}from"./D1CalendarBoardMonth-QeXtCuYf.js";var _,v,y,b;function x(){return(x=n((()=>{c(),i(),_=[{name:`autoClose`,type:`boolean`},{name:`bordered`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`eventAttrs`,type:`ConstrBind<CalendarEventProps>`},{name:`events`,type:`readonly CalendarBoardEventInput[]`},{name:`firstDayOfWeek`,type:`string`,option:[`0`,`1`,`6`,`5`]},{name:`fixedWeeks`,type:`boolean`},{name:`highlightWeekends`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`locale`,type:`string`},{name:`max`,type:`NumberOrStringOrDate`},{name:`maxVisibleEvents`,type:`number`},{name:`min`,type:`NumberOrStringOrDate`},{name:`moreButtonAttrs`,type:`Partial<ButtonProps>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`showOutsideDays`,type:`boolean`},{name:`showToday`,type:`boolean`},{name:`textMoreEvents`,type:`TextValue`},{name:`textNoEvents`,type:`TextValue`},{name:`today`,type:`NumberOrStringOrDate`},{name:`viewDate`,type:`NumberOrStringOrDate`},{name:`weekdayFormat`,type:`string`,option:[`long`,`short`,`narrow`]},{name:`weekdaysAttrs`,type:`ConstrBind<CalendarWeekdaysProps>`},{name:`windowAttrs`,type:`ConstrBind<WindowProps>`}],v=[{name:`dayExtra`,description:`Renders extra markers/badges in a day cell header / Рендерит дополнительные метки в заголовке дня`,properties:[{name:`props`,type:`(CalendarBoardMonthDayExtraSlot) | undefined`}]},{name:`dayHeader`,description:`Customizes the header inside a day cell / Кастомизирует заголовок ячейки дня`,properties:[{name:`props`,type:`(CalendarBoardMonthDayHeaderSlot) | undefined`}]},{name:`event`,description:`Customizes how an individual event pill/bar is rendered / Кастомизирует рендеринг отдельного события`,properties:[{name:`props`,type:`(CalendarBoardMonthEventSlot) | undefined`}]},{name:`morePopover`,description:`Customizes the "+N more" overflow popover contents / Кастомизирует содержимое попапа «+N ещё»`,properties:[{name:`props`,type:`(CalendarBoardMonthMorePopoverSlot) | undefined`}]}],y=[{name:`dayClick`,description:`Emitted when a user clicks a day cell / Генерируется при клике по ячейке дня`,properties:[{name:`payload`,type:`CalendarBoardDayClickPayload`}]},{name:`eventClick`,description:`Emitted when a user clicks an event item / Генерируется при клике по событию`,properties:[{name:`payload`,type:`CalendarBoardEventClickPayload`}]},{name:`moreClick`,description:`Emitted when a user clicks the "+N more" overflow trigger / Генерируется при клике по кнопке «+N ещё»`,properties:[{name:`payload`,type:`CalendarBoardMoreClickPayload`}]}],b={component:`CalendarBoardMonth`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,t)})))()}var w=r({CalendarBoardMonth:()=>O,CalendarBoardMonthTestOverflowAndClicks:()=>k,__namedExportsOrder:()=>A,default:()=>D}),T,E,D,O,k,A;function j(){return(j=n((()=>{p(),m(),C(),u(),a(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/CalendarBoardMonth`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1CalendarBoardMonth:g},setup:()=>({args:n}),template:`
      <D1CalendarBoardMonth
      v-bind="args"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :events="args.events || [
        { id: 'm1', title: 'Frontend Summit', start: '2026-12-08', end: '2026-12-10', allDay: true },
        { id: 'm2', title: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
        { id: 'm3', title: 'Holiday Check-in', start: '2026-12-25T09:00' },
        { id: 'm4', title: 'Family Brunch', start: '2026-12-25T11:00' },
        { id: 'm5', title: 'Gift Exchange', start: '2026-12-25T15:00' },
        { id: 'm6', title: 'Evening Concert', start: '2026-12-25T19:00' }
      ]"
    />
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-calendarBoardMonth__grid`),e=n.querySelectorAll(`.d1-calendarBoardMonth__week`);await T(r).toBeInTheDocument(),await T(e.length).toBeGreaterThanOrEqual(4)}},k={name:`Тест: Переполнение «+N ещё», fixedWeeks и eventClick`,render:()=>({components:{D1CalendarBoardMonth:g},setup(){let n=e(`none`);return{lastClicked:n,monthEvents:[{id:`e1`,title:`Sprint Kickoff`,start:`2026-12-14`,end:`2026-12-16`,allDay:!0},{id:`e2`,title:`Event 1`,start:`2026-12-25T09:00`},{id:`e3`,title:`Event 2`,start:`2026-12-25T10:00`},{id:`e4`,title:`Event 3`,start:`2026-12-25T11:00`},{id:`e5`,title:`Event 4`,start:`2026-12-25T12:00`}],onEventClick:r=>{n.value=r.event.title}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CalendarBoardMonth
            view-date="2026-12-27"
            today="2026-12-27"
            fixed-weeks
            :max-visible-events="2"
            :events="monthEvents"
            @event-click="onEventClick"
          />
          <div class="wiki-storybook-card">Clicked: {{ lastClicked }}</div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-calendarBoardMonth__week`),e=n.querySelectorAll(`.d1-calendarBoardMonth__moreButton`),u=n.querySelector(`.d1-calendarBoardMonth__laneItem button`),p=n.querySelector(`.wiki-storybook-card`);await T(r.length).toBe(6),await T(e.length).toBeGreaterThanOrEqual(1),u&&await E.click(u),await T(p).toHaveTextContent(`Clicked: Sprint Kickoff`)}},A=[`CalendarBoardMonth`,`CalendarBoardMonthTestOverflowAndClicks`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardMonth },
    setup: () => ({ args }),
    template: \`
      <D1CalendarBoardMonth
      v-bind="args"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :events="args.events || [
        { id: 'm1', title: 'Frontend Summit', start: '2026-12-08', end: '2026-12-10', allDay: true },
        { id: 'm2', title: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
        { id: 'm3', title: 'Holiday Check-in', start: '2026-12-25T09:00' },
        { id: 'm4', title: 'Family Brunch', start: '2026-12-25T11:00' },
        { id: 'm5', title: 'Gift Exchange', start: '2026-12-25T15:00' },
        { id: 'm6', title: 'Evening Concert', start: '2026-12-25T19:00' }
      ]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector('.d1-calendarBoardMonth__grid')
    const weeks = canvasElement.querySelectorAll('.d1-calendarBoardMonth__week')
    await expect(grid).toBeInTheDocument()
    await expect(weeks.length).toBeGreaterThanOrEqual(4)
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Переполнение «+N ещё», fixedWeeks и eventClick',
  render: () => ({
    components: { D1CalendarBoardMonth },
    setup() {
      const lastClicked: Ref<string> = ref('none')
      const monthEvents: CalendarBoardEventInput[] = [
        { id: 'e1', title: 'Sprint Kickoff', start: '2026-12-14', end: '2026-12-16', allDay: true },
        { id: 'e2', title: 'Event 1', start: '2026-12-25T09:00' },
        { id: 'e3', title: 'Event 2', start: '2026-12-25T10:00' },
        { id: 'e4', title: 'Event 3', start: '2026-12-25T11:00' },
        { id: 'e5', title: 'Event 4', start: '2026-12-25T12:00' }
      ]

      const onEventClick = (payload: CalendarBoardEventClickPayload): void => {
        lastClicked.value = payload.event.title
      }

      return { lastClicked, monthEvents, onEventClick }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CalendarBoardMonth
            view-date="2026-12-27"
            today="2026-12-27"
            fixed-weeks
            :max-visible-events="2"
            :events="monthEvents"
            @event-click="onEventClick"
          />
          <div class="wiki-storybook-card">Clicked: {{ lastClicked }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const weeks = canvasElement.querySelectorAll('.d1-calendarBoardMonth__week')
    const moreButtons = canvasElement.querySelectorAll('.d1-calendarBoardMonth__moreButton')
    const firstEventButton = canvasElement.querySelector('.d1-calendarBoardMonth__laneItem button')
    const card = canvasElement.querySelector('.wiki-storybook-card')

    await expect(weeks.length).toBe(6)
    await expect(moreButtons.length).toBeGreaterThanOrEqual(1)

    if (firstEventButton) {
      await userEvent.click(firstEventButton)
    }
    await expect(card).toHaveTextContent('Clicked: Sprint Kickoff')
  }
}`,...k.parameters?.docs?.source}}}})))()}export{C as a,S as i,w as n,j as r,O as t};