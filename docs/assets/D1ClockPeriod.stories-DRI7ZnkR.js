import{n,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as _,bi as h,yi as p}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as m}from"./wiki-_4Is9OVk.js";import{a,c,i,n as g,r,t as v}from"./D1ClockPeriod-CeyOwkyK.js";var y,b,x,S;function C(){return(C=n((()=>{m(),i(),y=[{name:`disabled`,type:`boolean`},{name:`modelValue`,type:`string`,option:[`am`,`pm`]},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<ClockPeriodType>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<ClockPeriodType>`},{name:`orientation`,type:`string`,option:[`vertical`,`horizontal`]},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`textAm`,type:`TextValue`},{name:`textPm`,type:`TextValue`},{name:`value`,type:`string`,option:[`am`,`pm`]}],b=[],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ClockPeriodType`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ClockPeriodType`}]}],S={component:`ClockPeriod`,props:y,slots:b,events:x,defaults:r,wikiDesign:u}})))()}var w;function T(){return(T=n((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,l,s)})))()}var E=t({ClockPeriod:()=>j,ClockPeriodTestExposeAndEvents:()=>P,ClockPeriodTestStatesAndOrientations:()=>N,ClockPeriodVModel:()=>M,__namedExportsOrder:()=>F,default:()=>A}),D,O,k,A,j,M,N,P,F;function I(){return(I=n((()=>{p(),g(),T(),_(),a(),h(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/ClockPeriod`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:n=>({components:{D1ClockPeriod:v},setup:()=>({args:n}),template:`
      <D1ClockPeriod v-bind="args" />
    `}),play:async({canvasElement:n})=>{let t=n.querySelector(`.d1-clockPeriod`);await D(t).toBeInTheDocument(),await D(t).toHaveAttribute(`role`,`radiogroup`)}},M={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1ClockPeriod:v},setup(){return{period:e(c.am),ClockPeriodType:c}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-period-vmodel-value">Selected period: {{ period }}</span>
            <button class="wiki-storybook-button" @click="period = ClockPeriodType.am">Set AM</button>
            <button class="wiki-storybook-button" @click="period = ClockPeriodType.pm">Set PM</button>
          </div>
          <D1ClockPeriod v-model="period" />
        </div>
      
    `}),play:async({canvasElement:n})=>{let t=O(n);await D(t.getByTestId(`clock-period-vmodel-value`)).toHaveTextContent(`Selected period: am`),await k.click(t.getByText(`Set PM`)),await D(t.getByTestId(`clock-period-vmodel-value`)).toHaveTextContent(`Selected period: pm`),await k.click(t.getByText(`Set AM`)),await D(t.getByTestId(`clock-period-vmodel-value`)).toHaveTextContent(`Selected period: am`)}},N={name:`Тест: Ориентации, пользовательские подписи, disabled и readonly`,render:()=>({components:{D1ClockPeriod:v},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">horizontal</div>
            <D1ClockPeriod orientation="horizontal" value="pm" text-am="Morning" text-pm="Evening" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1ClockPeriod value="am" disabled />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1ClockPeriod value="pm" readonly />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let t=n.querySelectorAll(`.d1-clockPeriod`);await D(t.length).toBe(3),await D(t[0]).toHaveClass(`d1-clockPeriod--orientation--horizontal`),await D(t[0].querySelector(`[data-value="am"]`)).toHaveTextContent(`Morning`),await D(t[0].querySelector(`[data-value="pm"]`)).toHaveTextContent(`Evening`),await D(t[1]).toHaveClass(`d1-clockPeriod--disabled`),await D(t[1]).toHaveAttribute(`aria-disabled`,`true`),await D(t[2]).toHaveClass(`d1-clockPeriod--readonly`),await D(t[2]).toHaveAttribute(`aria-readonly`,`true`)}},P={name:`Тест: События клика, клавиатурная навигация и expose API`,render:()=>({components:{D1ClockPeriod:v},setup(){let n=e(),t=e(c.am),_=e(``);return{periodRef:n,periodValue:t,clickedValue:_,onClickLite:n=>{_.value=String(n.value)},applyEvening:()=>{n.value?.setByHour(20)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-period-test-val">{{ periodValue }}</span>
            <span data-testid="clock-period-test-click">{{ clickedValue }}</span>
            <button class="wiki-storybook-button" @click="applyEvening">Set Hour 20</button>
          </div>
          <D1ClockPeriod
            ref="periodRef"
            v-model="periodValue"
            orientation="horizontal"
            @click-lite="onClickLite"
          />
        </div>
      
    `}),play:async({canvasElement:n})=>{let t=O(n);await k.click(t.getByText(`Set Hour 20`)),await D(t.getByTestId(`clock-period-test-val`)).toHaveTextContent(`pm`);let e=n.querySelector(`[data-value="am"]`);e&&await k.click(e),await D(t.getByTestId(`clock-period-test-val`)).toHaveTextContent(`am`),await D(t.getByTestId(`clock-period-test-click`)).toHaveTextContent(`am`);let _=n.querySelector(`.d1-clockPeriod`);_&&(_.focus(),await k.keyboard(`{ArrowRight}`),await D(t.getByTestId(`clock-period-test-val`)).toHaveTextContent(`pm`),await k.keyboard(`{ArrowLeft}`),await D(t.getByTestId(`clock-period-test-val`)).toHaveTextContent(`am`))}},F=[`ClockPeriod`,`ClockPeriodVModel`,`ClockPeriodTestStatesAndOrientations`,`ClockPeriodTestExposeAndEvents`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ClockPeriod },
    setup: () => ({ args }),
    template: \`
      <D1ClockPeriod v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-clockPeriod')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'radiogroup')
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1ClockPeriod },
    setup() {
      const period = ref<ClockPeriodType>(ClockPeriodType.am)
      return { period, ClockPeriodType }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-period-vmodel-value">Selected period: {{ period }}</span>
            <button class="wiki-storybook-button" @click="period = ClockPeriodType.am">Set AM</button>
            <button class="wiki-storybook-button" @click="period = ClockPeriodType.pm">Set PM</button>
          </div>
          <D1ClockPeriod v-model="period" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('clock-period-vmodel-value')).toHaveTextContent('Selected period: am')
    await userEvent.click(canvas.getByText('Set PM'))
    await expect(canvas.getByTestId('clock-period-vmodel-value')).toHaveTextContent('Selected period: pm')
    await userEvent.click(canvas.getByText('Set AM'))
    await expect(canvas.getByTestId('clock-period-vmodel-value')).toHaveTextContent('Selected period: am')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Ориентации, пользовательские подписи, disabled и readonly',
  render: () => ({
    components: { D1ClockPeriod },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">horizontal</div>
            <D1ClockPeriod orientation="horizontal" value="pm" text-am="Morning" text-pm="Evening" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1ClockPeriod value="am" disabled />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1ClockPeriod value="pm" readonly />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-clockPeriod')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveClass('d1-clockPeriod--orientation--horizontal')
    await expect(items[0].querySelector('[data-value="am"]')).toHaveTextContent('Morning')
    await expect(items[0].querySelector('[data-value="pm"]')).toHaveTextContent('Evening')
    await expect(items[1]).toHaveClass('d1-clockPeriod--disabled')
    await expect(items[1]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[2]).toHaveClass('d1-clockPeriod--readonly')
    await expect(items[2]).toHaveAttribute('aria-readonly', 'true')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События клика, клавиатурная навигация и expose API',
  render: () => ({
    components: { D1ClockPeriod },
    setup() {
      const periodRef = ref<{ get: () => ClockPeriodType | undefined, set: (value?: ClockPeriodType) => void, setByHour: (hour?: number) => void }>()
      const periodValue = ref<ClockPeriodType>(ClockPeriodType.am)
      const clickedValue = ref('')
      const onClickLite = (value: EventClickValue) => {
        clickedValue.value = String(value.value)
      }
      const applyEvening = () => {
        periodRef.value?.setByHour(20)
      }
      return { periodRef, periodValue, clickedValue, onClickLite, applyEvening }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-period-test-val">{{ periodValue }}</span>
            <span data-testid="clock-period-test-click">{{ clickedValue }}</span>
            <button class="wiki-storybook-button" @click="applyEvening">Set Hour 20</button>
          </div>
          <D1ClockPeriod
            ref="periodRef"
            v-model="periodValue"
            orientation="horizontal"
            @click-lite="onClickLite"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('Set Hour 20'))
    await expect(canvas.getByTestId('clock-period-test-val')).toHaveTextContent('pm')
    const amButton = canvasElement.querySelector('[data-value="am"]') as HTMLElement | null
    if (amButton) {
      await userEvent.click(amButton)
    }
    await expect(canvas.getByTestId('clock-period-test-val')).toHaveTextContent('am')
    await expect(canvas.getByTestId('clock-period-test-click')).toHaveTextContent('am')
    const groupElement = canvasElement.querySelector('.d1-clockPeriod') as HTMLElement | null
    if (groupElement) {
      groupElement.focus()
      await userEvent.keyboard('{ArrowRight}')
      await expect(canvas.getByTestId('clock-period-test-val')).toHaveTextContent('pm')
      await userEvent.keyboard('{ArrowLeft}')
      await expect(canvas.getByTestId('clock-period-test-val')).toHaveTextContent('am')
    }
  }
}`,...P.parameters?.docs?.source}}}})))()}export{w as a,I as i,M as n,T as o,E as r,j as t};