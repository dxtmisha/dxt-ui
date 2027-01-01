import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as u,Vn as h,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t as c}from"./wiki-B-HQl-Q9.js";import{i,n as m,r,t as g}from"./D1ImageZoom-DfopeW9n.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`alt`,type:`string`},{name:`ariaLabel`,type:`string`},{name:`buttonZoomInAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonZoomOutAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonZoomResetAttrs`,type:`ConstrBind<ButtonProps>`},{name:`disabled`,type:`boolean`},{name:`doubleClickZoom`,type:`number`},{name:`iconZoomIn`,type:`IconValue<IconProps>`},{name:`iconZoomOut`,type:`IconValue<IconProps>`},{name:`iconZoomReset`,type:`IconValue<IconProps>`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`maxZoom`,type:`number`},{name:`minZoom`,type:`number`},{name:`modelZoom`,type:`number`},{name:`showControls`,type:`boolean`},{name:`textZoomArea`,type:`TextValue`},{name:`textZoomIn`,type:`TextValue`},{name:`textZoomOut`,type:`TextValue`},{name:`textZoomReset`,type:`TextValue`},{name:`wheel`,type:`boolean`},{name:`zoom`,type:`number`},{name:`zoomStep`,type:`number`}],v=[{name:`controls`,properties:[{name:`props`,type:`(ImageZoomSlotData) | undefined`}]},{name:`default`,properties:[{name:`props`,type:`(ImageZoomSlotData) | undefined`}]}],y=[{name:`update:modelZoom`,properties:[{name:`zoom`,type:`number`}]},{name:`update:zoom`,properties:[{name:`zoom`,type:`number`}]},{name:`zoom`,properties:[{name:`detail`,type:`ImageZoomDetail`}]}],b={component:`ImageZoom`,props:_,slots:v,events:y,defaults:r,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,n)})))()}var w=t({ImageZoom:()=>M,ImageZoomDisabled:()=>I,ImageZoomEventZoom:()=>L,ImageZoomExposeApi:()=>R,ImageZoomGestures:()=>F,ImageZoomLimits:()=>P,ImageZoomSlots:()=>z,ImageZoomTestProps:()=>B,ImageZoomVModel:()=>N,__namedExportsOrder:()=>V,default:()=>j}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{p(),m(),C(),h(),a(),T=`https://picsum.photos/id/10/1600/1000`,{expect:E,within:D,userEvent:O,waitFor:k,fireEvent:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/ImageZoom`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},M={render:e=>({components:{D1ImageZoom:g},setup:()=>({args:e}),template:`
      <D1ImageZoom v-bind="args" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
    `}),play:async({canvasElement:e})=>{await E(e.querySelector(`.d1-imageZoom`)).toBeInTheDocument(),await E(e.querySelector(`.d1-imageZoom__viewport`)).toHaveAttribute(`tabindex`,`0`)}},N={name:`Двусторонняя связь`,render:()=>({components:{D1ImageZoom:g},setup(){let e=u(1);return{image1:T,zoom:e}},template:`
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="zoom = 3">Set 3</button>
          <div class="wiki-storybook-card">Zoom: {{ zoom }}</div>
          <D1ImageZoom v-model:zoom="zoom" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let u=D(e),h=e.querySelector(`.d1-imageZoom`);await t(`The parent sets the scale`,async()=>{await O.click(u.getByRole(`button`,{name:`Set 3`})),await k(()=>E(h?.style.getPropertyValue(`--d1-imageZoom-sys-scale`)).toBe(`3`))}),await t(`A button reports the scale back`,async()=>{await O.click(e.querySelector(`.d1-imageZoom__zoomOut`)),await k(()=>E(u.getByText(`Zoom: 2.5`)).toBeInTheDocument())})}},P={name:`Ограничения и шаг`,render:()=>({components:{D1ImageZoom:g},setup(){return{image1:T}},template:`
        
        <D1ImageZoom :image="image1" alt="Example" :max-zoom="3" :zoom-step="2" :double-click-zoom="3" style="width: 320px; height: 240px;"/>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-imageZoom`),u=e.querySelector(`.d1-imageZoom__zoomIn`);await O.click(u),await k(()=>E(t?.style.getPropertyValue(`--d1-imageZoom-sys-scale`)).toBe(`3`)),await E(u).toHaveAttribute(`aria-disabled`,`true`)}},F={name:`Только жесты`,render:()=>({components:{D1ImageZoom:g},setup(){return{image1:T}},template:`
        
        <D1ImageZoom :image="image1" alt="Example" :show-controls="false" :wheel="false" style="width: 320px; height: 240px;"/>
      
    `}),play:async({canvasElement:e})=>{await E(e.querySelector(`.d1-imageZoom__controls`)).toBeNull();let t=e.querySelector(`.d1-imageZoom__viewport`);await A.wheel(t,{deltaY:-100}),await E(e.querySelector(`.d1-imageZoom--zoomed`)).toBeNull(),await A.keyDown(t,{key:`+`}),await k(()=>E(e.querySelector(`.d1-imageZoom--zoomed`)).toBeInTheDocument())}},I={name:`Отключение`,render:()=>({components:{D1ImageZoom:g},setup(){return{image1:T}},template:`
        
        <D1ImageZoom :image="image1" alt="Example" disabled style="width: 320px; height: 240px;"/>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-imageZoom__viewport`);await E(t).toHaveAttribute(`tabindex`,`-1`),await E(e.querySelector(`.d1-imageZoom__zoomIn`)).toBeDisabled(),await A.keyDown(t,{key:`+`}),await E(e.querySelector(`.d1-imageZoom--zoomed`)).toBeNull()}},L={name:`Событие масштаба`,render:()=>({components:{D1ImageZoom:g},setup(){let e=u(`No event`);return{image1:T,message:e,onZoom:t=>{e.value=t.zoom+` of `+t.maxZoom}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1ImageZoom :image="image1" alt="Example" @zoom="onZoom" style="width: 320px; height: 240px;"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=D(e);await O.click(e.querySelector(`.d1-imageZoom__zoomIn`)),await k(()=>E(t.getByText(`1.5 of 4`)).toBeInTheDocument())}},R={name:`Методы`,render:()=>({components:{D1ImageZoom:g},setup(){let e=u(),t=u(``);return{image1:T,element:e,state:t}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="element?.setZoom(2)">setZoom(2)</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomIn()">zoomIn()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomOut()">zoomOut()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.reset()">reset()</button>
            <button type="button" class="wiki-storybook-button" @click="state = element?.getZoom() + ' ' + element?.isZoomed()">getZoom()</button>
          </div>
          <div class="wiki-storybook-card">{{ state }}</div>
          <D1ImageZoom ref="element" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=D(e),u=async e=>O.click(t.getByRole(`button`,{name:e})),h=async e=>{await u(`getZoom()`),await k(()=>E(t.getByText(e)).toBeInTheDocument())};await u(`setZoom(2)`),await h(`2 true`),await u(`zoomIn()`),await h(`2.5 true`),await u(`zoomOut()`),await h(`2 true`),await u(`reset()`),await h(`1 false`)}},z={name:`Слоты`,render:()=>({components:{D1ImageZoom:g},template:`
        
        <D1ImageZoom style="width: 320px; height: 240px;">
          <template #default="{ zoom }">
            <span>Custom content, scale {{ zoom }}</span>
          </template>
          <template #controls="{ zoomIn, reset }">
            <button type="button" class="wiki-storybook-button" @click="zoomIn">Closer</button>
            <button type="button" class="wiki-storybook-button" @click="reset">Fit</button>
          </template>
        </D1ImageZoom>
      
    `}),play:async({canvasElement:e})=>{let t=D(e);await O.click(t.getByRole(`button`,{name:`Closer`})),await k(()=>E(t.getByText(`Custom content, scale 1.5`)).toBeInTheDocument()),await O.click(t.getByRole(`button`,{name:`Fit`})),await k(()=>E(t.getByText(`Custom content, scale 1`)).toBeInTheDocument())}},B={name:`Тест: Начальный масштаб, минимум, тексты, иконки и атрибуты`,render:()=>({components:{D1ImageZoom:g},setup(){return{image1:T}},template:`
        
        <div class="wiki-storybook-group">
          <D1ImageZoom
            data-testid="texts"
            :image="image1"
            :min-zoom="1"
            :zoom="2"
            text-zoom-area="Area"
            text-zoom-in="Closer"
            text-zoom-out="Farther"
            text-zoom-reset="Fit"
            icon-zoom-in="add"
            icon-zoom-out="remove"
            icon-zoom-reset="close"
            :button-zoom-in-attrs="{ 'data-testid': 'in' }"
            :button-zoom-out-attrs="{ 'data-testid': 'out' }"
            :button-zoom-reset-attrs="{ 'data-testid': 'fit' }"
            :image-attrs="{ 'data-testid': 'picture' }"
            style="width: 320px; height: 240px;"
          />
          <D1ImageZoom data-testid="named" :image="image1" aria-label="Plan of the house" style="width: 320px; height: 240px;"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="texts"]`);await E(t?.style.getPropertyValue(`--d1-imageZoom-sys-scale`)).toBe(`2`),await E(t?.querySelector(`[data-testid="in"]`)).toHaveAttribute(`aria-label`,`Closer`),await E(t?.querySelector(`[data-testid="out"]`)).toHaveAttribute(`aria-label`,`Farther`),await E(t?.querySelector(`[data-testid="fit"]`)).toHaveAttribute(`aria-label`,`Fit`),await E(t?.querySelector(`[data-testid="picture"]`)).toBeInTheDocument(),await E(t?.querySelector(`.d1-imageZoom__viewport`)).toHaveAttribute(`aria-label`,`Area`),await E(e.querySelector(`[data-testid="named"] .d1-imageZoom__viewport`)).toHaveAttribute(`aria-label`,`Plan of the house`)}},V=[`ImageZoom`,`ImageZoomVModel`,`ImageZoomLimits`,`ImageZoomGestures`,`ImageZoomDisabled`,`ImageZoomEventZoom`,`ImageZoomExposeApi`,`ImageZoomSlots`,`ImageZoomTestProps`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ImageZoom },
    setup: () => ({ args }),
    template: \`
      <D1ImageZoom v-bind="args" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-imageZoom')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.d1-imageZoom__viewport')).toHaveAttribute('tabindex', '0')
  }
  // :story-main [!] System label / Системная метка
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя связь',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      const zoom = ref(1)
            return { image1, zoom }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="zoom = 3">Set 3</button>
          <div class="wiki-storybook-card">Zoom: {{ zoom }}</div>
          <D1ImageZoom v-model:zoom="zoom" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const viewport = canvasElement.querySelector<HTMLElement>('.d1-imageZoom')

    await step('The parent sets the scale', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set 3' }))
      await waitFor(() => expect(viewport?.style.getPropertyValue('--d1-imageZoom-sys-scale')).toBe('3'))
    })
    await step('A button reports the scale back', async () => {
      await userEvent.click(canvasElement.querySelector<HTMLElement>('.d1-imageZoom__zoomOut')!)
      await waitFor(() => expect(canvas.getByText('Zoom: 2.5')).toBeInTheDocument())
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Ограничения и шаг',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      return { image1 }
    },
    template: \`
        
        <D1ImageZoom :image="image1" alt="Example" :max-zoom="3" :zoom-step="2" :double-click-zoom="3" style="width: 320px; height: 240px;"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector<HTMLElement>('.d1-imageZoom')
    const zoomIn = canvasElement.querySelector<HTMLElement>('.d1-imageZoom__zoomIn')!

    await userEvent.click(zoomIn)
    await waitFor(() => expect(element?.style.getPropertyValue('--d1-imageZoom-sys-scale')).toBe('3'))
    await expect(zoomIn).toHaveAttribute('aria-disabled', 'true')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Только жесты',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      return { image1 }
    },
    template: \`
        
        <D1ImageZoom :image="image1" alt="Example" :show-controls="false" :wheel="false" style="width: 320px; height: 240px;"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-imageZoom__controls')).toBeNull()
    const viewport = canvasElement.querySelector<HTMLElement>('.d1-imageZoom__viewport')!
    await fireEvent.wheel(viewport, { deltaY: -100 })
    await expect(canvasElement.querySelector('.d1-imageZoom--zoomed')).toBeNull()
    await fireEvent.keyDown(viewport, { key: '+' })
    await waitFor(() => expect(canvasElement.querySelector('.d1-imageZoom--zoomed')).toBeInTheDocument())
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Отключение',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      return { image1 }
    },
    template: \`
        
        <D1ImageZoom :image="image1" alt="Example" disabled style="width: 320px; height: 240px;"/>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector<HTMLElement>('.d1-imageZoom__viewport')!
    await expect(viewport).toHaveAttribute('tabindex', '-1')
    await expect(canvasElement.querySelector('.d1-imageZoom__zoomIn')).toBeDisabled()
    await fireEvent.keyDown(viewport, { key: '+' })
    await expect(canvasElement.querySelector('.d1-imageZoom--zoomed')).toBeNull()
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Событие масштаба',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      const message = ref('No event')
            const onZoom = (detail: ImageZoomDetail) => {
              message.value = detail.zoom + ' of ' + detail.maxZoom
            }
            return { image1, message, onZoom }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1ImageZoom :image="image1" alt="Example" @zoom="onZoom" style="width: 320px; height: 240px;"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvasElement.querySelector<HTMLElement>('.d1-imageZoom__zoomIn')!)
    await waitFor(() => expect(canvas.getByText('1.5 of 4')).toBeInTheDocument())
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Методы',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      const element = ref<ImageZoomExpose>()
            const state = ref('')
            return { image1, element, state }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="element?.setZoom(2)">setZoom(2)</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomIn()">zoomIn()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomOut()">zoomOut()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.reset()">reset()</button>
            <button type="button" class="wiki-storybook-button" @click="state = element?.getZoom() + ' ' + element?.isZoomed()">getZoom()</button>
          </div>
          <div class="wiki-storybook-card">{{ state }}</div>
          <D1ImageZoom ref="element" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const read = async (value: string) => {
      await press('getZoom()')
      await waitFor(() => expect(canvas.getByText(value)).toBeInTheDocument())
    }

    await press('setZoom(2)')
    await read('2 true')
    await press('zoomIn()')
    await read('2.5 true')
    await press('zoomOut()')
    await read('2 true')
    await press('reset()')
    await read('1 false')
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1ImageZoom },
    template: \`
        
        <D1ImageZoom style="width: 320px; height: 240px;">
          <template #default="{ zoom }">
            <span>Custom content, scale {{ zoom }}</span>
          </template>
          <template #controls="{ zoomIn, reset }">
            <button type="button" class="wiki-storybook-button" @click="zoomIn">Closer</button>
            <button type="button" class="wiki-storybook-button" @click="reset">Fit</button>
          </template>
        </D1ImageZoom>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Closer' }))
    await waitFor(() => expect(canvas.getByText('Custom content, scale 1.5')).toBeInTheDocument())
    await userEvent.click(canvas.getByRole('button', { name: 'Fit' }))
    await waitFor(() => expect(canvas.getByText('Custom content, scale 1')).toBeInTheDocument())
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Начальный масштаб, минимум, тексты, иконки и атрибуты',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      return { image1 }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1ImageZoom
            data-testid="texts"
            :image="image1"
            :min-zoom="1"
            :zoom="2"
            text-zoom-area="Area"
            text-zoom-in="Closer"
            text-zoom-out="Farther"
            text-zoom-reset="Fit"
            icon-zoom-in="add"
            icon-zoom-out="remove"
            icon-zoom-reset="close"
            :button-zoom-in-attrs="{ 'data-testid': 'in' }"
            :button-zoom-out-attrs="{ 'data-testid': 'out' }"
            :button-zoom-reset-attrs="{ 'data-testid': 'fit' }"
            :image-attrs="{ 'data-testid': 'picture' }"
            style="width: 320px; height: 240px;"
          />
          <D1ImageZoom data-testid="named" :image="image1" aria-label="Plan of the house" style="width: 320px; height: 240px;"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector<HTMLElement>('[data-testid="texts"]')
    await expect(element?.style.getPropertyValue('--d1-imageZoom-sys-scale')).toBe('2')
    await expect(element?.querySelector('[data-testid="in"]')).toHaveAttribute('aria-label', 'Closer')
    await expect(element?.querySelector('[data-testid="out"]')).toHaveAttribute('aria-label', 'Farther')
    await expect(element?.querySelector('[data-testid="fit"]')).toHaveAttribute('aria-label', 'Fit')
    await expect(element?.querySelector('[data-testid="picture"]')).toBeInTheDocument()
    await expect(element?.querySelector('.d1-imageZoom__viewport')).toHaveAttribute('aria-label', 'Area')
    await expect(canvasElement.querySelector('[data-testid="named"] .d1-imageZoom__viewport')).toHaveAttribute('aria-label', 'Plan of the house')
  }
}`,...B.parameters?.docs?.source}}}})))()}export{R as a,z as c,S as d,C as f,L as i,N as l,M as n,F as o,I as r,P as s,w as t,H as u};