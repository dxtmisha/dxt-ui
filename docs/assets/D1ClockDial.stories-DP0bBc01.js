import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as h,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r,t as g}from"./D1ClockDial-BuLwLyKd.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`clock`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`disabledValues`,type:`ClockDialDisabledValues`},{name:`hour`,type:`number`},{name:`max`,type:`NumberOrString`},{name:`min`,type:`NumberOrString`},{name:`minute`,type:`number`},{name:`modelValue`,type:`number`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<number>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`second`,type:`number`},{name:`showTime`,type:`boolean`},{name:`step`,type:`NumberOrString`},{name:`type`,type:`string`,option:[`12`,`24`,`minute`,`second`]},{name:`value`,type:`number`}],v=[{name:`default`,description:`Default center dial slot / Слот по умолчанию для центрального циферблата`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`item`,description:`Custom clock item slot / Слот для пользовательского элемента часов`,properties:[{name:`props`,type:`(ClockDialMarkSlot) | undefined`}]}],y=[{name:`change`,description:`Change event triggered on interaction end / Событие изменения, вызываемое при завершении взаимодействия`,properties:[{name:`event`,type:`ClockDialEventItem`},{name:`value`,type:`number`}]},{name:`changeLite`,description:`Change event lite version / Упрощенная версия события изменения`,properties:[{name:`value`,type:`number`}]},{name:`input`,description:`Input event triggered on selection change / Событие ввода, вызываемое при изменении выбора`,properties:[{name:`event`,type:`ClockDialEventItem`},{name:`value`,type:`number`}]},{name:`inputLite`,description:`Input event lite version / Упрощенная версия события ввода`,properties:[{name:`value`,type:`number`}]},{name:`pick`,description:`Selection completed by pointer release, mark click, Enter or Space / Выбор завершён отпусканием указателя, кликом по метке, Enter или Space`,properties:[{name:`event`,type:`ClockDialEventItem`},{name:`value`,type:`number`}]},{name:`pickLite`,description:`Pick event lite version / Упрощенная версия события pick`,properties:[{name:`value`,type:`number`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]}],b={component:`ClockDial`,props:_,slots:v,events:y,defaults:r,wikiDesign:n}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=t({ClockDial:()=>A,ClockDialClock:()=>N,ClockDialDisabledValues:()=>P,ClockDialEventPick:()=>F,ClockDialTestSlotsAndEvents:()=>L,ClockDialTestStates:()=>I,ClockDialType:()=>j,ClockDialVModel:()=>M,__namedExportsOrder:()=>R,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{p(),m(),C(),h(),a(),{expect:T,within:E,userEvent:D,fireEvent:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/ClockDial`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1ClockDial:g},setup:()=>({args:e}),template:`
      <D1ClockDial v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-clockDial`);await T(t).toBeInTheDocument()}},j={name:`Типы циферблата и ограничения`,render:()=>({components:{D1ClockDial:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">12-Hour</div>
            <D1ClockDial type="12" :value="10" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">24-Hour (min: 9, max: 18)</div>
            <D1ClockDial
              type="24"
              :value="16"
              :min="9"
              :max="18"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Minute (step: 5)</div>
            <D1ClockDial
              type="minute"
              :value="45"
              :step="5"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Second</div>
            <D1ClockDial type="second" :value="30" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-clockDial`);await T(t.length).toBe(4),await T(t[0]).toHaveClass(`d1-clockDial--type--12`),await T(t[1]).toHaveClass(`d1-clockDial--type--24`),await T(t[1]).toHaveClass(`d1-clockDial--section`),await T(t[2]).toHaveClass(`d1-clockDial--type--minute`),await T(t[3]).toHaveClass(`d1-clockDial--type--second`)}},M={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1ClockDial:g},setup(){return{hour:l(9)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-dial-vmodel-value">Selected hour: {{ hour }}</span>
            <button class="wiki-storybook-button" @click="hour = 12">Set 12</button>
            <button class="wiki-storybook-button" @click="hour = 6">Set 6</button>
          </div>
          <D1ClockDial
            v-model="hour"
            type="12"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let l=E(e);await t(`Verify initial value and update via buttons`,async()=>{await T(l.getByTestId(`clock-dial-vmodel-value`)).toHaveTextContent(`Selected hour: 9`),await D.click(l.getByText(`Set 12`)),await T(l.getByTestId(`clock-dial-vmodel-value`)).toHaveTextContent(`Selected hour: 12`),await D.click(l.getByText(`Set 6`)),await T(l.getByTestId(`clock-dial-vmodel-value`)).toHaveTextContent(`Selected hour: 6`)})}},N={name:`Режим часов со стрелками`,render:()=>({components:{D1ClockDial:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">10:15:30</div>
            <D1ClockDial
              clock
              type="12"
              :hour="10"
              :minute="15"
              :second="30"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">showTime</div>
            <D1ClockDial
              clock
              show-time
              type="12"
              :hour="10"
              :minute="15"
              :second="30"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-clockDial`);await T(t.length).toBe(2),await T(t[0].querySelector(`.d1-clockDial__arrowHour`)).toBeInTheDocument(),await T(t[0].querySelector(`.d1-clockDial__arrowMinute`)).toBeInTheDocument(),await T(t[0].querySelector(`.d1-clockDial__arrowSecond`)).toBeInTheDocument(),await T(t[1].querySelector(`.d1-clockDial__dial`)).toHaveTextContent(`10:15:30`)}},P={name:`Недоступные значения`,render:()=>({components:{D1ClockDial:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <D1ClockDial type="24" :value="10" :disabled-values="[0, 1, 2, 3, 4, 5]"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[aria-disabled="true"], [class*="--disabled"]`);await T(t.length).toBeGreaterThan(0)}},F={name:`Событие pick`,render:()=>({components:{D1ClockDial:g},setup(){let e=l(10),t=l(`ready`);return{selected:e,status:t,onPick:(e,l)=>{t.value=`pick:`+l}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1ClockDial v-model="selected" type="24" @pick="onPick"/>
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{E(e).getByRole(`slider`).focus(),await D.keyboard(`{ArrowRight}`),await T(e.querySelector(`.wiki-storybook-card`)).toHaveTextContent(`ready`),await D.keyboard(`{Enter}`),await T(e.querySelector(`.wiki-storybook-card`)).toHaveTextContent(`pick:11`)}},I={name:`Тест: Отключённое, только для чтения и ограничения диапазона`,render:()=>({components:{D1ClockDial:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1ClockDial type="12" :value="6" disabled />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1ClockDial type="12" :value="9" readonly />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">min 3 max 9 step 2</div>
            <D1ClockDial type="12" :value="5" :min="3" :max="9" :step="2" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-clockDial`);await T(t.length).toBe(3),await T(t[0]).toHaveClass(`d1-clockDial--disabled`),await T(t[0]).toHaveAttribute(`aria-disabled`,`true`),await T(t[1]).toHaveClass(`d1-clockDial--readonly`),await T(t[1]).toHaveAttribute(`aria-readonly`,`true`);let l=t[2].querySelector(`[data-value="1"]`);await T(l).toHaveClass(`d1-clockDial__value--disabled`)}},L={name:`Тест: Слоты, события и expose API`,render:()=>({components:{D1ClockDial:g},setup(){let e=l(),t=l(``);return{dialRef:e,lastEvent:t,currentValue:l(3),onChange:(e,l)=>{t.value=`change:`+l},setZero:()=>{e.value?.setValue(0)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-dial-test-event">{{ lastEvent }}</span>
            <span data-testid="clock-dial-test-value">{{ currentValue }}</span>
            <button class="wiki-storybook-button" @click="setZero">Set Zero</button>
          </div>
          <D1ClockDial
            ref="dialRef"
            v-model="currentValue"
            type="24"
            @change="onChange"
          >
            <template #default>CENTER</template>
            <template #item="{ item }">{{ item.value }}h</template>
          </D1ClockDial>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e),l=e.querySelector(`.d1-clockDial`);await T(l?.querySelector(`.d1-clockDial__dial`)).toHaveTextContent(`CENTER`),await T(l?.querySelector(`[data-value="3"]`)).toHaveTextContent(`3h`),await D.click(t.getByText(`Set Zero`)),await T(t.getByTestId(`clock-dial-test-value`)).toHaveTextContent(`0`);let h=l?.querySelector(`[data-value="9"]`);h&&await O.click(h),await T(t.getByTestId(`clock-dial-test-event`)).toHaveTextContent(`change:9`)}},R=[`ClockDial`,`ClockDialType`,`ClockDialVModel`,`ClockDialClock`,`ClockDialDisabledValues`,`ClockDialEventPick`,`ClockDialTestStates`,`ClockDialTestSlotsAndEvents`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ClockDial },
    setup: () => ({ args }),
    template: \`
      <D1ClockDial v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-clockDial')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Типы циферблата и ограничения',
  render: () => ({
    components: { D1ClockDial },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">12-Hour</div>
            <D1ClockDial type="12" :value="10" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">24-Hour (min: 9, max: 18)</div>
            <D1ClockDial
              type="24"
              :value="16"
              :min="9"
              :max="18"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Minute (step: 5)</div>
            <D1ClockDial
              type="minute"
              :value="45"
              :step="5"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Second</div>
            <D1ClockDial type="second" :value="30" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-clockDial')
    await expect(items.length).toBe(4)
    await expect(items[0]).toHaveClass('d1-clockDial--type--12')
    await expect(items[1]).toHaveClass('d1-clockDial--type--24')
    await expect(items[1]).toHaveClass('d1-clockDial--section')
    await expect(items[2]).toHaveClass('d1-clockDial--type--minute')
    await expect(items[3]).toHaveClass('d1-clockDial--type--second')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1ClockDial },
    setup() {
      const hour = ref(9)
      return { hour }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-dial-vmodel-value">Selected hour: {{ hour }}</span>
            <button class="wiki-storybook-button" @click="hour = 12">Set 12</button>
            <button class="wiki-storybook-button" @click="hour = 6">Set 6</button>
          </div>
          <D1ClockDial
            v-model="hour"
            type="12"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Verify initial value and update via buttons', async () => {
      await expect(canvas.getByTestId('clock-dial-vmodel-value')).toHaveTextContent('Selected hour: 9')
      await userEvent.click(canvas.getByText('Set 12'))
      await expect(canvas.getByTestId('clock-dial-vmodel-value')).toHaveTextContent('Selected hour: 12')
      await userEvent.click(canvas.getByText('Set 6'))
      await expect(canvas.getByTestId('clock-dial-vmodel-value')).toHaveTextContent('Selected hour: 6')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Режим часов со стрелками',
  render: () => ({
    components: { D1ClockDial },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">10:15:30</div>
            <D1ClockDial
              clock
              type="12"
              :hour="10"
              :minute="15"
              :second="30"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">showTime</div>
            <D1ClockDial
              clock
              show-time
              type="12"
              :hour="10"
              :minute="15"
              :second="30"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-clockDial')
    await expect(items.length).toBe(2)
    await expect(items[0].querySelector('.d1-clockDial__arrowHour')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-clockDial__arrowMinute')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-clockDial__arrowSecond')).toBeInTheDocument()
    await expect(items[1].querySelector('.d1-clockDial__dial')).toHaveTextContent('10:15:30')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Недоступные значения',
  render: () => ({
    components: { D1ClockDial },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <D1ClockDial type="24" :value="10" :disabled-values="[0, 1, 2, 3, 4, 5]"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const disabled = canvasElement.querySelectorAll('[aria-disabled="true"], [class*="--disabled"]')
    await expect(disabled.length).toBeGreaterThan(0)
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Событие pick',
  render: () => ({
    components: { D1ClockDial },
    setup() {
      const selected = ref(10)
      const status = ref('ready')

      const onPick = (_event: ClockDialEventItem, value: number): void => {
        status.value = 'pick:' + value
      }

      return { selected, status, onPick }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1ClockDial v-model="selected" type="24" @pick="onPick"/>
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    canvas.getByRole('slider').focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('ready')
    await userEvent.keyboard('{Enter}')
    await expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('pick:11')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое, только для чтения и ограничения диапазона',
  render: () => ({
    components: { D1ClockDial },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1ClockDial type="12" :value="6" disabled />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1ClockDial type="12" :value="9" readonly />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">min 3 max 9 step 2</div>
            <D1ClockDial type="12" :value="5" :min="3" :max="9" :step="2" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-clockDial')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveClass('d1-clockDial--disabled')
    await expect(items[0]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[1]).toHaveClass('d1-clockDial--readonly')
    await expect(items[1]).toHaveAttribute('aria-readonly', 'true')
    const disabledMark = items[2].querySelector('[data-value="1"]')
    await expect(disabledMark).toHaveClass('d1-clockDial__value--disabled')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слоты, события и expose API',
  render: () => ({
    components: { D1ClockDial },
    setup() {
      const dialRef = ref<{ getValue: () => number | undefined, setValue: (value?: number) => void }>()
      const lastEvent = ref('')
      const currentValue = ref(3)
      const onChange = (_event: ClockDialEventItem, value: number) => {
        lastEvent.value = 'change:' + value
      }
      const setZero = () => {
        dialRef.value?.setValue(0)
      }
      return { dialRef, lastEvent, currentValue, onChange, setZero }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="clock-dial-test-event">{{ lastEvent }}</span>
            <span data-testid="clock-dial-test-value">{{ currentValue }}</span>
            <button class="wiki-storybook-button" @click="setZero">Set Zero</button>
          </div>
          <D1ClockDial
            ref="dialRef"
            v-model="currentValue"
            type="24"
            @change="onChange"
          >
            <template #default>CENTER</template>
            <template #item="{ item }">{{ item.value }}h</template>
          </D1ClockDial>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dial = canvasElement.querySelector('.d1-clockDial')
    await expect(dial?.querySelector('.d1-clockDial__dial')).toHaveTextContent('CENTER')
    await expect(dial?.querySelector('[data-value="3"]')).toHaveTextContent('3h')
    await userEvent.click(canvas.getByText('Set Zero'))
    await expect(canvas.getByTestId('clock-dial-test-value')).toHaveTextContent('0')
    const markNine = dial?.querySelector('[data-value="9"]') as HTMLElement | null
    if (markNine) {
      await fireEvent.click(markNine)
    }
    await expect(canvas.getByTestId('clock-dial-test-event')).toHaveTextContent('change:9')
  }
}`,...L.parameters?.docs?.source}}}})))()}export{j as a,z as c,F as i,S as l,N as n,M as o,P as r,w as s,A as t,C as u};