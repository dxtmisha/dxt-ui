import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{i as s,n as c,r as l,t as u}from"./D1Ripple-In3sUbAI.js";import{d,f,n as p,o as m,s as h,t as g}from"./wiki-DjMatuzr.js";var _,v,y,b;function x(){return(x=e((()=>{g(),s(),_=[{name:`disabled`,type:`boolean`}],v=[],y=[],b={component:`Ripple`,props:_,slots:v,events:y,defaults:l,wikiDesign:p}})))()}var S;function C(){return(C=e((()=>{f(),m(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,h,o)})))()}var w=t({Ripple:()=>A,RippleTestAnimationLifecycle:()=>N,RippleTestDynamicDisabled:()=>P,RippleTestEventFiltering:()=>M,RippleTestExpose:()=>j,__namedExportsOrder:()=>F,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{i(),c(),C(),r(),a(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/Ripple`,component:u,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1Ripple:u},setup:()=>({args:e}),template:`
      <div
      class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center"
      style="position: relative; overflow: hidden; min-height: 120px; cursor: pointer; user-select: none;"
    >
      <span>Click anywhere inside this card</span>
      <D1Ripple v-bind="args"/>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-ripple`);if(await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`aria-hidden`,`true`),t){let e=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(e,"isPrimary",{value:!0}),Object.defineProperty(e,"offsetX",{value:60}),Object.defineProperty(e,"offsetY",{value:60}),t.dispatchEvent(e),await O(()=>{let e=t.querySelector(`.d1-ripple__item`);T(e).toBeInTheDocument(),T(e?.style.getPropertyValue(`--d1-ripple-sys-x`)).toBe(`60px`),T(e?.style.getPropertyValue(`--d1-ripple-sys-y`)).toBe(`60px`)})}}},j={name:`Тест: Программное управление (Expose API)`,render:()=>({components:{D1Ripple:u},setup(){let e=n(null),t=n(`None`);return{rippleRef:e,lastAction:t,triggerCenter:()=>{e.value?.addCenter(),t.value=`addCenter()`},triggerCoordinates:()=>{e.value?.add({x:30,y:30}),t.value=`add({ x: 30, y: 30 })`},triggerOrigin:()=>{e.value?.add({x:0,y:0}),t.value=`add({ x: 0, y: 0 })`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="triggerCenter">Add at Center</button>
            <button class="wiki-storybook-button" @click="triggerCoordinates">Add at (30, 30)</button>
            <button class="wiki-storybook-button" @click="triggerOrigin">Add at (0, 0)</button>
            <span data-testid="expose-status">Action: {{ lastAction }}</span>
          </div>

          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center"
            style="position: relative; overflow: hidden; min-height: 120px; user-select: none;"
          >
            <div class="wiki-storybook-item__label">Exposed Target</div>
            <span>Target container for programmatic waves</span>
            <D1Ripple ref="rippleRef"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e),r=n.getByRole(`button`,{name:`Add at Center`}),i=n.getByRole(`button`,{name:`Add at (30, 30)`}),a=n.getByRole(`button`,{name:`Add at (0, 0)`}),o=e.querySelector(`.d1-ripple`);await T(o).toBeInTheDocument(),await t(`Trigger center wave programmatically`,async()=>{await D.click(r),await O(()=>{let e=o?.querySelectorAll(`.d1-ripple__item`);T(e?.length).toBeGreaterThanOrEqual(1)})}),await t(`Trigger coordinate wave programmatically`,async()=>{await D.click(i),await O(()=>{let e=o?.querySelectorAll(`.d1-ripple__item`),t=e?.[e.length-1];T(t?.style.getPropertyValue(`--d1-ripple-sys-x`)).toBe(`30px`),T(t?.style.getPropertyValue(`--d1-ripple-sys-y`)).toBe(`30px`)})}),await t(`Preserve zero coordinates`,async()=>{await D.click(a),await O(()=>{let e=o?.querySelectorAll(`.d1-ripple__item`),t=e?.[e.length-1];T(t?.style.getPropertyValue(`--d1-ripple-sys-x`)).toBe(`0px`),T(t?.style.getPropertyValue(`--d1-ripple-sys-y`)).toBe(`0px`)})})}},M={name:`Тест: Фильтрация кнопок указателя и основного указателя`,render:()=>({components:{D1Ripple:u},template:`
        
        <div class="wiki-storybook-group">
          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center"
            style="position: relative; overflow: hidden; min-height: 120px; user-select: none;"
          >
            <div class="wiki-storybook-item__label">Pointer Filter Test</div>
            <span>Testing button and isPrimary filters</span>
            <D1Ripple data-testid="filter-ripple"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e).getByTestId(`filter-ripple`),n=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:1});Object.defineProperty(n,"isPrimary",{value:!0}),t.dispatchEvent(n),T(t.querySelectorAll(`.d1-ripple__item`).length).toBe(0);let r=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:2});Object.defineProperty(r,"isPrimary",{value:!0}),t.dispatchEvent(r),T(t.querySelectorAll(`.d1-ripple__item`).length).toBe(0);let i=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(i,"isPrimary",{value:!1}),t.dispatchEvent(i),T(t.querySelectorAll(`.d1-ripple__item`).length).toBe(0);let a=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(a,"isPrimary",{value:!0}),t.dispatchEvent(a),T(t.querySelectorAll(`.d1-ripple__item`).length).toBe(1)}},N={name:`Тест: Жизненный цикл анимации и удаление из DOM`,render:()=>({components:{D1Ripple:u},template:`
        
        <div class="wiki-storybook-group">
          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center"
            style="position: relative; overflow: hidden; min-height: 120px; user-select: none;"
          >
            <div class="wiki-storybook-item__label">Lifecycle Test</div>
            <span>Testing animationend and transitionend</span>
            <D1Ripple data-testid="lifecycle-ripple"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e).getByTestId(`lifecycle-ripple`),n=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(n,"isPrimary",{value:!0}),Object.defineProperty(n,"offsetX",{value:50}),Object.defineProperty(n,"offsetY",{value:50}),t.dispatchEvent(n);let r=t.querySelector(`.d1-ripple__item`);await T(r).toBeInTheDocument(),r?.onanimationend?.(new Event(`animationend`)),await T(r).toHaveClass(`d1-ripple--end`),r?.ontransitionend?.(new Event(`transitionend`)),await T(t.querySelector(`.d1-ripple__item`)).not.toBeInTheDocument()}},P={name:`Тест: Динамическое переключение disabled`,render:()=>({components:{D1Ripple:u},setup(){let e=n(!1);return{isDisabled:e,toggleDisabled:()=>{e.value=!e.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="toggleDisabled">
              {{ isDisabled ? 'Enable' : 'Disable' }}
            </button>
            <span data-testid="disabled-status">Disabled: {{ isDisabled }}</span>
          </div>

          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center"
            style="position: relative; overflow: hidden; min-height: 120px; user-select: none;"
          >
            <div class="wiki-storybook-item__label">Dynamic Disabled Test</div>
            <D1Ripple data-testid="dynamic-ripple" :disabled="isDisabled"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e),r=n.getByRole(`button`),i=n.getByTestId(`dynamic-ripple`);await t(`Enabled by default - adds wave on click`,async()=>{let e=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(e,"isPrimary",{value:!0}),i.dispatchEvent(e),T(i.querySelectorAll(`.d1-ripple__item`).length).toBe(1)}),await t(`Disable component - clicks are ignored`,async()=>{await D.click(r);let e=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(e,"isPrimary",{value:!0}),i.dispatchEvent(e),T(i.querySelectorAll(`.d1-ripple__item`).length).toBe(1)}),await t(`Re-enable component - clicks work again`,async()=>{await D.click(r);let e=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(e,"isPrimary",{value:!0}),i.dispatchEvent(e),T(i.querySelectorAll(`.d1-ripple__item`).length).toBe(2)})}},F=[`Ripple`,`RippleTestExpose`,`RippleTestEventFiltering`,`RippleTestAnimationLifecycle`,`RippleTestDynamicDisabled`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Ripple },
    setup: () => ({ args }),
    template: \`
      <div
      class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center"
      style="position: relative; overflow: hidden; min-height: 120px; cursor: pointer; user-select: none;"
    >
      <span>Click anywhere inside this card</span>
      <D1Ripple v-bind="args"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const ripple = canvasElement.querySelector<HTMLElement>('.d1-ripple')
    await expect(ripple).toBeInTheDocument()
    await expect(ripple).toHaveAttribute('aria-hidden', 'true')

    if (ripple) {
      const event = new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 0 })
      Object.defineProperty(event, 'isPrimary', { value: true })
      Object.defineProperty(event, 'offsetX', { value: 60 })
      Object.defineProperty(event, 'offsetY', { value: 60 })
      ripple.dispatchEvent(event)

      await waitFor(() => {
        const wave = ripple.querySelector<HTMLElement>('.d1-ripple__item')
        expect(wave).toBeInTheDocument()
        expect(wave?.style.getPropertyValue('--d1-ripple-sys-x')).toBe('60px')
        expect(wave?.style.getPropertyValue('--d1-ripple-sys-y')).toBe('60px')
      })
    }
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Программное управление (Expose API)',
  render: () => ({
    components: { D1Ripple },
    setup() {
      const rippleRef = ref<{ add: (coordinator?: { x: number, y: number }) => void, addCenter: () => void } | null>(null)
      const lastAction = ref('None')

      const triggerCenter = () => {
        rippleRef.value?.addCenter()
        lastAction.value = 'addCenter()'
      }

      const triggerCoordinates = () => {
        rippleRef.value?.add({ x: 30, y: 30 })
        lastAction.value = 'add({ x: 30, y: 30 })'
      }

      const triggerOrigin = () => {
        rippleRef.value?.add({ x: 0, y: 0 })
        lastAction.value = 'add({ x: 0, y: 0 })'
      }

      return {
        rippleRef,
        lastAction,
        triggerCenter,
        triggerCoordinates,
        triggerOrigin
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="triggerCenter">Add at Center</button>
            <button class="wiki-storybook-button" @click="triggerCoordinates">Add at (30, 30)</button>
            <button class="wiki-storybook-button" @click="triggerOrigin">Add at (0, 0)</button>
            <span data-testid="expose-status">Action: {{ lastAction }}</span>
          </div>

          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center"
            style="position: relative; overflow: hidden; min-height: 120px; user-select: none;"
          >
            <div class="wiki-storybook-item__label">Exposed Target</div>
            <span>Target container for programmatic waves</span>
            <D1Ripple ref="rippleRef"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const addCenterButton = canvas.getByRole('button', { name: 'Add at Center' })
    const addCoordinatesButton = canvas.getByRole('button', { name: 'Add at (30, 30)' })
    const addOriginButton = canvas.getByRole('button', { name: 'Add at (0, 0)' })
    const ripple = canvasElement.querySelector<HTMLElement>('.d1-ripple')

    await expect(ripple).toBeInTheDocument()

    await step('Trigger center wave programmatically', async () => {
      await userEvent.click(addCenterButton)
      await waitFor(() => {
        const waves = ripple?.querySelectorAll('.d1-ripple__item')
        expect(waves?.length).toBeGreaterThanOrEqual(1)
      })
    })

    await step('Trigger coordinate wave programmatically', async () => {
      await userEvent.click(addCoordinatesButton)
      await waitFor(() => {
        const waves = ripple?.querySelectorAll<HTMLElement>('.d1-ripple__item')
        const lastWave = waves?.[waves.length - 1]
        expect(lastWave?.style.getPropertyValue('--d1-ripple-sys-x')).toBe('30px')
        expect(lastWave?.style.getPropertyValue('--d1-ripple-sys-y')).toBe('30px')
      })
    })

    await step('Preserve zero coordinates', async () => {
      await userEvent.click(addOriginButton)
      await waitFor(() => {
        const waves = ripple?.querySelectorAll<HTMLElement>('.d1-ripple__item')
        const lastWave = waves?.[waves.length - 1]
        expect(lastWave?.style.getPropertyValue('--d1-ripple-sys-x')).toBe('0px')
        expect(lastWave?.style.getPropertyValue('--d1-ripple-sys-y')).toBe('0px')
      })
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Фильтрация кнопок указателя и основного указателя',
  render: () => ({
    components: { D1Ripple },
    template: \`
        
        <div class="wiki-storybook-group">
          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center"
            style="position: relative; overflow: hidden; min-height: 120px; user-select: none;"
          >
            <div class="wiki-storybook-item__label">Pointer Filter Test</div>
            <span>Testing button and isPrimary filters</span>
            <D1Ripple data-testid="filter-ripple"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const ripple = canvas.getByTestId('filter-ripple')

    const middleClick = new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 1 })
    Object.defineProperty(middleClick, 'isPrimary', { value: true })
    ripple.dispatchEvent(middleClick)
    expect(ripple.querySelectorAll('.d1-ripple__item').length).toBe(0)

    const rightClick = new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 2 })
    Object.defineProperty(rightClick, 'isPrimary', { value: true })
    ripple.dispatchEvent(rightClick)
    expect(ripple.querySelectorAll('.d1-ripple__item').length).toBe(0)

    const nonPrimaryClick = new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 0 })
    Object.defineProperty(nonPrimaryClick, 'isPrimary', { value: false })
    ripple.dispatchEvent(nonPrimaryClick)
    expect(ripple.querySelectorAll('.d1-ripple__item').length).toBe(0)

    const validClick = new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 0 })
    Object.defineProperty(validClick, 'isPrimary', { value: true })
    ripple.dispatchEvent(validClick)
    expect(ripple.querySelectorAll('.d1-ripple__item').length).toBe(1)
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Жизненный цикл анимации и удаление из DOM',
  render: () => ({
    components: { D1Ripple },
    template: \`
        
        <div class="wiki-storybook-group">
          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center"
            style="position: relative; overflow: hidden; min-height: 120px; user-select: none;"
          >
            <div class="wiki-storybook-item__label">Lifecycle Test</div>
            <span>Testing animationend and transitionend</span>
            <D1Ripple data-testid="lifecycle-ripple"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const ripple = canvas.getByTestId('lifecycle-ripple')

    const clickEvent = new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 0 })
    Object.defineProperty(clickEvent, 'isPrimary', { value: true })
    Object.defineProperty(clickEvent, 'offsetX', { value: 50 })
    Object.defineProperty(clickEvent, 'offsetY', { value: 50 })
    ripple.dispatchEvent(clickEvent)

    const wave = ripple.querySelector<HTMLElement>('.d1-ripple__item')
    await expect(wave).toBeInTheDocument()

    wave?.onanimationend?.(new Event('animationend') as unknown as AnimationEvent)
    await expect(wave).toHaveClass('d1-ripple--end')

    wave?.ontransitionend?.(new Event('transitionend') as unknown as TransitionEvent)
    await expect(ripple.querySelector('.d1-ripple__item')).not.toBeInTheDocument()
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Динамическое переключение disabled',
  render: () => ({
    components: { D1Ripple },
    setup() {
      const isDisabled = ref(false)
      const toggleDisabled = () => {
        isDisabled.value = !isDisabled.value
      }

      return {
        isDisabled,
        toggleDisabled
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="toggleDisabled">
              {{ isDisabled ? 'Enable' : 'Disable' }}
            </button>
            <span data-testid="disabled-status">Disabled: {{ isDisabled }}</span>
          </div>

          <div
            class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center"
            style="position: relative; overflow: hidden; min-height: 120px; user-select: none;"
          >
            <div class="wiki-storybook-item__label">Dynamic Disabled Test</div>
            <D1Ripple data-testid="dynamic-ripple" :disabled="isDisabled"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const toggleButton = canvas.getByRole('button')
    const ripple = canvas.getByTestId('dynamic-ripple')

    await step('Enabled by default - adds wave on click', async () => {
      const event1 = new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 0 })
      Object.defineProperty(event1, 'isPrimary', { value: true })
      ripple.dispatchEvent(event1)
      expect(ripple.querySelectorAll('.d1-ripple__item').length).toBe(1)
    })

    await step('Disable component - clicks are ignored', async () => {
      await userEvent.click(toggleButton)
      const event2 = new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 0 })
      Object.defineProperty(event2, 'isPrimary', { value: true })
      ripple.dispatchEvent(event2)
      expect(ripple.querySelectorAll('.d1-ripple__item').length).toBe(1)
    })

    await step('Re-enable component - clicks work again', async () => {
      await userEvent.click(toggleButton)
      const event3 = new MouseEvent('pointerdown', { bubbles: true, cancelable: true, button: 0 })
      Object.defineProperty(event3, 'isPrimary', { value: true })
      ripple.dispatchEvent(event3)
      expect(ripple.querySelectorAll('.d1-ripple__item').length).toBe(2)
    })
  }
}`,...P.parameters?.docs?.source}}}})))()}export{C as a,S as i,A as n,I as r,w as t};