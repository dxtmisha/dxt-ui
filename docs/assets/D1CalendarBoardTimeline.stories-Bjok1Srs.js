import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,V,Vn as v,Yn as a,b,bi as s,dr as c,rr as m,yi as u}from"./iframe-DcaNqZNv.js";import{n as p}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as h,o,t}from"./wiki-_4Is9OVk.js";import{i,n as y,r as g}from"./props-Dw-iWuKA-B7vR442i.js";import{n as x,t as S}from"./CalendarEvent-BIhTuNeQ.js";import{n as C,t as w}from"./Scrollbar-BiJXj3T4.js";var T,E;function D(){return(D=n((()=>{y(),T={palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},E={...i,bordered:!0}})))()}var O;function k(){return(k=n((()=>{v(),b(),y(),x(),C(),D(),O=m({name:`D1CalendarBoardTimeline`,inheritAttrs:!1,__name:`D1CalendarBoardTimeline`,props:c({readonly:{type:Boolean},disabled:{type:Boolean},eventAttrs:{},scrollbarAttrs:{},isSkeleton:{type:Boolean},textAllDay:{type:[String,Function]},viewDate:{},days:{},events:{},locale:{},firstDayOfWeek:{},today:{},startHour:{},endHour:{},showToday:{type:Boolean},showNowIndicator:{type:Boolean},highlightWeekends:{type:Boolean},bordered:{type:Boolean},palette:{}},E),emits:[`eventClick`,`dayClick`,`slotClick`],setup(n,{expose:r,emit:e}){let v=n,b=a(()=>({main:{"d1-calendarBoardTimeline":!0,"d1-calendarBoardTimeline--bordered":v.bordered,"d1-calendarBoardTimeline--disabled":v.disabled,"d1-calendarBoardTimeline--readonly":v.readonly,[`d1-palette d1-palette--${v.palette}`]:V(T.palette,v.palette)}})),s=a(()=>({})),c=new g(`d1.calendarBoardTimeline`,v,{emits:e,classes:b,styles:s,components:{calendarEvent:S,scrollbar:w}}),m=c.render();return r(c.expose()),m}})})))()}var A;function j(){return(j=n((()=>{k(),A=O})))()}var M,N,P,F;function I(){return(I=n((()=>{t(),D(),M=[{name:`bordered`,type:`boolean`},{name:`days`,type:`number`},{name:`disabled`,type:`boolean`},{name:`endHour`,type:`number`},{name:`eventAttrs`,type:`ConstrBind<CalendarEventProps>`},{name:`events`,type:`readonly CalendarBoardEventInput[]`},{name:`firstDayOfWeek`,type:`string`,option:[`0`,`1`,`6`,`5`]},{name:`highlightWeekends`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`locale`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`scrollbarAttrs`,type:`ConstrBind<ScrollbarProps>`},{name:`showNowIndicator`,type:`boolean`},{name:`showToday`,type:`boolean`},{name:`startHour`,type:`number`},{name:`textAllDay`,type:`TextValue`},{name:`today`,type:`NumberOrStringOrDate`},{name:`viewDate`,type:`NumberOrStringOrDate`}],N=[{name:`dayHeader`,description:`Customizes a day column header / Кастомизирует заголовок колонки дня`,properties:[{name:`props`,type:`(CalendarBoardTimelineDayHeaderSlot) | undefined`}]},{name:`event`,description:`Customizes an event pill or timed block / Кастомизирует отображение события`,properties:[{name:`props`,type:`(CalendarBoardTimelineEventSlot) | undefined`}]},{name:`timeLabel`,description:`Customizes an hour label in the time gutter / Кастомизирует подпись часа на шкале`,properties:[{name:`props`,type:`(CalendarBoardTimelineTimeLabelSlot) | undefined`}]}],P=[{name:`dayClick`,description:`Emitted when a user clicks a day header / Генерируется при клике по заголовку дня`,properties:[{name:`payload`,type:`CalendarBoardDayClickPayload`}]},{name:`eventClick`,description:`Emitted when a user clicks an event item / Генерируется при клике по событию`,properties:[{name:`payload`,type:`CalendarBoardEventClickPayload`}]},{name:`slotClick`,description:`Emitted when a user clicks an hourly slot cell / Генерируется при клике по часовому слоту`,properties:[{name:`payload`,type:`CalendarBoardSlotClickPayload`}]}],F={component:`CalendarBoardTimeline`,props:M,slots:N,events:P,defaults:E,wikiDesign:h}})))()}var L;function R(){return(R=n((()=>{f(),o(),I(),L=new d(F.component,F.props,F.defaults,F.wikiDesign,l,p)})))()}var z=r({CalendarBoardTimeline:()=>U,CalendarBoardTimelineTestLayoutAndEvents:()=>W,__namedExportsOrder:()=>G,default:()=>H}),B,_,H,U,W,G;function K(){return(K=n((()=>{u(),j(),R(),v(),s(),{expect:B,userEvent:_}=__STORYBOOK_MODULE_TEST__,H={title:`Ui/CalendarBoardTimeline`,component:A,parameters:{design:`d1`,docs:{description:{component:L.getDescription()}}},argTypes:L.getWiki(),args:L.getValues()},U={render:n=>({components:{D1CalendarBoardTimeline:A},setup:()=>({args:n}),template:`
      <div style="height: 420px;">
      <D1CalendarBoardTimeline
        v-bind="args"
        :view-date="args.viewDate || '2026-12-27'"
        :today="args.today || '2026-12-27'"
        :start-hour="args.startHour ?? 8"
        :end-hour="args.endHour ?? 16"
        :days="args.days ?? 3"
        :events="args.events || [
          { id: '1', title: 'Offsite Retreat', start: '2026-12-27', allDay: true },
          { id: '2', title: 'Architecture Sync', start: '2026-12-27T09:00', end: '2026-12-27T10:30' },
          { id: '3', title: 'Design Review', start: '2026-12-27T09:30', end: '2026-12-27T11:00' }
        ]"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-calendarBoardTimeline`),e=n.querySelectorAll(`.d1-calendarBoardTimeline__column`);await B(r).toBeInTheDocument(),await B(e.length).toBeGreaterThanOrEqual(1)}},W={name:`Тест: Колонки дней, диапазон часов, пересечения и клики`,render:()=>({components:{D1CalendarBoardTimeline:A},setup(){let n=e(`none`);return{lastEventLabel:n,sampleEvents:[{id:`all-1`,title:`Release Freeze`,start:`2026-12-27`,allDay:!0},{id:`timed-1`,title:`Core Standup`,start:`2026-12-27T09:00`,end:`2026-12-27T10:00`},{id:`timed-2`,title:`QA Triage`,start:`2026-12-27T09:30`,end:`2026-12-27T10:30`}],onEventClick:r=>{n.value=r.event.title}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div style="height: 360px;">
            <D1CalendarBoardTimeline
              view-date="2026-12-27"
              today="2026-12-27"
              :days="3"
              :start-hour="8"
              :end-hour="13"
              :events="sampleEvents"
              @event-click="onEventClick"
            />
          </div>
          <div class="wiki-storybook-card">Clicked: {{ lastEventLabel }}</div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-calendarBoardTimeline__column`),e=n.querySelectorAll(`.d1-calendarBoardTimeline__gutterHour`),V=n.querySelectorAll(`.d1-calendarBoardTimeline__eventItem`),v=n.querySelector(`.wiki-storybook-card`);await B(r.length).toBe(3),await B(e.length).toBe(5),await B(V.length).toBe(2);let a=V[0]?.querySelector(`button`);a&&await _.click(a),await B(v).toHaveTextContent(`Clicked: Core Standup`)}},G=[`CalendarBoardTimeline`,`CalendarBoardTimelineTestLayoutAndEvents`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardTimeline },
    setup: () => ({ args }),
    template: \`
      <div style="height: 420px;">
      <D1CalendarBoardTimeline
        v-bind="args"
        :view-date="args.viewDate || '2026-12-27'"
        :today="args.today || '2026-12-27'"
        :start-hour="args.startHour ?? 8"
        :end-hour="args.endHour ?? 16"
        :days="args.days ?? 3"
        :events="args.events || [
          { id: '1', title: 'Offsite Retreat', start: '2026-12-27', allDay: true },
          { id: '2', title: 'Architecture Sync', start: '2026-12-27T09:00', end: '2026-12-27T10:30' },
          { id: '3', title: 'Design Review', start: '2026-12-27T09:30', end: '2026-12-27T11:00' }
        ]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector('.d1-calendarBoardTimeline')
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardTimeline__column')
    await expect(rootElement).toBeInTheDocument()
    await expect(columns.length).toBeGreaterThanOrEqual(1)
  }
  // :story-main [!] System label / Системная метка
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Колонки дней, диапазон часов, пересечения и клики',
  render: () => ({
    components: { D1CalendarBoardTimeline },
    setup() {
      const lastEventLabel: Ref<string> = ref('none')
      const sampleEvents: CalendarBoardEventInput[] = [
        { id: 'all-1', title: 'Release Freeze', start: '2026-12-27', allDay: true },
        { id: 'timed-1', title: 'Core Standup', start: '2026-12-27T09:00', end: '2026-12-27T10:00' },
        { id: 'timed-2', title: 'QA Triage', start: '2026-12-27T09:30', end: '2026-12-27T10:30' }
      ]

      const onEventClick = (payload: CalendarBoardEventClickPayload): void => {
        lastEventLabel.value = payload.event.title
      }

      return { lastEventLabel, sampleEvents, onEventClick }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div style="height: 360px;">
            <D1CalendarBoardTimeline
              view-date="2026-12-27"
              today="2026-12-27"
              :days="3"
              :start-hour="8"
              :end-hour="13"
              :events="sampleEvents"
              @event-click="onEventClick"
            />
          </div>
          <div class="wiki-storybook-card">Clicked: {{ lastEventLabel }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardTimeline__column')
    const hours = canvasElement.querySelectorAll('.d1-calendarBoardTimeline__gutterHour')
    const timedItems = canvasElement.querySelectorAll('.d1-calendarBoardTimeline__eventItem')
    const card = canvasElement.querySelector('.wiki-storybook-card')

    await expect(columns.length).toBe(3)
    await expect(hours.length).toBe(5)
    await expect(timedItems.length).toBe(2)

    const firstButton = timedItems[0]?.querySelector('button')
    if (firstButton) {
      await userEvent.click(firstButton)
    }
    await expect(card).toHaveTextContent('Clicked: Core Standup')
  }
}`,...W.parameters?.docs?.source}}}})))()}export{R as a,L as i,z as n,K as r,U as t};