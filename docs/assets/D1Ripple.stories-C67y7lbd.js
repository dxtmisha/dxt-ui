import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as h,Vn as p,bi as s,yi as a}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{i,n as c,r,t as u}from"./D1Ripple-C_JR29tE.js";import{d,f,l,n as m,o,t as g}from"./wiki-_4Is9OVk.js";var _,v,y,b;function x(){return(x=e((()=>{g(),i(),_=[{name:`disabled`,type:`boolean`}],v=[],y=[],b={component:`Ripple`,props:_,slots:v,events:y,defaults:r,wikiDesign:m}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,n)})))()}var w=t({Ripple:()=>A,RippleTestAnimationLifecycle:()=>N,RippleTestDynamicDisabled:()=>P,RippleTestEventFiltering:()=>M,RippleTestExpose:()=>j,__namedExportsOrder:()=>F,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{a(),c(),C(),p(),s(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/Ripple`,component:u,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1Ripple:u},setup:()=>({args:e}),template:`
      <div
      class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center"
      style="position: relative; overflow: hidden; min-height: 120px; cursor: pointer; user-select: none;"
    >
      <span>Click anywhere inside this card</span>
      <D1Ripple v-bind="args"/>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-ripple`);if(await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`aria-hidden`,`true`),t){let e=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(e,"isPrimary",{value:!0}),Object.defineProperty(e,"offsetX",{value:60}),Object.defineProperty(e,"offsetY",{value:60}),t.dispatchEvent(e),await O(()=>{let e=t.querySelector(`.d1-ripple__item`);T(e).toBeInTheDocument(),T(e?.style.getPropertyValue(`--d1-ripple-sys-x`)).toBe(`60px`),T(e?.style.getPropertyValue(`--d1-ripple-sys-y`)).toBe(`60px`)})}}},j={name:`Тест: Программное управление (Expose API)`,render:()=>({components:{D1Ripple:u},setup(){let e=h(null),t=h(`None`);return{rippleRef:e,lastAction:t,triggerCenter:()=>{e.value?.addCenter(),t.value=`addCenter()`},triggerCoordinates:()=>{e.value?.add({x:30,y:30}),t.value=`add({ x: 30, y: 30 })`},triggerOrigin:()=>{e.value?.add({x:0,y:0}),t.value=`add({ x: 0, y: 0 })`}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let h=E(e),p=h.getByRole(`button`,{name:`Add at Center`}),s=h.getByRole(`button`,{name:`Add at (30, 30)`}),a=h.getByRole(`button`,{name:`Add at (0, 0)`}),n=e.querySelector(`.d1-ripple`);await T(n).toBeInTheDocument(),await t(`Trigger center wave programmatically`,async()=>{await D.click(p),await O(()=>{let e=n?.querySelectorAll(`.d1-ripple__item`);T(e?.length).toBeGreaterThanOrEqual(1)})}),await t(`Trigger coordinate wave programmatically`,async()=>{await D.click(s),await O(()=>{let e=n?.querySelectorAll(`.d1-ripple__item`),t=e?.[e.length-1];T(t?.style.getPropertyValue(`--d1-ripple-sys-x`)).toBe(`30px`),T(t?.style.getPropertyValue(`--d1-ripple-sys-y`)).toBe(`30px`)})}),await t(`Preserve zero coordinates`,async()=>{await D.click(a),await O(()=>{let e=n?.querySelectorAll(`.d1-ripple__item`),t=e?.[e.length-1];T(t?.style.getPropertyValue(`--d1-ripple-sys-x`)).toBe(`0px`),T(t?.style.getPropertyValue(`--d1-ripple-sys-y`)).toBe(`0px`)})})}},M={name:`Тест: Фильтрация кнопок указателя и основного указателя`,render:()=>({components:{D1Ripple:u},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=E(e).getByTestId(`filter-ripple`),h=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:1});Object.defineProperty(h,"isPrimary",{value:!0}),t.dispatchEvent(h),T(t.querySelectorAll(`.d1-ripple__item`).length).toBe(0);let p=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:2});Object.defineProperty(p,"isPrimary",{value:!0}),t.dispatchEvent(p),T(t.querySelectorAll(`.d1-ripple__item`).length).toBe(0);let s=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(s,"isPrimary",{value:!1}),t.dispatchEvent(s),T(t.querySelectorAll(`.d1-ripple__item`).length).toBe(0);let a=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(a,"isPrimary",{value:!0}),t.dispatchEvent(a),T(t.querySelectorAll(`.d1-ripple__item`).length).toBe(1)}},N={name:`Тест: Жизненный цикл анимации и удаление из DOM`,render:()=>({components:{D1Ripple:u},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=E(e).getByTestId(`lifecycle-ripple`),h=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(h,"isPrimary",{value:!0}),Object.defineProperty(h,"offsetX",{value:50}),Object.defineProperty(h,"offsetY",{value:50}),t.dispatchEvent(h);let p=t.querySelector(`.d1-ripple__item`);await T(p).toBeInTheDocument(),p?.onanimationend?.(new Event(`animationend`)),await T(p).toHaveClass(`d1-ripple--end`),p?.ontransitionend?.(new Event(`transitionend`)),await T(t.querySelector(`.d1-ripple__item`)).not.toBeInTheDocument()}},P={name:`Тест: Динамическое переключение disabled`,render:()=>({components:{D1Ripple:u},setup(){let e=h(!1);return{isDisabled:e,toggleDisabled:()=>{e.value=!e.value}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let h=E(e),p=h.getByRole(`button`),s=h.getByTestId(`dynamic-ripple`);await t(`Enabled by default - adds wave on click`,async()=>{let e=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(e,"isPrimary",{value:!0}),s.dispatchEvent(e),T(s.querySelectorAll(`.d1-ripple__item`).length).toBe(1)}),await t(`Disable component - clicks are ignored`,async()=>{await D.click(p);let e=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(e,"isPrimary",{value:!0}),s.dispatchEvent(e),T(s.querySelectorAll(`.d1-ripple__item`).length).toBe(1)}),await t(`Re-enable component - clicks work again`,async()=>{await D.click(p);let e=new MouseEvent(`pointerdown`,{bubbles:!0,cancelable:!0,button:0});Object.defineProperty(e,"isPrimary",{value:!0}),s.dispatchEvent(e),T(s.querySelectorAll(`.d1-ripple__item`).length).toBe(2)})}},F=[`Ripple`,`RippleTestExpose`,`RippleTestEventFiltering`,`RippleTestAnimationLifecycle`,`RippleTestDynamicDisabled`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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