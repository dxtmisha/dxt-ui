import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as u}from"./iframe-BzIxgMt0.js";import{n as i}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{a,c,n as p,o as m,s as h,t as g}from"./D1WidgetGrid-C28tkKJE.js";var _,v,y,b;function x(){return(x=n((()=>{t(),c(),_=[{name:`adaptive`,type:`Partial<Record<WidgetBreakpoint, WidgetPlacement>>`},{name:`contentActive`,type:`boolean`},{name:`contentInert`,type:`boolean`},{name:`editing`,type:`boolean`},{name:`handleDescribedby`,type:`string`},{name:`height`,type:`string | number`},{name:`resizable`,type:`boolean`},{name:`tag`,type:`string`},{name:`textWidgetResize`,type:`TextValue`},{name:`value`,type:`string`},{name:`width`,type:`string | number`},{name:`x`,type:`string | number`},{name:`y`,type:`string | number`}],v=[{name:`default`,description:`Content of the widget / Содержимое виджета`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[],b={component:`Widget`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,i)})))()}var w=r({Widget:()=>D,WidgetAdaptive:()=>k,WidgetEditing:()=>A,WidgetPlacement:()=>O,WidgetTestAttributes:()=>j,__namedExportsOrder:()=>M,default:()=>E}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{e(),m(),C(),p(),u(),{expect:T}=__STORYBOOK_MODULE_TEST__,E={title:`Ui/Widget`,component:a,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},D={render:n=>({components:{D1Widget:a},setup:()=>({args:n}),template:`
      <D1Widget v-bind="args" style="min-height: 96px;">Widget</D1Widget>
    `}),play:async({canvasElement:n})=>{await T(n.querySelector(`.d1-widget__body`)).toHaveTextContent(`Widget`)}},O={name:`Место и размер`,render:()=>({components:{D1Widget:a,D1WidgetGrid:g},template:`
        
        <D1WidgetGrid :columns="4" cell-height="64">
          <D1Widget value="sales" :x="1" :y="0" :width="2" :height="2">Sales</D1Widget>
          <D1Widget value="orders">Orders</D1Widget>
        </D1WidgetGrid>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-value="sales"]`);await T(r.style.getPropertyValue(`--d1-widget-sys-x`)).toBe(`1`),await T(r.style.getPropertyValue(`--d1-widget-sys-y`)).toBe(`0`),await T(r.style.getPropertyValue(`--d1-widget-sys-width`)).toBe(`2`),await T(r.style.getPropertyValue(`--d1-widget-sys-height`)).toBe(`2`);let e=n.querySelector(`[data-value="orders"]`);await T(e.style.getPropertyValue(`--d1-widget-sys-x`)).toBe(``)}},k={name:`Значения для точек перелома`,render:()=>({components:{D1Widget:a,D1WidgetGrid:g},template:`
        
        <D1WidgetGrid :columns="4" cell-height="64">
          <D1Widget value="chart" :width="4" :adaptive="{ md: { width: 2 }, lg: { width: 1, x: 3 } }">Chart</D1Widget>
        </D1WidgetGrid>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-value="chart"]`);await T(r.style.getPropertyValue(`--d1-widget-sys-width`)).toBe(`4`),await T(r.style.getPropertyValue(`--d1-widget-sys-width-md`)).toBe(`2`),await T(r.style.getPropertyValue(`--d1-widget-sys-width-lg`)).toBe(`1`),await T(r.style.getPropertyValue(`--d1-widget-sys-x-lg`)).toBe(`3`)}},A={name:`Отметка редактирования`,render:()=>({components:{D1Widget:a},template:`
        
        <D1Widget editing resizable text-widget-resize="Change size" style="min-height: 96px;">Widget</D1Widget>
      
    `}),play:async({canvasElement:n})=>{await T(n.querySelector(`.d1-widget`)).toHaveClass(`d1-widget--editing`),await T(n.querySelector(`.d1-widget__handle`)).toHaveAttribute(`aria-label`,`Change size`)}},j={name:`Тест: Тег, идентификатор и маркер без редактирования`,render:()=>({components:{D1Widget:a},template:`
        
        <div class="wiki-storybook-group">
          <D1Widget tag="section" value="news" width="3">News</D1Widget>
          <D1Widget data-testid="resizable" resizable>Resizable</D1Widget>
          <D1Widget data-testid="editing" editing>Editing</D1Widget>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-value="news"]`);await T(r.tagName).toBe(`SECTION`),await T(r.style.getPropertyValue(`--d1-widget-sys-width`)).toBe(`3`),await T(n.querySelector(`[data-testid="resizable"] .d1-widget__handle`)).toBeNull(),await T(n.querySelector(`[data-testid="editing"] .d1-widget__handle`)).toBeNull()}},M=[`Widget`,`WidgetPlacement`,`WidgetAdaptive`,`WidgetEditing`,`WidgetTestAttributes`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Widget },
    setup: () => ({ args }),
    template: \`
      <D1Widget v-bind="args" style="min-height: 96px;">Widget</D1Widget>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-widget__body')).toHaveTextContent('Widget')
  }
  // :story-main [!] System label / Системная метка
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Место и размер',
  render: () => ({
    components: { D1Widget, D1WidgetGrid },
    template: \`
        
        <D1WidgetGrid :columns="4" cell-height="64">
          <D1Widget value="sales" :x="1" :y="0" :width="2" :height="2">Sales</D1Widget>
          <D1Widget value="orders">Orders</D1Widget>
        </D1WidgetGrid>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const sales = canvasElement.querySelector<HTMLElement>('[data-value="sales"]')!
    await expect(sales.style.getPropertyValue('--d1-widget-sys-x')).toBe('1')
    await expect(sales.style.getPropertyValue('--d1-widget-sys-y')).toBe('0')
    await expect(sales.style.getPropertyValue('--d1-widget-sys-width')).toBe('2')
    await expect(sales.style.getPropertyValue('--d1-widget-sys-height')).toBe('2')
    const orders = canvasElement.querySelector<HTMLElement>('[data-value="orders"]')!
    await expect(orders.style.getPropertyValue('--d1-widget-sys-x')).toBe('')
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Значения для точек перелома',
  render: () => ({
    components: { D1Widget, D1WidgetGrid },
    template: \`
        
        <D1WidgetGrid :columns="4" cell-height="64">
          <D1Widget value="chart" :width="4" :adaptive="{ md: { width: 2 }, lg: { width: 1, x: 3 } }">Chart</D1Widget>
        </D1WidgetGrid>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const chart = canvasElement.querySelector<HTMLElement>('[data-value="chart"]')!
    await expect(chart.style.getPropertyValue('--d1-widget-sys-width')).toBe('4')
    await expect(chart.style.getPropertyValue('--d1-widget-sys-width-md')).toBe('2')
    await expect(chart.style.getPropertyValue('--d1-widget-sys-width-lg')).toBe('1')
    await expect(chart.style.getPropertyValue('--d1-widget-sys-x-lg')).toBe('3')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Отметка редактирования',
  render: () => ({
    components: { D1Widget },
    template: \`
        
        <D1Widget editing resizable text-widget-resize="Change size" style="min-height: 96px;">Widget</D1Widget>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-widget')).toHaveClass('d1-widget--editing')
    await expect(canvasElement.querySelector('.d1-widget__handle')).toHaveAttribute('aria-label', 'Change size')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Тег, идентификатор и маркер без редактирования',
  render: () => ({
    components: { D1Widget },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1Widget tag="section" value="news" width="3">News</D1Widget>
          <D1Widget data-testid="resizable" resizable>Resizable</D1Widget>
          <D1Widget data-testid="editing" editing>Editing</D1Widget>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const news = canvasElement.querySelector<HTMLElement>('[data-value="news"]')!
    await expect(news.tagName).toBe('SECTION')
    await expect(news.style.getPropertyValue('--d1-widget-sys-width')).toBe('3')
    await expect(canvasElement.querySelector('[data-testid="resizable"] .d1-widget__handle')).toBeNull()
    await expect(canvasElement.querySelector('[data-testid="editing"] .d1-widget__handle')).toBeNull()
  }
}`,...j.parameters?.docs?.source}}}})))()}export{O as a,C as c,A as i,D as n,N as o,k as r,S as s,w as t};