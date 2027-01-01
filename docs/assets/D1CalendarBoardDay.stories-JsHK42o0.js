import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as u}from"./wiki-DYkaeY2K.js";import{i,n as c,r as p,t as m}from"./D1CalendarBoardDay-DQiJ01lF.js";var h,g,_,v;function y(){return(y=n((()=>{u(),i(),h=[{name:`bordered`,type:`boolean`},{name:`days`,type:`number`},{name:`disabled`,type:`boolean`},{name:`endHour`,type:`number`},{name:`eventAttrs`,type:`ConstrBind<CalendarEventProps>`},{name:`events`,type:`readonly CalendarBoardEventInput[]`},{name:`firstDayOfWeek`,type:`string`,option:[`0`,`1`,`6`,`5`]},{name:`highlightWeekends`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`locale`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`scrollbarAttrs`,type:`ConstrBind<ScrollbarProps>`},{name:`showNowIndicator`,type:`boolean`},{name:`showToday`,type:`boolean`},{name:`startHour`,type:`number`},{name:`textAllDay`,type:`TextValue`},{name:`today`,type:`NumberOrStringOrDate`},{name:`viewDate`,type:`NumberOrStringOrDate`}],g=[{name:`dayHeader`,description:`Customizes a day column header / Кастомизирует заголовок колонки дня`,properties:[{name:`props`,type:`(CalendarBoardTimelineDayHeaderSlot) | undefined`}]},{name:`event`,description:`Customizes an event pill or timed block / Кастомизирует отображение события`,properties:[{name:`props`,type:`(CalendarBoardTimelineEventSlot) | undefined`}]},{name:`timeLabel`,description:`Customizes an hour label in the time gutter / Кастомизирует подпись часа на шкале`,properties:[{name:`props`,type:`(CalendarBoardTimelineTimeLabelSlot) | undefined`}]}],_=[{name:`dayClick`,description:`Emitted when a user clicks a day header / Генерируется при клике по заголовку дня`,properties:[{name:`payload`,type:`CalendarBoardDayClickPayload`}]},{name:`eventClick`,description:`Emitted when a user clicks an event item / Генерируется при клике по событию`,properties:[{name:`payload`,type:`CalendarBoardEventClickPayload`}]},{name:`slotClick`,description:`Emitted when a user clicks an hourly slot cell / Генерируется при клике по часовому слоту`,properties:[{name:`payload`,type:`CalendarBoardSlotClickPayload`}]}],v={component:`CalendarBoardDay`,props:h,slots:g,events:_,defaults:p,wikiDesign:l}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,s,t)})))()}var S=r({CalendarBoardDay:()=>T,CalendarBoardDayTestSingleColumn:()=>E,__namedExportsOrder:()=>D,default:()=>w}),C,w,T,E,D;function O(){return(O=n((()=>{e(),c(),x(),a(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/CalendarBoardDay`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1CalendarBoardDay:m},setup:()=>({args:n}),template:`
      <div style="height: 400px;">
      <D1CalendarBoardDay
        v-bind="args"
        :view-date="args.viewDate || '2026-12-27'"
        :today="args.today || '2026-12-27'"
        :start-hour="args.startHour ?? 8"
        :end-hour="args.endHour ?? 16"
        :events="args.events || [
          { id: '1', title: 'Year-End Review', start: '2026-12-27T10:00', end: '2026-12-27T11:30' },
          { id: '2', title: 'Coffee Sync', start: '2026-12-27T10:30', end: '2026-12-27T11:15' }
        ]"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-calendarBoardDay__column`);await C(r.length).toBe(1)}},E={name:`Тест: Одна колонка дня и события по времени`,render:()=>({components:{D1CalendarBoardDay:m},template:`
        
        <div style="height: 360px;">
          <D1CalendarBoardDay
            view-date="2026-12-27"
            today="2026-12-27"
            :start-hour="9"
            :end-hour="15"
            :events="[
              { id: 'd1', title: 'Morning Briefing', start: '2026-12-27T09:30', end: '2026-12-27T10:30' },
              { id: 'd2', title: 'Roadmap Draft', start: '2026-12-27T13:00', end: '2026-12-27T14:30' }
            ]"
          />
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-calendarBoardDay__column`),e=n.querySelectorAll(`.d1-calendarBoardDay__eventItem`);await C(r.length).toBe(1),await C(e.length).toBe(2)}},D=[`CalendarBoardDay`,`CalendarBoardDayTestSingleColumn`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardDay },
    setup: () => ({ args }),
    template: \`
      <div style="height: 400px;">
      <D1CalendarBoardDay
        v-bind="args"
        :view-date="args.viewDate || '2026-12-27'"
        :today="args.today || '2026-12-27'"
        :start-hour="args.startHour ?? 8"
        :end-hour="args.endHour ?? 16"
        :events="args.events || [
          { id: '1', title: 'Year-End Review', start: '2026-12-27T10:00', end: '2026-12-27T11:30' },
          { id: '2', title: 'Coffee Sync', start: '2026-12-27T10:30', end: '2026-12-27T11:15' }
        ]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardDay__column')
    await expect(columns.length).toBe(1)
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Одна колонка дня и события по времени',
  render: () => ({
    components: { D1CalendarBoardDay },
    template: \`
        
        <div style="height: 360px;">
          <D1CalendarBoardDay
            view-date="2026-12-27"
            today="2026-12-27"
            :start-hour="9"
            :end-hour="15"
            :events="[
              { id: 'd1', title: 'Morning Briefing', start: '2026-12-27T09:30', end: '2026-12-27T10:30' },
              { id: 'd2', title: 'Roadmap Draft', start: '2026-12-27T13:00', end: '2026-12-27T14:30' }
            ]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardDay__column')
    const timedItems = canvasElement.querySelectorAll('.d1-calendarBoardDay__eventItem')
    await expect(columns.length).toBe(1)
    await expect(timedItems.length).toBe(2)
  }
}`,...E.parameters?.docs?.source}}}})))()}export{x as a,b as i,S as n,O as r,T as t};