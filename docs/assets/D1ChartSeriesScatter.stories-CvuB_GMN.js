import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as u}from"./iframe-BzIxgMt0.js";import{n as a}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{i,n as c,r as p,t as m}from"./D1ChartSeriesScatter-BIs1A2h6.js";var h,g,_,v;function y(){return(y=n((()=>{t(),i(),h=[{name:`coloredLabel`,type:`boolean`},{name:`data`,type:`ChartDataList`},{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`focusIndex`,type:`number`},{name:`gridLines`,type:`ChartGridLineList`},{name:`height`,type:`number`},{name:`label`,type:`string`},{name:`labelVisibility`,type:`string`,option:[`all`,`edge`,`start`,`end`,`none`]},{name:`maxPoints`,type:`number`},{name:`maxPointSize`,type:`number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minPointSize`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`name`,type:`string`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`pointSize`,type:`number`},{name:`pointStyle`,type:`string`,option:[`filled`,`tinted`,`outlined`]},{name:`resolution`,type:`number`},{name:`shape`,type:`string`,option:[`circle`,`square`,`diamond`,`triangle`]},{name:`showTrendLine`,type:`boolean`},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`width`,type:`number`}],g=[],_=[],v={component:`ChartSeriesScatter`,props:h,slots:g,events:_,defaults:p,wikiDesign:l}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,s,a)})))()}var S=r({ChartSeriesScatter:()=>T,ChartSeriesScatterBubbleAndStyles:()=>D,ChartSeriesScatterShapes:()=>E,ChartSeriesScatterTestFocusAndColoredLabel:()=>O,__namedExportsOrder:()=>k,default:()=>w}),C,w,T,E,D,O,k;function A(){return(A=n((()=>{e(),c(),x(),u(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartSeriesScatter`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1ChartSeriesScatter:m},setup:()=>({args:n}),template:`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesScatter
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 100"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 15, y: 30, size: 12 }, { x: 45, y: 75, size: 28 }, { x: 80, y: 50, size: 18 }]"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chartSeriesScatter`);await C(r).toBeInTheDocument(),await C(r).toHaveAttribute(`aria-hidden`,`true`),await C(r?.querySelectorAll(`.d1-chartSeriesScatter__point`).length).toBe(3)}},E={name:`Формы маркеров`,render:()=>({components:{D1ChartSeriesScatter:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">circle</div>
            <D1ChartSeriesScatter
              data-testid="scatter-circle"
              shape="circle"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">square</div>
            <D1ChartSeriesScatter
              data-testid="scatter-square"
              shape="square"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">diamond</div>
            <D1ChartSeriesScatter
              data-testid="scatter-diamond"
              shape="diamond"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">triangle</div>
            <D1ChartSeriesScatter
              data-testid="scatter-triangle"
              shape="triangle"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="scatter-circle"]`),e=n.querySelector(`[data-testid="scatter-square"]`),u=n.querySelector(`[data-testid="scatter-diamond"]`),a=n.querySelector(`[data-testid="scatter-triangle"]`);await C(r?.querySelectorAll(`circle`).length).toBe(3),await C(e?.querySelectorAll(`rect`).length).toBe(3),await C(u?.querySelectorAll(`polygon`).length).toBe(3),await C(a?.querySelectorAll(`polygon`).length).toBe(3)}},D={name:`Пузырьки и стили заливки`,render:()=>({components:{D1ChartSeriesScatter:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">filled bubbles</div>
            <D1ChartSeriesScatter
              data-testid="scatter-filled"
              point-style="filled"
              label-visibility="all"
              :min-point-size="10"
              :max-point-size="28"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35, size: 10 }, { x: 50, y: 75, size: 40 }, { x: 80, y: 50, size: 25 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">tinted bubbles</div>
            <D1ChartSeriesScatter
              data-testid="scatter-tinted"
              point-style="tinted"
              :min-point-size="12"
              :max-point-size="30"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35, size: 10 }, { x: 50, y: 75, size: 40 }, { x: 80, y: 50, size: 25 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">outlined</div>
            <D1ChartSeriesScatter
              data-testid="scatter-outlined"
              point-style="outlined"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35 }, { x: 50, y: 75 }, { x: 80, y: 50 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="scatter-filled"]`),e=n.querySelector(`[data-testid="scatter-tinted"]`),u=n.querySelector(`[data-testid="scatter-outlined"]`);await C(r).toHaveClass(`d1-chartSeriesScatter--pointStyle--filled`),await C(r?.querySelectorAll(`.d1-chartSeriesScatter__label`).length).toBe(3),await C(e).toHaveClass(`d1-chartSeriesScatter--pointStyle--tinted`),await C(u).toHaveClass(`d1-chartSeriesScatter--pointStyle--outlined`)}},O={name:`Тест: Состояние фокуса, coloredLabel и pointSize`,render:()=>({components:{D1ChartSeriesScatter:m},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">focus + coloredLabel</div>
            <D1ChartSeriesScatter
              data-testid="scatter-test-focus"
              :focus-index="1"
              :point-size="14"
              colored-label
              label-visibility="edge"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 15, y: 25 }, { x: 50, y: 80 }, { x: 85, y: 40 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="scatter-test-focus"]`);await C(r).toHaveClass(`d1-chartSeriesScatter--coloredLabel`);let e=r?.querySelectorAll(`.d1-chartSeriesScatter__point`);await C(e?.length).toBe(3),await C(e?.[1]).toHaveClass(`d1-chartSeriesScatter--focus`),await C(r?.querySelectorAll(`.d1-chartSeriesScatter__label`).length).toBe(2)}},k=[`ChartSeriesScatter`,`ChartSeriesScatterShapes`,`ChartSeriesScatterBubbleAndStyles`,`ChartSeriesScatterTestFocusAndColoredLabel`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesScatter },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesScatter
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 100"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 15, y: 30, size: 12 }, { x: 45, y: 75, size: 28 }, { x: 80, y: 50, size: 18 }]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesScatter')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelectorAll('.d1-chartSeriesScatter__point').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Формы маркеров',
  render: () => ({
    components: { D1ChartSeriesScatter },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">circle</div>
            <D1ChartSeriesScatter
              data-testid="scatter-circle"
              shape="circle"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">square</div>
            <D1ChartSeriesScatter
              data-testid="scatter-square"
              shape="square"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">diamond</div>
            <D1ChartSeriesScatter
              data-testid="scatter-diamond"
              shape="diamond"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">triangle</div>
            <D1ChartSeriesScatter
              data-testid="scatter-triangle"
              shape="triangle"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 25, y: 30 }, { x: 55, y: 70 }, { x: 80, y: 45 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const circleElement = canvasElement.querySelector('[data-testid="scatter-circle"]')
    const squareElement = canvasElement.querySelector('[data-testid="scatter-square"]')
    const diamondElement = canvasElement.querySelector('[data-testid="scatter-diamond"]')
    const triangleElement = canvasElement.querySelector('[data-testid="scatter-triangle"]')
    await expect(circleElement?.querySelectorAll('circle').length).toBe(3)
    await expect(squareElement?.querySelectorAll('rect').length).toBe(3)
    await expect(diamondElement?.querySelectorAll('polygon').length).toBe(3)
    await expect(triangleElement?.querySelectorAll('polygon').length).toBe(3)
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Пузырьки и стили заливки',
  render: () => ({
    components: { D1ChartSeriesScatter },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">filled bubbles</div>
            <D1ChartSeriesScatter
              data-testid="scatter-filled"
              point-style="filled"
              label-visibility="all"
              :min-point-size="10"
              :max-point-size="28"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35, size: 10 }, { x: 50, y: 75, size: 40 }, { x: 80, y: 50, size: 25 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">tinted bubbles</div>
            <D1ChartSeriesScatter
              data-testid="scatter-tinted"
              point-style="tinted"
              :min-point-size="12"
              :max-point-size="30"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35, size: 10 }, { x: 50, y: 75, size: 40 }, { x: 80, y: 50, size: 25 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">outlined</div>
            <D1ChartSeriesScatter
              data-testid="scatter-outlined"
              point-style="outlined"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 20, y: 35 }, { x: 50, y: 75 }, { x: 80, y: 50 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const filledElement = canvasElement.querySelector('[data-testid="scatter-filled"]')
    const tintedElement = canvasElement.querySelector('[data-testid="scatter-tinted"]')
    const outlinedElement = canvasElement.querySelector('[data-testid="scatter-outlined"]')
    await expect(filledElement).toHaveClass('d1-chartSeriesScatter--pointStyle--filled')
    await expect(filledElement?.querySelectorAll('.d1-chartSeriesScatter__label').length).toBe(3)
    await expect(tintedElement).toHaveClass('d1-chartSeriesScatter--pointStyle--tinted')
    await expect(outlinedElement).toHaveClass('d1-chartSeriesScatter--pointStyle--outlined')
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояние фокуса, coloredLabel и pointSize',
  render: () => ({
    components: { D1ChartSeriesScatter },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">focus + coloredLabel</div>
            <D1ChartSeriesScatter
              data-testid="scatter-test-focus"
              :focus-index="1"
              :point-size="14"
              colored-label
              label-visibility="edge"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 15, y: 25 }, { x: 50, y: 80 }, { x: 85, y: 40 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="scatter-test-focus"]')
    await expect(element).toHaveClass('d1-chartSeriesScatter--coloredLabel')
    const points = element?.querySelectorAll('.d1-chartSeriesScatter__point')
    await expect(points?.length).toBe(3)
    await expect(points?.[1]).toHaveClass('d1-chartSeriesScatter--focus')
    await expect(element?.querySelectorAll('.d1-chartSeriesScatter__label').length).toBe(2)
  }
}`,...O.parameters?.docs?.source}}}})))()}export{A as a,S as i,D as n,b as o,E as r,x as s,T as t};