import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{i,n as m,r as h,t as g}from"./D1MapControlZoom-B_0BjBUH.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`direction`,type:`string`,option:[`vertical`,`horizontal`]},{name:`disabled`,type:`boolean`},{name:`iconZoomIn`,type:`IconValue`},{name:`iconZoomOut`,type:`IconValue`},{name:`maxZoom`,type:`number`},{name:`minZoom`,type:`number`},{name:`showLevel`,type:`boolean`},{name:`step`,type:`number`},{name:`textMapControls`,type:`TextValue`},{name:`textZoomIn`,type:`TextValue`},{name:`textZoomOut`,type:`TextValue`},{name:`zoom`,type:`number`}],v=[{name:`level`,description:`Custom zoom level indicator content / Пользовательское содержимое индикатора масштаба`,properties:[{name:`props`,type:`({ zoom: number; }) | undefined`}]},{name:`zoomIn`,description:`Custom zoom-in button content / Пользовательское содержимое кнопки увеличения`,properties:[{name:`props`,type:`({ zoom: number; disabled: boolean; }) | undefined`}]},{name:`zoomOut`,description:`Custom zoom-out button content / Пользовательское содержимое кнопки уменьшения`,properties:[{name:`props`,type:`({ zoom: number; disabled: boolean; }) | undefined`}]}],y=[{name:`zoomIn`,description:`Emitted when zoom-in button is clicked / Событие нажатия кнопки увеличения масштаба`,properties:[{name:`zoom`,type:`number`}]},{name:`zoomOut`,description:`Emitted when zoom-out button is clicked / Событие нажатия кнопки уменьшения масштаба`,properties:[{name:`zoom`,type:`number`}]}],b={component:`MapControlZoom`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=r({MapControlZoom:()=>k,MapControlZoomDirectionAndLevel:()=>A,MapControlZoomTestLimitsAndSlots:()=>j,__namedExportsOrder:()=>M,default:()=>O}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{p(),m(),C(),c(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/MapControlZoom`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:n=>({components:{D1MapControlZoom:g},setup:()=>({args:n}),template:`
      <D1MapControlZoom v-bind="args" :zoom="args.zoom ?? 12" />
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-mapControlZoom`);await T(r).toBeInTheDocument(),await T(r).toHaveAttribute(`role`,`group`)}},A={name:`Направление и индикатор масштаба`,render:()=>({components:{D1MapControlZoom:g},setup(){let n=e(12);return{currentZoom:n,onZoomChange:r=>{n.value=r}}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">vertical + showLevel</div>
            <D1MapControlZoom
              :zoom="currentZoom"
              :min-zoom="2"
              :max-zoom="18"
              show-level
              direction="vertical"
              data-testid="zoom-vertical"
              @zoom-in="onZoomChange"
              @zoom-out="onZoomChange"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">horizontal + step=2</div>
            <D1MapControlZoom
              :zoom="currentZoom"
              :min-zoom="2"
              :max-zoom="18"
              :step="2"
              show-level
              direction="horizontal"
              data-testid="zoom-horizontal"
              @zoom-in="onZoomChange"
              @zoom-out="onZoomChange"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n,step:r})=>{let e=E(n),c=e.getByTestId(`zoom-vertical`),p=e.getByTestId(`zoom-horizontal`);await T(p).toHaveClass(`d1-mapControlZoom--direction--horizontal`);let a=c.querySelectorAll(`button`);await r(`Zoom in by 1 via vertical control`,async()=>{await D.click(a[0])}),await T(c.querySelector(`.d1-mapControlZoom__level`)).toHaveTextContent(`13`),await r(`Zoom out by 1 via vertical control`,async()=>{await D.click(a[1])}),await T(c.querySelector(`.d1-mapControlZoom__level`)).toHaveTextContent(`12`)}},j={name:`Тест: Границы min/max, отключённое состояние, слоты и expose`,render:()=>({components:{D1MapControlZoom:g},setup(){let n=e(),r=e(10);return{zoomReference:n,emittedZoom:r,onZoomIn:n=>{r.value=n},runExpose:()=>{n.value?.zoomIn()}}},template:`
        
        <div class="wiki-storybook-group">
          <D1MapControlZoom :zoom="20" :min-zoom="0" :max-zoom="20" data-testid="zoom-at-max" />
          <D1MapControlZoom :zoom="0" :min-zoom="0" :max-zoom="20" data-testid="zoom-at-min" />
          <D1MapControlZoom :zoom="10" disabled data-testid="zoom-disabled" />
          <D1MapControlZoom ref="zoomReference" :zoom="10" show-level data-testid="zoom-slotted" @zoom-in="onZoomIn">
            <template #level="{ zoom }">
              <span data-testid="zoom-slot-level">Z{{ zoom }}</span>
            </template>
          </D1MapControlZoom>
          <button type="button" class="wiki-storybook-button" data-testid="zoom-run-expose" @click="runExpose">
            Call zoomIn()
          </button>
          <span class="wiki-storybook-card" data-testid="zoom-expose-value">{{ emittedZoom }}</span>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n),e=r.getByTestId(`zoom-at-max`).querySelectorAll(`button`),c=r.getByTestId(`zoom-at-min`).querySelectorAll(`button`);await T(e[0]).toBeDisabled(),await T(e[1]).not.toBeDisabled(),await T(c[0]).not.toBeDisabled(),await T(c[1]).toBeDisabled(),await T(r.getByTestId(`zoom-disabled`)).toHaveClass(`d1-mapControlZoom--disabled`),await T(r.getByTestId(`zoom-slot-level`)).toHaveTextContent(`Z10`),await D.click(r.getByTestId(`zoom-run-expose`)),await T(r.getByTestId(`zoom-expose-value`)).toHaveTextContent(`11`)}},M=[`MapControlZoom`,`MapControlZoomDirectionAndLevel`,`MapControlZoomTestLimitsAndSlots`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControlZoom },
    setup: () => ({ args }),
    template: \`
      <D1MapControlZoom v-bind="args" :zoom="args.zoom ?? 12" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControlZoom')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'group')
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Направление и индикатор масштаба',
  render: () => ({
    components: { D1MapControlZoom },
    setup() {
      const currentZoom = ref(12)
      const onZoomChange = (nextZoom: number) => {
        currentZoom.value = nextZoom
      }
      return { currentZoom, onZoomChange }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">vertical + showLevel</div>
            <D1MapControlZoom
              :zoom="currentZoom"
              :min-zoom="2"
              :max-zoom="18"
              show-level
              direction="vertical"
              data-testid="zoom-vertical"
              @zoom-in="onZoomChange"
              @zoom-out="onZoomChange"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">horizontal + step=2</div>
            <D1MapControlZoom
              :zoom="currentZoom"
              :min-zoom="2"
              :max-zoom="18"
              :step="2"
              show-level
              direction="horizontal"
              data-testid="zoom-horizontal"
              @zoom-in="onZoomChange"
              @zoom-out="onZoomChange"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const vertical = canvas.getByTestId('zoom-vertical')
    const horizontal = canvas.getByTestId('zoom-horizontal')
    await expect(horizontal).toHaveClass('d1-mapControlZoom--direction--horizontal')
    const buttons = vertical.querySelectorAll<HTMLButtonElement>('button')
    await step('Zoom in by 1 via vertical control', async () => {
      await userEvent.click(buttons[0])
    })
    await expect(vertical.querySelector('.d1-mapControlZoom__level')).toHaveTextContent('13')
    await step('Zoom out by 1 via vertical control', async () => {
      await userEvent.click(buttons[1])
    })
    await expect(vertical.querySelector('.d1-mapControlZoom__level')).toHaveTextContent('12')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Границы min/max, отключённое состояние, слоты и expose',
  render: () => ({
    components: { D1MapControlZoom },
    setup() {
      const zoomReference = ref<MapControlZoomExpose>()
      const emittedZoom = ref(10)
      const onZoomIn = (nextZoom: number) => {
        emittedZoom.value = nextZoom
      }
      const runExpose = () => {
        zoomReference.value?.zoomIn()
      }
      return { zoomReference, emittedZoom, onZoomIn, runExpose }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1MapControlZoom :zoom="20" :min-zoom="0" :max-zoom="20" data-testid="zoom-at-max" />
          <D1MapControlZoom :zoom="0" :min-zoom="0" :max-zoom="20" data-testid="zoom-at-min" />
          <D1MapControlZoom :zoom="10" disabled data-testid="zoom-disabled" />
          <D1MapControlZoom ref="zoomReference" :zoom="10" show-level data-testid="zoom-slotted" @zoom-in="onZoomIn">
            <template #level="{ zoom }">
              <span data-testid="zoom-slot-level">Z{{ zoom }}</span>
            </template>
          </D1MapControlZoom>
          <button type="button" class="wiki-storybook-button" data-testid="zoom-run-expose" @click="runExpose">
            Call zoomIn()
          </button>
          <span class="wiki-storybook-card" data-testid="zoom-expose-value">{{ emittedZoom }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const maxButtons = canvas.getByTestId('zoom-at-max').querySelectorAll<HTMLButtonElement>('button')
    const minButtons = canvas.getByTestId('zoom-at-min').querySelectorAll<HTMLButtonElement>('button')
    await expect(maxButtons[0]).toBeDisabled()
    await expect(maxButtons[1]).not.toBeDisabled()
    await expect(minButtons[0]).not.toBeDisabled()
    await expect(minButtons[1]).toBeDisabled()
    await expect(canvas.getByTestId('zoom-disabled')).toHaveClass('d1-mapControlZoom--disabled')
    await expect(canvas.getByTestId('zoom-slot-level')).toHaveTextContent('Z10')
    await userEvent.click(canvas.getByTestId('zoom-run-expose'))
    await expect(canvas.getByTestId('zoom-expose-value')).toHaveTextContent('11')
  }
}`,...j.parameters?.docs?.source}}}})))()}export{S as a,N as i,k as n,C as o,A as r,w as t};