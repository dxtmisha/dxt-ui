import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{bi as a,yi as u}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as c,o,t}from"./wiki-_4Is9OVk.js";import{i,n as s,r as p,t as m}from"./D1ChartSeriesBar-BPK3nofm.js";var h,g,_,v;function y(){return(y=e((()=>{t(),i(),h=[{name:`barStyle`,type:`string`,option:[`filled`,`tinted`,`gradient`]},{name:`coloredLabel`,type:`boolean`},{name:`data`,type:`ChartDataList`},{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`floating`,type:`boolean`},{name:`focusIndex`,type:`number`},{name:`gridLines`,type:`ChartGridLineList`},{name:`height`,type:`number`},{name:`label`,type:`string`},{name:`labelVisibility`,type:`string`,option:[`all`,`edge`,`start`,`end`,`none`]},{name:`maxPoints`,type:`number`},{name:`maxSize`,type:`string | number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`name`,type:`string`},{name:`overlaid`,type:`boolean`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`resolution`,type:`number`},{name:`showConnectors`,type:`boolean`},{name:`showTrack`,type:`boolean`},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`width`,type:`number`}],g=[],_=[],v={component:`ChartSeriesBar`,props:h,slots:g,events:_,defaults:p,wikiDesign:c}})))()}var b;function x(){return(x=e((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,l,n)})))()}var S=r({ChartSeriesBar:()=>T,ChartSeriesBarConnectorsAndFloating:()=>O,ChartSeriesBarDirection:()=>E,ChartSeriesBarLabels:()=>k,ChartSeriesBarTestBoundariesAndFocus:()=>j,ChartSeriesBarTestRangesAndNegative:()=>A,ChartSeriesBarVariants:()=>D,__namedExportsOrder:()=>M,default:()=>w}),C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{u(),s(),x(),a(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartSeriesBar`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:e=>({components:{D1ChartSeriesBar:m},setup:()=>({args:e}),template:`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesBar
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 4"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 1, y: 30 }, { x: 2, y: 80 }, { x: 3, y: 55 }]"
      />
    </div>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-chartSeriesBar`);await C(r).toBeInTheDocument(),await C(r).toHaveAttribute(`aria-hidden`,`true`);let a=r?.querySelectorAll(`.d1-chartSeriesBar__item`);await C(a?.length).toBeGreaterThan(0)}},E={name:`Направление столбцов`,render:()=>({components:{D1ChartSeriesBar:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: x</div>
            <D1ChartSeriesBar
              data-testid="bar-dir-x"
              direction="x"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 80 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: y</div>
            <D1ChartSeriesBar
              data-testid="bar-dir-y"
              direction="y"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="4"
              :data="[{ x: 30, y: 1 }, { x: 80, y: 2 }, { x: 50, y: 3 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await C(e.querySelector(`[data-testid="bar-dir-x"]`)).toHaveClass(`d1-chartSeriesBar--direction--x`),await C(e.querySelector(`[data-testid="bar-dir-y"]`)).toHaveClass(`d1-chartSeriesBar--direction--y`)}},D={name:`Стили заливки столбцов`,render:()=>({components:{D1ChartSeriesBar:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">filled</div>
            <D1ChartSeriesBar
              data-testid="bar-style-filled"
              bar-style="filled"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">tinted</div>
            <D1ChartSeriesBar
              data-testid="bar-style-tinted"
              bar-style="tinted"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">gradient</div>
            <D1ChartSeriesBar
              data-testid="bar-style-gradient"
              bar-style="gradient"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await C(e.querySelector(`[data-testid="bar-style-filled"]`)).toHaveClass(`d1-chartSeriesBar--barStyle--filled`),await C(e.querySelector(`[data-testid="bar-style-tinted"]`)).toHaveClass(`d1-chartSeriesBar--barStyle--tinted`);let r=e.querySelector(`[data-testid="bar-style-gradient"]`);await C(r).toHaveClass(`d1-chartSeriesBar--barStyle--gradient`),await C(r?.querySelector(`linearGradient`)).toBeInTheDocument()}},O={name:`Соединители и плавающие столбцы`,render:()=>({components:{D1ChartSeriesBar:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showConnectors</div>
            <D1ChartSeriesBar
              data-testid="bar-connectors"
              show-connectors
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 25 }, { x: 2, y: 85 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">floating</div>
            <D1ChartSeriesBar
              data-testid="bar-floating"
              floating
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 25 }, { x: 2, y: 85 }, { x: 3, y: 50 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await C(e.querySelectorAll(`[data-testid="bar-connectors"] .d1-chartSeriesBar__connector`).length).toBe(2),await C(e.querySelector(`[data-testid="bar-floating"]`)).toHaveClass(`d1-chartSeriesBar--floating`)}},k={name:`Подписи значений`,render:()=>({components:{D1ChartSeriesBar:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">edge + coloredLabel: true</div>
            <D1ChartSeriesBar
              data-testid="bar-labels-edge"
              label-visibility="edge"
              :colored-label="true"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 70 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none + coloredLabel: false</div>
            <D1ChartSeriesBar
              data-testid="bar-labels-none"
              label-visibility="none"
              :colored-label="false"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 70 }, { x: 3, y: 50 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`[data-testid="bar-labels-edge"]`),a=e.querySelector(`[data-testid="bar-labels-none"]`);await C(r).toHaveClass(`d1-chartSeriesBar--coloredLabel`),await C(r?.querySelectorAll(`[data-chart-label="true"]`).length).toBe(2),await C(a).not.toHaveClass(`d1-chartSeriesBar--coloredLabel`),await C(a?.querySelectorAll(`[data-chart-label="true"]`).length).toBe(0)}},A={name:`Тест: Отрицательные значения, диапазоны, overlaid и maxSize`,render:()=>({components:{D1ChartSeriesBar:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">negative + range + focus</div>
            <D1ChartSeriesBar
              data-testid="bar-test-range"
              name="delta"
              label="Delta"
              palette="teal"
              :max-size="24"
              overlaid
              :focus-index="1"
              :width="280"
              :height="180"
              :resolution="2"
              :min-x="0"
              :max-x="4"
              :min-y="-50"
              :max-y="50"
              :data="[{ x: 1, y: 25 }, { x: 2, y: -25 }, { x: 3, y: [-10, 40] }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`[data-testid="bar-test-range"]`);await C(r?.querySelectorAll(`.d1-chartSeriesBar__item--negative`).length).toBe(1),await C(r?.querySelectorAll(`.d1-chartSeriesBar__item--minMax`).length).toBe(1),await C(r?.querySelectorAll(`.d1-chartSeriesBar__item--focus`).length).toBe(1)}},j={name:`Тест: Автономный режим без width/height рендерит 1:1 столбцы и соединители без viewBox`,render:()=>({components:{D1ChartSeriesBar:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">standalone no viewBox</div>
            <D1ChartSeriesBar
              data-testid="bar-test-standalone"
              show-connectors
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 50, y: 60 }, { x: 100, y: 40 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`[data-testid="bar-test-standalone"]`);await C(r?.querySelector(`svg`)).not.toHaveAttribute(`viewBox`),await C(r?.querySelectorAll(`rect.d1-chartSeriesBar__connector`).length).toBe(2),await C(r?.querySelectorAll(`rect.d1-chartSeriesBar__item`).length).toBe(3)}},M=[`ChartSeriesBar`,`ChartSeriesBarDirection`,`ChartSeriesBarVariants`,`ChartSeriesBarConnectorsAndFloating`,`ChartSeriesBarLabels`,`ChartSeriesBarTestRangesAndNegative`,`ChartSeriesBarTestBoundariesAndFocus`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesBar },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesBar
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 4"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 1, y: 30 }, { x: 2, y: 80 }, { x: 3, y: 55 }]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesBar')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    const bars = component?.querySelectorAll('.d1-chartSeriesBar__item')
    await expect(bars?.length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Направление столбцов',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: x</div>
            <D1ChartSeriesBar
              data-testid="bar-dir-x"
              direction="x"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 80 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: y</div>
            <D1ChartSeriesBar
              data-testid="bar-dir-y"
              direction="y"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="4"
              :data="[{ x: 30, y: 1 }, { x: 80, y: 2 }, { x: 50, y: 3 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="bar-dir-x"]')).toHaveClass('d1-chartSeriesBar--direction--x')
    await expect(canvasElement.querySelector('[data-testid="bar-dir-y"]')).toHaveClass('d1-chartSeriesBar--direction--y')
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Стили заливки столбцов',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">filled</div>
            <D1ChartSeriesBar
              data-testid="bar-style-filled"
              bar-style="filled"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">tinted</div>
            <D1ChartSeriesBar
              data-testid="bar-style-tinted"
              bar-style="tinted"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">gradient</div>
            <D1ChartSeriesBar
              data-testid="bar-style-gradient"
              bar-style="gradient"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 40 }, { x: 2, y: 75 }, { x: 3, y: 60 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="bar-style-filled"]')).toHaveClass('d1-chartSeriesBar--barStyle--filled')
    await expect(canvasElement.querySelector('[data-testid="bar-style-tinted"]')).toHaveClass('d1-chartSeriesBar--barStyle--tinted')
    const gradient = canvasElement.querySelector('[data-testid="bar-style-gradient"]')
    await expect(gradient).toHaveClass('d1-chartSeriesBar--barStyle--gradient')
    await expect(gradient?.querySelector('linearGradient')).toBeInTheDocument()
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Соединители и плавающие столбцы',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">showConnectors</div>
            <D1ChartSeriesBar
              data-testid="bar-connectors"
              show-connectors
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 25 }, { x: 2, y: 85 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">floating</div>
            <D1ChartSeriesBar
              data-testid="bar-floating"
              floating
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 25 }, { x: 2, y: 85 }, { x: 3, y: 50 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-testid="bar-connectors"] .d1-chartSeriesBar__connector').length).toBe(2)
    await expect(canvasElement.querySelector('[data-testid="bar-floating"]')).toHaveClass('d1-chartSeriesBar--floating')
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Подписи значений',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">edge + coloredLabel: true</div>
            <D1ChartSeriesBar
              data-testid="bar-labels-edge"
              label-visibility="edge"
              :colored-label="true"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 70 }, { x: 3, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none + coloredLabel: false</div>
            <D1ChartSeriesBar
              data-testid="bar-labels-none"
              label-visibility="none"
              :colored-label="false"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="4"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 70 }, { x: 3, y: 50 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const edge = canvasElement.querySelector('[data-testid="bar-labels-edge"]')
    const none = canvasElement.querySelector('[data-testid="bar-labels-none"]')
    await expect(edge).toHaveClass('d1-chartSeriesBar--coloredLabel')
    await expect(edge?.querySelectorAll('[data-chart-label="true"]').length).toBe(2)
    await expect(none).not.toHaveClass('d1-chartSeriesBar--coloredLabel')
    await expect(none?.querySelectorAll('[data-chart-label="true"]').length).toBe(0)
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отрицательные значения, диапазоны, overlaid и maxSize',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">negative + range + focus</div>
            <D1ChartSeriesBar
              data-testid="bar-test-range"
              name="delta"
              label="Delta"
              palette="teal"
              :max-size="24"
              overlaid
              :focus-index="1"
              :width="280"
              :height="180"
              :resolution="2"
              :min-x="0"
              :max-x="4"
              :min-y="-50"
              :max-y="50"
              :data="[{ x: 1, y: 25 }, { x: 2, y: -25 }, { x: 3, y: [-10, 40] }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('[data-testid="bar-test-range"]')
    await expect(component?.querySelectorAll('.d1-chartSeriesBar__item--negative').length).toBe(1)
    await expect(component?.querySelectorAll('.d1-chartSeriesBar__item--minMax').length).toBe(1)
    await expect(component?.querySelectorAll('.d1-chartSeriesBar__item--focus').length).toBe(1)
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Автономный режим без width/height рендерит 1:1 столбцы и соединители без viewBox',
  render: () => ({
    components: { D1ChartSeriesBar },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">standalone no viewBox</div>
            <D1ChartSeriesBar
              data-testid="bar-test-standalone"
              show-connectors
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 50, y: 60 }, { x: 100, y: 40 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('[data-testid="bar-test-standalone"]')
    await expect(component?.querySelector('svg')).not.toHaveAttribute('viewBox')
    await expect(component?.querySelectorAll('rect.d1-chartSeriesBar__connector').length).toBe(2)
    await expect(component?.querySelectorAll('rect.d1-chartSeriesBar__item').length).toBe(3)
  }
}`,...j.parameters?.docs?.source}}}})))()}export{D as a,b as c,k as i,x as l,O as n,S as o,E as r,N as s,T as t};