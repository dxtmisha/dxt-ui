import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as s,Vn as h,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as c}from"./wiki-_4Is9OVk.js";import{i,n as m,r,t as g}from"./D1MotionFade-BazzXBZr.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`animationSize`,type:`boolean`},{name:`inDom`,type:`boolean`},{name:`inDomSlide`,type:`string[]`},{name:`modelSelected`,type:`MotionFadeSelectedValue`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<MotionFadeSelectedValue>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<MotionFadeSelectedValue>`},{name:`selected`,type:`MotionFadeSelectedValue`}],v=[],y=[{name:`end`,description:`Event triggered at the end of animation / Событие завершения анимации`,properties:[{name:`selected`,type:`MotionFadeSelectedValue`}]},{name:`start`,description:`Event triggered at the start of animation / Событие начала анимации`,properties:[{name:`selected`,type:`MotionFadeSelectedValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`MotionFadeSelectedValue`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`MotionFadeSelectedValue`}]}],b={component:`MotionFade`,props:_,slots:v,events:y,defaults:r,wikiDesign:u}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,n)})))()}var w=t({MotionFade:()=>A,MotionFadeAnimationSize:()=>j,MotionFadeEvents:()=>N,MotionFadeExpose:()=>P,MotionFadeSlots:()=>F,MotionFadeTestDom:()=>I,MotionFadeVModel:()=>M,__namedExportsOrder:()=>L,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{a(),m(),C(),h(),p(),{expect:T,userEvent:E,waitFor:D,fireEvent:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/MotionFade`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1MotionFade:g},setup:()=>({args:e}),template:`
      <D1MotionFade v-bind="args">
      <template #slide1>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
      </template>
      <template #slide2>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.</p>
        </div>
      </template>
    </D1MotionFade>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionFade`);await T(t).toBeInTheDocument(),await T(t?.querySelector(`.d1-motionFade__slide--active`)).toBeInTheDocument()}},j={name:`Плавное изменение размера`,render:()=>({components:{D1MotionFade:g},setup(){return{selected:s(`short`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-size-short" @click="selected = 'short'">short</button>
            <button class="wiki-storybook-button test-size-long" @click="selected = 'long'">long</button>
          </div>

          <D1MotionFade :selected="selected" animation-size>
            <template #short>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Short content
              </div>
            </template>
            <template #long>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Long content.<br>Second line.<br>Third line.<br>Fourth line.<br>Fifth line.
              </div>
            </template>
          </D1MotionFade>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            Neighboring element
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionFade`);await T(t).toHaveClass(`d1-motionFade--size`),await E.click(e.querySelector(`.test-size-long`)),await D(async()=>{await T(t?.querySelector(`[data-key="long"]`)).toHaveClass(`d1-motionFade__slide--active`)})}},M={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1MotionFade:g},setup(){return{selected:s(`slide1`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span class="test-model-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button test-model-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-model-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-model-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>

          <D1MotionFade v-model:selected="selected">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionFade`),s=e.querySelector(`.test-model-value`);await T(s).toHaveTextContent(`Current value: slide1`),await T(t?.querySelector(`[data-key="slide1"]`)).toHaveClass(`d1-motionFade__slide--active`),await E.click(e.querySelector(`.test-model-slide2`)),await D(async()=>{await T(s).toHaveTextContent(`Current value: slide2`),await T(t?.querySelector(`[data-key="slide2"]`)).toHaveClass(`d1-motionFade__slide--active`)})}},N={name:`События перехода`,render:()=>({components:{D1MotionFade:g},setup(){let e=s(`slide1`),t=s([]);return{selected:e,eventHistory:t,onStart:e=>{t.value.push(`start:`+String(e))},onEnd:e=>{t.value.push(`end:`+String(e))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button test-events-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-events-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-events-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-events-log">
            {{ eventHistory.join(' | ') || 'No events yet' }}
          </div>

          <D1MotionFade :selected="selected" @start="onStart" @end="onEnd">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionFade`),s=e.querySelector(`.test-events-log`);await E.click(e.querySelector(`.test-events-slide2`)),await D(async()=>{await T(s).toHaveTextContent(`start:slide2`)}),navigator.userAgent.includes(`jsdom`)&&await O.animationEnd(t.querySelector(`.d1-motionFade__slide--active`)),await D(async()=>{await T(s).toHaveTextContent(`end:slide2`)},{timeout:2500})}},P={name:`Программное управление (expose)`,render:()=>({components:{D1MotionFade:g},setup(){let e=s(),t=s(`slide1`);return{motionFadeReference:e,currentSlide:t,onUpdateSelected:e=>{t.value=e}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-expose-next" @click="motionFadeReference?.next()">next</button>
            <button class="wiki-storybook-button test-expose-back" @click="motionFadeReference?.back()">back</button>
            <button class="wiki-storybook-button test-expose-to" @click="motionFadeReference?.to('slide2')">to('slide2')</button>
          </div>
          <div class="test-expose-current">Active: {{ currentSlide }}</div>

          <D1MotionFade ref="motionFadeReference" selected="slide1" @update:selected="onUpdateSelected">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-expose-current`);await E.click(e.querySelector(`.test-expose-back`)),await D(async()=>{await T(t).toHaveTextContent(`Active: slide3`)}),await E.click(e.querySelector(`.test-expose-next`)),await D(async()=>{await T(t).toHaveTextContent(`Active: slide1`)}),await E.click(e.querySelector(`.test-expose-to`)),await D(async()=>{await T(t).toHaveTextContent(`Active: slide2`)})}},F={name:`Динамические слоты слайдов`,render:()=>({components:{D1MotionFade:g},setup(){return{selected:s(`overview`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-slot-overview" @click="selected = 'overview'">Overview</button>
            <button class="wiki-storybook-button test-slot-details" @click="selected = 'details'">Details</button>
          </div>

          <D1MotionFade :selected="selected">
            <template #overview>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-overview">
                Overview slot content
              </div>
            </template>
            <template #details>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-details">
                Details slot content
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    `}),play:async({canvasElement:e})=>{await T(e.querySelector(`.test-slot-content-overview`)).toBeInTheDocument(),await T(e.querySelector(`.test-slot-content-details`)).toBeNull(),await E.click(e.querySelector(`.test-slot-details`)),await D(async()=>{await T(e.querySelector(`.test-slot-content-details`)).toHaveTextContent(`Details slot content`)})}},I={name:`Тест: Удержание в DOM и уходящий слайд`,render:()=>({components:{D1MotionFade:g},setup(){return{selected:s(`slide1`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-dom-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-dom-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-dom-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>

          <div class="test-dom-lazy">
            <D1MotionFade :selected="selected">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
            </D1MotionFade>
          </div>
          <div class="test-dom-all">
            <D1MotionFade :selected="selected" in-dom>
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
            </D1MotionFade>
          </div>
          <div class="test-dom-list">
            <D1MotionFade :selected="selected" :in-dom-slide="['slide3']">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
            </D1MotionFade>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-dom-lazy`),s=e.querySelector(`.test-dom-all`),h=e.querySelector(`.test-dom-list`);await T(t?.querySelectorAll(`[data-key]`).length).toBe(1),await T(s?.querySelectorAll(`[data-key]`).length).toBe(3),await T(h?.querySelectorAll(`[data-key]`).length).toBe(2),await E.click(e.querySelector(`.test-dom-slide2`)),await D(async()=>{let e=t?.querySelector(`[data-key="slide1"]`);await T(e).toHaveClass(`d1-motionFade__slide--previous`),await T(e).toHaveAttribute(`aria-hidden`,`true`),await T(e).toHaveAttribute(`inert`)})}},L=[`MotionFade`,`MotionFadeAnimationSize`,`MotionFadeVModel`,`MotionFadeEvents`,`MotionFadeExpose`,`MotionFadeSlots`,`MotionFadeTestDom`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MotionFade },
    setup: () => ({ args }),
    template: \`
      <D1MotionFade v-bind="args">
      <template #slide1>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
      </template>
      <template #slide2>
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <p>Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.</p>
        </div>
      </template>
    </D1MotionFade>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFade')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-motionFade__slide--active')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Плавное изменение размера',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const selected: Ref<MotionFadeSelectedValue> = ref('short')

      return {
        selected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-size-short" @click="selected = 'short'">short</button>
            <button class="wiki-storybook-button test-size-long" @click="selected = 'long'">long</button>
          </div>

          <D1MotionFade :selected="selected" animation-size>
            <template #short>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Short content
              </div>
            </template>
            <template #long>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Long content.<br>Second line.<br>Third line.<br>Fourth line.<br>Fifth line.
              </div>
            </template>
          </D1MotionFade>

          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            Neighboring element
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFade')

    await expect(component).toHaveClass('d1-motionFade--size')

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-size-long')!)
    await waitFor(async () => {
      await expect(component?.querySelector('[data-key="long"]')).toHaveClass('d1-motionFade__slide--active')
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const selected: Ref<MotionFadeSelectedValue> = ref('slide1')

      return {
        selected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span class="test-model-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button test-model-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-model-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-model-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>

          <D1MotionFade v-model:selected="selected">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFade')
    const value = canvasElement.querySelector<HTMLElement>('.test-model-value')

    await expect(value).toHaveTextContent('Current value: slide1')
    await expect(component?.querySelector('[data-key="slide1"]')).toHaveClass('d1-motionFade__slide--active')

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-model-slide2')!)
    await waitFor(async () => {
      await expect(value).toHaveTextContent('Current value: slide2')
      await expect(component?.querySelector('[data-key="slide2"]')).toHaveClass('d1-motionFade__slide--active')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'События перехода',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const selected: Ref<MotionFadeSelectedValue> = ref('slide1')
      const eventHistory: Ref<string[]> = ref([])

      const onStart = (value: MotionFadeSelectedValue): void => {
        eventHistory.value.push('start:' + String(value))
      }

      const onEnd = (value: MotionFadeSelectedValue): void => {
        eventHistory.value.push('end:' + String(value))
      }

      return {
        selected,
        eventHistory,
        onStart,
        onEnd
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button test-events-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-events-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-events-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-events-log">
            {{ eventHistory.join(' | ') || 'No events yet' }}
          </div>

          <D1MotionFade :selected="selected" @start="onStart" @end="onEnd">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFade')
    const eventLog = canvasElement.querySelector<HTMLElement>('.test-events-log')

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-events-slide2')!)
    await waitFor(async () => {
      await expect(eventLog).toHaveTextContent('start:slide2')
    })

    // jsdom does not run CSS animations, so the end of the animation is reported manually
    if (navigator.userAgent.includes('jsdom')) {
      await fireEvent.animationEnd(component!.querySelector('.d1-motionFade__slide--active')!)
    }

    await waitFor(async () => {
      await expect(eventLog).toHaveTextContent('end:slide2')
    }, { timeout: 2500 })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Программное управление (expose)',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const motionFadeReference: Ref<MotionFadeExposeType | undefined> = ref()
      const currentSlide: Ref<MotionFadeSelectedValue> = ref('slide1')

      const onUpdateSelected = (value: MotionFadeSelectedValue): void => {
        currentSlide.value = value
      }

      return {
        motionFadeReference,
        currentSlide,
        onUpdateSelected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-expose-next" @click="motionFadeReference?.next()">next</button>
            <button class="wiki-storybook-button test-expose-back" @click="motionFadeReference?.back()">back</button>
            <button class="wiki-storybook-button test-expose-to" @click="motionFadeReference?.to('slide2')">to('slide2')</button>
          </div>
          <div class="test-expose-current">Active: {{ currentSlide }}</div>

          <D1MotionFade ref="motionFadeReference" selected="slide1" @update:selected="onUpdateSelected">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const current = canvasElement.querySelector<HTMLElement>('.test-expose-current')

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-back')!)
    await waitFor(async () => {
      await expect(current).toHaveTextContent('Active: slide3')
    })

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-next')!)
    await waitFor(async () => {
      await expect(current).toHaveTextContent('Active: slide1')
    })

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-expose-to')!)
    await waitFor(async () => {
      await expect(current).toHaveTextContent('Active: slide2')
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Динамические слоты слайдов',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const selected: Ref<MotionFadeSelectedValue> = ref('overview')

      return {
        selected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-slot-overview" @click="selected = 'overview'">Overview</button>
            <button class="wiki-storybook-button test-slot-details" @click="selected = 'details'">Details</button>
          </div>

          <D1MotionFade :selected="selected">
            <template #overview>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-overview">
                Overview slot content
              </div>
            </template>
            <template #details>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding test-slot-content-details">
                Details slot content
              </div>
            </template>
          </D1MotionFade>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.test-slot-content-overview')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.test-slot-content-details')).toBeNull()

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-slot-details')!)
    await waitFor(async () => {
      await expect(canvasElement.querySelector('.test-slot-content-details')).toHaveTextContent('Details slot content')
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Удержание в DOM и уходящий слайд',
  render: () => ({
    components: { D1MotionFade },
    setup() {
      const selected: Ref<MotionFadeSelectedValue> = ref('slide1')

      return {
        selected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-dom-slide1" @click="selected = 'slide1'">Slide 1</button>
            <button class="wiki-storybook-button test-dom-slide2" @click="selected = 'slide2'">Slide 2</button>
            <button class="wiki-storybook-button test-dom-slide3" @click="selected = 'slide3'">Slide 3</button>
          </div>

          <div class="test-dom-lazy">
            <D1MotionFade :selected="selected">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
            </D1MotionFade>
          </div>
          <div class="test-dom-all">
            <D1MotionFade :selected="selected" in-dom>
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
            </D1MotionFade>
          </div>
          <div class="test-dom-list">
            <D1MotionFade :selected="selected" :in-dom-slide="['slide3']">
            <template #slide1>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 1
              </div>
            </template>
            <template #slide2>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 2
              </div>
            </template>
            <template #slide3>
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                Slide 3
              </div>
            </template>
            </D1MotionFade>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const lazy = canvasElement.querySelector<HTMLElement>('.test-dom-lazy')
    const all = canvasElement.querySelector<HTMLElement>('.test-dom-all')
    const list = canvasElement.querySelector<HTMLElement>('.test-dom-list')

    await expect(lazy?.querySelectorAll('[data-key]').length).toBe(1)
    await expect(all?.querySelectorAll('[data-key]').length).toBe(3)
    await expect(list?.querySelectorAll('[data-key]').length).toBe(2)

    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('.test-dom-slide2')!)
    await waitFor(async () => {
      const outgoing = lazy?.querySelector('[data-key="slide1"]')

      await expect(outgoing).toHaveClass('d1-motionFade__slide--previous')
      await expect(outgoing).toHaveAttribute('aria-hidden', 'true')
      await expect(outgoing).toHaveAttribute('inert')
    })
  }
}`,...I.parameters?.docs?.source}}}})))()}export{P as a,R as c,N as i,S as l,A as n,F as o,j as r,M as s,w as t,C as u};