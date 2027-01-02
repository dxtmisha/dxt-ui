import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{bi as e,yi as u}from"./iframe-DcaNqZNv.js";import{n as a}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as c,o,t}from"./wiki-_4Is9OVk.js";import{i,n as s,r as p,t as m}from"./D1ChartSeriesHeatmap-BqMrrxD6.js";var h,g,_,v;function y(){return(y=n((()=>{t(),i(),h=[{name:`cellGap`,type:`number`},{name:`cellRadius`,type:`number`},{name:`coloredLabel`,type:`boolean`},{name:`data`,type:`ChartDataList`},{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`focusIndex`,type:`number`},{name:`gridLines`,type:`ChartGridLineList`},{name:`height`,type:`number`},{name:`label`,type:`string`},{name:`labelVisibility`,type:`string`,option:[`all`,`edge`,`start`,`end`,`none`]},{name:`maxOpacity`,type:`number`},{name:`maxPoints`,type:`number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minOpacity`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`name`,type:`string`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`resolution`,type:`number`},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`width`,type:`number`}],g=[],_=[],v={component:`ChartSeriesHeatmap`,props:h,slots:g,events:_,defaults:p,wikiDesign:c}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,l,a)})))()}var S=r({ChartSeriesHeatmap:()=>T,ChartSeriesHeatmapTestFocusAndLabels:()=>E,__namedExportsOrder:()=>D,default:()=>w}),C,w,T,E,D;function O(){return(O=n((()=>{u(),s(),x(),e(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartSeriesHeatmap`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1ChartSeriesHeatmap:m},setup:()=>({args:n}),template:`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesHeatmap
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? -0.5"
        :max-x="args.maxX ?? 2.5"
        :min-y="args.minY ?? -0.5"
        :max-y="args.maxY ?? 1.5"
        :data="args.data ?? [{ x: 0, y: 0, value: 15 }, { x: 1, y: 0, value: 55 }, { x: 2, y: 0, value: 90 }, { x: 0, y: 1, value: 80 }, { x: 1, y: 1, value: 35 }, { x: 2, y: 1, value: 65 }]"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chartSeriesHeatmap`);await C(r).toBeInTheDocument(),await C(r).toHaveAttribute(`aria-hidden`,`true`),await C(r?.querySelectorAll(`.d1-chartSeriesHeatmap__cell`).length).toBe(6)}},E={name:`Тест: Фокус и подписи значений`,render:()=>({components:{D1ChartSeriesHeatmap:m},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">focus + labels</div>
            <D1ChartSeriesHeatmap
              data-testid="heatmap-test"
              :width="240"
              :height="140"
              :focus-index="1"
              colored-label
              label-visibility="all"
              :min-x="-0.5"
              :max-x="1.5"
              :min-y="-0.5"
              :max-y="1.5"
              :data="[{ x: 0, y: 0, value: 20 }, { x: 1, y: 0, value: 85 }, { x: 0, y: 1, value: 45 }, { x: 1, y: 1, value: 65 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="heatmap-test"]`),e=r?.querySelectorAll(`.d1-chartSeriesHeatmap__cell`);await C(e?.length).toBe(4),await C(e?.[1]).toHaveClass(`d1-chartSeriesHeatmap__cell--focus`),await C(r?.querySelectorAll(`.d1-chartSeriesHeatmap__label`).length).toBe(4)}},D=[`ChartSeriesHeatmap`,`ChartSeriesHeatmapTestFocusAndLabels`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesHeatmap },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesHeatmap
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? -0.5"
        :max-x="args.maxX ?? 2.5"
        :min-y="args.minY ?? -0.5"
        :max-y="args.maxY ?? 1.5"
        :data="args.data ?? [{ x: 0, y: 0, value: 15 }, { x: 1, y: 0, value: 55 }, { x: 2, y: 0, value: 90 }, { x: 0, y: 1, value: 80 }, { x: 1, y: 1, value: 35 }, { x: 2, y: 1, value: 65 }]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesHeatmap')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelectorAll('.d1-chartSeriesHeatmap__cell').length).toBe(6)
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Фокус и подписи значений',
  render: () => ({
    components: { D1ChartSeriesHeatmap },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">focus + labels</div>
            <D1ChartSeriesHeatmap
              data-testid="heatmap-test"
              :width="240"
              :height="140"
              :focus-index="1"
              colored-label
              label-visibility="all"
              :min-x="-0.5"
              :max-x="1.5"
              :min-y="-0.5"
              :max-y="1.5"
              :data="[{ x: 0, y: 0, value: 20 }, { x: 1, y: 0, value: 85 }, { x: 0, y: 1, value: 45 }, { x: 1, y: 1, value: 65 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="heatmap-test"]')
    const cells = element?.querySelectorAll('.d1-chartSeriesHeatmap__cell')
    await expect(cells?.length).toBe(4)
    await expect(cells?.[1]).toHaveClass('d1-chartSeriesHeatmap__cell--focus')
    await expect(element?.querySelectorAll('.d1-chartSeriesHeatmap__label').length).toBe(4)
  }
}`,...E.parameters?.docs?.source}}}})))()}export{x as a,b as i,S as n,O as r,T as t};