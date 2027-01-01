import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as h,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r,t as g}from"./D1TimePicker-D3M3nzpp.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`actionsAttrs`,type:`ConstrBind<ActionsPropsBasic>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonPropsBasic>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonPropsBasic>[]`},{name:`allowInput`,type:`boolean`},{name:`autoConfirm`,type:`boolean`},{name:`barsAttrs`,type:`ConstrBind<BarsPropsBasic>`},{name:`barsBackHide`,type:`boolean`},{name:`barsDescription`,type:`string`},{name:`barsHide`,type:`boolean`},{name:`barsLabel`,type:`string | number`},{name:`barsList`,type:`ConstrBind<ButtonPropsBasic>[]`},{name:`buttonAttrs`,type:`ConstrBind<ButtonPropsBasic>`},{name:`clockDialAttrs`,type:`ConstrBind<ClockDialProps>`},{name:`clockInputAttrs`,type:`ConstrBind<ClockInputProps>`},{name:`clockPeriodAttrs`,type:`ConstrBind<ClockPeriodPropsBasic>`},{name:`disabled`,type:`boolean`},{name:`hourFormat`,type:`string`,option:[`auto`,`12`,`24`]},{name:`iconClock`,type:`IconValue`},{name:`iconEdit`,type:`IconValue`},{name:`inputMode`,type:`boolean`},{name:`label`,type:`string`},{name:`locale`,type:`string`},{name:`max`,type:`string`},{name:`min`,type:`string`},{name:`minuteStep`,type:`NumberOrString`},{name:`modelValue`,type:`string`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<string>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<string>`},{name:`orientation`,type:`string`,option:[`vertical`,`horizontal`]},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`showActions`,type:`boolean`},{name:`showHeader`,type:`boolean`},{name:`showSeconds`,type:`boolean`},{name:`textAm`,type:`TextValue`},{name:`textCancel`,type:`TextValue`},{name:`textClock`,type:`TextValue`},{name:`textEnterTime`,type:`TextValue`},{name:`textHour`,type:`TextValue`},{name:`textMinute`,type:`TextValue`},{name:`textOk`,type:`TextValue`},{name:`textPm`,type:`TextValue`},{name:`textSecond`,type:`TextValue`},{name:`textSelectTime`,type:`TextValue`},{name:`value`,type:`string`}],v=[{name:`footer`,description:`Custom footer replacing default action buttons / Пользовательский подвал вместо кнопок`,properties:[{name:`props`,type:`((props: { confirm: () => void; cancel: () => void; isValid: boolean; }) => any) | undefined`}]},{name:`header`,description:`Custom header content / Пользовательское содержимое заголовка`,properties:[{name:`props`,type:`({ title: string; value: string | undefined; }) | undefined`}]}],y=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`bars`,description:`Click event for bars/ Событие клика для панелей`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`barsBack`,description:`Back button click event for bars/ Событие клика кнопки назад для панелей`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`barsLite`,description:`Simple click event for bars/ Простое событие клика для панелей`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`barsTo`,description:`Route navigation of a bar button/ Переход по маршруту из кнопки панели`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`cancel`,description:`Emitted when the selection is cancelled / Генерируется при отмене выбора`},{name:`change`,description:`Emitted when the time is committed / Генерируется при подтверждении времени`,properties:[{name:`event`,type:`TimePickerEvent`},{name:`value`,type:`string | undefined`}]},{name:`confirm`,description:`Emitted when the selection is confirmed / Генерируется при подтверждении выбора`,properties:[{name:`value`,type:`string | undefined`}]},{name:`input`,description:`Emitted when the draft time changes / Генерируется при изменении черновика`,properties:[{name:`event`,type:`TimePickerEvent`},{name:`value`,type:`string | undefined`}]},{name:`modeChange`,description:`Emitted when mode switches between dial and input / Генерируется при переключении режима`,properties:[{name:`mode`,type:`TimePickerMode`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]},{name:`viewChange`,description:`Emitted when the edited unit changes / Генерируется при смене редактируемой единицы`,properties:[{name:`view`,type:`TimePickerView`}]}],b={component:`TimePicker`,props:_,slots:v,events:y,defaults:r,wikiDesign:n}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=t({TimePicker:()=>k,TimePickerEventConfirm:()=>P,TimePickerExposedMethods:()=>F,TimePickerHourFormat:()=>A,TimePickerInputMode:()=>N,TimePickerLimits:()=>M,TimePickerShowSeconds:()=>j,TimePickerTestAutoConfirm:()=>L,TimePickerTestStates:()=>I,__namedExportsOrder:()=>R,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{p(),m(),C(),h(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/TimePicker`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1TimePicker:g},setup:()=>({args:e}),template:`
      <div style="max-width: 320px;">
      <D1TimePicker v-bind="args" locale="en-US"/>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-timePicker`);await T(t).toBeInTheDocument(),await T(e.querySelectorAll(`[data-view]`).length).toBeGreaterThan(1)}},A={name:`Формат часов`,render:()=>({components:{D1TimePicker:g},template:`
        
        <div class="wiki-storybook-group">
          <D1TimePicker model-value="15:30" hour-format="12" locale="en-US" class="test-twelve"/>
          <D1TimePicker model-value="15:30" hour-format="24" locale="en-US" class="test-twenty-four"/>
        </div>
      
      
    `}),play:async({canvasElement:e})=>{let t=E(e.querySelector(`.test-twelve`));await T(t.getByRole(`button`,{name:`Hour: 03`})).toBeInTheDocument(),await T(t.getByText(`PM`)).toBeInTheDocument();let l=E(e.querySelector(`.test-twenty-four`));await T(l.getByRole(`button`,{name:`Hour: 15`})).toBeInTheDocument(),await T(l.queryByText(`PM`)).not.toBeInTheDocument()}},j={name:`Секунды`,render:()=>({components:{D1TimePicker:g},template:`
        
<div style="max-width: 320px;">
          <D1TimePicker model-value="08:15:30" hour-format="24" show-seconds/>
        </div>
      
      
    `}),play:async({canvasElement:e})=>{let t=E(e);await T(t.getByRole(`button`,{name:`Second: 30`})).toBeInTheDocument()}},M={name:`Ограничения`,render:()=>({components:{D1TimePicker:g},template:`
        
<div style="max-width: 320px;">
          <D1TimePicker model-value="10:00" hour-format="24" min="09:00" max="11:00" minute-step="15"/>
        </div>
      
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[role="slider"] [aria-disabled="true"], [role="slider"] [class*="--disabled"]`);await T(t.length).toBeGreaterThan(0)}},N={name:`Ввод с клавиатуры`,render:()=>({components:{D1TimePicker:g},template:`
        
<div style="max-width: 320px;">
          <D1TimePicker model-value="10:15" hour-format="24" input-mode/>
        </div>
      
      
    `}),play:async({canvasElement:e})=>{let t=E(e),l=t.getByRole(`spinbutton`,{name:`Hour`});await D.clear(l),await D.type(l,`18`),await T(l).toHaveValue(`18`),await T(t.getByRole(`spinbutton`,{name:`Minute`})).toHaveFocus()}},P={name:`События confirm и cancel`,render:()=>({components:{D1TimePicker:g},setup(){let e=l(`10:15`),t=l(`ready`);return{selected:e,status:t,onConfirm:e=>{t.value=`confirm:`+e},onCancel:()=>{t.value=`cancel`}}},template:`
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1TimePicker
            v-model="selected"
            hour-format="24"
            @confirm="onConfirm"
            @cancel="onCancel"
          />
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
      
    `}),play:async({canvasElement:e})=>{let t=E(e),l=e.querySelector(`.wiki-storybook-card`);await D.click(t.getByRole(`button`,{name:`OK`})),await T(l).toHaveTextContent(`confirm:10:15`),await D.click(t.getByRole(`button`,{name:`Cancel`})),await T(l).toHaveTextContent(`cancel`)}},F={name:`Экспортируемые методы`,render:()=>({components:{D1TimePicker:g},setup(){let e=l(),t=l(`ready`);return{timePickerReference:e,readout:t,setTime:()=>{e.value?.setValue(`21:45`)},readTime:()=>{t.value=String(e.value?.getValue())}}},template:`
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="setTime">setValue</button>
            <button class="wiki-storybook-button" @click="readTime">getValue</button>
          </div>
          <D1TimePicker ref="timePickerReference" hour-format="24"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
      
    `}),play:async({canvasElement:e})=>{let t=E(e),l=e.querySelector(`.wiki-storybook-card`);await D.click(t.getByRole(`button`,{name:`setValue`})),await D.click(t.getByRole(`button`,{name:`getValue`})),await T(l).toHaveTextContent(`21:45`)}},I={name:`Тест: Отключённое, только чтение и скрытые части`,render:()=>({components:{D1TimePicker:g},template:`
        
        <div class="wiki-storybook-group">
          <D1TimePicker model-value="10:00" hour-format="24" disabled class="test-disabled"/>
          <D1TimePicker model-value="10:00" hour-format="24" readonly class="test-readonly"/>
          <D1TimePicker
            label="Departure"
            hour-format="24"
            orientation="horizontal"
            :show-actions="false"
            :allow-input="false"
            class="test-bare"
          />
          <D1TimePicker :show-header="false" hour-format="24" class="test-headless"/>
        </div>
      
      
    `}),play:async({canvasElement:e})=>{let t=E(e.querySelector(`.test-disabled`));await T(t.getByRole(`button`,{name:`OK`})).toBeDisabled(),await T(t.getByRole(`button`,{name:`Hour: 10`})).toBeDisabled();let l=E(e.querySelector(`.test-readonly`));await T(l.getByRole(`button`,{name:`OK`})).toBeDisabled();let h=E(e.querySelector(`.test-bare`));await T(h.getByText(`Departure`)).toBeInTheDocument(),await T(h.queryByRole(`button`,{name:`OK`})).not.toBeInTheDocument(),await T(h.queryByRole(`button`,{name:`Enter time`})).not.toBeInTheDocument(),await T(e.querySelector(`.test-headless`)).not.toHaveTextContent(`Select time`)}},L={name:`Тест: autoConfirm после последнего выбора на циферблате`,render:()=>({components:{D1TimePicker:g},setup(){let e=l(`ready`);return{status:e,onConfirm:t=>{e.value=String(t)}}},template:`
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1TimePicker model-value="10:15" hour-format="24" auto-confirm @confirm="onConfirm"/>
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
      
    `}),play:async({canvasElement:e})=>{let t=E(e);await D.click(t.getByRole(`button`,{name:`Minute: 15`})),t.getByRole(`slider`).focus(),await D.keyboard(`{ArrowRight}{Enter}`),await T(e.querySelector(`.wiki-storybook-card`)).toHaveTextContent(`10:16`)}},R=[`TimePicker`,`TimePickerHourFormat`,`TimePickerShowSeconds`,`TimePickerLimits`,`TimePickerInputMode`,`TimePickerEventConfirm`,`TimePickerExposedMethods`,`TimePickerTestStates`,`TimePickerTestAutoConfirm`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TimePicker },
    setup: () => ({ args }),
    template: \`
      <div style="max-width: 320px;">
      <D1TimePicker v-bind="args" locale="en-US"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-timePicker')
    await expect(component).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('[data-view]').length).toBeGreaterThan(1)
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Формат часов',
  render: () => ({
    components: { D1TimePicker },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1TimePicker model-value="15:30" hour-format="12" locale="en-US" class="test-twelve"/>
          <D1TimePicker model-value="15:30" hour-format="24" locale="en-US" class="test-twenty-four"/>
        </div>
      
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement.querySelector('.test-twelve') as HTMLElement)
    await expect(canvas.getByRole('button', { name: 'Hour: 03' })).toBeInTheDocument()
    await expect(canvas.getByText('PM')).toBeInTheDocument()
    const other = within(canvasElement.querySelector('.test-twenty-four') as HTMLElement)
    await expect(other.getByRole('button', { name: 'Hour: 15' })).toBeInTheDocument()
    await expect(other.queryByText('PM')).not.toBeInTheDocument()
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Секунды',
  render: () => ({
    components: { D1TimePicker },
    template: \`
        
<div style="max-width: 320px;">
          <D1TimePicker model-value="08:15:30" hour-format="24" show-seconds/>
        </div>
      
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Second: 30' })).toBeInTheDocument()
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Ограничения',
  render: () => ({
    components: { D1TimePicker },
    template: \`
        
<div style="max-width: 320px;">
          <D1TimePicker model-value="10:00" hour-format="24" min="09:00" max="11:00" minute-step="15"/>
        </div>
      
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const disabled = canvasElement.querySelectorAll('[role="slider"] [aria-disabled="true"], [role="slider"] [class*="--disabled"]')
    await expect(disabled.length).toBeGreaterThan(0)
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Ввод с клавиатуры',
  render: () => ({
    components: { D1TimePicker },
    template: \`
        
<div style="max-width: 320px;">
          <D1TimePicker model-value="10:15" hour-format="24" input-mode/>
        </div>
      
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const hour = canvas.getByRole('spinbutton', { name: 'Hour' })
    await userEvent.clear(hour)
    await userEvent.type(hour, '18')
    await expect(hour).toHaveValue('18')
    await expect(canvas.getByRole('spinbutton', { name: 'Minute' })).toHaveFocus()
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'События confirm и cancel',
  render: () => ({
    components: { D1TimePicker },
    setup() {
      const selected: Ref<string | undefined> = ref('10:15')
      const status: Ref<string> = ref('ready')

      const onConfirm = (value: string | undefined): void => {
        status.value = 'confirm:' + value
      }

      const onCancel = (): void => {
        status.value = 'cancel'
      }

      return { selected, status, onConfirm, onCancel }
    },
    template: \`
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1TimePicker
            v-model="selected"
            hour-format="24"
            @confirm="onConfirm"
            @cancel="onCancel"
          />
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'OK' }))
    await expect(card).toHaveTextContent('confirm:10:15')
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await expect(card).toHaveTextContent('cancel')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1TimePicker },
    setup() {
      const timePickerReference: Ref<TimePickerExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const setTime = (): void => {
        timePickerReference.value?.setValue('21:45')
      }

      const readTime = (): void => {
        readout.value = String(timePickerReference.value?.getValue())
      }

      return { timePickerReference, readout, setTime, readTime }
    },
    template: \`
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="setTime">setValue</button>
            <button class="wiki-storybook-button" @click="readTime">getValue</button>
          </div>
          <D1TimePicker ref="timePickerReference" hour-format="24"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'setValue' }))
    await userEvent.click(canvas.getByRole('button', { name: 'getValue' }))
    await expect(card).toHaveTextContent('21:45')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое, только чтение и скрытые части',
  render: () => ({
    components: { D1TimePicker },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1TimePicker model-value="10:00" hour-format="24" disabled class="test-disabled"/>
          <D1TimePicker model-value="10:00" hour-format="24" readonly class="test-readonly"/>
          <D1TimePicker
            label="Departure"
            hour-format="24"
            orientation="horizontal"
            :show-actions="false"
            :allow-input="false"
            class="test-bare"
          />
          <D1TimePicker :show-header="false" hour-format="24" class="test-headless"/>
        </div>
      
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const disabled = within(canvasElement.querySelector('.test-disabled') as HTMLElement)
    await expect(disabled.getByRole('button', { name: 'OK' })).toBeDisabled()
    await expect(disabled.getByRole('button', { name: 'Hour: 10' })).toBeDisabled()
    const readonly = within(canvasElement.querySelector('.test-readonly') as HTMLElement)
    await expect(readonly.getByRole('button', { name: 'OK' })).toBeDisabled()
    const bare = within(canvasElement.querySelector('.test-bare') as HTMLElement)
    await expect(bare.getByText('Departure')).toBeInTheDocument()
    await expect(bare.queryByRole('button', { name: 'OK' })).not.toBeInTheDocument()
    await expect(bare.queryByRole('button', { name: 'Enter time' })).not.toBeInTheDocument()
    await expect(canvasElement.querySelector('.test-headless')).not.toHaveTextContent('Select time')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: autoConfirm после последнего выбора на циферблате',
  render: () => ({
    components: { D1TimePicker },
    setup() {
      const status: Ref<string> = ref('ready')

      const onConfirm = (value: string | undefined): void => {
        status.value = String(value)
      }

      return { status, onConfirm }
    },
    template: \`
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1TimePicker model-value="10:15" hour-format="24" auto-confirm @confirm="onConfirm"/>
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Minute: 15' }))
    canvas.getByRole('slider').focus()
    await userEvent.keyboard('{ArrowRight}{Enter}')
    await expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('10:16')
  }
}`,...L.parameters?.docs?.source}}}})))()}export{A as a,j as c,C as d,F as i,z as l,k as n,N as o,P as r,M as s,w as t,S as u};