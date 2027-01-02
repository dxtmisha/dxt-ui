import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{bi as e,yi as u}from"./iframe-DcaNqZNv.js";import{n as a}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as c,o,t}from"./wiki-_4Is9OVk.js";import{i,n as s,r as p,t as m}from"./D1ChartReferenceLine-C1_0FLze.js";var h,g,_,v;function y(){return(y=n((()=>{t(),i(),h=[{name:`data`,type:`ChartDataList`},{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`gridLines`,type:`ChartGridLineList`},{name:`height`,type:`number`},{name:`label`,type:`string`},{name:`lineStyle`,type:`string`,option:[`solid`,`dashed`,`dotted`]},{name:`maxPoints`,type:`number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`name`,type:`string`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`resolution`,type:`number`},{name:`showLabel`,type:`boolean`},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`width`,type:`number`}],g=[],_=[],v={component:`ChartReferenceLine`,props:h,slots:g,events:_,defaults:p,wikiDesign:c}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,l,a)})))()}var S=r({ChartReferenceLine:()=>T,ChartReferenceLineLabels:()=>D,ChartReferenceLineStyle:()=>E,ChartReferenceLineTestScaleAndBoundaries:()=>O,__namedExportsOrder:()=>k,default:()=>w}),C,w,T,E,D,O,k;function A(){return(A=n((()=>{u(),s(),x(),e(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartReferenceLine`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1ChartReferenceLine:m},setup:()=>({args:n}),template:`
      <div style="position: relative; width: 320px; height: 140px;">
      <D1ChartReferenceLine
        v-bind="args"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: 60, label: 'Target' }]"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chartReferenceLine`);await C(r).toBeInTheDocument(),await C(r).toHaveAttribute(`aria-hidden`,`true`);let e=r?.querySelectorAll(`.d1-chartReferenceLine__item`);await C(e?.length).toBeGreaterThan(0)}},E={name:`Стиль линии`,render:()=>({components:{D1ChartReferenceLine:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">solid</div>
            <D1ChartReferenceLine
              data-testid="ref-style-solid"
              line-style="solid"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Solid' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed</div>
            <D1ChartReferenceLine
              data-testid="ref-style-dashed"
              line-style="dashed"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Dashed' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted</div>
            <D1ChartReferenceLine
              data-testid="ref-style-dotted"
              line-style="dotted"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Dotted' }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{await C(n.querySelector(`[data-testid="ref-style-solid"]`)).toHaveClass(`d1-chartReferenceLine--lineStyle--solid`),await C(n.querySelector(`[data-testid="ref-style-dashed"]`)).toHaveClass(`d1-chartReferenceLine--lineStyle--dashed`),await C(n.querySelector(`[data-testid="ref-style-dotted"]`)).toHaveClass(`d1-chartReferenceLine--lineStyle--dotted`)}},D={name:`Подписи порогов`,render:()=>({components:{D1ChartReferenceLine:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showLabel: true</div>
            <D1ChartReferenceLine
              data-testid="ref-label-on"
              :show-label="true"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 70, label: 'Limit' }, { x: 0, y: 20, label: 0 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showLabel: false</div>
            <D1ChartReferenceLine
              data-testid="ref-label-off"
              :show-label="false"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 70, label: 'Hidden' }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="ref-label-on"]`),e=n.querySelector(`[data-testid="ref-label-off"]`);await C(r?.querySelectorAll(`.d1-chartReferenceLine__label`).length).toBe(2),await C(r?.textContent).toContain(`0`),await C(e?.querySelectorAll(`.d1-chartReferenceLine__label`).length).toBe(0)}},O={name:`Тест: Пустые подписи, name, label и параметры шкалы`,render:()=>({components:{D1ChartReferenceLine:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty label suppressed</div>
            <D1ChartReferenceLine
              data-testid="ref-test-boundary"
              name="sla"
              label="SLA"
              palette="warning"
              direction="x"
              :width="320"
              :height="140"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="0"
              :padding-y="0"
              :padding-top="0"
              :tick-count-x="2"
              :tick-count-y="2"
              stacked-x
              stacked-y
              :data="[{ x: 0, y: 50, label: '' }, { x: 0, y: 80, label: 'Max' }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="ref-test-boundary"]`);await C(r?.querySelectorAll(`.d1-chartReferenceLine__item`).length).toBe(2),await C(r?.querySelectorAll(`.d1-chartReferenceLine__label`).length).toBe(1),await C(r?.querySelector(`.d1-chartReferenceLine__label`)?.textContent).toBe(`Max`)}},k=[`ChartReferenceLine`,`ChartReferenceLineStyle`,`ChartReferenceLineLabels`,`ChartReferenceLineTestScaleAndBoundaries`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartReferenceLine },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 140px;">
      <D1ChartReferenceLine
        v-bind="args"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: 60, label: 'Target' }]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartReferenceLine')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    const items = component?.querySelectorAll('.d1-chartReferenceLine__item')
    await expect(items?.length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Стиль линии',
  render: () => ({
    components: { D1ChartReferenceLine },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">solid</div>
            <D1ChartReferenceLine
              data-testid="ref-style-solid"
              line-style="solid"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Solid' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed</div>
            <D1ChartReferenceLine
              data-testid="ref-style-dashed"
              line-style="dashed"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Dashed' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted</div>
            <D1ChartReferenceLine
              data-testid="ref-style-dotted"
              line-style="dotted"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 50, label: 'Dotted' }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="ref-style-solid"]')).toHaveClass('d1-chartReferenceLine--lineStyle--solid')
    await expect(canvasElement.querySelector('[data-testid="ref-style-dashed"]')).toHaveClass('d1-chartReferenceLine--lineStyle--dashed')
    await expect(canvasElement.querySelector('[data-testid="ref-style-dotted"]')).toHaveClass('d1-chartReferenceLine--lineStyle--dotted')
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Подписи порогов',
  render: () => ({
    components: { D1ChartReferenceLine },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showLabel: true</div>
            <D1ChartReferenceLine
              data-testid="ref-label-on"
              :show-label="true"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 70, label: 'Limit' }, { x: 0, y: 20, label: 0 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showLabel: false</div>
            <D1ChartReferenceLine
              data-testid="ref-label-off"
              :show-label="false"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 70, label: 'Hidden' }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const labelOn = canvasElement.querySelector('[data-testid="ref-label-on"]')
    const labelOff = canvasElement.querySelector('[data-testid="ref-label-off"]')
    await expect(labelOn?.querySelectorAll('.d1-chartReferenceLine__label').length).toBe(2)
    await expect(labelOn?.textContent).toContain('0')
    await expect(labelOff?.querySelectorAll('.d1-chartReferenceLine__label').length).toBe(0)
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пустые подписи, name, label и параметры шкалы',
  render: () => ({
    components: { D1ChartReferenceLine },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty label suppressed</div>
            <D1ChartReferenceLine
              data-testid="ref-test-boundary"
              name="sla"
              label="SLA"
              palette="warning"
              direction="x"
              :width="320"
              :height="140"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="0"
              :padding-y="0"
              :padding-top="0"
              :tick-count-x="2"
              :tick-count-y="2"
              stacked-x
              stacked-y
              :data="[{ x: 0, y: 50, label: '' }, { x: 0, y: 80, label: 'Max' }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('[data-testid="ref-test-boundary"]')
    await expect(component?.querySelectorAll('.d1-chartReferenceLine__item').length).toBe(2)
    await expect(component?.querySelectorAll('.d1-chartReferenceLine__label').length).toBe(1)
    await expect(component?.querySelector('.d1-chartReferenceLine__label')?.textContent).toBe('Max')
  }
}`,...O.parameters?.docs?.source}}}})))()}export{A as a,S as i,D as n,b as o,E as r,x as s,T as t};