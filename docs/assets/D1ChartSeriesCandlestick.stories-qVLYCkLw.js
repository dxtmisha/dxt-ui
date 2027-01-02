import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{bi as e,yi as u}from"./iframe-DcaNqZNv.js";import{n as a}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as c,o,t}from"./wiki-_4Is9OVk.js";import{i,n as s,r as p,t as m}from"./D1ChartSeriesCandlestick-B8ZQSJLw.js";var h,g,_,v;function y(){return(y=n((()=>{t(),i(),h=[{name:`borderRadius`,type:`number`},{name:`candleStyle`,type:`string`,option:[`filled`,`hollow`]},{name:`data`,type:`ChartDataList`},{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`focusIndex`,type:`number`},{name:`gridLines`,type:`ChartGridLineList`},{name:`height`,type:`number`},{name:`label`,type:`string`},{name:`maxPoints`,type:`number`},{name:`maxSize`,type:`number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`name`,type:`string`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`paletteNegative`,type:`string`},{name:`palettePositive`,type:`string`},{name:`resolution`,type:`number`},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`wickWidth`,type:`number`},{name:`width`,type:`number`}],g=[],_=[],v={component:`ChartSeriesCandlestick`,props:h,slots:g,events:_,defaults:p,wikiDesign:c}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,l,a)})))()}var S=r({ChartSeriesCandlestick:()=>T,ChartSeriesCandlestickTestHollowAndStatuses:()=>E,__namedExportsOrder:()=>D,default:()=>w}),C,w,T,E,D;function O(){return(O=n((()=>{u(),s(),x(),e(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartSeriesCandlestick`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1ChartSeriesCandlestick:m},setup:()=>({args:n}),template:`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesCandlestick
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 85"
        :max-y="args.maxY ?? 135"
        :data="args.data ?? [{ x: 0, open: 100, high: 120, low: 95, close: 115 }, { x: 1, open: 115, high: 118, low: 96, close: 102 }, { x: 2, open: 102, high: 112, low: 98, close: 102 }, { x: 3, open: 104, high: 130, low: 101, close: 126 }]"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chartSeriesCandlestick`);await C(r).toBeInTheDocument(),await C(r).toHaveAttribute(`aria-hidden`,`true`),await C(r?.querySelectorAll(`.d1-chartSeriesCandlestick__item`).length).toBe(4)}},E={name:`Тест: Полый стиль и статусы тренда`,render:()=>({components:{D1ChartSeriesCandlestick:m},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">hollow</div>
            <D1ChartSeriesCandlestick
              data-testid="candlestick-test"
              :width="240"
              :height="140"
              candle-style="hollow"
              :focus-index="0"
              :min-x="0"
              :max-x="2"
              :min-y="85"
              :max-y="130"
              :data="[{ x: 0, open: 95, high: 120, low: 90, close: 115 }, { x: 1, open: 115, high: 118, low: 95, close: 100 }, { x: 2, open: 105, high: 112, low: 98, close: 105 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="candlestick-test"]`)?.querySelectorAll(`.d1-chartSeriesCandlestick__item`);await C(r?.length).toBe(3),await C(r?.[0]).toHaveClass(`d1-chartSeriesCandlestick__item--positive`),await C(r?.[1]).toHaveClass(`d1-chartSeriesCandlestick__item--negative`),await C(r?.[2]).toHaveClass(`d1-chartSeriesCandlestick__item--neutral`)}},D=[`ChartSeriesCandlestick`,`ChartSeriesCandlestickTestHollowAndStatuses`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesCandlestick },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesCandlestick
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 3"
        :min-y="args.minY ?? 85"
        :max-y="args.maxY ?? 135"
        :data="args.data ?? [{ x: 0, open: 100, high: 120, low: 95, close: 115 }, { x: 1, open: 115, high: 118, low: 96, close: 102 }, { x: 2, open: 102, high: 112, low: 98, close: 102 }, { x: 3, open: 104, high: 130, low: 101, close: 126 }]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesCandlestick')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelectorAll('.d1-chartSeriesCandlestick__item').length).toBe(4)
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Полый стиль и статусы тренда',
  render: () => ({
    components: { D1ChartSeriesCandlestick },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label">hollow</div>
            <D1ChartSeriesCandlestick
              data-testid="candlestick-test"
              :width="240"
              :height="140"
              candle-style="hollow"
              :focus-index="0"
              :min-x="0"
              :max-x="2"
              :min-y="85"
              :max-y="130"
              :data="[{ x: 0, open: 95, high: 120, low: 90, close: 115 }, { x: 1, open: 115, high: 118, low: 95, close: 100 }, { x: 2, open: 105, high: 112, low: 98, close: 105 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector('[data-testid="candlestick-test"]')
    const items = element?.querySelectorAll('.d1-chartSeriesCandlestick__item')
    await expect(items?.length).toBe(3)
    await expect(items?.[0]).toHaveClass('d1-chartSeriesCandlestick__item--positive')
    await expect(items?.[1]).toHaveClass('d1-chartSeriesCandlestick__item--negative')
    await expect(items?.[2]).toHaveClass('d1-chartSeriesCandlestick__item--neutral')
  }
}`,...E.parameters?.docs?.source}}}})))()}export{x as a,b as i,S as n,O as r,T as t};