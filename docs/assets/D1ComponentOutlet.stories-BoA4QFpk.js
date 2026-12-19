import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Rn as r,Tn as i,b as a,bn as o,f as s,gn as c,i as l,mn as u,s as d,vn as f,vr as p,y as m,yr as h}from"./iframe-DVSrIVEG.js";import{t as g}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as _,f as v,n as y,o as b,s as x,t as S}from"./wiki-DjMatuzr.js";var C,w,T;function E(){return(E=e((()=>{s(),u(),C=class extends m{constructorItems={};get binds(){return{ref:this.element}}get component(){if(this.props.name)return a.get(this.props.name,this.props.props)}getElement=()=>this.element.value??void 0},w={},T=class extends d{item;constructor(e,t,n,r=C){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{getElement:this.item.getElement}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){let e=this.item.component;return e?l(e.component,n(this.item.binds,this.getAttrs(),{class:this.classes?.value.main,style:this.styles?.value},e.props??{}),this.slots,this.props.name):this.initSlot(`default`)}}})))()}var D;function O(){return(O=e((()=>{E(),D={...w}})))()}var k;function A(){return(A=e((()=>{u(),E(),O(),k=f({name:`D1ComponentOutlet`,inheritAttrs:!1,__name:`D1ComponentOutlet`,props:i({name:{},props:{}},D),setup(e,{expose:t,emit:n}){let r=n,i=e,a=c(()=>({main:{"d1-componentOutlet":!0}})),o=c(()=>({})),s=new T(`d1.componentOutlet`,i,{emits:r,classes:a,styles:o}),l=s.render();return t(s.expose()),l}})})))()}var j;function M(){return(M=e((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=e((()=>{S(),O(),N=[{name:`name`,type:`string`},{name:`props`,type:`ConstrItem`}],P=[{name:`default`,description:`Default slot forwarded to the resolved component / Слот по умолчанию, передаваемый в разрешённый компонент`,properties:[{name:`props`,type:`((props: ConstrItem) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],F=[],I={component:`ComponentOutlet`,props:N,slots:P,events:F,defaults:D,wikiDesign:y}})))()}var R;function z(){return(z=e((()=>{v(),b(),L(),R=new _(I.component,I.props,I.defaults,I.wikiDesign,x,g)})))()}var B=t({ComponentOutlet:()=>G,ComponentOutletBasic:()=>K,ComponentOutletExpose:()=>J,ComponentOutletSlots:()=>q,ComponentOutletTestFallbackStates:()=>X,ComponentOutletTestPropsAndFallthrough:()=>Y,ComponentOutletTestReactiveSwitching:()=>Z,__namedExportsOrder:()=>Q,default:()=>W}),V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{p(),M(),z(),u(),s(),h(),{expect:V,within:H,userEvent:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/ComponentOutlet`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},G={render:e=>({components:{D1ComponentOutlet:j},setup:()=>({args:e}),template:`
      <D1ComponentOutlet v-bind="args">
      <div class="wiki-storybook-flex-column" data-testid="outlet-fallback-content">
        <strong>ComponentOutlet Fallback Content</strong>
        <span>Specify a registered component key in the "name" control or render custom fallback content through the default slot.</span>
      </div>
    </D1ComponentOutlet>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="outlet-fallback-content"]`);await V(t).toBeInTheDocument(),await V(t?.textContent).toContain(`ComponentOutlet Fallback Content`)}},K={name:`Базовое использование и резервный слот`,render:()=>({components:{D1ComponentOutlet:j},setup(){return a.add(`wiki-outlet-banner`,f({name:`WikiOutletBanner`,props:{title:{type:String,default:`Registered Banner`},subtitle:{type:String,default:`Resolved from ComponentStorage`},badge:{type:String,default:`DEFAULT`}},setup(e){return()=>o(`div`,{class:`wiki-outlet-banner`,"data-testid":`outlet-banner`,"data-badge":e.badge},[o(`strong`,{class:`wiki-outlet-banner__title`},e.title),o(`p`,{class:`wiki-outlet-banner__subtitle`},e.subtitle)])}}),{subtitle:`Default subtitle from ComponentStorage registration`,badge:`STORAGE`}),{}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Registered component (name="wiki-outlet-banner")</div>
            <D1ComponentOutlet
              name="wiki-outlet-banner"
              :props="{ title: 'Dynamic Banner Component' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Unregistered fallback (name="unregistered-component-key")</div>
            <D1ComponentOutlet name="unregistered-component-key">
              <div data-testid="outlet-fallback">
                Fallback content rendered when the requested component is not found in ComponentStorage.
              </div>
            </D1ComponentOutlet>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="outlet-banner"]`),n=e.querySelector(`[data-testid="outlet-fallback"]`);await V(t).toBeInTheDocument(),await V(t).toHaveClass(`d1-componentOutlet`),await V(t).toHaveAttribute(`data-badge`,`STORAGE`),V(t?.textContent).toContain(`Dynamic Banner Component`),V(t?.textContent).toContain(`Default subtitle from ComponentStorage registration`),await V(n).toBeInTheDocument(),V(n?.textContent).toContain(`Fallback content rendered`)}},q={name:`Передача стандартного, именованных и scoped-слотов`,render:()=>({components:{D1ComponentOutlet:j},setup(){return a.add(`wiki-outlet-layout`,f({name:`WikiOutletLayout`,props:{sectionTitle:{type:String,default:`Overview`}},setup(e,{slots:t}){return()=>o(`section`,{class:`wiki-outlet-layout`,"data-testid":`outlet-layout`},[o(`header`,{"data-testid":`outlet-layout-header`},t.header?t.header({title:e.sectionTitle}):`Default Header`),o(`div`,{"data-testid":`outlet-layout-body`},t.default?t.default():`Default Body`),o(`footer`,{"data-testid":`outlet-layout-footer`},t.footer?t.footer():`Default Footer`)])}}),{sectionTitle:`Dashboard Overview`}),{}},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <D1ComponentOutlet name="wiki-outlet-layout">
            <template #header="{ title }">
              <strong>Custom Header: {{ title }}</strong>
            </template>
            <template #default>
              <p>Main body content forwarded through the default slot.</p>
            </template>
            <template #footer>
              <small>Custom Footer Slot</small>
            </template>
          </D1ComponentOutlet>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="outlet-layout"]`),n=e.querySelector(`[data-testid="outlet-layout-header"]`),r=e.querySelector(`[data-testid="outlet-layout-body"]`),i=e.querySelector(`[data-testid="outlet-layout-footer"]`);await V(t).toBeInTheDocument(),await V(t).toHaveClass(`d1-componentOutlet`),V(n?.textContent).toContain(`Custom Header: Dashboard Overview`),V(r?.textContent).toContain(`Main body content forwarded through the default slot.`),V(i?.textContent).toContain(`Custom Footer Slot`)}},J={name:`Доступ к разрешённому экземпляру через getElement`,render:()=>({components:{D1ComponentOutlet:j},setup(){a.add(`wiki-outlet-article`,f({name:`WikiOutletArticle`,props:{heading:{type:String,default:`Article Heading`}},setup(e,{expose:t}){let n=r();return t({getSummary:()=>e.heading,getTagName:()=>n.value?.tagName.toLowerCase()??`none`}),()=>o(`article`,{ref:n,class:`wiki-outlet-article`,"data-testid":`outlet-article`},e.heading)}}));let e=r(null),t=r(`none`);return{outletReference:e,inspectedTagName:t,inspectElement:()=>{let n=e.value?.getElement();t.value=n?n.getTagName()+`: `+n.getSummary():`undefined`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <D1ComponentOutlet
              ref="outletReference"
              name="wiki-outlet-article"
              :props="{ heading: 'Inspectable Dynamic Article' }"
            />
          </div>
          <div class="wiki-storybook-flex-align-center">
            <button
              type="button"
              class="wiki-storybook-button"
              data-testid="outlet-inspect-button"
              @click="inspectElement"
            >
              Inspect Element Tag
            </button>
            <span data-testid="outlet-inspected-tag">{{ inspectedTagName }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e),r=e.querySelector(`[data-testid="outlet-article"]`),i=e.querySelector(`[data-testid="outlet-inspected-tag"]`);await V(r).toBeInTheDocument(),await V(r).toHaveClass(`d1-componentOutlet`),V(i?.textContent).toBe(`none`),await t(`Inspect resolved component instance via getElement()`,async()=>{let e=n.getByRole(`button`,{name:`Inspect Element Tag`});await U.click(e),V(i?.textContent).toBe(`article: Inspectable Dynamic Article`)})}},Y={name:`Тест: Слияние свойств, addList, falsy-значения и сквозные атрибуты`,render:()=>({components:{D1ComponentOutlet:j},setup(){return a.addList([{name:`wiki-outlet-test-merged`,component:f({name:`WikiOutletTestMerged`,props:{label:{type:String,default:`Component Default`},variant:{type:String,default:`default`},count:{type:Number,default:1},active:{type:Boolean,default:!1}},setup(e){return()=>o(`div`,{"data-testid":`outlet-merged-item`,"data-variant":e.variant,"data-count":String(e.count),"data-active":String(e.active),"data-label":e.label},e.label)}}),props:{label:`Storage Default Label`,variant:`storage-elevated`,count:10,active:!0,class:`storage-class`,style:{"--storage-offset":`4px`}}},{name:`wiki-outlet-test-plain`,component:f({name:`WikiOutletTestPlain`,props:{status:{type:String,default:`ready`}},setup(e){return()=>o(`span`,{"data-testid":`outlet-plain-item`,"data-status":e.status},e.status)}})}]),{}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Storage + runtime props + fallthrough attrs</div>
            <D1ComponentOutlet
              id="custom-outlet-host"
              name="wiki-outlet-test-merged"
              :props="{
                label: 'Runtime Override Label',
                class: 'runtime-class',
                style: { '--runtime-offset': '8px' }
              }"
              class="fallthrough-class"
              style="--fallthrough-offset: 12px;"
              data-custom="fallthrough-attr"
              aria-label="Merged Outlet Item"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Falsy runtime overrides (0, false, empty string)</div>
            <D1ComponentOutlet
              name="wiki-outlet-test-merged"
              :props="{
                label: '',
                count: 0,
                active: false
              }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Plain registration without default or runtime props</div>
            <D1ComponentOutlet name="wiki-outlet-test-plain"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-testid="outlet-merged-item"]`),n=e.querySelector(`[data-testid="outlet-plain-item"]`);await V(t.length).toBe(2),await V(n).toBeInTheDocument();let r=t[0];await V(r).toHaveClass(`d1-componentOutlet`),await V(r).toHaveClass(`storage-class`),await V(r).toHaveClass(`runtime-class`),await V(r).toHaveClass(`fallthrough-class`),await V(r).toHaveAttribute(`id`,`custom-outlet-host`),await V(r).toHaveAttribute(`data-custom`,`fallthrough-attr`),await V(r).toHaveAttribute(`aria-label`,`Merged Outlet Item`),await V(r).toHaveAttribute(`data-variant`,`storage-elevated`),await V(r).toHaveAttribute(`data-count`,`10`),await V(r).toHaveAttribute(`data-active`,`true`),V(r.textContent).toBe(`Runtime Override Label`),V(r.style.getPropertyValue(`--storage-offset`)).toBe(`4px`),V(r.style.getPropertyValue(`--runtime-offset`)).toBe(`8px`),V(r.style.getPropertyValue(`--fallthrough-offset`)).toBe(`12px`);let i=t[1];await V(i).toHaveClass(`d1-componentOutlet`),await V(i).toHaveClass(`storage-class`),await V(i).toHaveAttribute(`data-variant`,`storage-elevated`),await V(i).toHaveAttribute(`data-count`,`0`),await V(i).toHaveAttribute(`data-active`,`false`),await V(i).toHaveAttribute(`data-label`,``),V(i.textContent).toBe(``),await V(n).toHaveClass(`d1-componentOutlet`),await V(n).toHaveAttribute(`data-status`,`ready`),V(n?.textContent).toBe(`ready`)}},X={name:`Тест: Резервные состояния при незарегистрированном, пустом и пропущенном name`,render:()=>({components:{D1ComponentOutlet:j},setup(){return{emptyOutletReference:r(null)}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Omitted name + default slot</div>
            <D1ComponentOutlet>
              <span data-testid="fallback-omitted">Fallback when name is omitted</span>
            </D1ComponentOutlet>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty name="" + default slot</div>
            <D1ComponentOutlet name="">
              <span data-testid="fallback-empty-name">Fallback when name is empty string</span>
            </D1ComponentOutlet>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Unregistered name + ignored props + default slot</div>
            <D1ComponentOutlet
              name="missing-component-key"
              :props="{ ignoredProp: 'value' }"
            >
              <span data-testid="fallback-unregistered">Fallback when component is unregistered</span>
            </D1ComponentOutlet>
          </div>
          <div
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
            data-testid="empty-fallback-host"
          >
            <D1ComponentOutlet
              ref="emptyOutletReference"
              name="missing-without-slot"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="fallback-omitted"]`),n=e.querySelector(`[data-testid="fallback-empty-name"]`),r=e.querySelector(`[data-testid="fallback-unregistered"]`),i=e.querySelector(`[data-testid="empty-fallback-host"]`);await V(t).toBeInTheDocument(),V(t?.textContent).toBe(`Fallback when name is omitted`),await V(n).toBeInTheDocument(),V(n?.textContent).toBe(`Fallback when name is empty string`),await V(r).toBeInTheDocument(),V(r?.textContent).toBe(`Fallback when component is unregistered`),await V(i).toBeInTheDocument(),V(i?.children.length).toBe(0)}},Z={name:`Тест: Реактивное переключение компонентов и обновление свойств`,render:()=>({components:{D1ComponentOutlet:j},setup(){a.add(`wiki-outlet-alpha`,f({name:`WikiOutletAlpha`,props:{label:{type:String,default:`Alpha Default`}},setup(e){return()=>o(`button`,{type:`button`,"data-testid":`outlet-dynamic-node`},e.label)}}),{label:`Alpha Storage Default`}),a.add(`wiki-outlet-beta`,f({name:`WikiOutletBeta`,props:{label:{type:String,default:`Beta Default`}},setup(e){return()=>o(`article`,{"data-testid":`outlet-dynamic-node`},e.label)}}),{label:`Beta Storage Default`});let e=r(`wiki-outlet-alpha`),t=r({label:`Alpha Initial Runtime`});return{activeName:e,activeProps:t,showAlphaUpdated:()=>{e.value=`wiki-outlet-alpha`,t.value={label:`Alpha Updated Runtime`}},showBetaDefault:()=>{e.value=`wiki-outlet-beta`,t.value=void 0},showFallback:()=>{e.value=`unregistered-target`,t.value=void 0}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button
              type="button"
              class="wiki-storybook-button"
              @click="showAlphaUpdated"
            >
              Update Alpha Props
            </button>
            <button
              type="button"
              class="wiki-storybook-button"
              @click="showBetaDefault"
            >
              Switch to Beta
            </button>
            <button
              type="button"
              class="wiki-storybook-button"
              @click="showFallback"
            >
              Switch to Fallback
            </button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <D1ComponentOutlet
              :name="activeName"
              :props="activeProps"
            >
              <span data-testid="outlet-dynamic-fallback">Fallback Slot Active</span>
            </D1ComponentOutlet>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e),r=e.querySelector(`[data-testid="outlet-dynamic-node"]`);await V(r).toBeInTheDocument(),await V(r).toHaveClass(`d1-componentOutlet`),V(r?.tagName.toLowerCase()).toBe(`button`),V(r?.textContent).toBe(`Alpha Initial Runtime`),await t(`Update runtime props on Alpha component`,async()=>{let t=n.getByRole(`button`,{name:`Update Alpha Props`});await U.click(t);let r=e.querySelector(`[data-testid="outlet-dynamic-node"]`);V(r?.tagName.toLowerCase()).toBe(`button`),V(r?.textContent).toBe(`Alpha Updated Runtime`)}),await t(`Switch outlet target to Beta component with storage default props`,async()=>{let t=n.getByRole(`button`,{name:`Switch to Beta`});await U.click(t);let r=e.querySelector(`[data-testid="outlet-dynamic-node"]`);await V(r).toBeInTheDocument(),await V(r).toHaveClass(`d1-componentOutlet`),V(r?.tagName.toLowerCase()).toBe(`article`),V(r?.textContent).toBe(`Beta Storage Default`)}),await t(`Switch outlet target to unregistered name to render fallback slot`,async()=>{let t=n.getByRole(`button`,{name:`Switch to Fallback`});await U.click(t);let r=e.querySelector(`[data-testid="outlet-dynamic-node"]`),i=e.querySelector(`[data-testid="outlet-dynamic-fallback"]`);V(r).toBeNull(),await V(i).toBeInTheDocument(),V(i?.textContent).toBe(`Fallback Slot Active`)}),await t(`Switch back to Alpha component`,async()=>{let t=n.getByRole(`button`,{name:`Update Alpha Props`});await U.click(t);let r=e.querySelector(`[data-testid="outlet-dynamic-node"]`);await V(r).toBeInTheDocument(),V(r?.tagName.toLowerCase()).toBe(`button`),V(r?.textContent).toBe(`Alpha Updated Runtime`)})}},Q=[`ComponentOutlet`,`ComponentOutletBasic`,`ComponentOutletSlots`,`ComponentOutletExpose`,`ComponentOutletTestPropsAndFallthrough`,`ComponentOutletTestFallbackStates`,`ComponentOutletTestReactiveSwitching`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ComponentOutlet },
    setup: () => ({ args }),
    template: \`
      <D1ComponentOutlet v-bind="args">
      <div class="wiki-storybook-flex-column" data-testid="outlet-fallback-content">
        <strong>ComponentOutlet Fallback Content</strong>
        <span>Specify a registered component key in the "name" control or render custom fallback content through the default slot.</span>
      </div>
    </D1ComponentOutlet>
    \`
  }),
  play: async ({ canvasElement }) => {
    const fallbackBlock = canvasElement.querySelector('[data-testid="outlet-fallback-content"]')
    await expect(fallbackBlock).toBeInTheDocument()
    await expect(fallbackBlock?.textContent).toContain('ComponentOutlet Fallback Content')
  }
  // :story-main [!] System label / Системная метка
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование и резервный слот',
  render: () => ({
    components: { D1ComponentOutlet },
    setup() {
      ComponentStorage.add(
        'wiki-outlet-banner',
        defineComponent({
          name: 'WikiOutletBanner',
          props: {
            title: { type: String, default: 'Registered Banner' },
            subtitle: { type: String, default: 'Resolved from ComponentStorage' },
            badge: { type: String, default: 'DEFAULT' }
          },
          setup(componentProps: { title: string, subtitle: string, badge: string }) {
            return () => h(
              'div',
              {
                'class': 'wiki-outlet-banner',
                'data-testid': 'outlet-banner',
                'data-badge': componentProps.badge
              },
              [
                h('strong', { class: 'wiki-outlet-banner__title' }, componentProps.title),
                h('p', { class: 'wiki-outlet-banner__subtitle' }, componentProps.subtitle)
              ]
            )
          }
        }),
        {
          subtitle: 'Default subtitle from ComponentStorage registration',
          badge: 'STORAGE'
        }
      )

      return {}
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Registered component (name="wiki-outlet-banner")</div>
            <D1ComponentOutlet
              name="wiki-outlet-banner"
              :props="{ title: 'Dynamic Banner Component' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Unregistered fallback (name="unregistered-component-key")</div>
            <D1ComponentOutlet name="unregistered-component-key">
              <div data-testid="outlet-fallback">
                Fallback content rendered when the requested component is not found in ComponentStorage.
              </div>
            </D1ComponentOutlet>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const bannerElement = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-banner"]')
    const fallbackElement = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-fallback"]')

    await expect(bannerElement).toBeInTheDocument()
    await expect(bannerElement).toHaveClass('d1-componentOutlet')
    await expect(bannerElement).toHaveAttribute('data-badge', 'STORAGE')
    expect(bannerElement?.textContent).toContain('Dynamic Banner Component')
    expect(bannerElement?.textContent).toContain('Default subtitle from ComponentStorage registration')

    await expect(fallbackElement).toBeInTheDocument()
    expect(fallbackElement?.textContent).toContain('Fallback content rendered')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Передача стандартного, именованных и scoped-слотов',
  render: () => ({
    components: { D1ComponentOutlet },
    setup() {
      ComponentStorage.add(
        'wiki-outlet-layout',
        defineComponent({
          name: 'WikiOutletLayout',
          props: {
            sectionTitle: { type: String, default: 'Overview' }
          },
          setup(componentProps: { sectionTitle: string }, { slots }: { slots: Slots }) {
            return () => h(
              'section',
              { 'class': 'wiki-outlet-layout', 'data-testid': 'outlet-layout' },
              [
                h(
                  'header',
                  { 'data-testid': 'outlet-layout-header' },
                  slots.header ? slots.header({ title: componentProps.sectionTitle }) : 'Default Header'
                ),
                h(
                  'div',
                  { 'data-testid': 'outlet-layout-body' },
                  slots.default ? slots.default() : 'Default Body'
                ),
                h(
                  'footer',
                  { 'data-testid': 'outlet-layout-footer' },
                  slots.footer ? slots.footer() : 'Default Footer'
                )
              ]
            )
          }
        }),
        {
          sectionTitle: 'Dashboard Overview'
        }
      )

      return {}
    },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <D1ComponentOutlet name="wiki-outlet-layout">
            <template #header="{ title }">
              <strong>Custom Header: {{ title }}</strong>
            </template>
            <template #default>
              <p>Main body content forwarded through the default slot.</p>
            </template>
            <template #footer>
              <small>Custom Footer Slot</small>
            </template>
          </D1ComponentOutlet>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const layoutElement = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-layout"]')
    const headerElement = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-layout-header"]')
    const bodyElement = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-layout-body"]')
    const footerElement = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-layout-footer"]')

    await expect(layoutElement).toBeInTheDocument()
    await expect(layoutElement).toHaveClass('d1-componentOutlet')
    expect(headerElement?.textContent).toContain('Custom Header: Dashboard Overview')
    expect(bodyElement?.textContent).toContain('Main body content forwarded through the default slot.')
    expect(footerElement?.textContent).toContain('Custom Footer Slot')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Доступ к разрешённому экземпляру через getElement',
  render: () => ({
    components: { D1ComponentOutlet },
    setup() {
      ComponentStorage.add(
        'wiki-outlet-article',
        defineComponent({
          name: 'WikiOutletArticle',
          props: {
            heading: { type: String, default: 'Article Heading' }
          },
          setup(componentProps: { heading: string }, { expose }) {
            const articleElement = ref<HTMLElement>()

            expose({
              getSummary: () => componentProps.heading,
              getTagName: () => articleElement.value?.tagName.toLowerCase() ?? 'none'
            })

            return () => h(
              'article',
              {
                'ref': articleElement,
                'class': 'wiki-outlet-article',
                'data-testid': 'outlet-article'
              },
              componentProps.heading
            )
          }
        })
      )

      const outletReference = ref<{
        getElement: <T = { getSummary: () => string, getTagName: () => string }>() => T | undefined
      } | null>(null)
      const inspectedTagName = ref<string>('none')

      const inspectElement = () => {
        const resolvedInstance = outletReference.value?.getElement()
        inspectedTagName.value = resolvedInstance
          ? resolvedInstance.getTagName() + ': ' + resolvedInstance.getSummary()
          : 'undefined'
      }

      return {
        outletReference,
        inspectedTagName,
        inspectElement
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <D1ComponentOutlet
              ref="outletReference"
              name="wiki-outlet-article"
              :props="{ heading: 'Inspectable Dynamic Article' }"
            />
          </div>
          <div class="wiki-storybook-flex-align-center">
            <button
              type="button"
              class="wiki-storybook-button"
              data-testid="outlet-inspect-button"
              @click="inspectElement"
            >
              Inspect Element Tag
            </button>
            <span data-testid="outlet-inspected-tag">{{ inspectedTagName }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const articleElement = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-article"]')
    const inspectedTagSpan = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-inspected-tag"]')

    await expect(articleElement).toBeInTheDocument()
    await expect(articleElement).toHaveClass('d1-componentOutlet')
    expect(inspectedTagSpan?.textContent).toBe('none')

    await step('Inspect resolved component instance via getElement()', async () => {
      const inspectButton = canvas.getByRole('button', { name: 'Inspect Element Tag' })
      await userEvent.click(inspectButton)
      expect(inspectedTagSpan?.textContent).toBe('article: Inspectable Dynamic Article')
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слияние свойств, addList, falsy-значения и сквозные атрибуты',
  render: () => ({
    components: { D1ComponentOutlet },
    setup() {
      ComponentStorage.addList([
        {
          name: 'wiki-outlet-test-merged',
          component: defineComponent({
            name: 'WikiOutletTestMerged',
            props: {
              label: { type: String, default: 'Component Default' },
              variant: { type: String, default: 'default' },
              count: { type: Number, default: 1 },
              active: { type: Boolean, default: false }
            },
            setup(componentProps: { label: string, variant: string, count: number, active: boolean }) {
              return () => h(
                'div',
                {
                  'data-testid': 'outlet-merged-item',
                  'data-variant': componentProps.variant,
                  'data-count': String(componentProps.count),
                  'data-active': String(componentProps.active),
                  'data-label': componentProps.label
                },
                componentProps.label
              )
            }
          }),
          props: {
            label: 'Storage Default Label',
            variant: 'storage-elevated',
            count: 10,
            active: true,
            class: 'storage-class',
            style: { '--storage-offset': '4px' }
          }
        },
        {
          name: 'wiki-outlet-test-plain',
          component: defineComponent({
            name: 'WikiOutletTestPlain',
            props: {
              status: { type: String, default: 'ready' }
            },
            setup(componentProps: { status: string }) {
              return () => h(
                'span',
                {
                  'data-testid': 'outlet-plain-item',
                  'data-status': componentProps.status
                },
                componentProps.status
              )
            }
          })
        }
      ])

      return {}
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Storage + runtime props + fallthrough attrs</div>
            <D1ComponentOutlet
              id="custom-outlet-host"
              name="wiki-outlet-test-merged"
              :props="{
                label: 'Runtime Override Label',
                class: 'runtime-class',
                style: { '--runtime-offset': '8px' }
              }"
              class="fallthrough-class"
              style="--fallthrough-offset: 12px;"
              data-custom="fallthrough-attr"
              aria-label="Merged Outlet Item"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Falsy runtime overrides (0, false, empty string)</div>
            <D1ComponentOutlet
              name="wiki-outlet-test-merged"
              :props="{
                label: '',
                count: 0,
                active: false
              }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Plain registration without default or runtime props</div>
            <D1ComponentOutlet name="wiki-outlet-test-plain"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const mergedItems = canvasElement.querySelectorAll<HTMLElement>('[data-testid="outlet-merged-item"]')
    const plainItem = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-plain-item"]')

    await expect(mergedItems.length).toBe(2)
    await expect(plainItem).toBeInTheDocument()

    // 1. Merged storage defaults + runtime props + fallthrough attributes, classes, and styles
    const firstMerged = mergedItems[0]
    await expect(firstMerged).toHaveClass('d1-componentOutlet')
    await expect(firstMerged).toHaveClass('storage-class')
    await expect(firstMerged).toHaveClass('runtime-class')
    await expect(firstMerged).toHaveClass('fallthrough-class')
    await expect(firstMerged).toHaveAttribute('id', 'custom-outlet-host')
    await expect(firstMerged).toHaveAttribute('data-custom', 'fallthrough-attr')
    await expect(firstMerged).toHaveAttribute('aria-label', 'Merged Outlet Item')
    await expect(firstMerged).toHaveAttribute('data-variant', 'storage-elevated')
    await expect(firstMerged).toHaveAttribute('data-count', '10')
    await expect(firstMerged).toHaveAttribute('data-active', 'true')
    expect(firstMerged.textContent).toBe('Runtime Override Label')
    expect(firstMerged.style.getPropertyValue('--storage-offset')).toBe('4px')
    expect(firstMerged.style.getPropertyValue('--runtime-offset')).toBe('8px')
    expect(firstMerged.style.getPropertyValue('--fallthrough-offset')).toBe('12px')

    // 2. Falsy overrides (count: 0, active: false, label: '') are preserved over truthy storage defaults
    const secondMerged = mergedItems[1]
    await expect(secondMerged).toHaveClass('d1-componentOutlet')
    await expect(secondMerged).toHaveClass('storage-class')
    await expect(secondMerged).toHaveAttribute('data-variant', 'storage-elevated')
    await expect(secondMerged).toHaveAttribute('data-count', '0')
    await expect(secondMerged).toHaveAttribute('data-active', 'false')
    await expect(secondMerged).toHaveAttribute('data-label', '')
    expect(secondMerged.textContent).toBe('')

    // 3. Plain registered component without storage defaults or runtime props uses its own prop defaults
    await expect(plainItem).toHaveClass('d1-componentOutlet')
    await expect(plainItem).toHaveAttribute('data-status', 'ready')
    expect(plainItem?.textContent).toBe('ready')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Резервные состояния при незарегистрированном, пустом и пропущенном name',
  render: () => ({
    components: { D1ComponentOutlet },
    setup() {
      const emptyOutletReference = ref<{ getElement: () => Element | undefined } | null>(null)

      return {
        emptyOutletReference
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Omitted name + default slot</div>
            <D1ComponentOutlet>
              <span data-testid="fallback-omitted">Fallback when name is omitted</span>
            </D1ComponentOutlet>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty name="" + default slot</div>
            <D1ComponentOutlet name="">
              <span data-testid="fallback-empty-name">Fallback when name is empty string</span>
            </D1ComponentOutlet>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Unregistered name + ignored props + default slot</div>
            <D1ComponentOutlet
              name="missing-component-key"
              :props="{ ignoredProp: 'value' }"
            >
              <span data-testid="fallback-unregistered">Fallback when component is unregistered</span>
            </D1ComponentOutlet>
          </div>
          <div
            class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
            data-testid="empty-fallback-host"
          >
            <D1ComponentOutlet
              ref="emptyOutletReference"
              name="missing-without-slot"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const omittedFallback = canvasElement.querySelector<HTMLElement>('[data-testid="fallback-omitted"]')
    const emptyNameFallback = canvasElement.querySelector<HTMLElement>('[data-testid="fallback-empty-name"]')
    const unregisteredFallback = canvasElement.querySelector<HTMLElement>('[data-testid="fallback-unregistered"]')
    const emptyHost = canvasElement.querySelector<HTMLElement>('[data-testid="empty-fallback-host"]')

    await expect(omittedFallback).toBeInTheDocument()
    expect(omittedFallback?.textContent).toBe('Fallback when name is omitted')

    await expect(emptyNameFallback).toBeInTheDocument()
    expect(emptyNameFallback?.textContent).toBe('Fallback when name is empty string')

    await expect(unregisteredFallback).toBeInTheDocument()
    expect(unregisteredFallback?.textContent).toBe('Fallback when component is unregistered')

    // Unregistered component without default slot renders no child element
    await expect(emptyHost).toBeInTheDocument()
    expect(emptyHost?.children.length).toBe(0)
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Реактивное переключение компонентов и обновление свойств',
  render: () => ({
    components: { D1ComponentOutlet },
    setup() {
      ComponentStorage.add(
        'wiki-outlet-alpha',
        defineComponent({
          name: 'WikiOutletAlpha',
          props: {
            label: { type: String, default: 'Alpha Default' }
          },
          setup(componentProps: { label: string }) {
            return () => h(
              'button',
              {
                'type': 'button',
                'data-testid': 'outlet-dynamic-node'
              },
              componentProps.label
            )
          }
        }),
        {
          label: 'Alpha Storage Default'
        }
      )

      ComponentStorage.add(
        'wiki-outlet-beta',
        defineComponent({
          name: 'WikiOutletBeta',
          props: {
            label: { type: String, default: 'Beta Default' }
          },
          setup(componentProps: { label: string }) {
            return () => h(
              'article',
              {
                'data-testid': 'outlet-dynamic-node'
              },
              componentProps.label
            )
          }
        }),
        {
          label: 'Beta Storage Default'
        }
      )

      const activeName = ref<string>('wiki-outlet-alpha')
      const activeProps = ref<Record<string, string> | undefined>({
        label: 'Alpha Initial Runtime'
      })

      const showAlphaUpdated = () => {
        activeName.value = 'wiki-outlet-alpha'
        activeProps.value = { label: 'Alpha Updated Runtime' }
      }

      const showBetaDefault = () => {
        activeName.value = 'wiki-outlet-beta'
        activeProps.value = undefined
      }

      const showFallback = () => {
        activeName.value = 'unregistered-target'
        activeProps.value = undefined
      }

      return {
        activeName,
        activeProps,
        showAlphaUpdated,
        showBetaDefault,
        showFallback
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button
              type="button"
              class="wiki-storybook-button"
              @click="showAlphaUpdated"
            >
              Update Alpha Props
            </button>
            <button
              type="button"
              class="wiki-storybook-button"
              @click="showBetaDefault"
            >
              Switch to Beta
            </button>
            <button
              type="button"
              class="wiki-storybook-button"
              @click="showFallback"
            >
              Switch to Fallback
            </button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <D1ComponentOutlet
              :name="activeName"
              :props="activeProps"
            >
              <span data-testid="outlet-dynamic-fallback">Fallback Slot Active</span>
            </D1ComponentOutlet>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    // Initial state: Alpha component rendered as <button> with runtime prop override
    const initialNode = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-dynamic-node"]')
    await expect(initialNode).toBeInTheDocument()
    await expect(initialNode).toHaveClass('d1-componentOutlet')
    expect(initialNode?.tagName.toLowerCase()).toBe('button')
    expect(initialNode?.textContent).toBe('Alpha Initial Runtime')

    await step('Update runtime props on Alpha component', async () => {
      const updateAlphaButton = canvas.getByRole('button', { name: 'Update Alpha Props' })
      await userEvent.click(updateAlphaButton)

      const updatedNode = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-dynamic-node"]')
      expect(updatedNode?.tagName.toLowerCase()).toBe('button')
      expect(updatedNode?.textContent).toBe('Alpha Updated Runtime')
    })

    await step('Switch outlet target to Beta component with storage default props', async () => {
      const switchBetaButton = canvas.getByRole('button', { name: 'Switch to Beta' })
      await userEvent.click(switchBetaButton)

      const betaNode = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-dynamic-node"]')
      await expect(betaNode).toBeInTheDocument()
      await expect(betaNode).toHaveClass('d1-componentOutlet')
      expect(betaNode?.tagName.toLowerCase()).toBe('article')
      expect(betaNode?.textContent).toBe('Beta Storage Default')
    })

    await step('Switch outlet target to unregistered name to render fallback slot', async () => {
      const switchFallbackButton = canvas.getByRole('button', { name: 'Switch to Fallback' })
      await userEvent.click(switchFallbackButton)

      const missingNode = canvasElement.querySelector('[data-testid="outlet-dynamic-node"]')
      const fallbackNode = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-dynamic-fallback"]')
      expect(missingNode).toBeNull()
      await expect(fallbackNode).toBeInTheDocument()
      expect(fallbackNode?.textContent).toBe('Fallback Slot Active')
    })

    await step('Switch back to Alpha component', async () => {
      const updateAlphaButton = canvas.getByRole('button', { name: 'Update Alpha Props' })
      await userEvent.click(updateAlphaButton)

      const restoredNode = canvasElement.querySelector<HTMLElement>('[data-testid="outlet-dynamic-node"]')
      await expect(restoredNode).toBeInTheDocument()
      expect(restoredNode?.tagName.toLowerCase()).toBe('button')
      expect(restoredNode?.textContent).toBe('Alpha Updated Runtime')
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{B as a,z as c,q as i,K as n,$ as o,J as r,R as s,G as t};