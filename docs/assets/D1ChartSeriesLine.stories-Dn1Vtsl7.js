import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as a,yi as p}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t as u}from"./wiki-B-HQl-Q9.js";import{i,n as c,r,t as m}from"./D1ChartSeriesLine-B26Hc7WP.js";var h,g,_,v;function y(){return(y=e((()=>{u(),i(),h=[{name:`areaStyle`,type:`string`,option:[`none`,`gradient`,`soft`,`tinted`,`filled`]},{name:`connectNulls`,type:`boolean`},{name:`curve`,type:`string`,option:[`smooth`,`linear`,`step`,`stepBefore`,`stepAfter`]},{name:`data`,type:`ChartDataList`},{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`emptyHeight`,type:`number`},{name:`emptyInset`,type:`number`},{name:`focusIndex`,type:`number`},{name:`gridLines`,type:`ChartGridLineList`},{name:`height`,type:`number`},{name:`label`,type:`string`},{name:`labelVisibility`,type:`string`,option:[`none`,`all`,`edge`,`start`,`end`]},{name:`lineSize`,type:`string`,option:[`sm`,`md`,`lg`,`xl`]},{name:`lineStyle`,type:`string`,option:[`solid`,`dashed`,`dotted`]},{name:`maxPoints`,type:`number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`mutedStroke`,type:`boolean`},{name:`name`,type:`string`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`paletteGradient`,type:`readonly [string, string]`},{name:`pointVisibility`,type:`string`,option:[`none`,`all`,`edge`,`start`,`end`]},{name:`resolution`,type:`number`},{name:`showLine`,type:`boolean`},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`width`,type:`number`}],g=[],_=[],v={component:`ChartSeriesLine`,props:h,slots:g,events:_,defaults:r,wikiDesign:l}})))()}var b;function x(){return(x=e((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,s,n)})))()}var S=t({ChartSeriesLine:()=>T,ChartSeriesLineCurveAndArea:()=>E,ChartSeriesLineEmptyState:()=>A,ChartSeriesLinePointsAndLabels:()=>k,ChartSeriesLineStylesAndSizes:()=>D,ChartSeriesLineTestBoundariesAndFocus:()=>M,ChartSeriesLineTestDirectionAndGradient:()=>j,ChartSeriesLineVariants:()=>O,__namedExportsOrder:()=>N,default:()=>w}),C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{a(),c(),x(),p(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartSeriesLine`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:e=>({components:{D1ChartSeriesLine:m},setup:()=>({args:e}),template:`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesLine
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 10"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
      />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chartSeriesLine`);await C(t).toBeInTheDocument(),await C(t).toHaveAttribute(`aria-hidden`,`true`),await C(t?.querySelector(`.d1-chartSeriesLine__path`)).toBeInTheDocument()}},E={name:`Типы кривой (плавная, ломаная, ступенчатая)`,render:()=>({components:{D1ChartSeriesLine:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">smooth</div>
            <D1ChartSeriesLine
              data-testid="line-smooth"
              curve="smooth"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">linear</div>
            <D1ChartSeriesLine
              data-testid="line-linear"
              curve="linear"
              area-style="none"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">step</div>
            <D1ChartSeriesLine
              data-testid="line-stepped"
              curve="step"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">stepBefore</div>
            <D1ChartSeriesLine
              data-testid="line-stepped-before"
              curve="stepBefore"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">stepAfter</div>
            <D1ChartSeriesLine
              data-testid="line-stepped-after"
              curve="stepAfter"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="line-smooth"]`),a=e.querySelector(`[data-testid="line-linear"]`),p=e.querySelector(`[data-testid="line-stepped"]`),n=e.querySelector(`[data-testid="line-stepped-before"]`),d=e.querySelector(`[data-testid="line-stepped-after"]`);await C(t?.querySelector(`.d1-chartSeriesLine__path`)?.getAttribute(`d`)).toContain(`C`),await C(t?.querySelector(`.d1-chartSeriesLine__area`)).toBeInTheDocument(),await C(a?.querySelector(`.d1-chartSeriesLine__path`)?.getAttribute(`d`)).toContain(`L`),await C(a?.querySelector(`.d1-chartSeriesLine__area`)).toBeNull(),await C(p?.querySelector(`.d1-chartSeriesLine__path`)?.getAttribute(`d`)).toContain(`H`),await C(n?.querySelector(`.d1-chartSeriesLine__path`)?.getAttribute(`d`)).toContain(`V`),await C(d?.querySelector(`.d1-chartSeriesLine__path`)?.getAttribute(`d`)).toContain(`H`)}},D={name:`Стили и толщина линии`,render:()=>({components:{D1ChartSeriesLine:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed + lg</div>
            <D1ChartSeriesLine
              data-testid="line-dashed-lg"
              line-style="dashed"
              line-size="lg"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 25 }, { x: 5, y: 75 }, { x: 10, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted + xl + mutedStroke</div>
            <D1ChartSeriesLine
              data-testid="line-dotted-xl"
              line-style="dotted"
              line-size="xl"
              muted-stroke
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 25 }, { x: 5, y: 75 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="line-dashed-lg"]`),a=e.querySelector(`[data-testid="line-dotted-xl"]`);await C(t).toHaveClass(`d1-chartSeriesLine--lineStyle--dashed`),await C(t).toHaveClass(`d1-chartSeriesLine--lineSize--lg`),await C(a).toHaveClass(`d1-chartSeriesLine--lineStyle--dotted`),await C(a).toHaveClass(`d1-chartSeriesLine--lineSize--xl`),await C(a).toHaveClass(`d1-chartSeriesLine--mutedStroke`)}},O={name:`Стили области и видимость линии`,render:()=>({components:{D1ChartSeriesLine:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">gradient</div>
            <D1ChartSeriesLine
              data-testid="line-area-gradient"
              area-style="gradient"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">filled + showLine: false</div>
            <D1ChartSeriesLine
              data-testid="line-area-filled"
              area-style="filled"
              :show-line="false"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none + showLine: false (points)</div>
            <D1ChartSeriesLine
              data-testid="line-area-points"
              area-style="none"
              :show-line="false"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="line-area-gradient"]`),a=e.querySelector(`[data-testid="line-area-filled"]`),p=e.querySelector(`[data-testid="line-area-points"]`);await C(t).toHaveClass(`d1-chartSeriesLine--areaStyle--gradient`),await C(t?.querySelector(`.d1-chartSeriesLine__path`)).toBeInTheDocument(),await C(a).toHaveClass(`d1-chartSeriesLine--areaStyle--filled`),await C(a?.querySelector(`.d1-chartSeriesLine__path`)).toBeNull(),await C(a?.querySelector(`.d1-chartSeriesLine__area`)).toBeInTheDocument(),await C(p).toHaveClass(`d1-chartSeriesLine--areaStyle--none`),await C(p?.querySelector(`.d1-chartSeriesLine__path`)).toBeNull(),await C(p?.querySelector(`.d1-chartSeriesLine__area`)).toBeNull(),await C(p?.querySelectorAll(`circle`).length).toBe(3)}},k={name:`Точки и подписи`,render:()=>({components:{D1ChartSeriesLine:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">edge points & labels</div>
            <D1ChartSeriesLine
              data-testid="line-edge"
              point-visibility="edge"
              label-visibility="edge"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none</div>
            <D1ChartSeriesLine
              data-testid="line-none"
              point-visibility="none"
              label-visibility="none"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="line-edge"]`),a=e.querySelector(`[data-testid="line-none"]`);await C(t?.querySelectorAll(`circle`).length).toBe(2),await C(t?.querySelectorAll(`[data-chart-label="true"]`).length).toBe(2),await C(a?.querySelectorAll(`circle`).length).toBe(0),await C(a?.querySelectorAll(`[data-chart-label="true"]`).length).toBe(0)}},A={name:`Пустое состояние`,render:()=>({components:{D1ChartSeriesLine:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty data</div>
            <D1ChartSeriesLine
              data-testid="line-empty"
              :width="280"
              :height="180"
              :empty-height="28"
              :empty-inset="12"
              :data="[]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="line-empty"]`);await C(t).toHaveClass(`d1-chartSeriesLine--empty`),await C(t?.querySelectorAll(`line.d1-chartSeriesLine__empty`).length).toBe(1)}},j={name:`Тест: Направление y, paletteGradient, areaStyle soft/tinted и focusIndex`,render:()=>({components:{D1ChartSeriesLine:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction=y + gradient + focus</div>
            <D1ChartSeriesLine
              data-testid="line-test-gradient"
              name="trend"
              label="Trend"
              direction="y"
              area-style="soft"
              :palette-gradient="['blue', 'teal']"
              :focus-index="1"
              :width="280"
              :height="180"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="10"
              :data="[{ x: 20, y: 0 }, { x: 80, y: 5 }, { x: 40, y: 10 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">tinted + sm</div>
            <D1ChartSeriesLine
              data-testid="line-test-tinted"
              area-style="tinted"
              line-size="sm"
              palette="teal"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 70 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="line-test-gradient"]`),a=e.querySelector(`[data-testid="line-test-tinted"]`);await C(t).toHaveClass(`d1-chartSeriesLine--direction--y`),await C(t).toHaveClass(`d1-chartSeriesLine--areaStyle--soft`),await C(t?.querySelectorAll(`linearGradient`).length).toBe(2),await C(t?.querySelectorAll(`.d1-chartSeriesLine__point--focus`).length).toBe(1),await C(a).toHaveClass(`d1-chartSeriesLine--areaStyle--tinted`),await C(a).toHaveClass(`d1-chartSeriesLine--lineSize--sm`)}},M={name:`Тест: Автономный режим без width/height пропускает viewBox и использует проценты для точек`,render:()=>({components:{D1ChartSeriesLine:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">standalone no viewBox</div>
            <D1ChartSeriesLine
              data-testid="line-test-standalone"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :padding-x="0"
              :padding-y="0"
              :padding-top="0"
              :data="[{ x: 0, y: 20 }, { x: 10, y: 80 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="line-test-standalone"]`),a=t?.querySelectorAll(`svg`);await C(a?.[0]).not.toHaveAttribute(`viewBox`),await C(a?.[1]).not.toHaveAttribute(`viewBox`),await C(t?.querySelector(`circle`)).toHaveAttribute(`cx`,`0%`)}},N=[`ChartSeriesLine`,`ChartSeriesLineCurveAndArea`,`ChartSeriesLineStylesAndSizes`,`ChartSeriesLineVariants`,`ChartSeriesLinePointsAndLabels`,`ChartSeriesLineEmptyState`,`ChartSeriesLineTestDirectionAndGradient`,`ChartSeriesLineTestBoundariesAndFocus`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartSeriesLine },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 180px;">
      <D1ChartSeriesLine
        v-bind="args"
        :width="args.width ?? 320"
        :height="args.height ?? 180"
        :min-x="args.minX ?? 0"
        :max-x="args.maxX ?? 10"
        :min-y="args.minY ?? 0"
        :max-y="args.maxY ?? 100"
        :data="args.data ?? [{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartSeriesLine')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-hidden', 'true')
    await expect(component?.querySelector('.d1-chartSeriesLine__path')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Типы кривой (плавная, ломаная, ступенчатая)',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">smooth</div>
            <D1ChartSeriesLine
              data-testid="line-smooth"
              curve="smooth"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">linear</div>
            <D1ChartSeriesLine
              data-testid="line-linear"
              curve="linear"
              area-style="none"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">step</div>
            <D1ChartSeriesLine
              data-testid="line-stepped"
              curve="step"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">stepBefore</div>
            <D1ChartSeriesLine
              data-testid="line-stepped-before"
              curve="stepBefore"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">stepAfter</div>
            <D1ChartSeriesLine
              data-testid="line-stepped-after"
              curve="stepAfter"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 85 }, { x: 10, y: 45 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const smoothElement = canvasElement.querySelector('[data-testid="line-smooth"]')
    const linearElement = canvasElement.querySelector('[data-testid="line-linear"]')
    const steppedElement = canvasElement.querySelector('[data-testid="line-stepped"]')
    const steppedBeforeElement = canvasElement.querySelector('[data-testid="line-stepped-before"]')
    const steppedAfterElement = canvasElement.querySelector('[data-testid="line-stepped-after"]')
    await expect(smoothElement?.querySelector('.d1-chartSeriesLine__path')?.getAttribute('d')).toContain('C')
    await expect(smoothElement?.querySelector('.d1-chartSeriesLine__area')).toBeInTheDocument()
    await expect(linearElement?.querySelector('.d1-chartSeriesLine__path')?.getAttribute('d')).toContain('L')
    await expect(linearElement?.querySelector('.d1-chartSeriesLine__area')).toBeNull()
    await expect(steppedElement?.querySelector('.d1-chartSeriesLine__path')?.getAttribute('d')).toContain('H')
    await expect(steppedBeforeElement?.querySelector('.d1-chartSeriesLine__path')?.getAttribute('d')).toContain('V')
    await expect(steppedAfterElement?.querySelector('.d1-chartSeriesLine__path')?.getAttribute('d')).toContain('H')
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Стили и толщина линии',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dashed + lg</div>
            <D1ChartSeriesLine
              data-testid="line-dashed-lg"
              line-style="dashed"
              line-size="lg"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 25 }, { x: 5, y: 75 }, { x: 10, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">dotted + xl + mutedStroke</div>
            <D1ChartSeriesLine
              data-testid="line-dotted-xl"
              line-style="dotted"
              line-size="xl"
              muted-stroke
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 25 }, { x: 5, y: 75 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const dashed = canvasElement.querySelector('[data-testid="line-dashed-lg"]')
    const dotted = canvasElement.querySelector('[data-testid="line-dotted-xl"]')
    await expect(dashed).toHaveClass('d1-chartSeriesLine--lineStyle--dashed')
    await expect(dashed).toHaveClass('d1-chartSeriesLine--lineSize--lg')
    await expect(dotted).toHaveClass('d1-chartSeriesLine--lineStyle--dotted')
    await expect(dotted).toHaveClass('d1-chartSeriesLine--lineSize--xl')
    await expect(dotted).toHaveClass('d1-chartSeriesLine--mutedStroke')
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Стили области и видимость линии',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">gradient</div>
            <D1ChartSeriesLine
              data-testid="line-area-gradient"
              area-style="gradient"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">filled + showLine: false</div>
            <D1ChartSeriesLine
              data-testid="line-area-filled"
              area-style="filled"
              :show-line="false"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none + showLine: false (points)</div>
            <D1ChartSeriesLine
              data-testid="line-area-points"
              area-style="none"
              :show-line="false"
              :width="240"
              :height="160"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 75 }, { x: 10, y: 45 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const gradient = canvasElement.querySelector('[data-testid="line-area-gradient"]')
    const filled = canvasElement.querySelector('[data-testid="line-area-filled"]')
    const points = canvasElement.querySelector('[data-testid="line-area-points"]')
    await expect(gradient).toHaveClass('d1-chartSeriesLine--areaStyle--gradient')
    await expect(gradient?.querySelector('.d1-chartSeriesLine__path')).toBeInTheDocument()
    await expect(filled).toHaveClass('d1-chartSeriesLine--areaStyle--filled')
    await expect(filled?.querySelector('.d1-chartSeriesLine__path')).toBeNull()
    await expect(filled?.querySelector('.d1-chartSeriesLine__area')).toBeInTheDocument()
    await expect(points).toHaveClass('d1-chartSeriesLine--areaStyle--none')
    await expect(points?.querySelector('.d1-chartSeriesLine__path')).toBeNull()
    await expect(points?.querySelector('.d1-chartSeriesLine__area')).toBeNull()
    await expect(points?.querySelectorAll('circle').length).toBe(3)
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Точки и подписи',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">edge points & labels</div>
            <D1ChartSeriesLine
              data-testid="line-edge"
              point-visibility="edge"
              label-visibility="edge"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">none</div>
            <D1ChartSeriesLine
              data-testid="line-none"
              point-visibility="none"
              label-visibility="none"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 20 }, { x: 5, y: 80 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const edge = canvasElement.querySelector('[data-testid="line-edge"]')
    const none = canvasElement.querySelector('[data-testid="line-none"]')
    await expect(edge?.querySelectorAll('circle').length).toBe(2)
    await expect(edge?.querySelectorAll('[data-chart-label="true"]').length).toBe(2)
    await expect(none?.querySelectorAll('circle').length).toBe(0)
    await expect(none?.querySelectorAll('[data-chart-label="true"]').length).toBe(0)
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Пустое состояние',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty data</div>
            <D1ChartSeriesLine
              data-testid="line-empty"
              :width="280"
              :height="180"
              :empty-height="28"
              :empty-inset="12"
              :data="[]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const empty = canvasElement.querySelector('[data-testid="line-empty"]')
    await expect(empty).toHaveClass('d1-chartSeriesLine--empty')
    await expect(empty?.querySelectorAll('line.d1-chartSeriesLine__empty').length).toBe(1)
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Направление y, paletteGradient, areaStyle soft/tinted и focusIndex',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction=y + gradient + focus</div>
            <D1ChartSeriesLine
              data-testid="line-test-gradient"
              name="trend"
              label="Trend"
              direction="y"
              area-style="soft"
              :palette-gradient="['blue', 'teal']"
              :focus-index="1"
              :width="280"
              :height="180"
              :resolution="2"
              :min-x="0"
              :max-x="100"
              :min-y="0"
              :max-y="10"
              :data="[{ x: 20, y: 0 }, { x: 80, y: 5 }, { x: 40, y: 10 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">tinted + sm</div>
            <D1ChartSeriesLine
              data-testid="line-test-tinted"
              area-style="tinted"
              line-size="sm"
              palette="teal"
              :width="280"
              :height="180"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :data="[{ x: 0, y: 30 }, { x: 5, y: 70 }, { x: 10, y: 50 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const grad = canvasElement.querySelector('[data-testid="line-test-gradient"]')
    const tinted = canvasElement.querySelector('[data-testid="line-test-tinted"]')
    await expect(grad).toHaveClass('d1-chartSeriesLine--direction--y')
    await expect(grad).toHaveClass('d1-chartSeriesLine--areaStyle--soft')
    await expect(grad?.querySelectorAll('linearGradient').length).toBe(2)
    await expect(grad?.querySelectorAll('.d1-chartSeriesLine__point--focus').length).toBe(1)
    await expect(tinted).toHaveClass('d1-chartSeriesLine--areaStyle--tinted')
    await expect(tinted).toHaveClass('d1-chartSeriesLine--lineSize--sm')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Автономный режим без width/height пропускает viewBox и использует проценты для точек',
  render: () => ({
    components: { D1ChartSeriesLine },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">standalone no viewBox</div>
            <D1ChartSeriesLine
              data-testid="line-test-standalone"
              :min-x="0"
              :max-x="10"
              :min-y="0"
              :max-y="100"
              :padding-x="0"
              :padding-y="0"
              :padding-top="0"
              :data="[{ x: 0, y: 20 }, { x: 10, y: 80 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const standalone = canvasElement.querySelector('[data-testid="line-test-standalone"]')
    const svgs = standalone?.querySelectorAll('svg')
    await expect(svgs?.[0]).not.toHaveAttribute('viewBox')
    await expect(svgs?.[1]).not.toHaveAttribute('viewBox')
    await expect(standalone?.querySelector('circle')).toHaveAttribute('cx', '0%')
  }
}`,...M.parameters?.docs?.source}}}})))()}export{D as a,P as c,k as i,b as l,E as n,O as o,A as r,S as s,T as t,x as u};