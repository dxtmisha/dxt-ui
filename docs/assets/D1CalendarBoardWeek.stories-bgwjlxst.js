import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as u}from"./wiki-DYkaeY2K.js";import{i,n as c,r as p,t as m}from"./D1CalendarBoardWeek-CC9TLcc7.js";var h,g,_,v;function y(){return(y=n((()=>{u(),i(),h=[{name:`bordered`,type:`boolean`},{name:`days`,type:`number`},{name:`disabled`,type:`boolean`},{name:`endHour`,type:`number`},{name:`eventAttrs`,type:`ConstrBind<CalendarEventProps>`},{name:`events`,type:`readonly CalendarBoardEventInput[]`},{name:`firstDayOfWeek`,type:`string`,option:[`0`,`1`,`6`,`5`]},{name:`highlightWeekends`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`locale`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`scrollbarAttrs`,type:`ConstrBind<ScrollbarProps>`},{name:`showNowIndicator`,type:`boolean`},{name:`showToday`,type:`boolean`},{name:`startHour`,type:`number`},{name:`textAllDay`,type:`TextValue`},{name:`today`,type:`NumberOrStringOrDate`},{name:`viewDate`,type:`NumberOrStringOrDate`}],g=[{name:`dayHeader`,description:`Customizes a day column header / Кастомизирует заголовок колонки дня`,properties:[{name:`props`,type:`(CalendarBoardTimelineDayHeaderSlot) | undefined`}]},{name:`event`,description:`Customizes an event pill or timed block / Кастомизирует отображение события`,properties:[{name:`props`,type:`(CalendarBoardTimelineEventSlot) | undefined`}]},{name:`timeLabel`,description:`Customizes an hour label in the time gutter / Кастомизирует подпись часа на шкале`,properties:[{name:`props`,type:`(CalendarBoardTimelineTimeLabelSlot) | undefined`}]}],_=[{name:`dayClick`,description:`Emitted when a user clicks a day header / Генерируется при клике по заголовку дня`,properties:[{name:`payload`,type:`CalendarBoardDayClickPayload`}]},{name:`eventClick`,description:`Emitted when a user clicks an event item / Генерируется при клике по событию`,properties:[{name:`payload`,type:`CalendarBoardEventClickPayload`}]},{name:`slotClick`,description:`Emitted when a user clicks an hourly slot cell / Генерируется при клике по часовому слоту`,properties:[{name:`payload`,type:`CalendarBoardSlotClickPayload`}]}],v={component:`CalendarBoardWeek`,props:h,slots:g,events:_,defaults:p,wikiDesign:l}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,s,t)})))()}var S=r({CalendarBoardWeek:()=>T,CalendarBoardWeekTestSevenColumns:()=>E,__namedExportsOrder:()=>D,default:()=>w}),C,w,T,E,D;function O(){return(O=n((()=>{e(),c(),x(),a(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/CalendarBoardWeek`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1CalendarBoardWeek:m},setup:()=>({args:n}),template:`
      <div style="height: 400px;">
      <D1CalendarBoardWeek
        v-bind="args"
        :view-date="args.viewDate || '2026-12-27'"
        :today="args.today || '2026-12-27'"
        :start-hour="args.startHour ?? 8"
        :end-hour="args.endHour ?? 16"
        :events="args.events || [
          { id: 'w1', title: 'Winter Offsite', start: '2026-12-21', end: '2026-12-22', allDay: true },
          { id: 'w2', title: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
          { id: 'w3', title: 'Release Window', start: '2026-12-24T13:00', end: '2026-12-24T15:00' }
        ]"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-calendarBoardWeek__column`);await C(r.length).toBe(7)}},E={name:`Тест: Семь колонок недели, выходные и полоса all-day`,render:()=>({components:{D1CalendarBoardWeek:m},template:`
        
        <div style="height: 360px;">
          <D1CalendarBoardWeek
            view-date="2026-12-27"
            today="2026-12-27"
            :first-day-of-week="1"
            :start-hour="8"
            :end-hour="14"
            :events="[
              { id: 'span-1', title: 'Sprint Week', start: '2026-12-21', end: '2026-12-23', allDay: true },
              { id: 'meet-1', title: 'Core Sync', start: '2026-12-23T10:00', end: '2026-12-23T11:00' }
            ]"
          />
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-calendarBoardWeek__column`),e=n.querySelectorAll(`.d1-calendarBoardWeek__allDayItem`);await C(r.length).toBe(7),await C(e.length).toBe(1)}},D=[`CalendarBoardWeek`,`CalendarBoardWeekTestSevenColumns`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardWeek },
    setup: () => ({ args }),
    template: \`
      <div style="height: 400px;">
      <D1CalendarBoardWeek
        v-bind="args"
        :view-date="args.viewDate || '2026-12-27'"
        :today="args.today || '2026-12-27'"
        :start-hour="args.startHour ?? 8"
        :end-hour="args.endHour ?? 16"
        :events="args.events || [
          { id: 'w1', title: 'Winter Offsite', start: '2026-12-21', end: '2026-12-22', allDay: true },
          { id: 'w2', title: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
          { id: 'w3', title: 'Release Window', start: '2026-12-24T13:00', end: '2026-12-24T15:00' }
        ]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardWeek__column')
    await expect(columns.length).toBe(7)
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Семь колонок недели, выходные и полоса all-day',
  render: () => ({
    components: { D1CalendarBoardWeek },
    template: \`
        
        <div style="height: 360px;">
          <D1CalendarBoardWeek
            view-date="2026-12-27"
            today="2026-12-27"
            :first-day-of-week="1"
            :start-hour="8"
            :end-hour="14"
            :events="[
              { id: 'span-1', title: 'Sprint Week', start: '2026-12-21', end: '2026-12-23', allDay: true },
              { id: 'meet-1', title: 'Core Sync', start: '2026-12-23T10:00', end: '2026-12-23T11:00' }
            ]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardWeek__column')
    const allDayItems = canvasElement.querySelectorAll('.d1-calendarBoardWeek__allDayItem')
    await expect(columns.length).toBe(7)
    await expect(allDayItems.length).toBe(1)
  }
}`,...E.parameters?.docs?.source}}}})))()}export{x as a,b as i,S as n,O as r,T as t};