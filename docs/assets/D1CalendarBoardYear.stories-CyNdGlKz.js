import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{i,n as m,r as h,t as g}from"./D1CalendarBoardYear-Duui3KJ4.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`calendarAttrs`,type:`ConstrBind<CalendarProps>`},{name:`disabled`,type:`boolean`},{name:`events`,type:`readonly CalendarBoardEventInput[]`},{name:`firstDayOfWeek`,type:`string`,option:[`0`,`1`,`6`,`5`]},{name:`isSkeleton`,type:`boolean`},{name:`locale`,type:`string`},{name:`max`,type:`NumberOrStringOrDate`},{name:`maxDots`,type:`number`},{name:`min`,type:`NumberOrStringOrDate`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`range`,type:`boolean`},{name:`readonly`,type:`boolean`},{name:`showToday`,type:`boolean`},{name:`today`,type:`NumberOrStringOrDate`},{name:`viewDate`,type:`NumberOrStringOrDate`}],v=[],y=[{name:`dayClick`,description:`Emitted when a user clicks a day inside a mini-month / Генерируется при клике по дню внутри мини-месяца`,properties:[{name:`payload`,type:`CalendarBoardDayClickPayload`}]},{name:`monthClick`,description:`Emitted when a user clicks a month header to drill into that month / Генерируется при клике по заголовку месяца`,properties:[{name:`payload`,type:`CalendarBoardYearMonthClickPayload`}]}],b={component:`CalendarBoardYear`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=r({CalendarBoardYear:()=>O,CalendarBoardYearTestMonthClickAndDots:()=>k,__namedExportsOrder:()=>A,default:()=>D}),T,E,D,O,k,A;function j(){return(j=n((()=>{p(),m(),C(),c(),a(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/CalendarBoardYear`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1CalendarBoardYear:g},setup:()=>({args:n}),template:`
      <D1CalendarBoardYear
      v-bind="args"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :events="args.events || [
        { id: 'y1', title: 'Kickoff', start: '2026-01-12' },
        { id: 'y2', title: 'Offsite', start: '2026-02-17', end: '2026-02-20' },
        { id: 'y3', title: 'Release', start: '2026-12-25' },
        { id: 'y4', title: 'Review', start: '2026-12-27' }
      ]"
    />
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-calendarBoardYear__month`),e=n.querySelectorAll(`.d1-calendarBoardYear__dot`);await T(r.length).toBe(12),await T(e.length).toBeGreaterThanOrEqual(4)}},k={name:`Тест: 12 месяцев, ограничение maxDots и событие monthClick`,render:()=>({components:{D1CalendarBoardYear:g},setup(){let n=e(`none`);return{clickedMonth:n,yearEvents:[{id:`a1`,title:`E1`,start:`2026-03-10`},{id:`a2`,title:`E2`,start:`2026-03-10`},{id:`a3`,title:`E3`,start:`2026-03-10`},{id:`a4`,title:`E4`,start:`2026-03-10`}],onMonthClick:r=>{n.value=r.viewDate}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CalendarBoardYear
            view-date="2026-03-10"
            today="2026-03-10"
            :max-dots="2"
            :events="yearEvents"
            @month-click="onMonthClick"
          />
          <div class="wiki-storybook-card">Clicked month: {{ clickedMonth }}</div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-calendarBoardYear__month`),e=n.querySelectorAll(`.d1-calendarBoardYear__dot`),c=n.querySelector(`.d1-calendarBoardYear__monthTitle`),p=n.querySelector(`.wiki-storybook-card`);await T(r.length).toBe(12),await T(e.length).toBe(2),c&&await E.click(c),await T(p).toHaveTextContent(`Clicked month: 2026-01-01`)}},A=[`CalendarBoardYear`,`CalendarBoardYearTestMonthClickAndDots`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardYear },
    setup: () => ({ args }),
    template: \`
      <D1CalendarBoardYear
      v-bind="args"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :events="args.events || [
        { id: 'y1', title: 'Kickoff', start: '2026-01-12' },
        { id: 'y2', title: 'Offsite', start: '2026-02-17', end: '2026-02-20' },
        { id: 'y3', title: 'Release', start: '2026-12-25' },
        { id: 'y4', title: 'Review', start: '2026-12-27' }
      ]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const months = canvasElement.querySelectorAll('.d1-calendarBoardYear__month')
    const dots = canvasElement.querySelectorAll('.d1-calendarBoardYear__dot')
    await expect(months.length).toBe(12)
    await expect(dots.length).toBeGreaterThanOrEqual(4)
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Тест: 12 месяцев, ограничение maxDots и событие monthClick',
  render: () => ({
    components: { D1CalendarBoardYear },
    setup() {
      const clickedMonth: Ref<string> = ref('none')
      const yearEvents: CalendarBoardEventInput[] = [
        { id: 'a1', title: 'E1', start: '2026-03-10' },
        { id: 'a2', title: 'E2', start: '2026-03-10' },
        { id: 'a3', title: 'E3', start: '2026-03-10' },
        { id: 'a4', title: 'E4', start: '2026-03-10' }
      ]

      const onMonthClick = (payload: CalendarBoardYearMonthClickPayload): void => {
        clickedMonth.value = payload.viewDate
      }

      return { clickedMonth, yearEvents, onMonthClick }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CalendarBoardYear
            view-date="2026-03-10"
            today="2026-03-10"
            :max-dots="2"
            :events="yearEvents"
            @month-click="onMonthClick"
          />
          <div class="wiki-storybook-card">Clicked month: {{ clickedMonth }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const months = canvasElement.querySelectorAll('.d1-calendarBoardYear__month')
    const dots = canvasElement.querySelectorAll('.d1-calendarBoardYear__dot')
    const firstTitle = canvasElement.querySelector('.d1-calendarBoardYear__monthTitle')
    const card = canvasElement.querySelector('.wiki-storybook-card')

    await expect(months.length).toBe(12)
    await expect(dots.length).toBe(2)

    if (firstTitle) {
      await userEvent.click(firstTitle)
    }
    await expect(card).toHaveTextContent('Clicked month: 2026-01-01')
  }
}`,...k.parameters?.docs?.source}}}})))()}export{C as a,S as i,w as n,j as r,O as t};