import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as _,vi as m,yi as p}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t as c}from"./wiki-B-HQl-Q9.js";import{a,i,n as h,o as g,r,t as v}from"./D1WidgetGrid-C28tkKJE.js";var y,b,x,S;function C(){return(C=e((()=>{c(),i(),y=[{name:`adaptive`,type:`Partial<Record<WidgetBreakpoint, WidgetGridView>>`},{name:`cellHeight`,type:`string | number`},{name:`cellWidth`,type:`string | number`},{name:`collision`,type:`string`,option:[`push`,`swap`,`prevent`]},{name:`columns`,type:`string`,option:[`auto`]},{name:`dragHandle`,type:`string`},{name:`editable`,type:`boolean`},{name:`gap`,type:`string | number`},{name:`list`,type:`WidgetGridItem[]`},{name:`mode`,type:`string`,option:[`auto`,`dense`,`free`,`rows`,`compact`]},{name:`rows`,type:`string`,option:[`auto`]},{name:`textWidgetHint`,type:`TextValue`},{name:`textWidgetPosition`,type:`TextValue`},{name:`textWidgetResize`,type:`TextValue`},{name:`textWidgetResizeHint`,type:`TextValue`},{name:`widgetAttrs`,type:`ConstrBind<WidgetProps>`}],b=[{name:`default`,description:`Static widgets, used without the list / Статичные виджеты, используются без списка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`item`,description:`Content of a widget of the list / Содержимое виджета из списка`,properties:[{name:`props`,type:`(WidgetGridSlotData) | undefined`}]}],x=[{name:`change`,properties:[{name:`data`,type:`WidgetGridChange`}]},{name:`update:list`,properties:[{name:`list`,type:`WidgetGridItem[]`}]}],S={component:`WidgetGrid`,props:y,slots:b,events:x,defaults:r,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,u)})))()}var E=t({WidgetGrid:()=>N,WidgetGridAdaptive:()=>L,WidgetGridCollision:()=>z,WidgetGridEditing:()=>R,WidgetGridEventChange:()=>B,WidgetGridMethods:()=>V,WidgetGridModes:()=>F,WidgetGridSize:()=>I,WidgetGridSlots:()=>H,WidgetGridTestTexts:()=>U,WidgetGridVModel:()=>P,__namedExportsOrder:()=>W,default:()=>M}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{m(),h(),T(),g(),_(),p(),{expect:D,within:O,userEvent:k,waitFor:A,fireEvent:j}=__STORYBOOK_MODULE_TEST__,M={title:`Ui/WidgetGrid`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},N={render:e=>({components:{D1WidgetGrid:v},setup:()=>({args:e}),template:`
      <D1WidgetGrid v-bind="args" :list="[{ value: 'sales', width: 4, height: 2 }, { value: 'orders', width: 4 }, { value: 'news', width: 4 }]" cell-height="96">
      <template #item="{ item }">{{ item.value }}</template>
    </D1WidgetGrid>
    `}),play:async({canvasElement:e})=>{await D(e.querySelectorAll(`.d1-widgetGrid__widget`).length).toBe(3)}},P={name:`Список виджетов`,render:()=>({components:{D1WidgetGrid:v},setup(){return{list:n([{value:`sales`,label:`Sales`,width:2},{value:`orders`,label:`Orders`,width:2}])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ list.map(item => item.value).join(', ') }}</div>
          <D1WidgetGrid v-model:list="list" editable :columns="4" cell-height="64">
            <template #item="{ item }">{{ item.label }}</template>
          </D1WidgetGrid>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e);await j.keyDown(e.querySelector(`[data-value="sales"]`),{key:`ArrowRight`}),await A(()=>D(t.getByText(`orders, sales`)).toBeInTheDocument())}},F={name:`Режимы расположения`,render:()=>({components:{D1WidgetGrid:v},setup(){return{modes:[`auto`,`dense`,`free`,`rows`,`compact`],mode:n(`free`),list:[{value:`first`,x:0,y:2,width:2},{value:`second`,x:2,y:0,width:2}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button v-for="item in modes" :key="item" type="button" class="wiki-storybook-button" @click="mode = item">{{ item }}</button>
          </div>
          <D1WidgetGrid :list="list" :mode="mode" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=()=>e.querySelector(`[data-value="first"]`).getAttribute(`style`);await D(n()).toMatch(/-widget-sys-y: 2;/),await k.click(t.getByRole(`button`,{name:`compact`})),await A(()=>D(n()).toMatch(/-widget-sys-y: 0;/)),await k.click(t.getByRole(`button`,{name:`auto`})),await A(()=>D(n()).not.toMatch(/-widget-sys-y/))}},I={name:`Размер сетки`,render:()=>({components:{D1WidgetGrid:v},setup(){return{list:[{value:`one`},{value:`two`},{value:`three`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1WidgetGrid data-testid="fixed" :list="list" :columns="6" :rows="2" cell-height="square" :gap="8">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
          <D1WidgetGrid data-testid="automatic" :list="list" columns="auto" :cell-width="120" :cell-height="64">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=(t,n)=>e.querySelector(`[data-testid="`+t+`"] .d1-widgetGrid__body`).style.getPropertyValue(`--d1-widgetGrid-sys-`+n);await D(t(`fixed`,`columns`)).toBe(`6`),await D(t(`fixed`,`rows`)).toBe(`2`),await D(t(`fixed`,`gap`)).toBe(`8px`),await D(t(`automatic`,`repeat`)).toBe(`auto-fill`),await D(t(`automatic`,`cellHeight`)).toBe(`64px`)}},L={name:`Настройки для точек перелома`,render:()=>({components:{D1WidgetGrid:v},setup(){return{list:[{value:`one`,adaptive:{lg:{width:2}}},{value:`two`}]}},template:`
        
        <D1WidgetGrid :list="list" :columns="2" cell-height="64" :adaptive="{ md: { columns: 4 }, lg: { columns: 6 } }">
          <template #item="{ item }">{{ item.value }}</template>
        </D1WidgetGrid>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-widgetGrid__body`);await D(t.style.getPropertyValue(`--d1-widgetGrid-sys-columns`)).toBe(`2`),await D(t.style.getPropertyValue(`--d1-widgetGrid-sys-columns-md`)).toBe(`4`),await D(t.style.getPropertyValue(`--d1-widgetGrid-sys-columns-lg`)).toBe(`6`)}},R={name:`Редактирование`,render:()=>({components:{D1WidgetGrid:v},setup(){return{list:n([{value:`chart`,label:`Chart`,x:0,y:0,width:2,maxWidth:3},{value:`pinned`,label:`Pinned`,x:3,y:0,static:!0}])}},template:`
        
        <D1WidgetGrid v-model:list="list" editable mode="free" :columns="4" cell-height="64">
          <template #item="{ item }">{{ item.label }} {{ item.width ?? 1 }}x{{ item.height ?? 1 }}</template>
        </D1WidgetGrid>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=e.querySelector(`[data-value="chart"]`),_=e.querySelector(`[data-value="pinned"]`);await D(n).toHaveAttribute(`tabindex`,`0`),await D(_).not.toHaveAttribute(`tabindex`),await D(n.querySelector(`[data-handle="resize"]`)).toBeInTheDocument(),await D(_.querySelector(`[data-handle="resize"]`)).toBeNull(),await j.keyDown(n,{key:`ArrowRight`,shiftKey:!0}),await A(()=>D(t.getByText(`Chart 3x1`)).toBeInTheDocument())}},z={name:`Наложение`,render:()=>({components:{D1WidgetGrid:v},setup(){let e=()=>[{value:`first`,x:0,y:0,width:2},{value:`second`,x:2,y:0,width:2}];return{push:n(e()),prevent:n(e()),read:e=>e.map(e=>e.value+` `+e.x+`:`+e.y).join(`, `)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="push-places">{{ read(push) }}</div>
          <D1WidgetGrid data-testid="push" v-model:list="push" editable mode="free" collision="push" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
          <div class="wiki-storybook-card" data-testid="prevent-places">{{ read(prevent) }}</div>
          <D1WidgetGrid data-testid="prevent" v-model:list="prevent" editable mode="free" collision="prevent" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=async t=>j.keyDown(e.querySelector(`[data-testid="`+t+`"] [data-value="first"]`),{key:`ArrowRight`});await n(`push`),await A(()=>D(t.getByTestId(`push-places`)).toHaveTextContent(`first 1:0, second 2:1`)),await n(`prevent`),await D(t.getByTestId(`prevent-places`)).toHaveTextContent(`first 0:0, second 2:0`)}},B={name:`Событие изменения`,render:()=>({components:{D1WidgetGrid:v},setup(){let e=n([{value:`sales`},{value:`orders`}]),t=n(`No event`);return{list:e,message:t,onChange:e=>{t.value=e.type+` `+e.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1WidgetGrid v-model:list="list" editable :columns="4" cell-height="64" @change="onChange">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e);await j.keyDown(e.querySelector(`[data-value="sales"]`),{key:`ArrowRight`}),await A(()=>D(t.getByText(`move sales`)).toBeInTheDocument())}},V={name:`Методы`,render:()=>({components:{D1WidgetGrid:v},setup(){return{grid:n(),list:n([{value:`sales`,x:0,y:0}])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="grid?.move('sales', 2, 0)">Move</button>
            <button type="button" class="wiki-storybook-button" @click="grid?.resize('sales', 2, 2)">Resize</button>
          </div>
          <div class="wiki-storybook-card">{{ list[0].x }}:{{ list[0].y }} {{ list[0].width ?? 1 }}x{{ list[0].height ?? 1 }}</div>
          <D1WidgetGrid ref="grid" v-model:list="list" mode="free" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e);await k.click(t.getByRole(`button`,{name:`Move`})),await A(()=>D(t.getByText(`2:0 1x1`)).toBeInTheDocument()),await k.click(t.getByRole(`button`,{name:`Resize`})),await A(()=>D(t.getByText(`2:0 2x2`)).toBeInTheDocument())}},H={name:`Слоты`,render:()=>({components:{D1WidgetGrid:v,D1Widget:a},template:`
        
        <D1WidgetGrid :columns="4" cell-height="64">
          <D1Widget value="static" :width="2">Static widget</D1Widget>
        </D1WidgetGrid>
      
    `}),play:async({canvasElement:e})=>{await D(e.querySelector(`[data-value="static"]`)).toHaveTextContent(`Static widget`)}},U={name:`Тест: Подсказка клавиатуры, подпись маркера и атрибуты виджетов`,render:()=>({components:{D1WidgetGrid:v},setup(){return{list:[{value:`sales`}]}},template:`
        
        <D1WidgetGrid
          :list="list"
          editable
          text-widget-hint="Arrows move the widget"
          text-widget-resize="Change size"
          :widget-attrs="{ 'data-testid': 'shared' }"
          cell-height="64"
        />
      
    `}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByTestId(`shared`);await D(t.getByText(`Arrows move the widget`)).toHaveAttribute(`id`,n.getAttribute(`aria-describedby`)),await D(n.querySelector(`[data-handle="resize"]`)).toHaveAttribute(`aria-label`,`Change size`)}},W=[`WidgetGrid`,`WidgetGridVModel`,`WidgetGridModes`,`WidgetGridSize`,`WidgetGridAdaptive`,`WidgetGridEditing`,`WidgetGridCollision`,`WidgetGridEventChange`,`WidgetGridMethods`,`WidgetGridSlots`,`WidgetGridTestTexts`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1WidgetGrid },
    setup: () => ({ args }),
    template: \`
      <D1WidgetGrid v-bind="args" :list="[{ value: 'sales', width: 4, height: 2 }, { value: 'orders', width: 4 }, { value: 'news', width: 4 }]" cell-height="96">
      <template #item="{ item }">{{ item.value }}</template>
    </D1WidgetGrid>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.d1-widgetGrid__widget').length).toBe(3)
  }
  // :story-main [!] System label / Системная метка
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Список виджетов',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = ref<WidgetGridItem[]>([
        { value: 'sales', label: 'Sales', width: 2 },
        { value: 'orders', label: 'Orders', width: 2 }
      ])
      return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ list.map(item => item.value).join(', ') }}</div>
          <D1WidgetGrid v-model:list="list" editable :columns="4" cell-height="64">
            <template #item="{ item }">{{ item.label }}</template>
          </D1WidgetGrid>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await fireEvent.keyDown(canvasElement.querySelector('[data-value="sales"]')!, { key: 'ArrowRight' })
    await waitFor(() => expect(canvas.getByText('orders, sales')).toBeInTheDocument())
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Режимы расположения',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const modes: WidgetGridMode[] = ['auto', 'dense', 'free', 'rows', 'compact']
      const mode = ref<WidgetGridMode>('free')
      const list = [
        { value: 'first', x: 0, y: 2, width: 2 },
        { value: 'second', x: 2, y: 0, width: 2 }
      ]
      return { modes, mode, list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button v-for="item in modes" :key="item" type="button" class="wiki-storybook-button" @click="mode = item">{{ item }}</button>
          </div>
          <D1WidgetGrid :list="list" :mode="mode" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const first = () => canvasElement.querySelector('[data-value="first"]')!.getAttribute('style')

    await expect(first()).toMatch(/-widget-sys-y: 2;/)
    await userEvent.click(canvas.getByRole('button', { name: 'compact' }))
    await waitFor(() => expect(first()).toMatch(/-widget-sys-y: 0;/))
    await userEvent.click(canvas.getByRole('button', { name: 'auto' }))
    await waitFor(() => expect(first()).not.toMatch(/-widget-sys-y/))
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Размер сетки',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = [{ value: 'one' }, { value: 'two' }, { value: 'three' }]
      return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1WidgetGrid data-testid="fixed" :list="list" :columns="6" :rows="2" cell-height="square" :gap="8">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
          <D1WidgetGrid data-testid="automatic" :list="list" columns="auto" :cell-width="120" :cell-height="64">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const read = (id: string, name: string) => canvasElement
      .querySelector<HTMLElement>('[data-testid="' + id + '"] .d1-widgetGrid__body')!
      .style.getPropertyValue('--d1-widgetGrid-sys-' + name)

    await expect(read('fixed', 'columns')).toBe('6')
    await expect(read('fixed', 'rows')).toBe('2')
    await expect(read('fixed', 'gap')).toBe('8px')
    await expect(read('automatic', 'repeat')).toBe('auto-fill')
    await expect(read('automatic', 'cellHeight')).toBe('64px')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Настройки для точек перелома',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = [
        { value: 'one', adaptive: { lg: { width: 2 } } },
        { value: 'two' }
      ]
      return { list }
    },
    template: \`
        
        <D1WidgetGrid :list="list" :columns="2" cell-height="64" :adaptive="{ md: { columns: 4 }, lg: { columns: 6 } }">
          <template #item="{ item }">{{ item.value }}</template>
        </D1WidgetGrid>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const body = canvasElement.querySelector<HTMLElement>('.d1-widgetGrid__body')!

    await expect(body.style.getPropertyValue('--d1-widgetGrid-sys-columns')).toBe('2')
    await expect(body.style.getPropertyValue('--d1-widgetGrid-sys-columns-md')).toBe('4')
    await expect(body.style.getPropertyValue('--d1-widgetGrid-sys-columns-lg')).toBe('6')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Редактирование',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = ref<WidgetGridItem[]>([
        { value: 'chart', label: 'Chart', x: 0, y: 0, width: 2, maxWidth: 3 },
        { value: 'pinned', label: 'Pinned', x: 3, y: 0, static: true }
      ])
      return { list }
    },
    template: \`
        
        <D1WidgetGrid v-model:list="list" editable mode="free" :columns="4" cell-height="64">
          <template #item="{ item }">{{ item.label }} {{ item.width ?? 1 }}x{{ item.height ?? 1 }}</template>
        </D1WidgetGrid>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const chart = canvasElement.querySelector<HTMLElement>('[data-value="chart"]')!
    const pinned = canvasElement.querySelector<HTMLElement>('[data-value="pinned"]')!

    await expect(chart).toHaveAttribute('tabindex', '0')
    await expect(pinned).not.toHaveAttribute('tabindex')
    await expect(chart.querySelector('[data-handle="resize"]')).toBeInTheDocument()
    await expect(pinned.querySelector('[data-handle="resize"]')).toBeNull()

    await fireEvent.keyDown(chart, { key: 'ArrowRight', shiftKey: true })
    await waitFor(() => expect(canvas.getByText('Chart 3x1')).toBeInTheDocument())
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Наложение',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const toList = (): WidgetGridItem[] => [
        { value: 'first', x: 0, y: 0, width: 2 },
        { value: 'second', x: 2, y: 0, width: 2 }
      ]
      const push = ref(toList())
      const prevent = ref(toList())
      const read = (list: WidgetGridItem[]) => list.map(item => item.value + ' ' + item.x + ':' + item.y).join(', ')
      return { push, prevent, read }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="push-places">{{ read(push) }}</div>
          <D1WidgetGrid data-testid="push" v-model:list="push" editable mode="free" collision="push" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
          <div class="wiki-storybook-card" data-testid="prevent-places">{{ read(prevent) }}</div>
          <D1WidgetGrid data-testid="prevent" v-model:list="prevent" editable mode="free" collision="prevent" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const press = async (grid: string) => fireEvent.keyDown(
      canvasElement.querySelector('[data-testid="' + grid + '"] [data-value="first"]')!,
      { key: 'ArrowRight' }
    )

    await press('push')
    await waitFor(() => expect(canvas.getByTestId('push-places')).toHaveTextContent('first 1:0, second 2:1'))
    await press('prevent')
    await expect(canvas.getByTestId('prevent-places')).toHaveTextContent('first 0:0, second 2:0')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Событие изменения',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = ref<WidgetGridItem[]>([{ value: 'sales' }, { value: 'orders' }])
      const message = ref('No event')
      const onChange = (data: WidgetGridChange) => {
        message.value = data.type + ' ' + data.value
      }
      return { list, message, onChange }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1WidgetGrid v-model:list="list" editable :columns="4" cell-height="64" @change="onChange">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await fireEvent.keyDown(canvasElement.querySelector('[data-value="sales"]')!, { key: 'ArrowRight' })
    await waitFor(() => expect(canvas.getByText('move sales')).toBeInTheDocument())
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Методы',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const grid = ref<WidgetGridExpose>()
      const list = ref<WidgetGridItem[]>([{ value: 'sales', x: 0, y: 0 }])
      return { grid, list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="grid?.move('sales', 2, 0)">Move</button>
            <button type="button" class="wiki-storybook-button" @click="grid?.resize('sales', 2, 2)">Resize</button>
          </div>
          <div class="wiki-storybook-card">{{ list[0].x }}:{{ list[0].y }} {{ list[0].width ?? 1 }}x{{ list[0].height ?? 1 }}</div>
          <D1WidgetGrid ref="grid" v-model:list="list" mode="free" :columns="4" cell-height="48">
            <template #item="{ item }">{{ item.value }}</template>
          </D1WidgetGrid>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Move' }))
    await waitFor(() => expect(canvas.getByText('2:0 1x1')).toBeInTheDocument())
    await userEvent.click(canvas.getByRole('button', { name: 'Resize' }))
    await waitFor(() => expect(canvas.getByText('2:0 2x2')).toBeInTheDocument())
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1WidgetGrid, D1Widget },
    template: \`
        
        <D1WidgetGrid :columns="4" cell-height="64">
          <D1Widget value="static" :width="2">Static widget</D1Widget>
        </D1WidgetGrid>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-value="static"]')).toHaveTextContent('Static widget')
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Подсказка клавиатуры, подпись маркера и атрибуты виджетов',
  render: () => ({
    components: { D1WidgetGrid },
    setup() {
      const list = [{ value: 'sales' }]
      return { list }
    },
    template: \`
        
        <D1WidgetGrid
          :list="list"
          editable
          text-widget-hint="Arrows move the widget"
          text-widget-resize="Change size"
          :widget-attrs="{ 'data-testid': 'shared' }"
          cell-height="64"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const widget = canvas.getByTestId('shared')

    await expect(canvas.getByText('Arrows move the widget')).toHaveAttribute('id', widget.getAttribute('aria-describedby'))
    await expect(widget.querySelector('[data-handle="resize"]')).toHaveAttribute('aria-label', 'Change size')
  }
}`,...U.parameters?.docs?.source}}}})))()}export{R as a,F as c,P as d,G as f,z as i,I as l,T as m,N as n,B as o,w as p,L as r,V as s,E as t,H as u};