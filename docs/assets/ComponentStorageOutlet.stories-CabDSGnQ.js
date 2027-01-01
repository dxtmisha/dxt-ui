import{n as z,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,Cr as r,Er as i,Pr as a,Vn as o,Vr as s,Wr as c,Yn as l,Zn as u,ar as d,br as f,dr as p,er as m,fr as h,gr as g,mt as _,or as v,rr as y,ur as b,vi as x,vn as ee,vr as te,wr as ne,xr as S,yi as C,yr as w,zt as T}from"./iframe-iCmjGDZ9.js";function E(){return(E=z((()=>{T()})))()}function D(e,t,r,i){let a=t,o=t&&`key`in t;return t&&o||(a={...t,key:function(e,t,r){let i=t?.id,a=t?.index,o=``;return n(e)&&(o+=e),r&&(o+=`.${r}`),a&&n(a)&&(o+=`.${a}`),i&&(o+=`.${i}`),o||void 0}(e,t,i)}),v(e,a,r)}function O(){return(O=z((()=>{o(),E()})))()}var k;function A(){return(A=z((()=>{o(),T(),O(),k=class{items=new Map;resolving=new Set;constructor(e){e&&this.addList(e)}has(e){return this.items.has(e)}get(e,t){let n=this.items.get(e);if(n){let r=this.resolveComponent(e,n.component);if(r)return{component:r,props:function(e,t){if(!e)return{...t};if(!t)return{...e};let n={...e,...t};return e.class&&t.class&&(n.class=[e.class,t.class]),e.style&&t.style&&(n.style=[e.style,t.style]),n}(n.props,t)}}}getComponent(e){let t=this.items.get(e);if(t)return this.resolveComponent(e,t.component)}add(e,t,n){return this.items.set(e,{component:t,props:n}),this}addList(e){return ee(e,({name:e,component:t,props:n})=>{this.add(e,t,n)}),this}render(e,t,n,r){return()=>{let i=this.get(e,t);if(i)return D(i.component,i.props,n,r??e)}}resolveComponent(e,t){if(_(t)){if(t.length>0||`props`in t||`emits`in t||`displayName`in t)return t;if(this.resolving.has(e))return;this.resolving.add(e);try{let e=t();return b(e)?t:e}finally{this.resolving.delete(e)}}return t}}})))()}var j;function M(){return(M=z((()=>{A(),j=class{static item;static has(e){return this.getItem().has(e)}static get(e,t){return this.getItem().get(e,t)}static getComponent(e){return this.getItem().getComponent(e)}static getItem(){return this.item||=new k,this.item}static add(e,t,n){this.getItem().add(e,t,n)}static addList(e){this.getItem().addList(e)}static render(e,t,n,r){return this.getItem().render(e,t,n,r)}}})))()}var N;function P(){return(P=z((()=>{N={}})))()}var F;function I(){return(I=z((()=>{o(),M(),P(),F=y({name:`ComponentStorageOutlet`,inheritAttrs:!1,__name:`ComponentStorageOutlet`,props:p({name:{},props:{}},N),setup(e,{expose:t}){let n=e,a=S(),o=r(),p=ne(`element`),_=l(()=>{if(n.name)return j.get(n.name,n.props)}),v=l(()=>h(a,_.value?.props??{}));return t({getElement:()=>p.value??void 0}),(e,t)=>_.value?(g(),u(f(_.value.component),h({key:0,ref_key:`element`,ref:p},v.value),m({_:2},[te(s(o),(t,n)=>({name:n,fn:i(t=>[w(e.$slots,n,c(d(t??{})))])}))]),1040)):w(e.$slots,`default`,{},void 0,void 0,1)}})})))()}var L;function R(){return(R=z((()=>{I(),L=F})))()}var t=e({Component:()=>q,TestDynamicSwap:()=>Z,TestFallbackSlot:()=>X,TestNamedAndScopedSlots:()=>Y,TestPropsAndAttrsMerge:()=>J,__namedExportsOrder:()=>Q,default:()=>K}),B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=z((()=>{x(),o(),M(),R(),C(),{expect:B,userEvent:V,waitFor:H,within:U}=__STORYBOOK_MODULE_TEST__,W=y({name:`DemoCard`,props:{title:{type:String,default:`Registered Card`},description:{type:String,default:`Resolved dynamically from ComponentStorage.`}},setup(e,{expose:t,slots:n}){return t({getTitle:()=>e.title}),()=>v(`div`,{class:`wiki-storybook-card`},[v(`div`,{class:`wiki-storybook-card__content`},[n.header?v(`div`,{class:`wiki-storybook-card__label`},n.header({title:e.title})):v(`div`,{class:`wiki-storybook-card__label`},e.title),v(`div`,{class:`wiki-storybook-card__information`},n.default?n.default({description:e.description}):e.description),n.footer?v(`div`,{class:`wiki-storybook-card__actions`},n.footer({status:`ready`})):null])])}}),G=y({name:`DemoActionButton`,props:{label:{type:String,default:`Default Action`}},setup(e,{expose:t}){return t({getLabel:()=>e.label}),()=>v(`button`,{type:`button`,class:`wiki-storybook-button`},e.label)}}),j.addList([{name:`functional-demo-card`,component:W,props:{title:`ComponentStorage Card`,description:`Rendered via ComponentStorageOutlet without extra wrapper nodes.`}},{name:`functional-demo-button`,component:G,props:{label:`Stored Button`}}]),K={title:`@dxtmisha (components)/functional/ComponentStorageOutlet - Dynamic component storage outlet`,component:L,argTypes:{name:{control:`select`,options:[void 0,`functional-demo-card`,`functional-demo-button`,`unregistered-component`],description:`Registered component name in ComponentStorage`,table:{defaultValue:{summary:`undefined`}}},props:{control:`object`,description:`Additional properties merged with defaults registered in ComponentStorage`,table:{defaultValue:{summary:`undefined`}}}}},q={args:{name:`functional-demo-card`},render:e=>({components:{ComponentStorageOutlet:L},setup(){return{args:e}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <ComponentStorageOutlet v-bind="args">
        <div class="wiki-storybook-dummy wiki-storybook-dummy--size--lg">Fallback slot content</div>
      </ComponentStorageOutlet>
    </div>`})},J={name:`Test: Merges stored defaults, props, attrs, and exposes getElement()`,render:()=>({components:{ComponentStorageOutlet:L},setup(){let e=a(),t=a(0),n=a(``);return{outletRef:e,clicks:t,resolvedLabel:n,handleClick:()=>{t.value+=1,n.value=e.value?.getElement()?.getLabel()??``}}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <ComponentStorageOutlet
        ref="outletRef"
        name="functional-demo-button"
        data-testid="outlet-action"
        :props="{ label: 'Trigger Outlet' }"
        @click="handleClick"
      />
      <div data-testid="outlet-result">Clicks: {{ clicks }} | Exposed: {{ resolvedLabel }}</div>
    </div>`}),play:async({canvasElement:e})=>{let t=U(e),n=t.getByTestId(`outlet-action`);await B(n).toHaveTextContent(`Trigger Outlet`),await V.click(n),await H(()=>{B(t.getByTestId(`outlet-result`)).toHaveTextContent(`Clicks: 1 | Exposed: Trigger Outlet`)})}},Y={name:`Test: Forwards default, named, and scoped slots`,render:()=>({components:{ComponentStorageOutlet:L},setup(){return{formatHeader:e=>`Scoped: ${String(e.title)}`,formatFooter:e=>`Status: ${String(e.status)}`}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <ComponentStorageOutlet
        name="functional-demo-card"
        :props="{ title: 'Profile Panel', description: 'Forwarded body' }"
      >
        <template #header="slotProps">
          <span data-testid="slot-header">{{ formatHeader(slotProps) }}</span>
        </template>
        <template #default="slotProps">
          <span data-testid="slot-default">{{ slotProps.description }}</span>
        </template>
        <template #footer="slotProps">
          <span data-testid="slot-footer">{{ formatFooter(slotProps) }}</span>
        </template>
      </ComponentStorageOutlet>
    </div>`}),play:async({canvasElement:e})=>{let t=U(e);await B(t.getByTestId(`slot-header`)).toHaveTextContent(`Scoped: Profile Panel`),await B(t.getByTestId(`slot-default`)).toHaveTextContent(`Forwarded body`),await B(t.getByTestId(`slot-footer`)).toHaveTextContent(`Status: ready`)}},X={name:`Test: Renders default fallback slot when component is unregistered`,render:()=>({components:{ComponentStorageOutlet:L},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <ComponentStorageOutlet name="missing-component">
        <div data-testid="fallback-content">Fallback UI</div>
      </ComponentStorageOutlet>
    </div>`}),play:async({canvasElement:e})=>{let t=U(e);await B(t.getByTestId(`fallback-content`)).toHaveTextContent(`Fallback UI`)}},Z={name:`Test: Switches reactively between registered components and fallback`,render:()=>({components:{ComponentStorageOutlet:L},setup(){return{activeName:a(`functional-demo-card`)}},template:`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex">
        <button
          type="button"
          class="wiki-storybook-button"
          @click="activeName = 'functional-demo-button'"
        >
          Show Button
        </button>
        <button
          type="button"
          class="wiki-storybook-button"
          @click="activeName = undefined"
        >
          Show Fallback
        </button>
      </div>

      <ComponentStorageOutlet :name="activeName">
        <div data-testid="swap-fallback">Empty Outlet</div>
      </ComponentStorageOutlet>
    </div>`}),play:async({canvasElement:e})=>{let t=U(e);await B(t.getByText(`ComponentStorage Card`)).toBeInTheDocument(),await V.click(t.getByRole(`button`,{name:`Show Button`})),await H(()=>{B(t.getByRole(`button`,{name:`Stored Button`})).toBeInTheDocument()}),await V.click(t.getByRole(`button`,{name:`Show Fallback`})),await H(()=>{B(t.getByTestId(`swap-fallback`)).toHaveTextContent(`Empty Outlet`)})}},Q=[`Component`,`TestPropsAndAttrsMerge`,`TestNamedAndScopedSlots`,`TestFallbackSlot`,`TestDynamicSwap`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'functional-demo-card'
  },
  render: args => ({
    components: { ComponentStorageOutlet },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <ComponentStorageOutlet v-bind="args">
        <div class="wiki-storybook-dummy wiki-storybook-dummy--size--lg">Fallback slot content</div>
      </ComponentStorageOutlet>
    </div>\`
  })
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Test: Merges stored defaults, props, attrs, and exposes getElement()',
  render: () => ({
    components: { ComponentStorageOutlet },
    setup() {
      const outletRef = ref<ComponentStorageOutletExpose<{ getLabel: () => string }>>()
      const clicks = ref(0)
      const resolvedLabel = ref('')

      const handleClick = (): void => {
        clicks.value += 1
        resolvedLabel.value = outletRef.value?.getElement()?.getLabel() ?? ''
      }

      return {
        outletRef,
        clicks,
        resolvedLabel,
        handleClick
      }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <ComponentStorageOutlet
        ref="outletRef"
        name="functional-demo-button"
        data-testid="outlet-action"
        :props="{ label: 'Trigger Outlet' }"
        @click="handleClick"
      />
      <div data-testid="outlet-result">Clicks: {{ clicks }} | Exposed: {{ resolvedLabel }}</div>
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByTestId('outlet-action')

    await expect(button).toHaveTextContent('Trigger Outlet')
    await userEvent.click(button)

    await waitFor(() => {
      expect(canvas.getByTestId('outlet-result')).toHaveTextContent('Clicks: 1 | Exposed: Trigger Outlet')
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Test: Forwards default, named, and scoped slots',
  render: () => ({
    components: { ComponentStorageOutlet },
    setup() {
      const formatHeader = (slotProps: ConstrItem): string => \`Scoped: \${String(slotProps.title)}\`
      const formatFooter = (slotProps: ConstrItem): string => \`Status: \${String(slotProps.status)}\`

      return {
        formatHeader,
        formatFooter
      }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <ComponentStorageOutlet
        name="functional-demo-card"
        :props="{ title: 'Profile Panel', description: 'Forwarded body' }"
      >
        <template #header="slotProps">
          <span data-testid="slot-header">{{ formatHeader(slotProps) }}</span>
        </template>
        <template #default="slotProps">
          <span data-testid="slot-default">{{ slotProps.description }}</span>
        </template>
        <template #footer="slotProps">
          <span data-testid="slot-footer">{{ formatFooter(slotProps) }}</span>
        </template>
      </ComponentStorageOutlet>
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('slot-header')).toHaveTextContent('Scoped: Profile Panel')
    await expect(canvas.getByTestId('slot-default')).toHaveTextContent('Forwarded body')
    await expect(canvas.getByTestId('slot-footer')).toHaveTextContent('Status: ready')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Test: Renders default fallback slot when component is unregistered',
  render: () => ({
    components: { ComponentStorageOutlet },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
      <ComponentStorageOutlet name="missing-component">
        <div data-testid="fallback-content">Fallback UI</div>
      </ComponentStorageOutlet>
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByTestId('fallback-content')).toHaveTextContent('Fallback UI')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Test: Switches reactively between registered components and fallback',
  render: () => ({
    components: { ComponentStorageOutlet },
    setup() {
      const activeName = ref<string | undefined>('functional-demo-card')

      return { activeName }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto wiki-storybook-flex-column">
      <div class="wiki-storybook-flex">
        <button
          type="button"
          class="wiki-storybook-button"
          @click="activeName = 'functional-demo-button'"
        >
          Show Button
        </button>
        <button
          type="button"
          class="wiki-storybook-button"
          @click="activeName = undefined"
        >
          Show Fallback
        </button>
      </div>

      <ComponentStorageOutlet :name="activeName">
        <div data-testid="swap-fallback">Empty Outlet</div>
      </ComponentStorageOutlet>
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('ComponentStorage Card')).toBeInTheDocument()

    await userEvent.click(canvas.getByRole('button', { name: 'Show Button' }))
    await waitFor(() => {
      expect(canvas.getByRole('button', { name: 'Stored Button' })).toBeInTheDocument()
    })

    await userEvent.click(canvas.getByRole('button', { name: 'Show Fallback' }))
    await waitFor(() => {
      expect(canvas.getByTestId('swap-fallback')).toHaveTextContent('Empty Outlet')
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{t as n,$ as r,q as t};