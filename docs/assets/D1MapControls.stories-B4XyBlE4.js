import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{i,n as m,r as h,t as g}from"./D1MapControls-CaRQJgCQ.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`direction`,type:`string`,option:[`vertical`,`horizontal`]},{name:`disabled`,type:`boolean`},{name:`iconFitMarkers`,type:`IconValue`},{name:`iconFullscreen`,type:`IconValue`},{name:`iconFullscreenExit`,type:`IconValue`},{name:`mapControlGeolocationAttrs`,type:`ConstrBind<MapControlGeolocationProps>`},{name:`mapControlMapTypeAttrs`,type:`ConstrBind<MapControlMapTypeProps>`},{name:`mapControlScaleAttrs`,type:`ConstrBind<MapControlScaleProps>`},{name:`mapControlZoomAttrs`,type:`ConstrBind<MapControlZoomProps>`},{name:`position`,type:`string`,option:[`topStart`,`topEnd`,`bottomStart`,`bottomEnd`]},{name:`showFitMarkers`,type:`boolean`},{name:`showFullscreen`,type:`boolean`},{name:`showGeolocation`,type:`boolean`},{name:`showMapType`,type:`boolean`},{name:`showScale`,type:`boolean`},{name:`showZoom`,type:`boolean`},{name:`textMapControls`,type:`TextValue`},{name:`textMapFitMarkers`,type:`TextValue`},{name:`textMapFullscreen`,type:`TextValue`},{name:`textMapFullscreenExit`,type:`TextValue`}],v=[{name:`default`,description:`Custom composed map controls rendered inside the toolbar / Пользовательские контролы карты внутри панели`,properties:[{name:`props`,type:`({ disabled: boolean; isFullscreen: boolean; }) | undefined`}]}],y=[{name:`fitMarkers`,description:`Emitted when fit-markers button is clicked / Событие нажатия кнопки показа всех меток`},{name:`fullscreenToggle`,description:`Emitted when fullscreen toggle button is clicked / Событие переключения полноэкранного режима`,properties:[{name:`fullscreen`,type:`boolean`}]}],b={component:`MapControls`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=r({MapControls:()=>k,MapControlsCustomSlot:()=>j,MapControlsPositions:()=>A,MapControlsTestFlagsAndStates:()=>M,__namedExportsOrder:()=>N,default:()=>O}),T,E,D,O,k,A,j,M,N;function P(){return(P=n((()=>{p(),m(),C(),c(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/MapControls`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:n=>({components:{D1MapControls:g},setup:()=>({args:n}),template:`
      <div style="position: relative; width: 320px; height: 220px;">
      <D1MapControls v-bind="args" />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-mapControls`);await T(r).toBeInTheDocument(),await T(r).toHaveAttribute(`role`,`toolbar`)}},A={name:`Позиции и направление`,render:()=>({components:{D1MapControls:g},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen" style="position: relative; min-height: 200px;">
          <D1MapControls position="topStart" direction="horizontal" show-zoom data-testid="controls-top-start" />
          <D1MapControls position="topEnd" direction="vertical" show-zoom show-fullscreen data-testid="controls-top-end" />
          <D1MapControls position="bottomStart" direction="horizontal" :show-zoom="false" show-scale data-testid="controls-bottom-start" />
          <D1MapControls position="bottomEnd" direction="horizontal" :show-zoom="false" show-geolocation data-testid="controls-bottom-end" />
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`controls-top-start`)).toHaveClass(`d1-mapControls--position--topStart`),await T(r.getByTestId(`controls-top-start`)).toHaveClass(`d1-mapControls--direction--horizontal`),await T(r.getByTestId(`controls-top-end`)).toHaveClass(`d1-mapControls--position--topEnd`),await T(r.getByTestId(`controls-bottom-start`)).toHaveClass(`d1-mapControls--position--bottomStart`),await T(r.getByTestId(`controls-bottom-end`)).toHaveClass(`d1-mapControls--position--bottomEnd`)}},j={name:`Пользовательская композиция в слоте`,render:()=>({components:{D1MapControls:g},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen" style="position: relative; min-height: 140px;">
          <D1MapControls position="topStart" direction="horizontal" data-testid="controls-custom-slot">
            <button type="button" class="wiki-storybook-button">Reset view</button>
            <button type="button" class="wiki-storybook-button">Traffic</button>
          </D1MapControls>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n).getByTestId(`controls-custom-slot`);await T(r.querySelectorAll(`button`).length).toBe(2)}},M={name:`Тест: События действий и отключённое состояние`,render:()=>({components:{D1MapControls:g},setup(){let n=e(0),r=e(!1);return{fitCount:n,fullscreenState:r,onFit:()=>{n.value+=1},onFullscreen:n=>{r.value=n}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div style="position: relative; width: 320px; height: 180px;">
            <D1MapControls
              position="topStart"
              direction="horizontal"
              :show-zoom="false"
              show-fit-markers
              show-fullscreen
              data-testid="controls-actions"
              @fit-markers="onFit"
              @fullscreen-toggle="onFullscreen"
            />
            <D1MapControls
              position="bottomEnd"
              disabled
              show-zoom
              data-testid="controls-disabled"
            />
          </div>
          <span class="wiki-storybook-card" data-testid="controls-fit-count">{{ fitCount }}</span>
          <span class="wiki-storybook-card" data-testid="controls-fullscreen">{{ String(fullscreenState) }}</span>
        </div>
      
    `}),play:async({canvasElement:n,step:r})=>{let e=E(n),c=e.getByTestId(`controls-actions`).querySelectorAll(`button`);await T(c.length).toBe(2),await r(`Activate fit markers and fullscreen buttons`,async()=>{await D.click(c[0]),await D.click(c[1])}),await T(e.getByTestId(`controls-fit-count`)).toHaveTextContent(`1`),await T(e.getByTestId(`controls-fullscreen`)).toHaveTextContent(`true`),await T(e.getByTestId(`controls-disabled`)).toHaveClass(`d1-mapControls--disabled`)}},N=[`MapControls`,`MapControlsPositions`,`MapControlsCustomSlot`,`MapControlsTestFlagsAndStates`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControls },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 220px;">
      <D1MapControls v-bind="args" />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControls')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'toolbar')
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Позиции и направление',
  render: () => ({
    components: { D1MapControls },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen" style="position: relative; min-height: 200px;">
          <D1MapControls position="topStart" direction="horizontal" show-zoom data-testid="controls-top-start" />
          <D1MapControls position="topEnd" direction="vertical" show-zoom show-fullscreen data-testid="controls-top-end" />
          <D1MapControls position="bottomStart" direction="horizontal" :show-zoom="false" show-scale data-testid="controls-bottom-start" />
          <D1MapControls position="bottomEnd" direction="horizontal" :show-zoom="false" show-geolocation data-testid="controls-bottom-end" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('controls-top-start')).toHaveClass('d1-mapControls--position--topStart')
    await expect(canvas.getByTestId('controls-top-start')).toHaveClass('d1-mapControls--direction--horizontal')
    await expect(canvas.getByTestId('controls-top-end')).toHaveClass('d1-mapControls--position--topEnd')
    await expect(canvas.getByTestId('controls-bottom-start')).toHaveClass('d1-mapControls--position--bottomStart')
    await expect(canvas.getByTestId('controls-bottom-end')).toHaveClass('d1-mapControls--position--bottomEnd')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Пользовательская композиция в слоте',
  render: () => ({
    components: { D1MapControls },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen" style="position: relative; min-height: 140px;">
          <D1MapControls position="topStart" direction="horizontal" data-testid="controls-custom-slot">
            <button type="button" class="wiki-storybook-button">Reset view</button>
            <button type="button" class="wiki-storybook-button">Traffic</button>
          </D1MapControls>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const toolbar = canvas.getByTestId('controls-custom-slot')
    await expect(toolbar.querySelectorAll('button').length).toBe(2)
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События действий и отключённое состояние',
  render: () => ({
    components: { D1MapControls },
    setup() {
      const fitCount = ref(0)
      const fullscreenState = ref(false)
      const onFit = () => {
        fitCount.value += 1
      }
      const onFullscreen = (value: boolean) => {
        fullscreenState.value = value
      }
      return { fitCount, fullscreenState, onFit, onFullscreen }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div style="position: relative; width: 320px; height: 180px;">
            <D1MapControls
              position="topStart"
              direction="horizontal"
              :show-zoom="false"
              show-fit-markers
              show-fullscreen
              data-testid="controls-actions"
              @fit-markers="onFit"
              @fullscreen-toggle="onFullscreen"
            />
            <D1MapControls
              position="bottomEnd"
              disabled
              show-zoom
              data-testid="controls-disabled"
            />
          </div>
          <span class="wiki-storybook-card" data-testid="controls-fit-count">{{ fitCount }}</span>
          <span class="wiki-storybook-card" data-testid="controls-fullscreen">{{ String(fullscreenState) }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const actionsToolbar = canvas.getByTestId('controls-actions')
    const buttons = actionsToolbar.querySelectorAll<HTMLButtonElement>('button')
    await expect(buttons.length).toBe(2)
    await step('Activate fit markers and fullscreen buttons', async () => {
      await userEvent.click(buttons[0])
      await userEvent.click(buttons[1])
    })
    await expect(canvas.getByTestId('controls-fit-count')).toHaveTextContent('1')
    await expect(canvas.getByTestId('controls-fullscreen')).toHaveTextContent('true')
    await expect(canvas.getByTestId('controls-disabled')).toHaveClass('d1-mapControls--disabled')
  }
}`,...M.parameters?.docs?.source}}}})))()}export{P as a,A as i,k as n,S as o,j as r,C as s,w as t};