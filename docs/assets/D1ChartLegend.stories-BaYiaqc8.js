import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1ChartLegend-Ch79k8zR.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`ariaLabel`,type:`string`},{name:`items`,type:`readonly ChartLegendItem[]`},{name:`textChartLegend`,type:`TextValue`}],v=[{name:`item`,description:`Custom slot for rendering each legend item / Пользовательский слот для отрисовки элемента легенды`,properties:[{name:`props`,type:`(ChartLegendItemSlotProps) | undefined`}]}],y=[{name:`select`,description:`Fired when a legend item is selected / Вызывается при выборе элемента легенды`,properties:[{name:`item`,type:`ChartLegendItem`}]}],b={component:`ChartLegend`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=r({ChartLegend:()=>O,ChartLegendCustomSlot:()=>A,ChartLegendEventSelect:()=>j,ChartLegendItemsAndPalettes:()=>k,ChartLegendTestKeyboardAndBoundaries:()=>M,__namedExportsOrder:()=>N,default:()=>D}),T,E,D,O,k,A,j,M,N;function P(){return(P=n((()=>{a(),m(),C(),c(),p(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/ChartLegend`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1ChartLegend:g},setup:()=>({args:n}),template:`
      <D1ChartLegend
      v-bind="args"
      :items="args.items ?? [
        { name: 'revenue', label: 'Revenue', palette: 'blue' },
        { name: 'profit', label: 'Profit', palette: 'green' }
      ]"
    />
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-chartLegend`);await T(r).toBeInTheDocument(),await T(r).toHaveAttribute(`role`,`list`);let e=r?.querySelectorAll(`button[type="button"]`);await T(e?.length).toBeGreaterThan(0)}},k={name:`Элементы и палитры`,render:()=>({components:{D1ChartLegend:g},setup(){return{legendItems:[{name:`revenue`,label:`Revenue`,palette:`blue`},{name:`cost`,label:`Cost`,palette:`red`},{name:`profit`,label:`Profit`,palette:`green`}]}},template:`
        
        <D1ChartLegend
          data-testid="legend-items"
          aria-label="Financial metrics"
          :items="legendItems"
        />
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="legend-items"]`);await T(r).toHaveAttribute(`aria-label`,`Financial metrics`),await T(r?.querySelectorAll(`li[role="listitem"]`).length).toBe(3),await T(r?.querySelectorAll(`button[type="button"]`).length).toBe(3)}},A={name:`Пользовательский слот элемента`,render:()=>({components:{D1ChartLegend:g},setup(){return{slotItems:[{name:`alpha`,label:`Alpha`,palette:`indigo`},{name:`beta`,label:`Beta`,palette:`teal`}]}},template:`
        
        <D1ChartLegend
          data-testid="legend-custom-slot"
          :items="slotItems"
        >
          <template #item="{ item, index }">
            <span class="custom-legend-entry">{{ index + 1 }}. {{ item.label }}</span>
          </template>
        </D1ChartLegend>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`[data-testid="legend-custom-slot"] .custom-legend-entry`);await T(r.length).toBe(2),await T(r[0]).toHaveTextContent(`1. Alpha`),await T(r[1]).toHaveTextContent(`2. Beta`)}},j={name:`Событие select`,render:()=>({components:{D1ChartLegend:g},setup(){let n=e(`none`);return{selectedLabel:n,eventItems:[{name:`sales`,label:`Sales`,palette:`blue`},{name:`margin`,label:`Margin`,palette:`teal`}],onSelect:r=>{n.value=r.label}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChartLegend
            data-testid="legend-event"
            :items="eventItems"
            @select="onSelect"
          />
          <div class="wiki-storybook-card" data-testid="legend-selected">{{ selectedLabel }}</div>
        </div>
      
    `}),play:async({canvasElement:n,step:r})=>{let e=n.querySelectorAll(`[data-testid="legend-event"] button[type="button"]`),c=n.querySelector(`[data-testid="legend-selected"]`);await r(`Select second legend item`,async()=>{await E.click(e[1])}),await T(c).toHaveTextContent(`Margin`)}},M={name:`Тест: Повторяющиеся имена и пустой список`,render:()=>({components:{D1ChartLegend:g},setup(){return{duplicateItems:[{name:`dup`,label:`First`,palette:`blue`},{name:`dup`,label:`Second`,palette:`red`}]}},template:`
        
        <div class="wiki-storybook-group">
          <D1ChartLegend
            data-testid="legend-test-dup"
            aria-label="Duplicate legend"
            :items="duplicateItems"
          />
          <D1ChartLegend
            data-testid="legend-test-empty"
            aria-label="Empty legend"
            :items="[]"
          />
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`[data-testid="legend-test-dup"] button[type="button"]`),e=n.querySelectorAll(`[data-testid="legend-test-empty"] li`);await T(r.length).toBe(2),await T(e.length).toBe(0)}},N=[`ChartLegend`,`ChartLegendItemsAndPalettes`,`ChartLegendCustomSlot`,`ChartLegendEventSelect`,`ChartLegendTestKeyboardAndBoundaries`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChartLegend },
    setup: () => ({ args }),
    template: \`
      <D1ChartLegend
      v-bind="args"
      :items="args.items ?? [
        { name: 'revenue', label: 'Revenue', palette: 'blue' },
        { name: 'profit', label: 'Profit', palette: 'green' }
      ]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chartLegend')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'list')
    const buttons = component?.querySelectorAll('button[type="button"]')
    await expect(buttons?.length).toBeGreaterThan(0)
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Элементы и палитры',
  render: () => ({
    components: { D1ChartLegend },
    setup() {
      const legendItems: ChartLegendItem[] = [
        { name: 'revenue', label: 'Revenue', palette: 'blue' },
        { name: 'cost', label: 'Cost', palette: 'red' },
        { name: 'profit', label: 'Profit', palette: 'green' }
      ]
      return { legendItems }
    },
    template: \`
        
        <D1ChartLegend
          data-testid="legend-items"
          aria-label="Financial metrics"
          :items="legendItems"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const legend = canvasElement.querySelector('[data-testid="legend-items"]')
    await expect(legend).toHaveAttribute('aria-label', 'Financial metrics')
    await expect(legend?.querySelectorAll('li[role="listitem"]').length).toBe(3)
    await expect(legend?.querySelectorAll('button[type="button"]').length).toBe(3)
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Пользовательский слот элемента',
  render: () => ({
    components: { D1ChartLegend },
    setup() {
      const slotItems: ChartLegendItem[] = [
        { name: 'alpha', label: 'Alpha', palette: 'indigo' },
        { name: 'beta', label: 'Beta', palette: 'teal' }
      ]
      return { slotItems }
    },
    template: \`
        
        <D1ChartLegend
          data-testid="legend-custom-slot"
          :items="slotItems"
        >
          <template #item="{ item, index }">
            <span class="custom-legend-entry">{{ index + 1 }}. {{ item.label }}</span>
          </template>
        </D1ChartLegend>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const entries = canvasElement.querySelectorAll('[data-testid="legend-custom-slot"] .custom-legend-entry')
    await expect(entries.length).toBe(2)
    await expect(entries[0]).toHaveTextContent('1. Alpha')
    await expect(entries[1]).toHaveTextContent('2. Beta')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Событие select',
  render: () => ({
    components: { D1ChartLegend },
    setup() {
      const selectedLabel = ref('none')
      const eventItems: ChartLegendItem[] = [
        { name: 'sales', label: 'Sales', palette: 'blue' },
        { name: 'margin', label: 'Margin', palette: 'teal' }
      ]
      const onSelect = (entry: ChartLegendItem) => {
        selectedLabel.value = entry.label
      }
      return { selectedLabel, eventItems, onSelect }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChartLegend
            data-testid="legend-event"
            :items="eventItems"
            @select="onSelect"
          />
          <div class="wiki-storybook-card" data-testid="legend-selected">{{ selectedLabel }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const buttons = canvasElement.querySelectorAll<HTMLButtonElement>('[data-testid="legend-event"] button[type="button"]')
    const output = canvasElement.querySelector('[data-testid="legend-selected"]')
    await step('Select second legend item', async () => {
      await userEvent.click(buttons[1])
    })
    await expect(output).toHaveTextContent('Margin')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Повторяющиеся имена и пустой список',
  render: () => ({
    components: { D1ChartLegend },
    setup() {
      const duplicateItems: ChartLegendItem[] = [
        { name: 'dup', label: 'First', palette: 'blue' },
        { name: 'dup', label: 'Second', palette: 'red' }
      ]
      return { duplicateItems }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1ChartLegend
            data-testid="legend-test-dup"
            aria-label="Duplicate legend"
            :items="duplicateItems"
          />
          <D1ChartLegend
            data-testid="legend-test-empty"
            aria-label="Empty legend"
            :items="[]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const dupButtons = canvasElement.querySelectorAll('[data-testid="legend-test-dup"] button[type="button"]')
    const emptyItems = canvasElement.querySelectorAll('[data-testid="legend-test-empty"] li')
    await expect(dupButtons.length).toBe(2)
    await expect(emptyItems.length).toBe(0)
  }
}`,...M.parameters?.docs?.source}}}})))()}export{w as a,C as c,k as i,A as n,P as o,j as r,S as s,O as t};