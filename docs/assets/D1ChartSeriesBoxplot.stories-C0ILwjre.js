import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{bi as e,yi as u}from"./iframe-DcaNqZNv.js";import{n as a}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as c,o,t}from"./wiki-_4Is9OVk.js";import{i,n as s,r as p,t as m}from"./D1ChartSeriesBoxplot-B0Yw9Jye.js";var h,g,_,v;function y(){return(y=n((()=>{t(),i(),h=[{name:`borderRadius`,type:`number`},{name:`boxStyle`,type:`string`,option:[`tinted`,`filled`,`outlined`]},{name:`data`,type:`ChartDataList`},{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`focusIndex`,type:`number`},{name:`gridLines`,type:`ChartGridLineList`},{name:`height`,type:`number`},{name:`label`,type:`string`},{name:`maxPoints`,type:`number`},{name:`maxSize`,type:`number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`name`,type:`string`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`resolution`,type:`number`},{name:`showOutliers`,type:`boolean`},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`strokeWidth`,type:`number`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`width`,type:`number`}],g=[],_=[],v={component:`ChartSeriesBoxplot`,props:h,slots:g,events:_,defaults:p,wikiDesign:c}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,l,a)})))()}var S=r({ChartSeriesBoxplot:()=>T,ChartSeriesBoxplotTestOutliersAndStyles:()=>E,__namedExportsOrder:()=>D,default:()=>w}),C,w,T,E,D;function O(){return(O=n((()=>{u(),s(),x(),e(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartSeriesBoxplot`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1ChartSeriesBoxplot:m},setup:()=>({args:n}),template:`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesBoxplot
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 2"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, min: 12, q1: 28, median: 44, q3: 62, max: 80, outliers: [95] }, { x: 1, min: 18, q1: 35, median: 52, q3: 70, max: 86 }, { x: 2, min: 10, q1: 22, median: 38, q3: 54, max: 72, outliers: [4, 88] }]"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chartSeriesBoxplot`);await C(r).toBeInTheDocument(),await C(r).toHaveAttribute(`aria-hidden`,`true`),await C(r?.querySelectorAll(`.d1-chartSeriesBoxplot__box`).length).toBe(3)}},E={name:`Тест: Стили ящика и выбросы`,render:()=>({components:{D1ChartSeriesBoxplot:m},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">filled + outliers</div>
            <D1ChartSeriesBoxplot
              data-testid="boxplot-test"
              :width="240"
              :height="140"
              box-style="filled"
              show-outliers
              :min-x="0"
              :max-x="1"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, min: 15, q1: 30, median: 48, q3: 65, max: 82, outliers: [96] }, { x: 1, min: 20, q1: 35, median: 55, q3: 72, max: 88, outliers: [8] }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="boxplot-test"]`);await C(r).toHaveClass(`d1-chartSeriesBoxplot--boxStyle--filled`),await C(r?.querySelectorAll(`.d1-chartSeriesBoxplot__outlier`).length).toBe(2)}},D=[`ChartSeriesBoxplot`,`ChartSeriesBoxplotTestOutliersAndStyles`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesBoxplot },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesBoxplot
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 2"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, min: 12, q1: 28, median: 44, q3: 62, max: 80, outliers: [95] }, { x: 1, min: 18, q1: 35, median: 52, q3: 70, max: 86 }, { x: 2, min: 10, q1: 22, median: 38, q3: 54, max: 72, outliers: [4, 88] }]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesBoxplot')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelectorAll('.d1-chartSeriesBoxplot__box').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Стили ящика и выбросы',
  render: () => ({
    components: { D1ChartSeriesBoxplot },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">filled + outliers</div>
            <D1ChartSeriesBoxplot
              data-testid="boxplot-test"
              :width="240"
              :height="140"
              box-style="filled"
              show-outliers
              :min-x="0"
              :max-x="1"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, min: 15, q1: 30, median: 48, q3: 65, max: 82, outliers: [96] }, { x: 1, min: 20, q1: 35, median: 55, q3: 72, max: 88, outliers: [8] }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="boxplot-test"]')
    await expect(element).toHaveClass('d1-chartSeriesBoxplot--boxStyle--filled')
    await expect(element?.querySelectorAll('.d1-chartSeriesBoxplot__outlier').length).toBe(2)
  }
}`,...E.parameters?.docs?.source}}}})))()}export{x as a,b as i,S as n,O as r,T as t};