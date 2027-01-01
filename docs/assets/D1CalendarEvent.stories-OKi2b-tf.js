import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as h,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r,t as g}from"./D1CalendarEvent-xwYNZKvp.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`allDay`,type:`boolean`},{name:`ariaLabel`,type:`string`},{name:`card`,type:`boolean`},{name:`compact`,type:`boolean`},{name:`continuedEnd`,type:`boolean`},{name:`continuedStart`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`disabled`,type:`boolean`},{name:`dot`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`unknown`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`,option:[`button`,`div`,`a`]},{name:`time`,type:`string`}],v=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[{name:`click`,description:`Emitted when the event item is clicked while interactive / Генерируется при клике по активному элементу события`,properties:[{name:`event`,type:`MouseEvent`}]}],b={component:`CalendarEvent`,props:_,slots:v,events:y,defaults:r,wikiDesign:n}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=t({CalendarEvent:()=>k,CalendarEventContinuation:()=>j,CalendarEventEventClick:()=>N,CalendarEventSlotDefault:()=>P,CalendarEventStates:()=>M,CalendarEventTestTagsAndCombinations:()=>F,CalendarEventVariants:()=>A,__namedExportsOrder:()=>I,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{p(),m(),C(),h(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/CalendarEvent`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1CalendarEvent:g},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 240px;">
      <D1CalendarEvent
        v-bind="args"
        :label="args.label ?? 'Weekly Planning'"
        :time="args.time ?? '09:30'"
      />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-calendarEvent`);await T(t).toBeInTheDocument(),await T(t?.tagName).toBe(`BUTTON`),await T(t).toHaveAttribute(`type`,`button`),await T(t?.querySelector(`.d1-calendarEvent__time`)).toBeInTheDocument(),await T(t?.querySelector(`.d1-calendarEvent__label`)).toBeInTheDocument()}},A={name:`Варианты отображения`,render:()=>({components:{D1CalendarEvent:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">default (dot)</div>
            <D1CalendarEvent time="09:30" label="Weekly Planning"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">icon</div>
            <D1CalendarEvent icon="event" time="11:00" label="Frontend Summit"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">allDay</div>
            <D1CalendarEvent all-day label="Winter Offsite Retreat"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">card</div>
            <div>
              <D1CalendarEvent card time="14:00 – 15:30" label="UI Architecture Review" description="Room 4B · Design System"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compact</div>
            <D1CalendarEvent compact time="16:00" label="Quick Sync"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-calendarEvent`);await T(t.length).toBe(5),await T(t[0].querySelector(`.d1-calendarEvent__dot`)).toBeInTheDocument(),await T(t[1].querySelector(`.d1-calendarEvent__dot`)).toBeNull(),await T(t[2]).toHaveClass(`d1-calendarEvent--allDay`),await T(t[2].querySelector(`.d1-calendarEvent__dot`)).toBeNull(),await T(t[3]).toHaveClass(`d1-calendarEvent--card`),await T(t[3].querySelector(`.d1-calendarEvent__dot`)).toBeNull(),await T(t[3].querySelector(`.d1-calendarEvent__description`)).toHaveTextContent(`Room 4B · Design System`),await T(t[4]).toHaveClass(`d1-calendarEvent--compact`)}},j={name:`Многодневный перенос`,render:()=>({components:{D1CalendarEvent:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedEnd</div>
            <D1CalendarEvent all-day continued-end label="Design Sprint (Week 1)"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedStart + continuedEnd</div>
            <D1CalendarEvent all-day continued-start continued-end label="Design Sprint (Week 2)"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedStart</div>
            <D1CalendarEvent all-day continued-start label="Design Sprint (Week 3)"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-calendarEvent`);await T(t.length).toBe(3),await T(t[0]).toHaveClass(`d1-calendarEvent--allDay`),await T(t[0]).toHaveClass(`d1-calendarEvent--continuedEnd`),await T(t[1]).toHaveClass(`d1-calendarEvent--continuedStart`),await T(t[1]).toHaveClass(`d1-calendarEvent--continuedEnd`),await T(t[2]).toHaveClass(`d1-calendarEvent--continuedStart`)}},M={name:`Интерактивные состояния`,render:()=>({components:{D1CalendarEvent:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">selected</div>
            <D1CalendarEvent selected time="10:00" label="Selected Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled</div>
            <D1CalendarEvent disabled time="11:00" label="Disabled Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">readonly</div>
            <D1CalendarEvent readonly time="12:00" label="Readonly Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">dot = false</div>
            <D1CalendarEvent :dot="false" time="13:00" label="No Dot Event"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-calendarEvent`);await T(t.length).toBe(4),await T(t[0]).toHaveClass(`d1-calendarEvent--selected`),await T(t[0]).toHaveAttribute(`aria-pressed`,`true`),await T(t[1]).toHaveClass(`d1-calendarEvent--disabled`),await T(t[1]).toHaveAttribute(`aria-disabled`,`true`),await T(t[1]).toBeDisabled(),await T(t[2]).toHaveClass(`d1-calendarEvent--readonly`),await T(t[3].querySelector(`.d1-calendarEvent__dot`)).toBeNull()}},N={name:`Событие click`,render:()=>({components:{D1CalendarEvent:g},setup(){let e=l(0);return{clickCount:e,onEventClick:t=>{e.value+=1}}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <div style="width: 220px;">
            <D1CalendarEvent
              time="10:30"
              label="Product Demo"
              @click="onEventClick"
            />
          </div>
          <div class="wiki-storybook-card">Clicks: {{ clickCount }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e).getByRole(`button`,{name:/Product Demo/i}),l=e.querySelector(`.wiki-storybook-card`);await D.click(t),await T(l).toHaveTextContent(`Clicks: 1`)}},P={name:`Слот default`,render:()=>({components:{D1CalendarEvent:g},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 260px;">
          <D1CalendarEvent time="15:00">
            <strong>Custom</strong>&nbsp;<em>slot content</em>
            <template #description>Room 2A</template>
          </D1CalendarEvent>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-calendarEvent`);await T(t?.querySelector(`strong`)).toHaveTextContent(`Custom`),await T(t?.querySelector(`em`)).toHaveTextContent(`slot content`),await T(t?.querySelector(`.d1-calendarEvent__description`)).toHaveTextContent(`Room 2A`)}},F={name:`Тест: Теги, ariaLabel, порядок в card, блокировки и stopPropagation`,render:()=>({components:{D1CalendarEvent:g},setup(){let e=l(0),t=l(0);return{eventClicks:e,parentClicks:t,onEventClick:t=>{e.value+=1},onParentClick:()=>{t.value+=1}}},template:`
        
        <div class="wiki-storybook-group" @click="onParentClick">
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-div-tag"
              tag="div"
              aria-label="Accessible Div Event"
              time="08:00"
              label="Div Event"
              @click="onEventClick"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-link-tag"
              tag="a"
              href="#event-details"
              label="Link Event"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-card-order"
              card
              time="14:00 – 15:00"
              label="Card Title First"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-disabled-selected"
              disabled
              selected
              label="Disabled Selected"
              @click="onEventClick"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-readonly-guard"
              readonly
              all-day
              compact
              continued-start
              continued-end
              label="Readonly Combined"
              @click="onEventClick"
            />
          </div>
          <div class="wiki-storybook-card">Event clicks: {{ eventClicks }} | Parent clicks: {{ parentClicks }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-div-tag`),l=e.querySelector(`.test-link-tag`),h=e.querySelector(`.test-card-order`),p=e.querySelector(`.test-disabled-selected`),a=e.querySelector(`.test-readonly-guard`),u=e.querySelector(`.wiki-storybook-card`);await T(t?.tagName).toBe(`DIV`),await T(t).not.toHaveAttribute(`type`),await T(t).toHaveAttribute(`aria-label`,`Accessible Div Event`),await T(l?.tagName).toBe(`A`);let d=Array.from(h?.children??[]).filter(e=>e.classList.contains(`d1-calendarEvent__label`)||e.classList.contains(`d1-calendarEvent__time`));await T(d.length).toBe(2),await T(d[0]).toHaveClass(`d1-calendarEvent__label`),await T(d[1]).toHaveClass(`d1-calendarEvent__time`),await T(p).toHaveClass(`d1-calendarEvent--disabled`),await T(p).toHaveClass(`d1-calendarEvent--selected`),await T(p).toHaveAttribute(`aria-disabled`,`true`),await T(p).toHaveAttribute(`aria-pressed`,`true`),await T(a).toHaveClass(`d1-calendarEvent--readonly`),await T(a).toHaveClass(`d1-calendarEvent--allDay`),await T(a).toHaveClass(`d1-calendarEvent--compact`),await T(a).toHaveClass(`d1-calendarEvent--continuedStart`),await T(a).toHaveClass(`d1-calendarEvent--continuedEnd`),t&&await D.click(t),a&&await D.click(a),await T(u).toHaveTextContent(`Event clicks: 1 | Parent clicks: 0`)}},I=[`CalendarEvent`,`CalendarEventVariants`,`CalendarEventContinuation`,`CalendarEventStates`,`CalendarEventEventClick`,`CalendarEventSlotDefault`,`CalendarEventTestTagsAndCombinations`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarEvent },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 240px;">
      <D1CalendarEvent
        v-bind="args"
        :label="args.label ?? 'Weekly Planning'"
        :time="args.time ?? '09:30'"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const eventElement = canvasElement.querySelector('.d1-calendarEvent')
    await expect(eventElement).toBeInTheDocument()
    await expect(eventElement?.tagName).toBe('BUTTON')
    await expect(eventElement).toHaveAttribute('type', 'button')
    await expect(eventElement?.querySelector('.d1-calendarEvent__time')).toBeInTheDocument()
    await expect(eventElement?.querySelector('.d1-calendarEvent__label')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Варианты отображения',
  render: () => ({
    components: { D1CalendarEvent },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">default (dot)</div>
            <D1CalendarEvent time="09:30" label="Weekly Planning"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">icon</div>
            <D1CalendarEvent icon="event" time="11:00" label="Frontend Summit"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">allDay</div>
            <D1CalendarEvent all-day label="Winter Offsite Retreat"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">card</div>
            <div>
              <D1CalendarEvent card time="14:00 – 15:30" label="UI Architecture Review" description="Room 4B · Design System"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compact</div>
            <D1CalendarEvent compact time="16:00" label="Quick Sync"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-calendarEvent')
    await expect(items.length).toBe(5)
    await expect(items[0].querySelector('.d1-calendarEvent__dot')).toBeInTheDocument()
    await expect(items[1].querySelector('.d1-calendarEvent__dot')).toBeNull()
    await expect(items[2]).toHaveClass('d1-calendarEvent--allDay')
    await expect(items[2].querySelector('.d1-calendarEvent__dot')).toBeNull()
    await expect(items[3]).toHaveClass('d1-calendarEvent--card')
    await expect(items[3].querySelector('.d1-calendarEvent__dot')).toBeNull()
    await expect(items[3].querySelector('.d1-calendarEvent__description')).toHaveTextContent('Room 4B · Design System')
    await expect(items[4]).toHaveClass('d1-calendarEvent--compact')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Многодневный перенос',
  render: () => ({
    components: { D1CalendarEvent },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedEnd</div>
            <D1CalendarEvent all-day continued-end label="Design Sprint (Week 1)"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedStart + continuedEnd</div>
            <D1CalendarEvent all-day continued-start continued-end label="Design Sprint (Week 2)"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedStart</div>
            <D1CalendarEvent all-day continued-start label="Design Sprint (Week 3)"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-calendarEvent')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveClass('d1-calendarEvent--allDay')
    await expect(items[0]).toHaveClass('d1-calendarEvent--continuedEnd')
    await expect(items[1]).toHaveClass('d1-calendarEvent--continuedStart')
    await expect(items[1]).toHaveClass('d1-calendarEvent--continuedEnd')
    await expect(items[2]).toHaveClass('d1-calendarEvent--continuedStart')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Интерактивные состояния',
  render: () => ({
    components: { D1CalendarEvent },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">selected</div>
            <D1CalendarEvent selected time="10:00" label="Selected Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled</div>
            <D1CalendarEvent disabled time="11:00" label="Disabled Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">readonly</div>
            <D1CalendarEvent readonly time="12:00" label="Readonly Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">dot = false</div>
            <D1CalendarEvent :dot="false" time="13:00" label="No Dot Event"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-calendarEvent')
    await expect(items.length).toBe(4)
    await expect(items[0]).toHaveClass('d1-calendarEvent--selected')
    await expect(items[0]).toHaveAttribute('aria-pressed', 'true')
    await expect(items[1]).toHaveClass('d1-calendarEvent--disabled')
    await expect(items[1]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[1]).toBeDisabled()
    await expect(items[2]).toHaveClass('d1-calendarEvent--readonly')
    await expect(items[3].querySelector('.d1-calendarEvent__dot')).toBeNull()
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Событие click',
  render: () => ({
    components: { D1CalendarEvent },
    setup() {
      const clickCount: Ref<number> = ref(0)

      const onEventClick = (_event: MouseEvent): void => {
        clickCount.value += 1
      }

      return { clickCount, onEventClick }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <div style="width: 220px;">
            <D1CalendarEvent
              time="10:30"
              label="Product Demo"
              @click="onEventClick"
            />
          </div>
          <div class="wiki-storybook-card">Clicks: {{ clickCount }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const eventButton = canvas.getByRole('button', { name: /Product Demo/i })
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(eventButton)
    await expect(card).toHaveTextContent('Clicks: 1')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Слот default',
  render: () => ({
    components: { D1CalendarEvent },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 260px;">
          <D1CalendarEvent time="15:00">
            <strong>Custom</strong>&nbsp;<em>slot content</em>
            <template #description>Room 2A</template>
          </D1CalendarEvent>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const eventElement = canvasElement.querySelector('.d1-calendarEvent')
    await expect(eventElement?.querySelector('strong')).toHaveTextContent('Custom')
    await expect(eventElement?.querySelector('em')).toHaveTextContent('slot content')
    await expect(eventElement?.querySelector('.d1-calendarEvent__description')).toHaveTextContent('Room 2A')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Теги, ariaLabel, порядок в card, блокировки и stopPropagation',
  render: () => ({
    components: { D1CalendarEvent },
    setup() {
      const eventClicks: Ref<number> = ref(0)
      const parentClicks: Ref<number> = ref(0)

      const onEventClick = (_event: MouseEvent): void => {
        eventClicks.value += 1
      }

      const onParentClick = (): void => {
        parentClicks.value += 1
      }

      return { eventClicks, parentClicks, onEventClick, onParentClick }
    },
    template: \`
        
        <div class="wiki-storybook-group" @click="onParentClick">
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-div-tag"
              tag="div"
              aria-label="Accessible Div Event"
              time="08:00"
              label="Div Event"
              @click="onEventClick"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-link-tag"
              tag="a"
              href="#event-details"
              label="Link Event"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-card-order"
              card
              time="14:00 – 15:00"
              label="Card Title First"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-disabled-selected"
              disabled
              selected
              label="Disabled Selected"
              @click="onEventClick"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-readonly-guard"
              readonly
              all-day
              compact
              continued-start
              continued-end
              label="Readonly Combined"
              @click="onEventClick"
            />
          </div>
          <div class="wiki-storybook-card">Event clicks: {{ eventClicks }} | Parent clicks: {{ parentClicks }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const divEvent = canvasElement.querySelector<HTMLElement>('.test-div-tag')
    const linkEvent = canvasElement.querySelector<HTMLElement>('.test-link-tag')
    const cardEvent = canvasElement.querySelector<HTMLElement>('.test-card-order')
    const disabledSelected = canvasElement.querySelector<HTMLButtonElement>('.test-disabled-selected')
    const readonlyCombined = canvasElement.querySelector<HTMLButtonElement>('.test-readonly-guard')
    const card = canvasElement.querySelector('.wiki-storybook-card')

    await expect(divEvent?.tagName).toBe('DIV')
    await expect(divEvent).not.toHaveAttribute('type')
    await expect(divEvent).toHaveAttribute('aria-label', 'Accessible Div Event')

    await expect(linkEvent?.tagName).toBe('A')

    const cardChildren = Array.from(cardEvent?.children ?? []).filter(
      child => child.classList.contains('d1-calendarEvent__label') || child.classList.contains('d1-calendarEvent__time')
    )
    await expect(cardChildren.length).toBe(2)
    await expect(cardChildren[0]).toHaveClass('d1-calendarEvent__label')
    await expect(cardChildren[1]).toHaveClass('d1-calendarEvent__time')

    await expect(disabledSelected).toHaveClass('d1-calendarEvent--disabled')
    await expect(disabledSelected).toHaveClass('d1-calendarEvent--selected')
    await expect(disabledSelected).toHaveAttribute('aria-disabled', 'true')
    await expect(disabledSelected).toHaveAttribute('aria-pressed', 'true')

    await expect(readonlyCombined).toHaveClass('d1-calendarEvent--readonly')
    await expect(readonlyCombined).toHaveClass('d1-calendarEvent--allDay')
    await expect(readonlyCombined).toHaveClass('d1-calendarEvent--compact')
    await expect(readonlyCombined).toHaveClass('d1-calendarEvent--continuedStart')
    await expect(readonlyCombined).toHaveClass('d1-calendarEvent--continuedEnd')

    if (divEvent) {
      await userEvent.click(divEvent)
    }
    if (readonlyCombined) {
      await userEvent.click(readonlyCombined)
    }

    await expect(card).toHaveTextContent('Event clicks: 1 | Parent clicks: 0')
  }
}`,...F.parameters?.docs?.source}}}})))()}export{M as a,L as c,P as i,S as l,j as n,A as o,N as r,w as s,k as t,C as u};