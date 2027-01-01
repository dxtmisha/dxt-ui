import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as h,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r,t as g}from"./D1CropArea-D6epBIqc.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`disabled`,type:`boolean`},{name:`disabledBottom`,type:`boolean`},{name:`disabledLeft`,type:`boolean`},{name:`disabledRight`,type:`boolean`},{name:`disabledTop`,type:`boolean`},{name:`max`,type:`NumberOrString`},{name:`min`,type:`NumberOrString`},{name:`modelValue`,type:`CropAreaCoordinator`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<CropAreaCoordinator>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<CropAreaCoordinator>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`step`,type:`NumberOrString`},{name:`tabindex`,type:`string | number`},{name:`tag`,type:`string`},{name:`value`,type:`CropAreaCoordinator`}],v=[],y=[{name:`resize`,description:`Event emitted during resizing or moving / Событие, вызываемое при изменении размера или перемещении`,properties:[{name:`parameters`,type:`CropAreaEventParameters`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`CropAreaCoordinator`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`CropAreaCoordinator`}]}],b={component:`CropArea`,props:_,slots:v,events:y,defaults:r,wikiDesign:n}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=t({CropArea:()=>A,CropAreaProgrammaticControl:()=>M,CropAreaTestConstraintsKeyboardAndEvents:()=>P,CropAreaTestStatesAndOptions:()=>N,CropAreaVModel:()=>j,__namedExportsOrder:()=>F,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{p(),m(),C(),h(),a(),{expect:T,within:E,userEvent:D,fireEvent:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/CropArea`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1CropArea:g},setup:()=>({args:e}),template:`
      <div
      class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
    >
      <D1CropArea v-bind="args"/>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-cropArea`);await T(t).toBeInTheDocument(),await T(t).not.toHaveAttribute(`aria-disabled`)}},j={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1CropArea:g},setup(){let e=l([15,20,15,20]);return{coordinator:e,setCenter:()=>{e.value=[25,25,25,25]},resetFull:()=>{e.value=[0,0,0,0]}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="crop-coords">Coordinates [top, right, bottom, left]: {{ coordinator }}</span>
            <button type="button" class="wiki-storybook-button" @click="setCenter">Center 50%</button>
            <button type="button" class="wiki-storybook-button" @click="resetFull">Reset</button>
          </div>

          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
          >
            <D1CropArea v-model="coordinator"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let l=E(e),h=e.querySelector(`.d1-cropArea`);await T(h).toBeInTheDocument(),await T(e.querySelector(`[data-testid="crop-coords"]`)).toHaveTextContent(`15`),await t(`Update coordinates to Center 50%`,async()=>{await D.click(l.getByRole(`button`,{name:`Center 50%`})),await T(e.querySelector(`[data-testid="crop-coords"]`)).toHaveTextContent(`25`)}),await t(`Reset coordinates to full area`,async()=>{await D.click(l.getByRole(`button`,{name:`Reset`})),await T(e.querySelector(`[data-testid="crop-coords"]`)).toHaveTextContent(`0`)})}},M={name:`Программное управление (get, set, reset)`,render:()=>({components:{D1CropArea:g},setup(){let e=l(null),t=l(`initial`);return{cropReference:e,reportedValue:t,applyPreset:()=>{e.value?.set([20,15,25,10]),t.value=JSON.stringify(e.value?.get())},resetPreset:()=>{e.value?.reset(),t.value=JSON.stringify(e.value?.get())}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="applyPreset">Set [20, 15, 25, 10]</button>
            <button type="button" class="wiki-storybook-button" @click="resetPreset">Reset Expose</button>
            <span data-testid="crop-expose-output">{{ reportedValue }}</span>
          </div>
          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
          >
            <D1CropArea ref="cropReference" :value="[10, 10, 10, 10]"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let l=E(e);await t(`Call expose().set() and get()`,async()=>{await D.click(l.getByRole(`button`,{name:`Set [20, 15, 25, 10]`})),await T(e.querySelector(`[data-testid="crop-expose-output"]`)).toHaveTextContent(`[20,15,25,10]`)}),await t(`Call expose().reset()`,async()=>{await D.click(l.getByRole(`button`,{name:`Reset Expose`})),await T(e.querySelector(`[data-testid="crop-expose-output"]`)).toHaveTextContent(`[10,10,10,10]`)})}},N={name:`Тест: Отключение, readonly, блокировки сторон, кастомный tag и min`,render:()=>({components:{D1CropArea:g},setup(){return{isReadonly:l(!1)}},template:`
        
        <button type="button" class="wiki-storybook-button" @click="isReadonly = !isReadonly">Toggle readonly</button>
        <div class="wiki-storybook-group">
          <div
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
            data-testid="crop-host-disabled"
          >
            <D1CropArea :value="[15, 15, 15, 15]" disabled/>
          </div>
          <div
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
            data-testid="crop-host-readonly"
          >
            <D1CropArea :value="[15, 15, 15, 15]" readonly/>
          </div>
          <div
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
            data-testid="crop-host-locks"
          >
            <D1CropArea
              :value="[10, 10, 10, 10]"
              :readonly="isReadonly"
              :min="20"
              tag="section"
              disabled-top
              disabled-right
              disabled-bottom
              disabled-left
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let l=e.querySelector(`[data-testid="crop-host-disabled"] .d1-cropArea`),h=e.querySelector(`[data-testid="crop-host-readonly"] .d1-cropArea`),p=e.querySelector(`[data-testid="crop-host-locks"] .d1-cropArea`);await T(l).toBeInTheDocument(),await T(l).toHaveClass(`d1-cropArea--disabled`),await T(l).toHaveAttribute(`aria-disabled`,`true`),T(h).toBeNull(),await T(p).toBeInTheDocument(),T(p?.tagName).toBe(`SECTION`),await T(p).toHaveClass(`d1-cropArea--disabledTop`),await T(p).toHaveClass(`d1-cropArea--disabledRight`),await T(p).toHaveClass(`d1-cropArea--disabledBottom`),await T(p).toHaveClass(`d1-cropArea--disabledLeft`),await T(p).not.toHaveAttribute(`aria-disabled`),await t(`Cancel the active drag on readonly`,async()=>{let t=p?.querySelector(`[data-value="center"]`);await T(t).toBeInTheDocument(),await O.mouseDown(t,{buttons:1}),await T(e.ownerDocument.body).toHaveClass(`d1-cropArea__blockSelection`);let l=E(e).getByRole(`button`,{name:`Toggle readonly`});await O.click(l),await T(p).not.toBeInTheDocument(),await T(e.ownerDocument.body).not.toHaveClass(`d1-cropArea__blockSelection`)})}},P={name:`Тест: Max, step, tabindex, клавиатурная навигация и событие resize`,render:()=>({components:{D1CropArea:g},setup(){let e=l([25,25,25,25]),t=l(`none`);return{keyboardCoordinator:e,lastResizeDirection:t,onResize:e=>{t.value=e.direction}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="crop-keyboard-coords">{{ keyboardCoordinator }}</span>
            <span data-testid="crop-resize-direction">{{ lastResizeDirection }}</span>
          </div>
          <div class="wiki-storybook-group">
            <div
              class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
              data-testid="crop-host-keyboard"
            >
              <D1CropArea
                v-model="keyboardCoordinator"
                :min="20"
                :max="80"
                :step="5"
                :tabindex="0"
                @resize="onResize"
              />
            </div>
            <div
              class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
              data-testid="crop-host-tabindex"
            >
              <D1CropArea :value="[20, 20, 20, 20]" tabindex="-1"/>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="crop-host-keyboard"] .d1-cropArea`),l=e.querySelector(`[data-testid="crop-host-tabindex"] .d1-cropArea`);await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`tabindex`,`0`),await T(l).toHaveAttribute(`tabindex`,`-1`),t?.focus(),await D.keyboard(`{ArrowRight}`),await T(e.querySelector(`[data-testid="crop-keyboard-coords"]`)).toHaveTextContent(`30`),await T(e.querySelector(`[data-testid="crop-resize-direction"]`)).toHaveTextContent(`center`),await D.keyboard(`{Shift>}{ArrowDown}{/Shift}`),await T(e.querySelector(`[data-testid="crop-keyboard-coords"]`)).toHaveTextContent(`20`),await T(e.querySelector(`[data-testid="crop-resize-direction"]`)).toHaveTextContent(`bottom`)}},F=[`CropArea`,`CropAreaVModel`,`CropAreaProgrammaticControl`,`CropAreaTestStatesAndOptions`,`CropAreaTestConstraintsKeyboardAndEvents`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CropArea },
    setup: () => ({ args }),
    template: \`
      <div
      class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
    >
      <D1CropArea v-bind="args"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const cropAreaElement = canvasElement.querySelector<HTMLElement>('.d1-cropArea')
    await expect(cropAreaElement).toBeInTheDocument()
    await expect(cropAreaElement).not.toHaveAttribute('aria-disabled')
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1CropArea },
    setup() {
      const coordinator = ref<CropAreaCoordinator>([15, 20, 15, 20])
      const setCenter = () => {
        coordinator.value = [25, 25, 25, 25]
      }
      const resetFull = () => {
        coordinator.value = [0, 0, 0, 0]
      }
      return {
        coordinator,
        setCenter,
        resetFull
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="crop-coords">Coordinates [top, right, bottom, left]: {{ coordinator }}</span>
            <button type="button" class="wiki-storybook-button" @click="setCenter">Center 50%</button>
            <button type="button" class="wiki-storybook-button" @click="resetFull">Reset</button>
          </div>

          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
          >
            <D1CropArea v-model="coordinator"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const cropElement = canvasElement.querySelector<HTMLElement>('.d1-cropArea')
    await expect(cropElement).toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-testid="crop-coords"]')).toHaveTextContent('15')

    await step('Update coordinates to Center 50%', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Center 50%' }))
      await expect(canvasElement.querySelector('[data-testid="crop-coords"]')).toHaveTextContent('25')
    })

    await step('Reset coordinates to full area', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Reset' }))
      await expect(canvasElement.querySelector('[data-testid="crop-coords"]')).toHaveTextContent('0')
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Программное управление (get, set, reset)',
  render: () => ({
    components: { D1CropArea },
    setup() {
      const cropReference = ref<CropAreaExpose | null>(null)
      const reportedValue = ref<string>('initial')

      const applyPreset = () => {
        cropReference.value?.set([20, 15, 25, 10])
        reportedValue.value = JSON.stringify(cropReference.value?.get())
      }

      const resetPreset = () => {
        cropReference.value?.reset()
        reportedValue.value = JSON.stringify(cropReference.value?.get())
      }

      return {
        cropReference,
        reportedValue,
        applyPreset,
        resetPreset
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="applyPreset">Set [20, 15, 25, 10]</button>
            <button type="button" class="wiki-storybook-button" @click="resetPreset">Reset Expose</button>
            <span data-testid="crop-expose-output">{{ reportedValue }}</span>
          </div>
          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--overflowVisible wiki-storybook-dummy--color--blue"
          >
            <D1CropArea ref="cropReference" :value="[10, 10, 10, 10]"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Call expose().set() and get()', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set [20, 15, 25, 10]' }))
      await expect(canvasElement.querySelector('[data-testid="crop-expose-output"]')).toHaveTextContent('[20,15,25,10]')
    })

    await step('Call expose().reset()', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Reset Expose' }))
      await expect(canvasElement.querySelector('[data-testid="crop-expose-output"]')).toHaveTextContent('[10,10,10,10]')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключение, readonly, блокировки сторон, кастомный tag и min',
  render: () => ({
    components: { D1CropArea },
    setup() {
      const isReadonly = ref(false)
      return { isReadonly }
    },
    template: \`
        
        <button type="button" class="wiki-storybook-button" @click="isReadonly = !isReadonly">Toggle readonly</button>
        <div class="wiki-storybook-group">
          <div
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
            data-testid="crop-host-disabled"
          >
            <D1CropArea :value="[15, 15, 15, 15]" disabled/>
          </div>
          <div
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
            data-testid="crop-host-readonly"
          >
            <D1CropArea :value="[15, 15, 15, 15]" readonly/>
          </div>
          <div
            class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
            data-testid="crop-host-locks"
          >
            <D1CropArea
              :value="[10, 10, 10, 10]"
              :readonly="isReadonly"
              :min="20"
              tag="section"
              disabled-top
              disabled-right
              disabled-bottom
              disabled-left
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const disabledCrop = canvasElement.querySelector<HTMLElement>('[data-testid="crop-host-disabled"] .d1-cropArea')
    const readonlyCrop = canvasElement.querySelector<HTMLElement>('[data-testid="crop-host-readonly"] .d1-cropArea')
    const lockedCrop = canvasElement.querySelector<HTMLElement>('[data-testid="crop-host-locks"] .d1-cropArea')

    await expect(disabledCrop).toBeInTheDocument()
    await expect(disabledCrop).toHaveClass('d1-cropArea--disabled')
    await expect(disabledCrop).toHaveAttribute('aria-disabled', 'true')

    expect(readonlyCrop).toBeNull()

    await expect(lockedCrop).toBeInTheDocument()
    expect(lockedCrop?.tagName).toBe('SECTION')
    await expect(lockedCrop).toHaveClass('d1-cropArea--disabledTop')
    await expect(lockedCrop).toHaveClass('d1-cropArea--disabledRight')
    await expect(lockedCrop).toHaveClass('d1-cropArea--disabledBottom')
    await expect(lockedCrop).toHaveClass('d1-cropArea--disabledLeft')
    await expect(lockedCrop).not.toHaveAttribute('aria-disabled')

    await step('Cancel the active drag on readonly', async () => {
      const center = lockedCrop?.querySelector<HTMLElement>('[data-value="center"]')
      await expect(center).toBeInTheDocument()
      await fireEvent.mouseDown(center!, { buttons: 1 })
      await expect(canvasElement.ownerDocument.body).toHaveClass('d1-cropArea__blockSelection')

      const toggle = within(canvasElement).getByRole('button', { name: 'Toggle readonly' })
      await fireEvent.click(toggle)
      await expect(lockedCrop).not.toBeInTheDocument()
      await expect(canvasElement.ownerDocument.body).not.toHaveClass('d1-cropArea__blockSelection')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Max, step, tabindex, клавиатурная навигация и событие resize',
  render: () => ({
    components: { D1CropArea },
    setup() {
      const keyboardCoordinator = ref<CropAreaCoordinator>([25, 25, 25, 25])
      const lastResizeDirection = ref<string>('none')
      const onResize = (parameters: CropAreaEventParameters) => {
        lastResizeDirection.value = parameters.direction
      }
      return {
        keyboardCoordinator,
        lastResizeDirection,
        onResize
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="crop-keyboard-coords">{{ keyboardCoordinator }}</span>
            <span data-testid="crop-resize-direction">{{ lastResizeDirection }}</span>
          </div>
          <div class="wiki-storybook-group">
            <div
              class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
              data-testid="crop-host-keyboard"
            >
              <D1CropArea
                v-model="keyboardCoordinator"
                :min="20"
                :max="80"
                :step="5"
                :tabindex="0"
                @resize="onResize"
              />
            </div>
            <div
              class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-dummy--color--blue"
              data-testid="crop-host-tabindex"
            >
              <D1CropArea :value="[20, 20, 20, 20]" tabindex="-1"/>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const keyboardCrop = canvasElement.querySelector<HTMLElement>('[data-testid="crop-host-keyboard"] .d1-cropArea')
    const nonTabbableCrop = canvasElement.querySelector<HTMLElement>('[data-testid="crop-host-tabindex"] .d1-cropArea')

    await expect(keyboardCrop).toBeInTheDocument()
    await expect(keyboardCrop).toHaveAttribute('tabindex', '0')
    await expect(nonTabbableCrop).toHaveAttribute('tabindex', '-1')

    keyboardCrop?.focus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvasElement.querySelector('[data-testid="crop-keyboard-coords"]')).toHaveTextContent('30')
    await expect(canvasElement.querySelector('[data-testid="crop-resize-direction"]')).toHaveTextContent('center')

    await userEvent.keyboard('{Shift>}{ArrowDown}{/Shift}')
    await expect(canvasElement.querySelector('[data-testid="crop-keyboard-coords"]')).toHaveTextContent('20')
    await expect(canvasElement.querySelector('[data-testid="crop-resize-direction"]')).toHaveTextContent('bottom')
  }
}`,...P.parameters?.docs?.source}}}})))()}export{I as a,w as i,M as n,S as o,j as r,C as s,A as t};