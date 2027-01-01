import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,V,Vn as i,Yn as a,b,dr as y,rr as c,vi as l,yi as u}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as g,r as p,t as m}from"./sidebar-ClohQ-tQ.js";import{d,f,n as _,o,s,t as v}from"./wiki-DYkaeY2K.js";var x,S;function C(){return(C=e((()=>{g(),x={side:[`left`,`right`],adaptive:[`staticAlways`,`staticSm`,`staticMd`,`staticLg`,`staticXl`,`static2xl`],container:[`staticSm`,`staticMd`,`staticLg`,`staticXl`,`static2xl`]},S={...m,side:`left`}})))()}var w;function T(){return(T=e((()=>{i(),b(),g(),C(),w=c({name:`D1Sidebar`,inheritAttrs:!1,__name:`D1Sidebar`,props:y({ariaLabel:{},textNavigation:{type:[String,Function]},open:{type:Boolean},modelOpen:{type:Boolean},tag:{},side:{},adaptive:{},container:{}},S),emits:[`update:open`,`update:modelOpen`],setup(e,{expose:r,emit:n}){let i=e,b=a(()=>({main:{"d1-sidebar":!0,[`d1-sidebar--side--${i.side}`]:V(x.side,i.side),[`d1-sidebar--adaptive--${i.adaptive}`]:V(x.adaptive,i.adaptive),[`d1-sidebar--container--${i.container}`]:V(x.container,i.container)}})),y=a(()=>({})),c=new p(`d1.sidebar`,i,{emits:n,classes:b,styles:y}),l=c.render();return r(c.expose()),l}})})))()}var E;function D(){return(D=e((()=>{T(),E=w})))()}var O,k,A,j;function M(){return(M=e((()=>{v(),C(),O=[{name:`adaptive`,type:`string`,option:[`staticAlways`,`staticSm`,`staticMd`,`staticLg`,`staticXl`,`static2xl`]},{name:`ariaLabel`,type:`string`},{name:`container`,type:`string`,option:[`staticSm`,`staticMd`,`staticLg`,`staticXl`,`static2xl`]},{name:`modelOpen`,type:`boolean`},{name:`open`,type:`boolean`},{name:`side`,type:`string`,option:[`left`,`right`]},{name:`tag`,type:`string`},{name:`textNavigation`,type:`TextValue`}],k=[{name:`default`,description:`Content of the panel / Содержимое панели`,properties:[{name:`props`,type:`(SidebarSlotProps) | undefined`}]}],A=[{name:`update:modelOpen`,properties:[{name:`value`,type:`boolean`}]},{name:`update:open`,properties:[{name:`value`,type:`boolean`}]}],j={component:`Sidebar`,props:O,slots:k,events:A,defaults:S,wikiDesign:_}})))()}var N;function P(){return(P=e((()=>{f(),o(),M(),N=new d(j.component,j.props,j.defaults,j.wikiDesign,s,t)})))()}var F=r({Sidebar:()=>h,SidebarEventOpen:()=>W,SidebarExpose:()=>G,SidebarSide:()=>H,SidebarStatic:()=>U,SidebarTestProps:()=>K,__namedExportsOrder:()=>q,default:()=>B}),I,L,R,z,B,h,H,U,W,G,K,q;function J(){return(J=e((()=>{l(),D(),P(),i(),u(),{expect:I,within:L,userEvent:R,waitFor:z}=__STORYBOOK_MODULE_TEST__,B={title:`Ui/Sidebar`,component:E,parameters:{design:`d1`,docs:{description:{component:N.getDescription()}}},argTypes:N.getWiki(),args:N.getValues()},h={render:e=>({components:{D1Sidebar:E},setup:()=>({args:e}),template:`
      <D1Sidebar v-bind="args" adaptive="staticAlways">
      <p>Menu</p>
    </D1Sidebar>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-sidebar`);await I(r).toBeInTheDocument(),await I(r).toHaveClass(`d1-sidebar--adaptive--staticAlways`)}},H={name:`Открытие слева и справа`,render:()=>({components:{D1Sidebar:E},setup(){return{left:n(!1),right:n(!1)}},template:`
        
        <div class="wiki-storybook-flex">
          <button class="wiki-storybook-button" type="button" @click="left = true">Left</button>
          <button class="wiki-storybook-button" type="button" @click="right = true">Right</button>
          <D1Sidebar v-model:open="left" aria-label="Left menu">
            <button type="button" @click="left = false">Close left</button>
          </D1Sidebar>
          <D1Sidebar v-model:open="right" side="right" aria-label="Right menu">
            <button type="button" @click="right = false">Close right</button>
          </D1Sidebar>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let n=L(e),V=e.querySelectorAll(`.d1-sidebar`);await I(V[0]).toHaveClass(`d1-sidebar--side--left`),await I(V[1]).toHaveClass(`d1-sidebar--side--right`),await r(`Open and close the left panel`,async()=>{await R.click(n.getByRole(`button`,{name:`Left`})),await z(()=>I(V[0]).toHaveClass(`d1-sidebar--open`)),await R.click(n.getByRole(`button`,{name:`Close left`})),await z(()=>I(V[0]).not.toHaveClass(`d1-sidebar--open`))})}},U={name:`Всегда видимая панель`,render:()=>({components:{D1Sidebar:E},template:`
        
        <div class="wiki-storybook-flex">
          <D1Sidebar adaptive="staticAlways" aria-label="Menu">
            <p>Menu</p>
          </D1Sidebar>
          <p>Page content</p>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-sidebar`);await I(r).toHaveClass(`d1-sidebar--adaptive--staticAlways`),await I(r?.querySelector(`[role="dialog"]`)).toBeNull()}},W={name:`Событие update:open`,render:()=>({components:{D1Sidebar:E},setup(){let e=n(!1),r=n([]);return{open:e,events:r,onUpdate:n=>{e.value=n,r.value.push(String(n))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" type="button" @click="open = true">Open</button>
          <div class="wiki-storybook-card">update:open: {{ events.join(', ') }}</div>
          <D1Sidebar :open="open" aria-label="Menu" @update:open="onUpdate">
            <button type="button">Item</button>
          </D1Sidebar>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let n=L(e);await r(`Escape requests closing`,async()=>{await R.click(n.getByRole(`button`,{name:`Open`})),await z(()=>I(e.querySelector(`.d1-sidebar`)?.contains(document.activeElement)).toBe(!0)),await R.keyboard(`{Escape}`),await z(()=>I(e.querySelector(`.wiki-storybook-card`)).toHaveTextContent(`false`))})}},G={name:`Методы toOpen, toClose и toggle`,render:()=>({components:{D1Sidebar:E},setup(){return{sidebar:n(),open:n(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" type="button" @click="sidebar.toggle()">toggle()</button>
          <div class="wiki-storybook-card">open: {{ open }}</div>
          <D1Sidebar ref="sidebar" v-model:open="open" aria-label="Menu">
            <button type="button" @click="sidebar.toClose()">toClose()</button>
          </D1Sidebar>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let n=L(e);await r(`Toggle and close`,async()=>{await R.click(n.getByRole(`button`,{name:`toggle()`})),await z(()=>I(e.querySelector(`.d1-sidebar`)).toHaveClass(`d1-sidebar--open`)),await R.click(n.getByRole(`button`,{name:`toClose()`})),await z(()=>I(e.querySelector(`.d1-sidebar`)).not.toHaveClass(`d1-sidebar--open`))})}},K={name:`Тест: свойство модели, тег, подпись и подложка`,render:()=>({components:{D1Sidebar:E},setup(){return{open:n(!0)}},template:`
        
        <D1Sidebar v-model:model-open="open" tag="section" aria-label="Filters">
          <p>Filters</p>
        </D1Sidebar>
      
    `}),play:async({canvasElement:e,step:r})=>{let n=e.querySelector(`.d1-sidebar`);await I(n?.querySelector(`section`)).toHaveAttribute(`aria-label`,`Filters`),await r(`Backdrop closes the panel`,async()=>{await z(()=>I(n).toHaveClass(`d1-sidebar--open`)),await R.click(n?.querySelector(`[aria-hidden="true"]`)),await z(()=>I(n).not.toHaveClass(`d1-sidebar--open`))})}},q=[`Sidebar`,`SidebarSide`,`SidebarStatic`,`SidebarEventOpen`,`SidebarExpose`,`SidebarTestProps`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Sidebar },
    setup: () => ({ args }),
    template: \`
      <D1Sidebar v-bind="args" adaptive="staticAlways">
      <p>Menu</p>
    </D1Sidebar>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-sidebar')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveClass('d1-sidebar--adaptive--staticAlways')
  }
  // :story-main [!] System label / Системная метка
}`,...h.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Открытие слева и справа',
  render: () => ({
    components: { D1Sidebar },
    setup() {
      const left = ref(false)
      const right = ref(false)

      return { left, right }
    },
    template: \`
        
        <div class="wiki-storybook-flex">
          <button class="wiki-storybook-button" type="button" @click="left = true">Left</button>
          <button class="wiki-storybook-button" type="button" @click="right = true">Right</button>
          <D1Sidebar v-model:open="left" aria-label="Left menu">
            <button type="button" @click="left = false">Close left</button>
          </D1Sidebar>
          <D1Sidebar v-model:open="right" side="right" aria-label="Right menu">
            <button type="button" @click="right = false">Close right</button>
          </D1Sidebar>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const panels = canvasElement.querySelectorAll('.d1-sidebar')
    await expect(panels[0]).toHaveClass('d1-sidebar--side--left')
    await expect(panels[1]).toHaveClass('d1-sidebar--side--right')

    await step('Open and close the left panel', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Left' }))
      await waitFor(() => expect(panels[0]).toHaveClass('d1-sidebar--open'))
      await userEvent.click(canvas.getByRole('button', { name: 'Close left' }))
      await waitFor(() => expect(panels[0]).not.toHaveClass('d1-sidebar--open'))
    })
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Всегда видимая панель',
  render: () => ({
    components: { D1Sidebar },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Sidebar adaptive="staticAlways" aria-label="Menu">
            <p>Menu</p>
          </D1Sidebar>
          <p>Page content</p>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-sidebar')
    await expect(component).toHaveClass('d1-sidebar--adaptive--staticAlways')
    await expect(component?.querySelector('[role="dialog"]')).toBeNull()
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Событие update:open',
  render: () => ({
    components: { D1Sidebar },
    setup() {
      const open = ref(false)
      const events = ref<string[]>([])

      const onUpdate = (value: boolean) => {
        open.value = value
        events.value.push(String(value))
      }

      return { open, events, onUpdate }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" type="button" @click="open = true">Open</button>
          <div class="wiki-storybook-card">update:open: {{ events.join(', ') }}</div>
          <D1Sidebar :open="open" aria-label="Menu" @update:open="onUpdate">
            <button type="button">Item</button>
          </D1Sidebar>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Escape requests closing', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
      await waitFor(() => expect(canvasElement.querySelector('.d1-sidebar')?.contains(document.activeElement)).toBe(true))
      await userEvent.keyboard('{Escape}')
      await waitFor(() => expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('false'))
    })
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Методы toOpen, toClose и toggle',
  render: () => ({
    components: { D1Sidebar },
    setup() {
      const sidebar = ref()
      const open = ref(false)

      return { sidebar, open }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <button class="wiki-storybook-button" type="button" @click="sidebar.toggle()">toggle()</button>
          <div class="wiki-storybook-card">open: {{ open }}</div>
          <D1Sidebar ref="sidebar" v-model:open="open" aria-label="Menu">
            <button type="button" @click="sidebar.toClose()">toClose()</button>
          </D1Sidebar>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Toggle and close', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'toggle()' }))
      await waitFor(() => expect(canvasElement.querySelector('.d1-sidebar')).toHaveClass('d1-sidebar--open'))
      await userEvent.click(canvas.getByRole('button', { name: 'toClose()' }))
      await waitFor(() => expect(canvasElement.querySelector('.d1-sidebar')).not.toHaveClass('d1-sidebar--open'))
    })
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Тест: свойство модели, тег, подпись и подложка',
  render: () => ({
    components: { D1Sidebar },
    setup() {
      const open = ref(true)

      return { open }
    },
    template: \`
        
        <D1Sidebar v-model:model-open="open" tag="section" aria-label="Filters">
          <p>Filters</p>
        </D1Sidebar>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const component = canvasElement.querySelector('.d1-sidebar')
    await expect(component?.querySelector('section')).toHaveAttribute('aria-label', 'Filters')

    await step('Backdrop closes the panel', async () => {
      await waitFor(() => expect(component).toHaveClass('d1-sidebar--open'))
      await userEvent.click(component?.querySelector('[aria-hidden="true"]') as Element)
      await waitFor(() => expect(component).not.toHaveClass('d1-sidebar--open'))
    })
  }
}`,...K.parameters?.docs?.source}}}})))()}export{H as a,N as c,G as i,P as l,h as n,U as o,W as r,J as s,F as t};