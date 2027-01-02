import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{bi as a,yi as p}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as c,o,t as u}from"./wiki-_4Is9OVk.js";import{i,n as s,r,t as m}from"./D1ChartGrid-Cw7gR50k.js";var h,g,_,v;function y(){return(y=e((()=>{u(),i(),h=[{name:`gridLines`,type:`ChartGridLineList`},{name:`gridVisibility`,type:`string`,option:[`all`,`x`,`y`,`none`]},{name:`height`,type:`number`},{name:`lineStyle`,type:`string`,option:[`solid`,`dashed`,`dotted`]},{name:`maxPoints`,type:`number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`resolution`,type:`number`},{name:`showBaseline`,type:`boolean`},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`width`,type:`number`}],g=[],_=[],v={component:`ChartGrid`,props:h,slots:g,events:_,defaults:r,wikiDesign:c}})))()}var b;function x(){return(x=e((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,l,n)})))()}var S=t({ChartGrid:()=>T,ChartGridCustomLines:()=>k,ChartGridLineStyle:()=>D,ChartGridShowBaseline:()=>O,ChartGridTestCombinationsAndBoundaries:()=>j,ChartGridTestScaleAndPadding:()=>A,ChartGridVisibility:()=>E,__namedExportsOrder:()=>M,default:()=>w}),C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{p(),s(),x(),a(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartGrid`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:e=>({components:{D1ChartGrid:m},setup:()=>({args:e}),template:`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartGrid
        v-bind="args"
        :tick-count-x="args.tickCountX ?? 4"
        :tick-count-y="args.tickCountY ?? 4"
      />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chartGrid`);await C(t).toBeInTheDocument(),await C(t).toHaveAttribute(`aria-hidden`,`true`);let a=t?.querySelector(`.d1-chartGrid__svg`);await C(a).toBeInTheDocument();let p=t?.querySelectorAll(`.d1-chartGrid__line`);await C(p?.length).toBeGreaterThan(0)}},E={name:`Видимость сетки`,render:()=>({components:{D1ChartGrid:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">all</div>
            <D1ChartGrid
              data-testid="grid-visibility-all"
              grid-visibility="all"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">x</div>
            <D1ChartGrid
              data-testid="grid-visibility-x"
              grid-visibility="x"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">y</div>
            <D1ChartGrid
              data-testid="grid-visibility-y"
              grid-visibility="y"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none</div>
            <D1ChartGrid
              data-testid="grid-visibility-none"
              grid-visibility="none"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-visibility-all"]`),a=e.querySelector(`[data-testid="grid-visibility-x"]`),p=e.querySelector(`[data-testid="grid-visibility-y"]`),n=e.querySelector(`[data-testid="grid-visibility-none"]`);await C(t?.querySelectorAll(`line`).length).toBe(6),await C(t?.querySelector(`line[y1="100%"]`)).toBeNull(),await C(a?.querySelectorAll(`line`).length).toBe(4),await C(p?.querySelectorAll(`line`).length).toBe(2),await C(p?.querySelector(`line[y1="100%"]`)).toBeNull(),await C(n?.querySelectorAll(`line`).length).toBe(0)}},D={name:`Стиль линий`,render:()=>({components:{D1ChartGrid:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">solid</div>
            <D1ChartGrid
              data-testid="grid-style-solid"
              line-style="solid"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed</div>
            <D1ChartGrid
              data-testid="grid-style-dashed"
              line-style="dashed"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted</div>
            <D1ChartGrid
              data-testid="grid-style-dotted"
              line-style="dotted"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-style-solid"]`),a=e.querySelector(`[data-testid="grid-style-dashed"]`),p=e.querySelector(`[data-testid="grid-style-dotted"]`);await C(t).toHaveClass(`d1-chartGrid--lineStyle--solid`),await C(a).toHaveClass(`d1-chartGrid--lineStyle--dashed`),await C(p).toHaveClass(`d1-chartGrid--lineStyle--dotted`)}},O={name:`Базовая линия`,render:()=>({components:{D1ChartGrid:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showBaseline: true</div>
            <D1ChartGrid
              data-testid="grid-baseline-on"
              grid-visibility="x"
              :show-baseline="true"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showBaseline: false</div>
            <D1ChartGrid
              data-testid="grid-baseline-off"
              grid-visibility="x"
              :show-baseline="false"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-baseline-on"]`),a=e.querySelector(`[data-testid="grid-baseline-off"]`);await C(t).toHaveClass(`d1-chartGrid--showBaseline`),await C(a).not.toHaveClass(`d1-chartGrid--showBaseline`)}},k={name:`Пользовательские линии сетки и шкала`,render:()=>({components:{D1ChartGrid:m},setup(){return{customGridLines:[{name:`origin`,x:0,y:0},{name:`quarter`,x:25,y:25},{name:`hidden`,x:50,y:50,line:!1},{name:`target`,x:75,y:80}]}},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">custom gridLines (with 0 and line: false)</div>
            <D1ChartGrid
              data-testid="grid-custom-lines"
              :grid-lines="customGridLines"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :tick-count-x="0"
              :tick-count-y="0"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-custom-lines"]`),a=t?.querySelectorAll(`line`);await C(a?.length).toBe(5),await C(a?.[0]).toHaveAttribute(`x1`,`0%`),await C(t?.querySelector(`line[y1="100%"]`)).toBeNull(),await C(a?.[3]).toHaveAttribute(`y1`,`75%`)}},A={name:`Тест: Размеры, разрешение, отступы и свойства stacked`,render:()=>({components:{D1ChartGrid:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">width=400 height=200 res=2 padX=10 padTop=5</div>
            <D1ChartGrid
              data-testid="grid-test-scale"
              :width="400"
              :height="200"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="10"
              :padding-y="0"
              :padding-top="5"
              :tick-count-x="3"
              :tick-count-y="3"
              stacked-x
              stacked-y
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">padY=8 padTop=6 vertical plot bounds</div>
            <D1ChartGrid
              data-testid="grid-test-padding-y"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-y="8"
              :padding-top="6"
              :tick-count-x="3"
              :tick-count-y="3"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-test-scale"]`),a=t?.querySelector(`svg`),p=t?.querySelectorAll(`line`);await C(a).toHaveAttribute(`viewBox`,`0 0 200 100`),await C(p?.length).toBe(5),await C(p?.[0]).toHaveAttribute(`stroke-width`,`0.5`),await C(p?.[0]).toHaveAttribute(`x1`,`10%`),await C(p?.[0]).toHaveAttribute(`y1`,`10%`),await C(p?.[2]).toHaveAttribute(`x1`,`90%`);let n=e.querySelector(`[data-testid="grid-test-padding-y"]`)?.querySelectorAll(`line`);await C(n?.length).toBe(6),await C(n?.[0]).toHaveAttribute(`y1`,`20%`),await C(n?.[0]).toHaveAttribute(`y2`,`92%`)}},j={name:`Тест: Комбинации свойств, равные границы, невалидное разрешение и атрибуты`,render:()=>({components:{D1ChartGrid:m},setup(){return{centerLine:[{name:`center`,x:50,y:50}]}},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">x + dashed + showBaseline=false</div>
            <D1ChartGrid
              data-testid="grid-test-combo-x"
              grid-visibility="x"
              line-style="dashed"
              :show-baseline="false"
              :tick-count-x="3"
              :tick-count-y="3"
              class="custom-grid-class"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">y + dotted + showBaseline=true</div>
            <D1ChartGrid
              data-testid="grid-test-combo-y"
              grid-visibility="y"
              line-style="dotted"
              :show-baseline="true"
              :tick-count-x="3"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">equal bounds + res=0 + padX=50</div>
            <D1ChartGrid
              data-testid="grid-test-boundary"
              :grid-lines="centerLine"
              :min-x="50"
              :max-x="50"
              :min-y="50"
              :max-y="50"
              :resolution="0"
              :padding-x="50"
              :tick-count-x="3"
              :tick-count-y="0"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="grid-test-combo-x"]`);await C(t).toHaveClass(`d1-chartGrid--lineStyle--dashed`),await C(t).toHaveClass(`custom-grid-class`),await C(t).not.toHaveClass(`d1-chartGrid--showBaseline`),await C(t?.querySelector(`svg`)).not.toHaveAttribute(`viewBox`),await C(t?.querySelectorAll(`line`).length).toBe(3),await C(t?.querySelector(`line`)).not.toHaveAttribute(`stroke-linecap`);let a=e.querySelector(`[data-testid="grid-test-combo-y"]`);await C(a).toHaveClass(`d1-chartGrid--lineStyle--dotted`),await C(a).toHaveClass(`d1-chartGrid--showBaseline`),await C(a?.querySelectorAll(`line`).length).toBe(2),await C(a?.querySelector(`line[y1="100%"]`)).toBeNull();let p=e.querySelector(`[data-testid="grid-test-boundary"]`)?.querySelectorAll(`line`);await C(p?.length).toBe(5),await C(p?.[0]).toHaveAttribute(`stroke-width`,`1`),await C(p?.[0]).toHaveAttribute(`x1`,`50%`),await C(p?.[4]).toHaveAttribute(`y1`,`50%`)}},M=[`ChartGrid`,`ChartGridVisibility`,`ChartGridLineStyle`,`ChartGridShowBaseline`,`ChartGridCustomLines`,`ChartGridTestScaleAndPadding`,`ChartGridTestCombinationsAndBoundaries`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartGrid },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartGrid
        v-bind="args"
        :tick-count-x="args.tickCountX ?? 4"
        :tick-count-y="args.tickCountY ?? 4"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartGrid')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    const svg = component?.querySelector('.d1-chartGrid__svg')
    await expect(svg).toBeInTheDocument()
    const lines = component?.querySelectorAll('.d1-chartGrid__line')
    await expect(lines?.length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Видимость сетки',
  render: () => ({
    components: { D1ChartGrid },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">all</div>
            <D1ChartGrid
              data-testid="grid-visibility-all"
              grid-visibility="all"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">x</div>
            <D1ChartGrid
              data-testid="grid-visibility-x"
              grid-visibility="x"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">y</div>
            <D1ChartGrid
              data-testid="grid-visibility-y"
              grid-visibility="y"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none</div>
            <D1ChartGrid
              data-testid="grid-visibility-none"
              grid-visibility="none"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const allGrid = canvasElement.querySelector('[data-testid="grid-visibility-all"]')
    const xGrid = canvasElement.querySelector('[data-testid="grid-visibility-x"]')
    const yGrid = canvasElement.querySelector('[data-testid="grid-visibility-y"]')
    const noneGrid = canvasElement.querySelector('[data-testid="grid-visibility-none"]')

    await expect(allGrid?.querySelectorAll('line').length).toBe(6)
    await expect(allGrid?.querySelector('line[y1="100%"]')).toBeNull()
    await expect(xGrid?.querySelectorAll('line').length).toBe(4)
    await expect(yGrid?.querySelectorAll('line').length).toBe(2)
    await expect(yGrid?.querySelector('line[y1="100%"]')).toBeNull()
    await expect(noneGrid?.querySelectorAll('line').length).toBe(0)
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Стиль линий',
  render: () => ({
    components: { D1ChartGrid },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">solid</div>
            <D1ChartGrid
              data-testid="grid-style-solid"
              line-style="solid"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed</div>
            <D1ChartGrid
              data-testid="grid-style-dashed"
              line-style="dashed"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted</div>
            <D1ChartGrid
              data-testid="grid-style-dotted"
              line-style="dotted"
              :tick-count-x="4"
              :tick-count-y="4"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const solidGrid = canvasElement.querySelector('[data-testid="grid-style-solid"]')
    const dashedGrid = canvasElement.querySelector('[data-testid="grid-style-dashed"]')
    const dottedGrid = canvasElement.querySelector('[data-testid="grid-style-dotted"]')

    await expect(solidGrid).toHaveClass('d1-chartGrid--lineStyle--solid')
    await expect(dashedGrid).toHaveClass('d1-chartGrid--lineStyle--dashed')
    await expect(dottedGrid).toHaveClass('d1-chartGrid--lineStyle--dotted')
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Базовая линия',
  render: () => ({
    components: { D1ChartGrid },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showBaseline: true</div>
            <D1ChartGrid
              data-testid="grid-baseline-on"
              grid-visibility="x"
              :show-baseline="true"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showBaseline: false</div>
            <D1ChartGrid
              data-testid="grid-baseline-off"
              grid-visibility="x"
              :show-baseline="false"
              :tick-count-x="4"
              :tick-count-y="3"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const baselineOn = canvasElement.querySelector('[data-testid="grid-baseline-on"]')
    const baselineOff = canvasElement.querySelector('[data-testid="grid-baseline-off"]')

    await expect(baselineOn).toHaveClass('d1-chartGrid--showBaseline')
    await expect(baselineOff).not.toHaveClass('d1-chartGrid--showBaseline')
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Пользовательские линии сетки и шкала',
  render: () => ({
    components: { D1ChartGrid },
    setup() {
      const customGridLines = [
        { name: 'origin', x: 0, y: 0 },
        { name: 'quarter', x: 25, y: 25 },
        { name: 'hidden', x: 50, y: 50, line: false },
        { name: 'target', x: 75, y: 80 }
      ]
      return { customGridLines }
    },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">custom gridLines (with 0 and line: false)</div>
            <D1ChartGrid
              data-testid="grid-custom-lines"
              :grid-lines="customGridLines"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :tick-count-x="0"
              :tick-count-y="0"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const customGrid = canvasElement.querySelector('[data-testid="grid-custom-lines"]')
    const lines = customGrid?.querySelectorAll('line')
    await expect(lines?.length).toBe(5)
    await expect(lines?.[0]).toHaveAttribute('x1', '0%')
    await expect(customGrid?.querySelector('line[y1="100%"]')).toBeNull()
    await expect(lines?.[3]).toHaveAttribute('y1', '75%')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Размеры, разрешение, отступы и свойства stacked',
  render: () => ({
    components: { D1ChartGrid },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">width=400 height=200 res=2 padX=10 padTop=5</div>
            <D1ChartGrid
              data-testid="grid-test-scale"
              :width="400"
              :height="200"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="10"
              :padding-y="0"
              :padding-top="5"
              :tick-count-x="3"
              :tick-count-y="3"
              stacked-x
              stacked-y
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">padY=8 padTop=6 vertical plot bounds</div>
            <D1ChartGrid
              data-testid="grid-test-padding-y"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-y="8"
              :padding-top="6"
              :tick-count-x="3"
              :tick-count-y="3"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector('[data-testid="grid-test-scale"]')
    const svg = grid?.querySelector('svg')
    const lines = grid?.querySelectorAll('line')

    await expect(svg).toHaveAttribute('viewBox', '0 0 200 100')
    await expect(lines?.length).toBe(5)
    await expect(lines?.[0]).toHaveAttribute('stroke-width', '0.5')
    await expect(lines?.[0]).toHaveAttribute('x1', '10%')
    await expect(lines?.[0]).toHaveAttribute('y1', '10%')
    await expect(lines?.[2]).toHaveAttribute('x1', '90%')

    const paddingYGrid = canvasElement.querySelector('[data-testid="grid-test-padding-y"]')
    const paddingYLines = paddingYGrid?.querySelectorAll('line')
    await expect(paddingYLines?.length).toBe(6)
    await expect(paddingYLines?.[0]).toHaveAttribute('y1', '20%')
    await expect(paddingYLines?.[0]).toHaveAttribute('y2', '92%')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Комбинации свойств, равные границы, невалидное разрешение и атрибуты',
  render: () => ({
    components: { D1ChartGrid },
    setup() {
      const centerLine = [{ name: 'center', x: 50, y: 50 }]
      return { centerLine }
    },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">x + dashed + showBaseline=false</div>
            <D1ChartGrid
              data-testid="grid-test-combo-x"
              grid-visibility="x"
              line-style="dashed"
              :show-baseline="false"
              :tick-count-x="3"
              :tick-count-y="3"
              class="custom-grid-class"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">y + dotted + showBaseline=true</div>
            <D1ChartGrid
              data-testid="grid-test-combo-y"
              grid-visibility="y"
              line-style="dotted"
              :show-baseline="true"
              :tick-count-x="3"
              :tick-count-y="3"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--borderNone wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">equal bounds + res=0 + padX=50</div>
            <D1ChartGrid
              data-testid="grid-test-boundary"
              :grid-lines="centerLine"
              :min-x="50"
              :max-x="50"
              :min-y="50"
              :max-y="50"
              :resolution="0"
              :padding-x="50"
              :tick-count-x="3"
              :tick-count-y="0"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const comboX = canvasElement.querySelector('[data-testid="grid-test-combo-x"]')
    await expect(comboX).toHaveClass('d1-chartGrid--lineStyle--dashed')
    await expect(comboX).toHaveClass('custom-grid-class')
    await expect(comboX).not.toHaveClass('d1-chartGrid--showBaseline')
    await expect(comboX?.querySelector('svg')).not.toHaveAttribute('viewBox')
    await expect(comboX?.querySelectorAll('line').length).toBe(3)
    await expect(comboX?.querySelector('line')).not.toHaveAttribute('stroke-linecap')

    const comboY = canvasElement.querySelector('[data-testid="grid-test-combo-y"]')
    await expect(comboY).toHaveClass('d1-chartGrid--lineStyle--dotted')
    await expect(comboY).toHaveClass('d1-chartGrid--showBaseline')
    await expect(comboY?.querySelectorAll('line').length).toBe(2)
    await expect(comboY?.querySelector('line[y1="100%"]')).toBeNull()

    const boundary = canvasElement.querySelector('[data-testid="grid-test-boundary"]')
    const boundaryLines = boundary?.querySelectorAll('line')
    await expect(boundaryLines?.length).toBe(5)
    await expect(boundaryLines?.[0]).toHaveAttribute('stroke-width', '1')
    await expect(boundaryLines?.[0]).toHaveAttribute('x1', '50%')
    await expect(boundaryLines?.[4]).toHaveAttribute('y1', '50%')
  }
}`,...j.parameters?.docs?.source}}}})))()}export{E as a,b as c,O as i,x as l,k as n,S as o,D as r,N as s,T as t};