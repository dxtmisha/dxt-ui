import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as u}from"./wiki-DYkaeY2K.js";import{i,n as c,r as p,t as m}from"./D1ChartSeriesWaterfall-hsml4cmS.js";var h,g,_,v;function y(){return(y=n((()=>{u(),i(),h=[{name:`barStyle`,type:`string`,option:[`filled`,`tinted`,`gradient`]},{name:`borderRadius`,type:`number`},{name:`coloredLabel`,type:`boolean`},{name:`data`,type:`ChartDataList`},{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`focusIndex`,type:`number`},{name:`gridLines`,type:`ChartGridLineList`},{name:`height`,type:`number`},{name:`label`,type:`string`},{name:`labelVisibility`,type:`string`,option:[`all`,`edge`,`start`,`end`,`none`]},{name:`maxPoints`,type:`number`},{name:`maxSize`,type:`number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`name`,type:`string`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`paletteNegative`,type:`string`},{name:`palettePositive`,type:`string`},{name:`paletteTotal`,type:`string`},{name:`resolution`,type:`number`},{name:`showConnectors`,type:`boolean`},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`width`,type:`number`}],g=[],_=[],v={component:`ChartSeriesWaterfall`,props:h,slots:g,events:_,defaults:p,wikiDesign:l}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,s,t)})))()}var S=r({ChartSeriesWaterfall:()=>T,ChartSeriesWaterfallTestStatusesAndLabels:()=>E,__namedExportsOrder:()=>D,default:()=>w}),C,w,T,E,D;function O(){return(O=n((()=>{e(),c(),x(),a(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartSeriesWaterfall`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1ChartSeriesWaterfall:m},setup:()=>({args:n}),template:`
      <div style="position: relative; width: 360px; height: 180px;">
      <D1ChartSeriesWaterfall
        v-bind="args"
        :width="args.width ?? 360"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 180"
        :data="args.data ?? [{ x: 0, y: 120 }, { x: 1, y: 45 }, { x: 2, y: -55 }, { x: 3, isTotal: true }]"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chartSeriesWaterfall`);await C(r).toBeInTheDocument(),await C(r).toHaveAttribute(`aria-hidden`,`true`),await C(r?.querySelectorAll(`.d1-chartSeriesWaterfall__bar`).length).toBe(4),await C(r?.querySelectorAll(`.d1-chartSeriesWaterfall__connector`).length).toBe(3)}},E={name:`Тест: Семантические статусы и соединители`,render:()=>({components:{D1ChartSeriesWaterfall:m},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">waterfall</div>
            <D1ChartSeriesWaterfall
              data-testid="waterfall-test"
              :width="260"
              :height="150"
              bar-style="tinted"
              label-visibility="all"
              :min-x="0"
              :max-x="2"
              :min-y="0"
              :max-y="140"
              :data="[{ x: 0, y: 100 }, { x: 1, y: -35 }, { x: 2, isTotal: true }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="waterfall-test"]`)?.querySelectorAll(`.d1-chartSeriesWaterfall__bar`);await C(r?.length).toBe(3),await C(r?.[0]).toHaveClass(`d1-chartSeriesWaterfall__bar--positive`),await C(r?.[1]).toHaveClass(`d1-chartSeriesWaterfall__bar--negative`),await C(r?.[2]).toHaveClass(`d1-chartSeriesWaterfall__bar--total`)}},D=[`ChartSeriesWaterfall`,`ChartSeriesWaterfallTestStatusesAndLabels`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesWaterfall },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 360px; height: 180px;">
      <D1ChartSeriesWaterfall
        v-bind="args"
        :width="args.width ?? 360"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 180"
        :data="args.data ?? [{ x: 0, y: 120 }, { x: 1, y: 45 }, { x: 2, y: -55 }, { x: 3, isTotal: true }]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesWaterfall')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelectorAll('.d1-chartSeriesWaterfall__bar').length).toBe(4)
    await expect(component?.querySelectorAll('.d1-chartSeriesWaterfall__connector').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Семантические статусы и соединители',
  render: () => ({
    components: { D1ChartSeriesWaterfall },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">waterfall</div>
            <D1ChartSeriesWaterfall
              data-testid="waterfall-test"
              :width="260"
              :height="150"
              bar-style="tinted"
              label-visibility="all"
              :min-x="0"
              :max-x="2"
              :min-y="0"
              :max-y="140"
              :data="[{ x: 0, y: 100 }, { x: 1, y: -35 }, { x: 2, isTotal: true }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="waterfall-test"]')
    const bars = element?.querySelectorAll('.d1-chartSeriesWaterfall__bar')
    await expect(bars?.length).toBe(3)
    await expect(bars?.[0]).toHaveClass('d1-chartSeriesWaterfall__bar--positive')
    await expect(bars?.[1]).toHaveClass('d1-chartSeriesWaterfall__bar--negative')
    await expect(bars?.[2]).toHaveClass('d1-chartSeriesWaterfall__bar--total')
  }
}`,...E.parameters?.docs?.source}}}})))()}export{x as a,b as i,S as n,O as r,T as t};