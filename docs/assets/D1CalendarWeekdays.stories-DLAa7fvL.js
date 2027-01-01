import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as u,Vn as c,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{i,n as m,r as h,t as g}from"./D1CalendarWeekdays-DcTLE_WH.js";var _,v,y,b;function x(){return(x=e((()=>{t(),i(),_=[{name:`firstDayOfWeek`,type:`string`,option:[`0`,`1`,`6`,`5`]},{name:`isSkeleton`,type:`boolean`},{name:`locale`,type:`string`},{name:`weekdayFormat`,type:`string`,option:[`long`,`short`,`narrow`]},{name:`weekdays`,type:`readonly CalendarWeekdayItem[]`}],v=[{name:`default`,description:`Custom weekday header cell slot / Пользовательский слот ячейки заголовка дня недели`,properties:[{name:`props`,type:`(CalendarWeekdaySlot) | undefined`}]}],y=[],b={component:`CalendarWeekdays`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,n)})))()}var w=r({CalendarWeekdays:()=>k,CalendarWeekdaysExposedMethods:()=>M,CalendarWeekdaysFirstDay:()=>j,CalendarWeekdaysFormats:()=>A,CalendarWeekdaysTestCustomAndSlot:()=>N,__namedExportsOrder:()=>P,default:()=>O}),T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{p(),m(),C(),c(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/CalendarWeekdays`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1CalendarWeekdays:g},setup:()=>({args:e}),template:`
      <div style="max-width: 360px;">
      <D1CalendarWeekdays v-bind="args" />
    </div>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-calendarWeekdays`),u=e.querySelectorAll(`.d1-calendarWeekdays__item`);await T(r).toHaveAttribute(`role`,`row`),await T(u.length).toBe(7)}},A={name:`Форматы отображения`,render:()=>({components:{D1CalendarWeekdays:g},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 480px;">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">narrow</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="narrow"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">short</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="short"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">long</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="long"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-calendarWeekdays`);await T(r.length).toBe(3);for(let e of r){let r=e.querySelectorAll(`[role="columnheader"]`);await T(r.length).toBe(7),await T(r[0].getAttribute(`aria-label`)?.length).toBeGreaterThan(2)}}},j={name:`Первый день недели и локаль`,render:()=>({components:{D1CalendarWeekdays:g},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 420px;">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">en-US (Sunday = 0)</div>
            <D1CalendarWeekdays locale="en-US" weekday-format="short" :first-day-of-week="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">ru-RU (Monday = 1)</div>
            <D1CalendarWeekdays locale="ru-RU" weekday-format="short" :first-day-of-week="1"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Saturday = 6</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="short" :first-day-of-week="6"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-calendarWeekdays`);await T(r[0].querySelector(`.d1-calendarWeekdays__item`)).toHaveAttribute(`data-value`,`0`),await T(r[1].querySelector(`.d1-calendarWeekdays__item`)).toHaveAttribute(`data-value`,`1`),await T(r[2].querySelector(`.d1-calendarWeekdays__item`)).toHaveAttribute(`data-value`,`6`)}},M={name:`Экспортируемые методы`,render:()=>({components:{D1CalendarWeekdays:g},setup(){let e=u(),r=u(`pending`);return{weekdaysReference:e,readout:r,loadList:()=>{let u=e.value?.getList()??[];r.value=u.map(e=>e.weekday+`:`+e.label).join(`, `)}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 420px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="loadList">getList()</button>
            <div class="wiki-storybook-card">{{ readout }}</div>
          </div>
          <D1CalendarWeekdays ref="weekdaysReference" locale="en-GB" weekday-format="short" :first-day-of-week="1"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=E(e),u=e.querySelector(`.wiki-storybook-card`);await D.click(r.getByRole(`button`,{name:`getList()`})),await T(u?.textContent).toContain(`1:`),await T(u?.textContent).toContain(`0:`)}},N={name:`Тест: Пользовательский список weekdays, слот default и скелетон`,render:()=>({components:{D1CalendarWeekdays:g},setup(){return{customWeekdays:[{label:`M`,fullLabel:`Monday Custom`,weekday:1},{label:`T`,fullLabel:`Tuesday Custom`,weekday:2},{label:`W`,fullLabel:`Wednesday Custom`,weekday:3},{label:`T`,fullLabel:`Thursday Custom`,weekday:4},{label:`F`,fullLabel:`Friday Custom`,weekday:5},{label:`S`,fullLabel:`Saturday Custom`,weekday:6},{label:`S`,fullLabel:`Sunday Custom`,weekday:0}]}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 360px;">
          <D1CalendarWeekdays :weekdays="customWeekdays" class="test-custom-weekdays">
            <template #default="{ item }"><span>[{{ item.label }}]</span></template>
          </D1CalendarWeekdays>
          <D1CalendarWeekdays locale="en-GB" is-skeleton class="test-skeleton-weekdays"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.test-custom-weekdays`)?.querySelector(`.d1-calendarWeekdays__item`);await T(r).toHaveAttribute(`aria-label`,`Monday Custom`),await T(r?.textContent).toBe(`[M]`)}},P=[`CalendarWeekdays`,`CalendarWeekdaysFormats`,`CalendarWeekdaysFirstDay`,`CalendarWeekdaysExposedMethods`,`CalendarWeekdaysTestCustomAndSlot`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarWeekdays },
    setup: () => ({ args }),
    template: \`
      <div style="max-width: 360px;">
      <D1CalendarWeekdays v-bind="args" />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector('.d1-calendarWeekdays')
    const headers = canvasElement.querySelectorAll('.d1-calendarWeekdays__item')
    await expect(row).toHaveAttribute('role', 'row')
    await expect(headers.length).toBe(7)
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Форматы отображения',
  render: () => ({
    components: { D1CalendarWeekdays },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 480px;">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">narrow</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="narrow"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">short</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="short"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">long</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="long"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const rows = canvasElement.querySelectorAll('.d1-calendarWeekdays')
    await expect(rows.length).toBe(3)
    for (const row of rows) {
      const cells = row.querySelectorAll('[role="columnheader"]')
      await expect(cells.length).toBe(7)
      await expect(cells[0].getAttribute('aria-label')?.length).toBeGreaterThan(2)
    }
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Первый день недели и локаль',
  render: () => ({
    components: { D1CalendarWeekdays },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 420px;">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">en-US (Sunday = 0)</div>
            <D1CalendarWeekdays locale="en-US" weekday-format="short" :first-day-of-week="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">ru-RU (Monday = 1)</div>
            <D1CalendarWeekdays locale="ru-RU" weekday-format="short" :first-day-of-week="1"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Saturday = 6</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="short" :first-day-of-week="6"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const rows = canvasElement.querySelectorAll('.d1-calendarWeekdays')
    await expect(rows[0].querySelector('.d1-calendarWeekdays__item')).toHaveAttribute('data-value', '0')
    await expect(rows[1].querySelector('.d1-calendarWeekdays__item')).toHaveAttribute('data-value', '1')
    await expect(rows[2].querySelector('.d1-calendarWeekdays__item')).toHaveAttribute('data-value', '6')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1CalendarWeekdays },
    setup() {
      const weekdaysReference: Ref<CalendarWeekdaysExpose | undefined> = ref()
      const readout: Ref<string> = ref('pending')

      const loadList = (): void => {
        const list = weekdaysReference.value?.getList() ?? []
        readout.value = list.map(item => item.weekday + ':' + item.label).join(', ')
      }

      return { weekdaysReference, readout, loadList }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 420px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="loadList">getList()</button>
            <div class="wiki-storybook-card">{{ readout }}</div>
          </div>
          <D1CalendarWeekdays ref="weekdaysReference" locale="en-GB" weekday-format="short" :first-day-of-week="1"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'getList()' }))
    await expect(card?.textContent).toContain('1:')
    await expect(card?.textContent).toContain('0:')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пользовательский список weekdays, слот default и скелетон',
  render: () => ({
    components: { D1CalendarWeekdays },
    setup() {
      const customWeekdays: readonly CalendarWeekdayItem[] = [
        { label: 'M', fullLabel: 'Monday Custom', weekday: 1 },
        { label: 'T', fullLabel: 'Tuesday Custom', weekday: 2 },
        { label: 'W', fullLabel: 'Wednesday Custom', weekday: 3 },
        { label: 'T', fullLabel: 'Thursday Custom', weekday: 4 },
        { label: 'F', fullLabel: 'Friday Custom', weekday: 5 },
        { label: 'S', fullLabel: 'Saturday Custom', weekday: 6 },
        { label: 'S', fullLabel: 'Sunday Custom', weekday: 0 }
      ]

      return { customWeekdays }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 360px;">
          <D1CalendarWeekdays :weekdays="customWeekdays" class="test-custom-weekdays">
            <template #default="{ item }"><span>[{{ item.label }}]</span></template>
          </D1CalendarWeekdays>
          <D1CalendarWeekdays locale="en-GB" is-skeleton class="test-skeleton-weekdays"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const customRow = canvasElement.querySelector('.test-custom-weekdays')
    const firstCell = customRow?.querySelector('.d1-calendarWeekdays__item')
    await expect(firstCell).toHaveAttribute('aria-label', 'Monday Custom')
    await expect(firstCell?.textContent).toBe('[M]')
  }
}`,...N.parameters?.docs?.source}}}})))()}export{w as a,C as c,A as i,M as n,F as o,j as r,S as s,k as t};