import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as h,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r,t as g}from"./D1ClockInput-Co6S7BC4.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`clockPeriodAttrs`,type:`ConstrBind<ClockPeriodPropsBasic>`},{name:`disabled`,type:`boolean`},{name:`hourFormat`,type:`string`,option:[`auto`,`12`,`24`]},{name:`label`,type:`string`},{name:`locale`,type:`string`},{name:`max`,type:`string`},{name:`min`,type:`string`},{name:`minuteStep`,type:`NumberOrString`},{name:`mode`,type:`string`,option:[`input`,`button`]},{name:`modelValue`,type:`ClockInputValue`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<ClockInputValue>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<ClockInputValue>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`period`,type:`string`,option:[`am`,`pm`]},{name:`readonly`,type:`boolean`},{name:`showPeriod`,type:`boolean`},{name:`showSeconds`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`textEnterTime`,type:`TextValue`},{name:`textHour`,type:`TextValue`},{name:`textMinute`,type:`TextValue`},{name:`textSecond`,type:`TextValue`},{name:`textSelectTime`,type:`TextValue`},{name:`value`,type:`ClockInputValue`},{name:`view`,type:`string`,option:[`hour`,`minute`,`second`]}],v=[],y=[{name:`enter`,description:`Emitted when Enter is pressed in a field / Генерируется при нажатии Enter в поле`},{name:`input`,description:`Emitted when the user changes a unit / Генерируется при изменении единицы пользователем`,properties:[{name:`event`,type:`ClockInputEventData`},{name:`value`,type:`string | undefined`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]},{name:`update:view`,description:`Emitted when the edited unit changes / Генерируется при смене редактируемой единицы`,properties:[{name:`view`,type:`TimePickerView`}]},{name:`validity`,description:`Emitted when the typed text becomes correct or incorrect / Генерируется, когда набранный текст становится корректным или некорректным`,properties:[{name:`isValid`,type:`boolean`}]}],b={component:`ClockInput`,props:_,slots:v,events:y,defaults:r,wikiDesign:n}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=t({ClockInput:()=>k,ClockInputEvents:()=>F,ClockInputExposedMethods:()=>I,ClockInputHourFormat:()=>j,ClockInputLimits:()=>P,ClockInputMode:()=>N,ClockInputShowSeconds:()=>M,ClockInputTestStates:()=>L,ClockInputVModel:()=>A,__namedExportsOrder:()=>R,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{p(),m(),C(),h(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/ClockInput`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1ClockInput:g},setup:()=>({args:e}),template:`
      <D1ClockInput v-bind="args"/>
    `}),play:async({canvasElement:e})=>{await T(e.querySelector(`.d1-clockInput`)).toBeInTheDocument(),await T(e.querySelectorAll(`[data-view]`).length).toBeGreaterThan(1)}},A={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1ClockInput:g},setup(){return{time:l(`10:15`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ time }}</div>
          <D1ClockInput v-model="time" hour-format="24"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e),l=t.getByRole(`spinbutton`,{name:`Hour`});await D.clear(l),await D.type(l,`18`),await T(t.getByRole(`spinbutton`,{name:`Minute`})).toHaveFocus(),await T(e.querySelector(`.wiki-storybook-card`)).toHaveTextContent(`18:15`)}},j={name:`Формат часов`,render:()=>({components:{D1ClockInput:g},template:`
        
        <div class="wiki-storybook-group">
          <D1ClockInput model-value="15:30" hour-format="12" class="test-twelve"/>
          <D1ClockInput model-value="15:30" hour-format="24" class="test-twenty-four"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e.querySelector(`.test-twelve`));await T(t.getByRole(`spinbutton`,{name:`Hour`})).toHaveValue(`03`);let l=E(e.querySelector(`.test-twenty-four`));await T(l.getByRole(`spinbutton`,{name:`Hour`})).toHaveValue(`15`)}},M={name:`Секунды`,render:()=>({components:{D1ClockInput:g},template:`
        
        <D1ClockInput model-value="08:15:30" hour-format="24" show-seconds/>
      
    `}),play:async({canvasElement:e})=>{let t=E(e);await T(t.getByRole(`spinbutton`,{name:`Second`})).toHaveValue(`30`)}},N={name:`Режим кнопок`,render:()=>({components:{D1ClockInput:g},template:`
        
        <D1ClockInput model-value="10:15" hour-format="24" mode="button"/>
      
    `}),play:async({canvasElement:e})=>{let t=E(e).getByRole(`button`,{name:`Minute: 15`});await D.click(t),await T(t).toHaveAttribute(`aria-pressed`,`true`)}},P={name:`Ограничения`,render:()=>({components:{D1ClockInput:g},template:`
        
        <D1ClockInput model-value="08:00" hour-format="24" min="09:00" max="18:00" minute-step="15"/>
      
    `}),play:async({canvasElement:e})=>{let t=E(e).getByRole(`spinbutton`,{name:`Hour`});await T(t).toHaveAttribute(`aria-invalid`,`true`),await D.clear(t),await D.type(t,`10`),await T(t).toHaveAttribute(`aria-invalid`,`false`)}},F={name:`События`,render:()=>({components:{D1ClockInput:g},setup(){let e=l(`ready`);return{status:e,onValidity:t=>{e.value=`validity:`+t},onEnter:()=>{e.value=`enter`},onView:t=>{e.value=`view:`+t}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ status }}</div>
          <D1ClockInput
            model-value="10:15"
            hour-format="24"
            @validity="onValidity"
            @enter="onEnter"
            @update:view="onView"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e),l=e.querySelector(`.wiki-storybook-card`),h=t.getByRole(`spinbutton`,{name:`Minute`});await D.click(h),await T(l).toHaveTextContent(`view:minute`),await D.clear(h),await T(l).toHaveTextContent(`validity:false`),await D.type(h,`30`),await D.keyboard(`{Enter}`),await T(l).toHaveTextContent(`enter`)}},I={name:`Экспортируемые методы`,render:()=>({components:{D1ClockInput:g},setup(){let e=l(),t=l(`ready`);return{clockInputReference:e,readout:t,focusMinute:()=>{e.value?.focus(`minute`)},readValue:()=>{t.value=String(e.value?.getValue())}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="focusMinute">focus</button>
            <button class="wiki-storybook-button" @click="readValue">getValue</button>
          </div>
          <D1ClockInput ref="clockInputReference" model-value="21:45" hour-format="24"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e);await D.click(t.getByRole(`button`,{name:`getValue`})),await T(e.querySelector(`.wiki-storybook-card`)).toHaveTextContent(`21:45`),await D.click(t.getByRole(`button`,{name:`focus`})),await T(t.getByRole(`spinbutton`,{name:`Minute`})).toHaveFocus()}},L={name:`Тест: Отключённое, только чтение, название и подписи`,render:()=>({components:{D1ClockInput:g},template:`
        
        <div class="wiki-storybook-group">
          <D1ClockInput model-value="10:00" hour-format="24" disabled class="test-disabled"/>
          <D1ClockInput model-value="10:00" hour-format="24" readonly class="test-readonly"/>
          <D1ClockInput hour-format="24" label="Departure" text-hour="Hours" class="test-label"/>
          <D1ClockInput hour-format="24" mode="button" class="test-empty"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e.querySelector(`.test-disabled`));await T(t.getByRole(`spinbutton`,{name:`Hour`})).toBeDisabled();let l=E(e.querySelector(`.test-readonly`));await T(l.getByRole(`spinbutton`,{name:`Hour`})).toHaveAttribute(`readonly`);let h=e.querySelector(`.test-label`);await T(h).toHaveAttribute(`aria-label`,`Departure`),await T(E(h).getByRole(`spinbutton`,{name:`Hours`})).toHaveValue(``);let p=E(e.querySelector(`.test-empty`));await T(p.getByRole(`button`,{name:`Hour: --`})).toBeInTheDocument()}},R=[`ClockInput`,`ClockInputVModel`,`ClockInputHourFormat`,`ClockInputShowSeconds`,`ClockInputMode`,`ClockInputLimits`,`ClockInputEvents`,`ClockInputExposedMethods`,`ClockInputTestStates`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ClockInput },
    setup: () => ({ args }),
    template: \`
      <D1ClockInput v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-clockInput')).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('[data-view]').length).toBeGreaterThan(1)
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1ClockInput },
    setup() {
      const time: Ref<string | undefined> = ref('10:15')

      return { time }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ time }}</div>
          <D1ClockInput v-model="time" hour-format="24"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const hour = canvas.getByRole('spinbutton', { name: 'Hour' })
    await userEvent.clear(hour)
    await userEvent.type(hour, '18')
    await expect(canvas.getByRole('spinbutton', { name: 'Minute' })).toHaveFocus()
    await expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('18:15')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Формат часов',
  render: () => ({
    components: { D1ClockInput },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1ClockInput model-value="15:30" hour-format="12" class="test-twelve"/>
          <D1ClockInput model-value="15:30" hour-format="24" class="test-twenty-four"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const twelve = within(canvasElement.querySelector('.test-twelve') as HTMLElement)
    await expect(twelve.getByRole('spinbutton', { name: 'Hour' })).toHaveValue('03')
    const full = within(canvasElement.querySelector('.test-twenty-four') as HTMLElement)
    await expect(full.getByRole('spinbutton', { name: 'Hour' })).toHaveValue('15')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Секунды',
  render: () => ({
    components: { D1ClockInput },
    template: \`
        
        <D1ClockInput model-value="08:15:30" hour-format="24" show-seconds/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('spinbutton', { name: 'Second' })).toHaveValue('30')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Режим кнопок',
  render: () => ({
    components: { D1ClockInput },
    template: \`
        
        <D1ClockInput model-value="10:15" hour-format="24" mode="button"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const minute = canvas.getByRole('button', { name: 'Minute: 15' })
    await userEvent.click(minute)
    await expect(minute).toHaveAttribute('aria-pressed', 'true')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Ограничения',
  render: () => ({
    components: { D1ClockInput },
    template: \`
        
        <D1ClockInput model-value="08:00" hour-format="24" min="09:00" max="18:00" minute-step="15"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const hour = canvas.getByRole('spinbutton', { name: 'Hour' })
    await expect(hour).toHaveAttribute('aria-invalid', 'true')
    await userEvent.clear(hour)
    await userEvent.type(hour, '10')
    await expect(hour).toHaveAttribute('aria-invalid', 'false')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'События',
  render: () => ({
    components: { D1ClockInput },
    setup() {
      const status: Ref<string> = ref('ready')

      const onValidity = (isValid: boolean): void => {
        status.value = 'validity:' + isValid
      }

      const onEnter = (): void => {
        status.value = 'enter'
      }

      const onView = (view: string): void => {
        status.value = 'view:' + view
      }

      return { status, onValidity, onEnter, onView }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ status }}</div>
          <D1ClockInput
            model-value="10:15"
            hour-format="24"
            @validity="onValidity"
            @enter="onEnter"
            @update:view="onView"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    const minute = canvas.getByRole('spinbutton', { name: 'Minute' })
    await userEvent.click(minute)
    await expect(card).toHaveTextContent('view:minute')
    await userEvent.clear(minute)
    await expect(card).toHaveTextContent('validity:false')
    await userEvent.type(minute, '30')
    await userEvent.keyboard('{Enter}')
    await expect(card).toHaveTextContent('enter')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1ClockInput },
    setup() {
      const clockInputReference: Ref<ClockInputExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const focusMinute = (): void => {
        clockInputReference.value?.focus('minute')
      }

      const readValue = (): void => {
        readout.value = String(clockInputReference.value?.getValue())
      }

      return { clockInputReference, readout, focusMinute, readValue }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="focusMinute">focus</button>
            <button class="wiki-storybook-button" @click="readValue">getValue</button>
          </div>
          <D1ClockInput ref="clockInputReference" model-value="21:45" hour-format="24"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'getValue' }))
    await expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('21:45')
    await userEvent.click(canvas.getByRole('button', { name: 'focus' }))
    await expect(canvas.getByRole('spinbutton', { name: 'Minute' })).toHaveFocus()
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое, только чтение, название и подписи',
  render: () => ({
    components: { D1ClockInput },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1ClockInput model-value="10:00" hour-format="24" disabled class="test-disabled"/>
          <D1ClockInput model-value="10:00" hour-format="24" readonly class="test-readonly"/>
          <D1ClockInput hour-format="24" label="Departure" text-hour="Hours" class="test-label"/>
          <D1ClockInput hour-format="24" mode="button" class="test-empty"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const disabled = within(canvasElement.querySelector('.test-disabled') as HTMLElement)
    await expect(disabled.getByRole('spinbutton', { name: 'Hour' })).toBeDisabled()
    const readonly = within(canvasElement.querySelector('.test-readonly') as HTMLElement)
    await expect(readonly.getByRole('spinbutton', { name: 'Hour' })).toHaveAttribute('readonly')
    const label = canvasElement.querySelector('.test-label') as HTMLElement
    await expect(label).toHaveAttribute('aria-label', 'Departure')
    await expect(within(label).getByRole('spinbutton', { name: 'Hours' })).toHaveValue('')
    const empty = within(canvasElement.querySelector('.test-empty') as HTMLElement)
    await expect(empty.getByRole('button', { name: 'Hour: --' })).toBeInTheDocument()
  }
}`,...L.parameters?.docs?.source}}}})))()}export{P as a,A as c,S as d,C as f,j as i,w as l,F as n,N as o,I as r,M as s,k as t,z as u};