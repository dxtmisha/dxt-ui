import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as c,bi as h,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{n as p,t as m}from"./D1Skeleton-D8JGZ40E.js";import{i,n as g,r as _,t as v}from"./D1Slider-Cg-XPDJo.js";var y,b,x,S;function C(){return(C=e((()=>{t(),i(),y=[{name:`ariaDescribedby`,type:`string`},{name:`ariaInvalid`,type:`boolean`},{name:`ariaLabel`,type:`string`},{name:`ariaLabelledby`,type:`string`},{name:`disabled`,type:`boolean`},{name:`inputAttrs`,type:`ConstrBind<Partial<HTMLInputElement>>`},{name:`isSkeleton`,type:`boolean`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`magnet`,type:`boolean`},{name:`marks`,type:`ListRecord<SliderMarkItem> | number[]`},{name:`max`,type:`NumberOrString`},{name:`min`,type:`NumberOrString`},{name:`minimumDistance`,type:`NumberOrString`},{name:`modelValue`,type:`SliderValueProp`},{name:`multiple`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<SliderValueType>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<SliderValueType>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`showThumbLabel`,type:`boolean`},{name:`size`,type:`string`,option:[`xs`,`sm`,`md`,`lg`]},{name:`step`,type:`NumberOrString`},{name:`textMax`,type:`TextValue`},{name:`textMin`,type:`TextValue`},{name:`value`,type:`SliderValueProp`},{name:`vertical`,type:`boolean`}],b=[{name:`mark`,description:`Slot for mark custom rendering / Слот для пользовательского рендеринга метки`,properties:[{name:`props`,type:`(SliderMarkSlot) | undefined`}]},{name:`maxLabel`,description:`Slot for max thumb label / Слот для метки максимального ползунка`,properties:[{name:`props`,type:`(SliderThumbSlot) | undefined`}]},{name:`minLabel`,description:`Slot for min thumb label / Слот для метки минимального ползунка`,properties:[{name:`props`,type:`(SliderThumbSlot) | undefined`}]}],x=[{name:`change`,description:`Emitted on slider value commit / Срабатывает при подтверждении значения слайдера`,properties:[{name:`detail`,type:`SliderEventDetail`}]},{name:`changeLite`,description:`Emitted on slider value commit (lite version) / Срабатывает при подтверждении значения слайдера (упрощенная версия)`,properties:[{name:`value`,type:`SliderValueType`}]},{name:`input`,description:`Emitted on slider value input / Срабатывает при вводе значения слайдера`,properties:[{name:`detail`,type:`SliderEventDetail`}]},{name:`inputLite`,description:`Emitted on slider value input (lite version) / Срабатывает при вводе значения слайдера (упрощенная версия)`,properties:[{name:`value`,type:`SliderValueType`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`SliderValueType`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`SliderValueType`}]}],S={component:`Slider`,props:y,slots:b,events:x,defaults:_,wikiDesign:u}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,l,s)})))()}var E=r({Slider:()=>j,SliderMarks:()=>P,SliderMultiple:()=>N,SliderOrientation:()=>M,SliderSkeleton:()=>I,SliderTestNumericStrings:()=>L,SliderTestStatesSlotsExpose:()=>R,SliderVModel:()=>F,__namedExportsOrder:()=>z,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{a(),g(),T(),p(),c(),h(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/Slider`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:e=>({components:{D1Slider:v},setup:()=>({args:e}),template:`
      <D1Slider v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-slider`);await D(r).toBeInTheDocument();let n=e.querySelector(`[role="slider"]`);await D(n).toBeInTheDocument()}},M={name:`Ориентация`,render:()=>({components:{D1Slider:v},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Horizontal</div>
            <D1Slider :value="40"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Vertical</div>
            <D1Slider vertical :value="60"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-slider`);await D(r.length).toBe(2),await D(r[1]).toHaveClass(`d1-slider--vertical`);let n=r[1].querySelector(`[role="slider"]`);await D(n).toHaveAttribute(`aria-orientation`,`vertical`)}},N={name:`Выбор диапазона`,render:()=>({components:{D1Slider:v},template:`
        
        <D1Slider multiple :minimumDistance="10"/>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`[role="slider"]`);await D(r.length).toBe(2)}},P={name:`Метки и деления`,render:()=>({components:{D1Slider:v},setup(){return{customMarks:[{value:0,label:`0%`},{value:25,label:`25%`},{value:50,label:`50%`},{value:75,label:`75%`},{value:100,label:`100%`}]}},template:`
        
        <D1Slider :marks="customMarks" magnet :step="5"/>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-slider__mark`);await D(r.length).toBe(5)}},F={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Slider:v},setup(){return{sliderValue:n(40)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="slider-vmodel-value">Current value: <strong>{{ sliderValue }}</strong></span>
          </div>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="sliderValue = 25">Set 25</button>
            <button class="wiki-storybook-button" @click="sliderValue = 75">Set 75</button>
            <button class="wiki-storybook-button wiki-storybook-button-warning" @click="sliderValue = 0">Clear</button>
          </div>
          <D1Slider v-model="sliderValue" :min="0" :max="100"/>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let n=O(e);await D(n.getByTestId(`slider-vmodel-value`)).toHaveTextContent(`40`),await r(`Update v-model to 25, 75 and 0`,async()=>{await k.click(n.getByRole(`button`,{name:`Set 25`})),await D(n.getByTestId(`slider-vmodel-value`)).toHaveTextContent(`25`),await k.click(n.getByRole(`button`,{name:`Set 75`})),await D(n.getByTestId(`slider-vmodel-value`)).toHaveTextContent(`75`),await k.click(n.getByRole(`button`,{name:`Clear`})),await D(n.getByTestId(`slider-vmodel-value`)).toHaveTextContent(`0`)})}},I={name:`Скелетон`,render:()=>({components:{D1Slider:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1Slider isSkeleton/>
            <D1Slider isSkeleton multiple/>
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-slider`);await D(r.length).toBe(2)}},L={name:`Тест: Числовые строки и обновление диапазона`,render:()=>({components:{D1Slider:v},setup(){let e=n(),r=n(),c=n([`20`,`70`]),h=n(``);return{single:e,range:r,bounds:c,snapshot:h,readValues:()=>{h.value=JSON.stringify([e.value?.getValue(),r.value?.getValue()])}}},template:`
        <div class="wiki-storybook-flex-column">
          <D1Slider ref="single" model-value="0" value="40"/>
          <D1Slider ref="range" :value="bounds" multiple/>
          <button class="wiki-storybook-button" @click="bounds = ['30', '50']">Update range</button>
          <button class="wiki-storybook-button" @click="readValues">Read values</button>
          <output data-testid="numeric-values">{{ snapshot }}</output>
        </div>
    `}),play:async({canvasElement:e,step:r})=>{let n=O(e),c=n.getByRole(`button`,{name:`Read values`});await r(`Read numeric values before and after updating string props`,async()=>{await k.click(c),await D(n.getByTestId(`numeric-values`)).toHaveTextContent(`[0,[20,70]]`),await k.click(n.getByRole(`button`,{name:`Update range`})),await k.click(c),await D(n.getByTestId(`numeric-values`)).toHaveTextContent(`[0,[30,50]]`)})}},R={name:`Тест: Состояния, слоты, скрытый input, ARIA и методы expose`,render:()=>({components:{D1Slider:v},setup(){let e=n(null);return{sliderReference:e,controlledValue:n(0),increaseValue:()=>{e.value?.increase()},decreaseValue:()=>{e.value?.decrease()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="increaseValue">Increase</button>
            <button class="wiki-storybook-button" @click="decreaseValue">Decrease</button>
            <span data-testid="slider-controlled-value">{{ controlledValue }}</span>
          </div>
          <D1Slider
            ref="sliderReference"
            v-model="controlledValue"
            name="level"
            required
            :min="-50"
            :max="50"
            :step="10"
            :inputAttrs="{ 'data-testid': 'slider-hidden-input' }"
          />
          <D1Slider :value="40" disabled/>
          <D1Slider :value="60" readonly selected :showThumbLabel="false"/>
          <D1Slider :value="[20, 80]" multiple showThumbLabel>
            <template #minLabel="{ value }"><span>Min {{ value }}</span></template>
            <template #maxLabel="{ value }"><span>Max {{ value }}</span></template>
          </D1Slider>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let n=O(e),c=n.getByTestId(`slider-hidden-input`);await D(c).toHaveAttribute(`value`,`0`),await D(c).toHaveAttribute(`name`,`level`);let h=e.querySelectorAll(`.d1-slider`);await D(h.length).toBe(4),await D(h[1].querySelector(`[role="slider"]`)).toHaveAttribute(`aria-disabled`,`true`),await D(h[2].querySelector(`[role="slider"]`)).toHaveAttribute(`aria-readonly`,`true`),await D(h[3]).toHaveTextContent(`Min 20`),await D(h[3]).toHaveTextContent(`Max 80`),await r(`Increase and decrease via expose methods`,async()=>{await k.click(n.getByRole(`button`,{name:`Increase`})),await D(n.getByTestId(`slider-controlled-value`)).toHaveTextContent(`10`),await k.click(n.getByRole(`button`,{name:`Decrease`})),await D(n.getByTestId(`slider-controlled-value`)).toHaveTextContent(`0`)})}},z=[`Slider`,`SliderOrientation`,`SliderMultiple`,`SliderMarks`,`SliderVModel`,`SliderSkeleton`,`SliderTestNumericStrings`,`SliderTestStatesSlotsExpose`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Slider },
    setup: () => ({ args }),
    template: \`
      <D1Slider v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const slider = canvasElement.querySelector('.d1-slider')
    await expect(slider).toBeInTheDocument()
    const thumb = canvasElement.querySelector('[role="slider"]')
    await expect(thumb).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Ориентация',
  render: () => ({
    components: { D1Slider },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Horizontal</div>
            <D1Slider :value="40"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Vertical</div>
            <D1Slider vertical :value="60"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const sliders = canvasElement.querySelectorAll('.d1-slider')
    await expect(sliders.length).toBe(2)
    await expect(sliders[1]).toHaveClass('d1-slider--vertical')
    const verticalThumb = sliders[1].querySelector('[role="slider"]')
    await expect(verticalThumb).toHaveAttribute('aria-orientation', 'vertical')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Выбор диапазона',
  render: () => ({
    components: { D1Slider },
    template: \`
        
        <D1Slider multiple :minimumDistance="10"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const thumbs = canvasElement.querySelectorAll('[role="slider"]')
    await expect(thumbs.length).toBe(2)
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Метки и деления',
  render: () => ({
    components: { D1Slider },
    setup() {
      return {
        customMarks: [
          { value: 0, label: '0%' },
          { value: 25, label: '25%' },
          { value: 50, label: '50%' },
          { value: 75, label: '75%' },
          { value: 100, label: '100%' }
        ]
      }
    },
    template: \`
        
        <D1Slider :marks="customMarks" magnet :step="5"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const marks = canvasElement.querySelectorAll('.d1-slider__mark')
    await expect(marks.length).toBe(5)
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Slider },
    setup() {
      return {
        sliderValue: ref(40)
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="slider-vmodel-value">Current value: <strong>{{ sliderValue }}</strong></span>
          </div>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="sliderValue = 25">Set 25</button>
            <button class="wiki-storybook-button" @click="sliderValue = 75">Set 75</button>
            <button class="wiki-storybook-button wiki-storybook-button-warning" @click="sliderValue = 0">Clear</button>
          </div>
          <D1Slider v-model="sliderValue" :min="0" :max="100"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('slider-vmodel-value')).toHaveTextContent('40')
    await step('Update v-model to 25, 75 and 0', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set 25' }))
      await expect(canvas.getByTestId('slider-vmodel-value')).toHaveTextContent('25')
      await userEvent.click(canvas.getByRole('button', { name: 'Set 75' }))
      await expect(canvas.getByTestId('slider-vmodel-value')).toHaveTextContent('75')
      await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
      await expect(canvas.getByTestId('slider-vmodel-value')).toHaveTextContent('0')
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1Slider, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1Slider isSkeleton/>
            <D1Slider isSkeleton multiple/>
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const sliders = canvasElement.querySelectorAll('.d1-slider')
    await expect(sliders.length).toBe(2)
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Числовые строки и обновление диапазона',
  render: () => ({
    components: { D1Slider },
    setup() {
      const single = ref<SliderExpose>()
      const range = ref<SliderExpose>()
      const bounds = ref<[string, string]>(['20', '70'])
      const snapshot = ref('')
      const readValues = (): void => {
        snapshot.value = JSON.stringify([single.value?.getValue(), range.value?.getValue()])
      }
      return { single, range, bounds, snapshot, readValues }
    },
    template: \`
        <div class="wiki-storybook-flex-column">
          <D1Slider ref="single" model-value="0" value="40"/>
          <D1Slider ref="range" :value="bounds" multiple/>
          <button class="wiki-storybook-button" @click="bounds = ['30', '50']">Update range</button>
          <button class="wiki-storybook-button" @click="readValues">Read values</button>
          <output data-testid="numeric-values">{{ snapshot }}</output>
        </div>
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const readButton = canvas.getByRole('button', { name: 'Read values' })
    await step('Read numeric values before and after updating string props', async () => {
      await userEvent.click(readButton)
      await expect(canvas.getByTestId('numeric-values')).toHaveTextContent('[0,[20,70]]')
      await userEvent.click(canvas.getByRole('button', { name: 'Update range' }))
      await userEvent.click(readButton)
      await expect(canvas.getByTestId('numeric-values')).toHaveTextContent('[0,[30,50]]')
    })
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, слоты, скрытый input, ARIA и методы expose',
  render: () => ({
    components: { D1Slider },
    setup() {
      const sliderReference = ref<SliderExpose | null>(null)
      const controlledValue = ref<number>(0)
      const increaseValue = () => {
        sliderReference.value?.increase()
      }
      const decreaseValue = () => {
        sliderReference.value?.decrease()
      }
      return { sliderReference, controlledValue, increaseValue, decreaseValue }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="increaseValue">Increase</button>
            <button class="wiki-storybook-button" @click="decreaseValue">Decrease</button>
            <span data-testid="slider-controlled-value">{{ controlledValue }}</span>
          </div>
          <D1Slider
            ref="sliderReference"
            v-model="controlledValue"
            name="level"
            required
            :min="-50"
            :max="50"
            :step="10"
            :inputAttrs="{ 'data-testid': 'slider-hidden-input' }"
          />
          <D1Slider :value="40" disabled/>
          <D1Slider :value="60" readonly selected :showThumbLabel="false"/>
          <D1Slider :value="[20, 80]" multiple showThumbLabel>
            <template #minLabel="{ value }"><span>Min {{ value }}</span></template>
            <template #maxLabel="{ value }"><span>Max {{ value }}</span></template>
          </D1Slider>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const hiddenInput = canvas.getByTestId('slider-hidden-input')
    await expect(hiddenInput).toHaveAttribute('value', '0')
    await expect(hiddenInput).toHaveAttribute('name', 'level')

    const sliders = canvasElement.querySelectorAll('.d1-slider')
    await expect(sliders.length).toBe(4)
    await expect(sliders[1].querySelector('[role="slider"]')).toHaveAttribute('aria-disabled', 'true')
    await expect(sliders[2].querySelector('[role="slider"]')).toHaveAttribute('aria-readonly', 'true')
    await expect(sliders[3]).toHaveTextContent('Min 20')
    await expect(sliders[3]).toHaveTextContent('Max 80')

    await step('Increase and decrease via expose methods', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Increase' }))
      await expect(canvas.getByTestId('slider-controlled-value')).toHaveTextContent('10')
      await userEvent.click(canvas.getByRole('button', { name: 'Decrease' }))
      await expect(canvas.getByTestId('slider-controlled-value')).toHaveTextContent('0')
    })
  }
}`,...R.parameters?.docs?.source}}}})))()}export{M as a,B as c,N as i,w as l,j as n,I as o,P as r,F as s,E as t,T as u};