import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{i,n as m,r as h,t as g}from"./D1CalendarBoardViews-I1GhYaF0.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`disabled`,type:`boolean`},{name:`hideSingle`,type:`boolean`},{name:`modelValue`,type:`string`,option:[`day`,`week`,`month`,`year`]},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<CalendarBoardView>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<CalendarBoardView>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`segmentControlAttrs`,type:`ConstrBind<SegmentControlProps>`},{name:`showDay`,type:`boolean`},{name:`showMonth`,type:`boolean`},{name:`showWeek`,type:`boolean`},{name:`showYear`,type:`boolean`},{name:`textCalendar`,type:`TextValue`},{name:`textDay`,type:`TextValue`},{name:`textMonth`,type:`TextValue`},{name:`textWeek`,type:`TextValue`},{name:`textYear`,type:`TextValue`},{name:`value`,type:`string`,option:[`day`,`week`,`month`,`year`]},{name:`views`,type:`readonly CalendarBoardView[]`}],v=[],y=[{name:`change`,description:`Emitted when the active view changes / Генерируется при изменении активного режима`,properties:[{name:`view`,type:`CalendarBoardView`}]},{name:`select`,description:`Emitted when a user selects a view / Генерируется при выборе режима пользователем`,properties:[{name:`view`,type:`CalendarBoardView`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`CalendarBoardView`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`CalendarBoardView`}]}],b={component:`CalendarBoardViews`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=r({CalendarBoardViews:()=>k,CalendarBoardViewsTestInteractionAndExpose:()=>j,CalendarBoardViewsVisibility:()=>A,__namedExportsOrder:()=>M,default:()=>O}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{p(),m(),C(),c(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/CalendarBoardViews`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:n=>({components:{D1CalendarBoardViews:g},setup:()=>({args:n}),template:`
      <D1CalendarBoardViews
      v-bind="args"
      :model-value="args.modelValue || 'month'"
    />
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-calendarBoardViews`);await T(r).toBeInTheDocument(),await T(r).toHaveAttribute(`role`,`group`)}},A={name:`Управление составом видов`,render:()=>({components:{D1CalendarBoardViews:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">All 4 views</div>
            <D1CalendarBoardViews model-value="month"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">showYear = false</div>
            <D1CalendarBoardViews model-value="week" :show-year="false"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">views = ['day', 'month']</div>
            <D1CalendarBoardViews model-value="day" :views="['day', 'month']"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-calendarBoardViews`);await T(r.length).toBe(3),await T(r[0].querySelectorAll(`button`).length).toBe(4),await T(r[1].querySelectorAll(`button`).length).toBe(3),await T(r[2].querySelectorAll(`button`).length).toBe(2)}},j={name:`Тест: События выбора, hideSingle, disabled/readonly и expose API`,render:()=>({components:{D1CalendarBoardViews:g},setup(){let n=e(`month`),r=e(`none`),c=e();return{activeView:n,lastSelected:r,viewsReference:c,onSelect:n=>{r.value=n},switchToDay:()=>{c.value?.setValue(`day`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <D1CalendarBoardViews
              ref="viewsReference"
              v-model="activeView"
              class="test-interactive-views"
              @select="onSelect"
            />
            <button class="wiki-storybook-button" @click="switchToDay">Set Day via Expose</button>
          </div>
          <D1CalendarBoardViews
            class="test-hidden-single"
            model-value="month"
            :views="['month']"
            hide-single
          />
          <D1CalendarBoardViews
            class="test-visible-single"
            model-value="month"
            :views="['month']"
            :hide-single="false"
          />
          <D1CalendarBoardViews
            class="test-disabled-views"
            model-value="week"
            disabled
          />
          <div class="wiki-storybook-card">Active: {{ activeView }} | Selected: {{ lastSelected }}</div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n),e=n.querySelector(`.wiki-storybook-card`),c=n.querySelector(`.test-hidden-single`),p=n.querySelector(`.test-visible-single`),a=n.querySelector(`.test-disabled-views`);await T(c).toBeNull(),await T(p).toBeInTheDocument(),await T(a).toHaveClass(`d1-calendarBoardViews--disabled`);let u=r.getByRole(`button`,{name:`Set Day via Expose`});await D.click(u),await T(e).toHaveTextContent(`Active: day`)}},M=[`CalendarBoardViews`,`CalendarBoardViewsVisibility`,`CalendarBoardViewsTestInteractionAndExpose`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardViews },
    setup: () => ({ args }),
    template: \`
      <D1CalendarBoardViews
      v-bind="args"
      :model-value="args.modelValue || 'month'"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector('.d1-calendarBoardViews')
    await expect(rootElement).toBeInTheDocument()
    await expect(rootElement).toHaveAttribute('role', 'group')
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Управление составом видов',
  render: () => ({
    components: { D1CalendarBoardViews },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">All 4 views</div>
            <D1CalendarBoardViews model-value="month"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">showYear = false</div>
            <D1CalendarBoardViews model-value="week" :show-year="false"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">views = ['day', 'month']</div>
            <D1CalendarBoardViews model-value="day" :views="['day', 'month']"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const groups = canvasElement.querySelectorAll('.d1-calendarBoardViews')
    await expect(groups.length).toBe(3)
    await expect(groups[0].querySelectorAll('button').length).toBe(4)
    await expect(groups[1].querySelectorAll('button').length).toBe(3)
    await expect(groups[2].querySelectorAll('button').length).toBe(2)
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События выбора, hideSingle, disabled/readonly и expose API',
  render: () => ({
    components: { D1CalendarBoardViews },
    setup() {
      const activeView: Ref<CalendarBoardView> = ref('month')
      const lastSelected: Ref<string> = ref('none')
      const viewsReference: Ref<CalendarBoardViewsExpose | undefined> = ref()

      const onSelect = (view: CalendarBoardView): void => {
        lastSelected.value = view
      }

      const switchToDay = (): void => {
        viewsReference.value?.setValue('day')
      }

      return { activeView, lastSelected, viewsReference, onSelect, switchToDay }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <D1CalendarBoardViews
              ref="viewsReference"
              v-model="activeView"
              class="test-interactive-views"
              @select="onSelect"
            />
            <button class="wiki-storybook-button" @click="switchToDay">Set Day via Expose</button>
          </div>
          <D1CalendarBoardViews
            class="test-hidden-single"
            model-value="month"
            :views="['month']"
            hide-single
          />
          <D1CalendarBoardViews
            class="test-visible-single"
            model-value="month"
            :views="['month']"
            :hide-single="false"
          />
          <D1CalendarBoardViews
            class="test-disabled-views"
            model-value="week"
            disabled
          />
          <div class="wiki-storybook-card">Active: {{ activeView }} | Selected: {{ lastSelected }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    const hiddenSingle = canvasElement.querySelector('.test-hidden-single')
    const visibleSingle = canvasElement.querySelector('.test-visible-single')
    const disabledViews = canvasElement.querySelector('.test-disabled-views')

    await expect(hiddenSingle).toBeNull()
    await expect(visibleSingle).toBeInTheDocument()
    await expect(disabledViews).toHaveClass('d1-calendarBoardViews--disabled')

    const exposeButton = canvas.getByRole('button', { name: 'Set Day via Expose' })
    await userEvent.click(exposeButton)
    await expect(card).toHaveTextContent('Active: day')
  }
}`,...j.parameters?.docs?.source}}}})))()}export{S as a,N as i,A as n,C as o,w as r,k as t};