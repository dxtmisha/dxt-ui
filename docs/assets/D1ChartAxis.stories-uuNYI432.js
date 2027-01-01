import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as u}from"./iframe-BzIxgMt0.js";import{n as a}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{i,n as c,r as p,t as m}from"./D1ChartAxis-nbc9RT3G.js";var h,g,_,v;function y(){return(y=n((()=>{t(),i(),h=[{name:`axis`,type:`string`,option:[`x`,`y`]},{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`gridLines`,type:`ChartGridLineList`},{name:`height`,type:`number`},{name:`items`,type:`readonly ChartAxisInputItem[]`},{name:`maxPoints`,type:`number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`resolution`,type:`number`},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`width`,type:`number`}],g=[],_=[],v={component:`ChartAxis`,props:h,slots:g,events:_,defaults:p,wikiDesign:l}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,s,a)})))()}var S=r({ChartAxis:()=>T,ChartAxisCustomItems:()=>D,ChartAxisDirection:()=>E,ChartAxisTestBoundariesAndPriority:()=>k,ChartAxisTestScaleAndGridLines:()=>O,__namedExportsOrder:()=>A,default:()=>w}),C,w,T,E,D,O,k,A;function j(){return(j=n((()=>{e(),c(),x(),u(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartAxis`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1ChartAxis:m},setup:()=>({args:n}),template:`
      <div style="position: relative; width: 320px; height: 120px; padding: 16px;">
      <D1ChartAxis
        v-bind="args"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 100"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :tick-count-x="args.tickCountX ?? 5"
        :tick-count-y="args.tickCountY ?? 4"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chartAxis`);await C(r).toBeInTheDocument(),await C(r).toHaveAttribute(`aria-hidden`,`true`);let e=r?.querySelectorAll(`.d1-chartAxis__item`);await C(e?.length).toBeGreaterThan(0)}},E={name:`Направление оси`,render:()=>({components:{D1ChartAxis:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis: x</div>
            <D1ChartAxis
              data-testid="axis-direction-x"
              axis="x"
              :min-x="0"
              :max-x="100"
              :tick-count-x="5"
              style="width: 100%;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis: y</div>
            <D1ChartAxis
              data-testid="axis-direction-y"
              axis="y"
              :min-y="0"
              :max-y="100"
              :tick-count-y="4"
              style="height: 100%;"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="axis-direction-x"]`),e=n.querySelector(`[data-testid="axis-direction-y"]`);await C(r).toHaveClass(`d1-chartAxis--axis--x`),await C(e).toHaveClass(`d1-chartAxis--axis--y`),await C(r?.querySelectorAll(`.d1-chartAxis__item`).length).toBe(5),await C(e?.querySelectorAll(`.d1-chartAxis__item`).length).toBe(4),await C(e?.textContent).toMatch(/33[.,]3/),await C(e?.textContent).toMatch(/66[.,]7/)}},D={name:`Пользовательские элементы`,render:()=>({components:{D1ChartAxis:m},setup(){return{axisItems:[{key:`zero`,label:0,position:`0%`,priority:!0},{key:`hidden-null`,label:null,position:`25%`},{key:`hidden-empty`,label:``,position:`35%`},{key:`middle`,label:`Mid`,labelShort:`M`,position:`50%`},{key:`end`,label:`May`,labelShort:`M`,labelSecondary:`2026`,position:`100%`,priority:!0}]}},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">explicit items (0, short, secondary)</div>
            <D1ChartAxis
              data-testid="axis-custom-items"
              axis="x"
              :items="axisItems"
              style="width: 100%;"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="axis-custom-items"]`)?.querySelectorAll(`.d1-chartAxis__item`);await C(r?.length).toBe(3),await C(r?.[0]?.querySelector(`.d1-chartAxis__value .d1-chartAxis__label`)?.textContent).toBe(`0`),await C(r?.[2]?.querySelector(`.d1-chartAxis__secondary`)?.textContent).toBe(`2026`),await C(r?.[2]?.querySelector(`.d1-chartAxis__value`)).toHaveAttribute(`data-chart-label-priority`,`true`)}},O={name:`Тест: Границы шкалы, отступы, stacked и пользовательские gridLines`,render:()=>({components:{D1ChartAxis:m},setup(){return{customGridLines:[{name:`target`,y:50,label:`Target`,labelSecondary:`Goal`},{name:`hidden`,y:75,label:`Hidden`,showLabel:!1}]}},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis=y + gridLines + padding</div>
            <D1ChartAxis
              data-testid="axis-test-grid"
              axis="y"
              direction="x"
              :width="300"
              :height="160"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="10"
              :padding-y="5"
              :padding-top="5"
              :tick-count-x="3"
              :tick-count-y="3"
              stacked-x
              stacked-y
              :grid-lines="customGridLines"
              style="height: 100%;"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="axis-test-grid"]`),e=r?.textContent??``;await C(r).toHaveClass(`d1-chartAxis--axis--y`),await C(e).toContain(`Target`),await C(e).toContain(`Goal`),await C(e).not.toContain(`Hidden`)}},k={name:`Тест: Крайний paddingX=50 и дедупликация повторяющихся ключей`,render:()=>({components:{D1ChartAxis:m},setup(){return{duplicateItems:[{key:`dup`,label:0,position:`0%`,priority:!0},{key:`dup`,label:100,position:`100%`}]}},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">paddingX=50 ticks</div>
            <D1ChartAxis
              data-testid="axis-test-pad50"
              axis="x"
              :min-x="0"
              :max-x="100"
              :padding-x="50"
              :tick-count-x="4"
              style="width: 100%;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">duplicate keys</div>
            <D1ChartAxis
              data-testid="axis-test-dup"
              axis="x"
              :items="duplicateItems"
              style="width: 100%;"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="axis-test-pad50"]`),e=n.querySelector(`[data-testid="axis-test-dup"]`);await C(r?.querySelectorAll(`.d1-chartAxis__item`).length).toBe(4),await C(e?.querySelectorAll(`.d1-chartAxis__item`).length).toBe(2)}},A=[`ChartAxis`,`ChartAxisDirection`,`ChartAxisCustomItems`,`ChartAxisTestScaleAndGridLines`,`ChartAxisTestBoundariesAndPriority`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartAxis },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 120px; padding: 16px;">
      <D1ChartAxis
        v-bind="args"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 100"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :tick-count-x="args.tickCountX ?? 5"
        :tick-count-y="args.tickCountY ?? 4"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartAxis')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    const items = component?.querySelectorAll('.d1-chartAxis__item')
    await expect(items?.length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Направление оси',
  render: () => ({
    components: { D1ChartAxis },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis: x</div>
            <D1ChartAxis
              data-testid="axis-direction-x"
              axis="x"
              :min-x="0"
              :max-x="100"
              :tick-count-x="5"
              style="width: 100%;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis: y</div>
            <D1ChartAxis
              data-testid="axis-direction-y"
              axis="y"
              :min-y="0"
              :max-y="100"
              :tick-count-y="4"
              style="height: 100%;"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const axisX = canvasElement.querySelector('[data-testid="axis-direction-x"]')
    const axisY = canvasElement.querySelector('[data-testid="axis-direction-y"]')

    await expect(axisX).toHaveClass('d1-chartAxis--axis--x')
    await expect(axisY).toHaveClass('d1-chartAxis--axis--y')
    await expect(axisX?.querySelectorAll('.d1-chartAxis__item').length).toBe(5)
    await expect(axisY?.querySelectorAll('.d1-chartAxis__item').length).toBe(4)
    await expect(axisY?.textContent).toMatch(/33[.,]3/)
    await expect(axisY?.textContent).toMatch(/66[.,]7/)
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Пользовательские элементы',
  render: () => ({
    components: { D1ChartAxis },
    setup() {
      const axisItems = [
        { key: 'zero', label: 0, position: '0%', priority: true },
        { key: 'hidden-null', label: null, position: '25%' },
        { key: 'hidden-empty', label: '', position: '35%' },
        { key: 'middle', label: 'Mid', labelShort: 'M', position: '50%' },
        { key: 'end', label: 'May', labelShort: 'M', labelSecondary: '2026', position: '100%', priority: true }
      ]
      return { axisItems }
    },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">explicit items (0, short, secondary)</div>
            <D1ChartAxis
              data-testid="axis-custom-items"
              axis="x"
              :items="axisItems"
              style="width: 100%;"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const axis = canvasElement.querySelector('[data-testid="axis-custom-items"]')
    const items = axis?.querySelectorAll('.d1-chartAxis__item')
    await expect(items?.length).toBe(3)
    await expect(items?.[0]?.querySelector('.d1-chartAxis__value .d1-chartAxis__label')?.textContent).toBe('0')
    await expect(items?.[2]?.querySelector('.d1-chartAxis__secondary')?.textContent).toBe('2026')
    await expect(items?.[2]?.querySelector('.d1-chartAxis__value')).toHaveAttribute('data-chart-label-priority', 'true')
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Границы шкалы, отступы, stacked и пользовательские gridLines',
  render: () => ({
    components: { D1ChartAxis },
    setup() {
      const customGridLines = [
        { name: 'target', y: 50, label: 'Target', labelSecondary: 'Goal' },
        { name: 'hidden', y: 75, label: 'Hidden', showLabel: false }
      ]
      return { customGridLines }
    },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">axis=y + gridLines + padding</div>
            <D1ChartAxis
              data-testid="axis-test-grid"
              axis="y"
              direction="x"
              :width="300"
              :height="160"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :padding-x="10"
              :padding-y="5"
              :padding-top="5"
              :tick-count-x="3"
              :tick-count-y="3"
              stacked-x
              stacked-y
              :grid-lines="customGridLines"
              style="height: 100%;"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const axis = canvasElement.querySelector('[data-testid="axis-test-grid"]')
    const text = axis?.textContent ?? ''
    await expect(axis).toHaveClass('d1-chartAxis--axis--y')
    await expect(text).toContain('Target')
    await expect(text).toContain('Goal')
    await expect(text).not.toContain('Hidden')
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Крайний paddingX=50 и дедупликация повторяющихся ключей',
  render: () => ({
    components: { D1ChartAxis },
    setup() {
      const duplicateItems = [
        { key: 'dup', label: 0, position: '0%', priority: true },
        { key: 'dup', label: 100, position: '100%' }
      ]
      return { duplicateItems }
    },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">paddingX=50 ticks</div>
            <D1ChartAxis
              data-testid="axis-test-pad50"
              axis="x"
              :min-x="0"
              :max-x="100"
              :padding-x="50"
              :tick-count-x="4"
              style="width: 100%;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible" style="padding: 24px;">
            <div class="wiki-storybook-item__label">duplicate keys</div>
            <D1ChartAxis
              data-testid="axis-test-dup"
              axis="x"
              :items="duplicateItems"
              style="width: 100%;"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const pad50 = canvasElement.querySelector('[data-testid="axis-test-pad50"]')
    const dup = canvasElement.querySelector('[data-testid="axis-test-dup"]')
    await expect(pad50?.querySelectorAll('.d1-chartAxis__item').length).toBe(4)
    await expect(dup?.querySelectorAll('.d1-chartAxis__item').length).toBe(2)
  }
}`,...k.parameters?.docs?.source}}}})))()}export{j as a,S as i,D as n,b as o,E as r,x as s,T as t};