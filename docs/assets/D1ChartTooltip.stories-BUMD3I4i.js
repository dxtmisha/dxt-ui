import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as u}from"./wiki-DYkaeY2K.js";import{i,n as c,r as p,t as m}from"./D1ChartTooltip-gjpWVZBx.js";var h,g,_,v;function y(){return(y=n((()=>{u(),i(),h=[{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`disabled`,type:`boolean`},{name:`items`,type:`readonly ChartTooltipItem[]`},{name:`open`,type:`boolean`},{name:`x`,type:`number`},{name:`y`,type:`number`}],g=[{name:`default`,description:`Custom full tooltip body slot / Пользовательский слот тела подсказки`,properties:[{name:`props`,type:`({ items: readonly ChartTooltipItem[]; }) | undefined`}]},{name:`item`,description:`Custom single item slot / Пользовательский слот одного элемента`,properties:[{name:`props`,type:`(ChartTooltipItemSlotProps) | undefined`}]}],_=[],v={component:`ChartTooltip`,props:h,slots:g,events:_,defaults:p,wikiDesign:l}})))()}var b;function x(){return(x=n((()=>{f(),o(),y(),b=new d(v.component,v.props,v.defaults,v.wikiDesign,s,t)})))()}var S=r({ChartTooltip:()=>T,ChartTooltipCustomSlots:()=>O,ChartTooltipDirection:()=>E,ChartTooltipOpenAndDisabled:()=>D,ChartTooltipTestBoundaries:()=>k,__namedExportsOrder:()=>A,default:()=>w}),C,w,T,E,D,O,k,A;function j(){return(j=n((()=>{e(),c(),x(),a(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/ChartTooltip`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:n=>({components:{D1ChartTooltip:m},setup:()=>({args:n}),template:`
      <div style="position: relative; width: 320px; height: 140px;">
      <D1ChartTooltip
        v-bind="args"
        :x="args.x ?? 160"
        :y="args.y ?? 90"
        :items="args.items ?? [{ name: 'revenue', seriesLabel: 'Revenue', label: '1,234', palette: 'blue' }]"
      />
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chartTooltip`);await C(r).toBeInTheDocument(),await C(r).toHaveAttribute(`role`,`status`),await C(r).toHaveAttribute(`aria-live`,`polite`),await C(r).toHaveClass(`d1-chartTooltip--open`)}},E={name:`Смещение по направлению`,render:()=>({components:{D1ChartTooltip:m},setup(){return{sampleItems:[{name:`revenue`,seriesLabel:`Revenue`,label:`420`,palette:`blue`}]}},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: x</div>
            <D1ChartTooltip
              data-testid="tooltip-dir-x"
              direction="x"
              :x="140"
              :y="100"
              :items="sampleItems"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: y</div>
            <D1ChartTooltip
              data-testid="tooltip-dir-y"
              direction="y"
              :x="80"
              :y="70"
              :items="sampleItems"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{await C(n.querySelector(`[data-testid="tooltip-dir-x"]`)).toHaveClass(`d1-chartTooltip--direction--x`),await C(n.querySelector(`[data-testid="tooltip-dir-y"]`)).toHaveClass(`d1-chartTooltip--direction--y`)}},D={name:`Видимость и отключённое состояние`,render:()=>({components:{D1ChartTooltip:m},setup(){return{stateItems:[{name:`profit`,seriesLabel:`Profit`,label:`99`,palette:`green`}]}},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">open: false</div>
            <D1ChartTooltip
              data-testid="tooltip-closed"
              :open="false"
              :x="120"
              :y="90"
              :items="stateItems"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">disabled: true</div>
            <D1ChartTooltip
              data-testid="tooltip-disabled"
              :open="true"
              disabled
              :x="120"
              :y="90"
              :items="stateItems"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="tooltip-closed"]`),e=n.querySelector(`[data-testid="tooltip-disabled"]`);await C(r).not.toHaveClass(`d1-chartTooltip--open`),await C(r?.querySelector(`.d1-chartTooltip__body`)).toHaveAttribute(`aria-hidden`,`true`),await C(e).not.toHaveClass(`d1-chartTooltip--open`),await C(e?.querySelector(`.d1-chartTooltip__body`)).toHaveAttribute(`aria-hidden`,`true`)}},O={name:`Пользовательские слоты тела и элемента`,render:()=>({components:{D1ChartTooltip:m},setup(){return{slotItems:[{name:`sales`,seriesLabel:`Sales`,label:`550`,palette:`teal`}]}},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">default slot</div>
            <D1ChartTooltip
              data-testid="tooltip-slot-default"
              :x="120"
              :y="90"
              :items="slotItems"
            >
              <template #default="{ items }">
                <span class="custom-default-tip">Items: {{ items.length }}</span>
              </template>
            </D1ChartTooltip>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">item slot</div>
            <D1ChartTooltip
              data-testid="tooltip-slot-item"
              :x="120"
              :y="90"
              :items="slotItems"
            >
              <template #item="{ item }">
                <span class="custom-item-tip">{{ item.seriesLabel }} = {{ item.label }}</span>
              </template>
            </D1ChartTooltip>
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{await C(n.querySelector(`[data-testid="tooltip-slot-default"] .custom-default-tip`)).toHaveTextContent(`Items: 1`),await C(n.querySelector(`[data-testid="tooltip-slot-item"] .custom-item-tip`)).toHaveTextContent(`Sales = 550`)}},k={name:`Тест: Неконечные координаты и пустой список`,render:()=>({components:{D1ChartTooltip:m},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">NaN coordinate</div>
            <D1ChartTooltip
              data-testid="tooltip-test-nan"
              :x="Number.NaN"
              :y="50"
              :items="[{ name: 's1', label: '10' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty items</div>
            <D1ChartTooltip
              data-testid="tooltip-test-empty"
              :x="50"
              :y="50"
              :items="[]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{await C(n.querySelector(`[data-testid="tooltip-test-nan"]`)).not.toHaveClass(`d1-chartTooltip--open`),await C(n.querySelector(`[data-testid="tooltip-test-empty"]`)).not.toHaveClass(`d1-chartTooltip--open`),await C(n.querySelector(`[data-testid="tooltip-test-empty"] .d1-chartTooltip__body`)).toBeNull()}},A=[`ChartTooltip`,`ChartTooltipDirection`,`ChartTooltipOpenAndDisabled`,`ChartTooltipCustomSlots`,`ChartTooltipTestBoundaries`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartTooltip },
    setup: () => ({ args }),
    template: \`
      <div style="position: relative; width: 320px; height: 140px;">
      <D1ChartTooltip
        v-bind="args"
        :x="args.x ?? 160"
        :y="args.y ?? 90"
        :items="args.items ?? [{ name: 'revenue', seriesLabel: 'Revenue', label: '1,234', palette: 'blue' }]"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartTooltip')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'status')
    await expect(component).toHaveAttribute('aria-live', 'polite')
    await expect(component).toHaveClass('d1-chartTooltip--open')
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Смещение по направлению',
  render: () => ({
    components: { D1ChartTooltip },
    setup() {
      const sampleItems: ChartTooltipItem[] = [
        { name: 'revenue', seriesLabel: 'Revenue', label: '420', palette: 'blue' }
      ]
      return { sampleItems }
    },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: x</div>
            <D1ChartTooltip
              data-testid="tooltip-dir-x"
              direction="x"
              :x="140"
              :y="100"
              :items="sampleItems"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">direction: y</div>
            <D1ChartTooltip
              data-testid="tooltip-dir-y"
              direction="y"
              :x="80"
              :y="70"
              :items="sampleItems"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="tooltip-dir-x"]')).toHaveClass('d1-chartTooltip--direction--x')
    await expect(canvasElement.querySelector('[data-testid="tooltip-dir-y"]')).toHaveClass('d1-chartTooltip--direction--y')
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Видимость и отключённое состояние',
  render: () => ({
    components: { D1ChartTooltip },
    setup() {
      const stateItems: ChartTooltipItem[] = [
        { name: 'profit', seriesLabel: 'Profit', label: '99', palette: 'green' }
      ]
      return { stateItems }
    },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">open: false</div>
            <D1ChartTooltip
              data-testid="tooltip-closed"
              :open="false"
              :x="120"
              :y="90"
              :items="stateItems"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">disabled: true</div>
            <D1ChartTooltip
              data-testid="tooltip-disabled"
              :open="true"
              disabled
              :x="120"
              :y="90"
              :items="stateItems"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const closed = canvasElement.querySelector('[data-testid="tooltip-closed"]')
    const disabled = canvasElement.querySelector('[data-testid="tooltip-disabled"]')
    await expect(closed).not.toHaveClass('d1-chartTooltip--open')
    await expect(closed?.querySelector('.d1-chartTooltip__body')).toHaveAttribute('aria-hidden', 'true')
    await expect(disabled).not.toHaveClass('d1-chartTooltip--open')
    await expect(disabled?.querySelector('.d1-chartTooltip__body')).toHaveAttribute('aria-hidden', 'true')
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Пользовательские слоты тела и элемента',
  render: () => ({
    components: { D1ChartTooltip },
    setup() {
      const slotItems: ChartTooltipItem[] = [
        { name: 'sales', seriesLabel: 'Sales', label: '550', palette: 'teal' }
      ]
      return { slotItems }
    },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">default slot</div>
            <D1ChartTooltip
              data-testid="tooltip-slot-default"
              :x="120"
              :y="90"
              :items="slotItems"
            >
              <template #default="{ items }">
                <span class="custom-default-tip">Items: {{ items.length }}</span>
              </template>
            </D1ChartTooltip>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">item slot</div>
            <D1ChartTooltip
              data-testid="tooltip-slot-item"
              :x="120"
              :y="90"
              :items="slotItems"
            >
              <template #item="{ item }">
                <span class="custom-item-tip">{{ item.seriesLabel }} = {{ item.label }}</span>
              </template>
            </D1ChartTooltip>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="tooltip-slot-default"] .custom-default-tip')).toHaveTextContent('Items: 1')
    await expect(canvasElement.querySelector('[data-testid="tooltip-slot-item"] .custom-item-tip')).toHaveTextContent('Sales = 550')
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Неконечные координаты и пустой список',
  render: () => ({
    components: { D1ChartTooltip },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">NaN coordinate</div>
            <D1ChartTooltip
              data-testid="tooltip-test-nan"
              :x="Number.NaN"
              :y="50"
              :items="[{ name: 's1', label: '10' }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowVisible">
            <div class="wiki-storybook-item__label">empty items</div>
            <D1ChartTooltip
              data-testid="tooltip-test-empty"
              :x="50"
              :y="50"
              :items="[]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="tooltip-test-nan"]')).not.toHaveClass('d1-chartTooltip--open')
    await expect(canvasElement.querySelector('[data-testid="tooltip-test-empty"]')).not.toHaveClass('d1-chartTooltip--open')
    await expect(canvasElement.querySelector('[data-testid="tooltip-test-empty"] .d1-chartTooltip__body')).toBeNull()
  }
}`,...k.parameters?.docs?.source}}}})))()}export{S as a,x as c,D as i,O as n,j as o,E as r,b as s,T as t};