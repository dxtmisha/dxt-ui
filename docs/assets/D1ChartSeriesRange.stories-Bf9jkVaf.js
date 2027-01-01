import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as u}from"./wiki-DYkaeY2K.js";import{i,n as c,r as p,t as m}from"./D1ChartSeriesRange-2-EEO_fq.js";var h,g,_,v;function y(){return(y=n((()=>{u(),i(),h=[{name:`areaStyle`,type:`string`,option:[`tinted`,`soft`,`gradient`,`filled`]},{name:`connectNulls`,type:`boolean`},{name:`curve`,type:`string`,option:[`smooth`,`linear`,`step`,`stepBefore`,`stepAfter`]},{name:`data`,type:`ChartDataList`},{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`gridLines`,type:`ChartGridLineList`},{name:`height`,type:`number`},{name:`label`,type:`string`},{name:`lineStyle`,type:`string`,option:[`solid`,`dashed`,`dotted`]},{name:`maxPoints`,type:`number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`name`,type:`string`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`resolution`,type:`number`},{name:`showBoundaries`,type:`boolean`},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`width`,type:`number`}],g=[],_=[],v={component:`ChartSeriesRange`,props:h,slots:g,events:_,defaults:p,wikiDesign:l}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,s,t)})))()}var S=r({ChartSeriesRange:()=>T,ChartSeriesRangeTestBoundariesAndGaps:()=>E,__namedExportsOrder:()=>D,default:()=>w}),C,w,T,E,D;function O(){return(O=n((()=>{e(),c(),x(),a(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartSeriesRange`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1ChartSeriesRange:m},setup:()=>({args:n}),template:`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesRange
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: [20, 45] }, { x: 1, y: [35, 70] }, { x: 2, y: [30, 62] }, { x: 3, y: [45, 85] }]"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chartSeriesRange`);await C(r).toBeInTheDocument(),await C(r).toHaveAttribute(`aria-hidden`,`true`),await C(r?.querySelector(`.d1-chartSeriesRange__area`)).toBeInTheDocument()}},E={name:`Тест: Границы и обработка пропусков null`,render:()=>({components:{D1ChartSeriesRange:m},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">boundaries + gap</div>
            <D1ChartSeriesRange
              data-testid="range-test"
              :width="240"
              :height="140"
              show-boundaries
              area-style="gradient"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: [15, 35] }, { x: 1, y: [25, 55] }, { x: 2, y: null }, { x: 3, y: [35, 65] }, { x: 4, y: [40, 80] }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="range-test"]`);await C(r?.querySelectorAll(`.d1-chartSeriesRange__boundary`).length).toBe(2),await C(r?.querySelector(`linearGradient`)).toBeInTheDocument()}},D=[`ChartSeriesRange`,`ChartSeriesRangeTestBoundariesAndGaps`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesRange },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesRange
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: [20, 45] }, { x: 1, y: [35, 70] }, { x: 2, y: [30, 62] }, { x: 3, y: [45, 85] }]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesRange')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelector('.d1-chartSeriesRange__area')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Границы и обработка пропусков null',
  render: () => ({
    components: { D1ChartSeriesRange },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">boundaries + gap</div>
            <D1ChartSeriesRange
              data-testid="range-test"
              :width="240"
              :height="140"
              show-boundaries
              area-style="gradient"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: [15, 35] }, { x: 1, y: [25, 55] }, { x: 2, y: null }, { x: 3, y: [35, 65] }, { x: 4, y: [40, 80] }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="range-test"]')
    await expect(element?.querySelectorAll('.d1-chartSeriesRange__boundary').length).toBe(2)
    await expect(element?.querySelector('linearGradient')).toBeInTheDocument()
  }
}`,...E.parameters?.docs?.source}}}})))()}export{x as a,b as i,S as n,O as r,T as t};