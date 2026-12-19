import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Rn as r,Tn as i,bn as a,f as o,gn as s,mn as c,s as l,vn as u,vr as ee,y as te,yr as ne}from"./iframe-DVSrIVEG.js";import{t as re}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as ie,f as ae,n as d,o as oe,s as se,t as ce}from"./wiki-DjMatuzr.js";import{n as le,r as ue}from"./AreaInclude-UtPuWiAk-B9XOYdom.js";import{n as de,t as f}from"./getAreaValue-aJBNcsXQ-zyStAU5t.js";import{n as et,t as tt}from"./D1Block-BKp0oJzJ.js";import{n as p,t as m}from"./D1Group-CgNyKLOG.js";import{n as h,t as nt}from"./D1Page-VHOkfJIj.js";import{n as rt,t as it}from"./D1Section-BnfOhYtE.js";var g,_,v,y;function b(){return(b=e((()=>{o(),f(),c(),g={container:`page`,page:`section`,section:`block`,block:`group`},_=class extends te{constructorItems={};get area(){return de()}get componentName(){let e=this.area;return e!==void 0&&Object.hasOwn(g,e)?g[e]??`group`:`group`}},v={},y=class extends l{item;constructor(e,t,n,r=_){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){return this.components?.renderOne(this.item.componentName,n(this.getAttrs(),this.props,{class:this.classes?.value.main,style:this.styles?.value}),this.slots)}}})))()}var x;function S(){return(S=e((()=>{et(),x=tt})))()}var C;function w(){return(w=e((()=>{p(),C=m})))()}var T;function E(){return(E=e((()=>{h(),T=nt})))()}var D;function O(){return(O=e((()=>{rt(),D=it})))()}var k;function A(){return(A=e((()=>{b(),k={...v}})))()}var j;function M(){return(M=e((()=>{c(),b(),S(),w(),E(),O(),A(),j=u({name:`D1PageArea`,inheritAttrs:!1,__name:`D1PageArea`,props:i({label:{},labelId:{},caption:{},captionDecorative:{type:Boolean},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},tagHeader:{},headerAttrs:{},description:{},descriptionId:{},area:{},headline:{},tag:{}},k),setup(e,{expose:t,emit:n}){let r=n,i=e,a=s(()=>({main:{"d1-pageArea":!0}})),o=s(()=>({})),c=new y(`d1.pageArea`,i,{emits:r,classes:a,styles:o,components:{block:x,group:C,page:T,section:D}}),l=c.render();return t(c.expose()),l}})})))()}var N;function P(){return(P=e((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=e((()=>{ce(),A(),F=[{name:`area`,type:`string`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`headerAttrs`,type:`ConstrBind<HeaderPropsBasic>`},{name:`headline`,type:`NumberOrString`},{name:`icon`,type:`IconValue<IconPropsBasic>`},{name:`iconAttrs`,type:`ConstrBind<IconPropsBasic>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`},{name:`tagHeader`,type:`string`}],I=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`headline`,description:`Slot for headline / Слот для заголовка`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для правого контента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],L=[],R={component:`PageArea`,props:F,slots:I,events:L,defaults:k,wikiDesign:d}})))()}var B;function V(){return(V=e((()=>{ae(),oe(),z(),B=new ie(R.component,R.props,R.defaults,R.wikiDesign,se,re)})))()}var at=t({PageArea:()=>q,PageAreaBasic:()=>J,PageAreaSlots:()=>Y,PageAreaTestCascadeAndBoundary:()=>X,PageAreaTestForwardedAttributes:()=>Z,__namedExportsOrder:()=>Q,default:()=>K}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ee(),P(),V(),c(),ue(),ne(),{expect:H,within:U,userEvent:W,waitFor:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/PageArea`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},q={render:e=>({components:{D1PageArea:N},setup:()=>({args:e}),template:`
      <D1PageArea v-bind="args">
        <p>
          The PageArea component renders content at the level selected by its parent layout area.
        </p>
      </D1PageArea>
    `}),play:async({canvasElement:e})=>{await H(e).toHaveTextContent(`PageArea component`)}},J={name:`Базовые`,render:()=>({components:{D1PageArea:N},template:`
        
        <D1PageArea label="Basic Area">
          <p>This is a basic example of PageArea content. It can contain any combination of blocks, sections, or individual UI elements.</p>
        </D1PageArea>
      
    `}),play:async({canvasElement:e})=>{await H(e).toHaveTextContent(`Basic Area`),await H(e).toHaveTextContent(`basic example of PageArea content`)}},Y={name:`Использование слотов`,render:()=>({components:{D1PageArea:N},template:`
        
        <D1PageArea>
          <template #default>Default slot</template>
          <template #headline>Headline slot</template>
          <template #label>Label slot</template>
          <template #description>Description slot</template>
          <template #caption>Caption slot</template>
          <template #trailing>
            <span data-testid="pa-trailing-slot">Trailing slot</span>
          </template>
        </D1PageArea>
      
    `}),play:async({canvasElement:e})=>{await H(e).toHaveTextContent(`Headline slot`),await H(e).toHaveTextContent(`Label slot`),await H(e).toHaveTextContent(`Description slot`),await H(e).toHaveTextContent(`Caption slot`),await H(e.querySelector(`[data-testid="pa-trailing-slot"]`)).toHaveTextContent(`Trailing slot`),await H(e).toHaveTextContent(`Default slot`)}},X={name:`Тест: Иерархическое делегирование областей и граничные значения`,render:()=>({components:{D1PageArea:N},setup(){let e=r(`container`);return{rootArea:e,toggleArea:()=>{e.value=e.value===`container`?`section`:`container`},AreaHost:u({props:{area:{type:String,default:void 0}},setup(t,{slots:n}){return le(t.area?e:void 0),()=>a(`div`,{"data-testid":`pa-host`},n.default?n.default():[])}})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleArea">Toggle Root Area</button>
            <span data-testid="pa-mode">{{ rootArea }}</span>
          </div>
          <component :is="AreaHost" :area="rootArea">
            <D1PageArea data-testid="pa-level-1" tag-header="h1" label="Level One">
              <D1PageArea data-testid="pa-level-2" label="Level Two">
                <D1PageArea data-testid="pa-level-3" label="Level Three">
                  <span>Deep child</span>
                </D1PageArea>
              </D1PageArea>
            </D1PageArea>
          </component>
          <D1PageArea
            data-testid="pa-zero"
            :headline="0"
            :label="0"
            :description="0"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e),n=e.querySelector(`[data-testid="pa-level-1"]`),r=e.querySelector(`[data-testid="pa-level-2"]`);await H(n?.tagName).toBe(`MAIN`),await H(r?.tagName).toBe(`SECTION`),await H(e.querySelector(`[data-testid="pa-level-3"]`)).toHaveTextContent(`Level Three`),await W.click(t.getByRole(`button`,{name:`Toggle Root Area`})),await G(async()=>{await H(t.getByTestId(`pa-mode`)).toHaveTextContent(`section`),await H(t.getByTestId(`pa-level-1`).tagName).toBe(`DIV`)});let i=t.getByTestId(`pa-zero`);await H(i).toHaveTextContent(`0`)}},Z={name:`Тест: Передача атрибутов и нативного обработчика`,render:()=>({components:{D1PageArea:N},setup(){let e=r(0);return{clickCount:e,trackClick:()=>{e.value++}}},template:`
        <D1PageArea
          class="custom-area"
          style="max-width: 320px"
          data-testid="forwarded-area"
          tag="article"
          tag-header="h3"
          label="Activity"
          label-id="pa-activity-label"
          description="Recent project changes"
          description-id="pa-activity-description"
          :header-attrs="{ 'data-testid': 'forwarded-header' }"
          @click="trackClick"
        >
          <button type="button" class="wiki-storybook-button">Open activity</button>
        </D1PageArea>
        <output data-testid="area-click-count">{{ clickCount }}</output>
    `}),play:async({canvasElement:e})=>{let t=U(e),n=t.getByTestId(`forwarded-area`);await H(n.tagName).toBe(`ARTICLE`),await H(n).toHaveClass(`custom-area`),await H(n).toHaveStyle({maxWidth:`320px`}),await H(n).toHaveAttribute(`aria-labelledby`,`pa-activity-label`),await H(n).toHaveAttribute(`aria-describedby`,`pa-activity-description`),await H(t.getByRole(`heading`,{level:3,name:`Activity`})).toBeInTheDocument(),await H(t.getByTestId(`forwarded-header`)).toBeInTheDocument(),await W.click(t.getByRole(`button`,{name:`Open activity`})),await H(t.getByTestId(`area-click-count`)).toHaveTextContent(/^1$/)}},Q=[`PageArea`,`PageAreaBasic`,`PageAreaSlots`,`PageAreaTestCascadeAndBoundary`,`PageAreaTestForwardedAttributes`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1PageArea },
    setup: () => ({ args }),
    template: \`
      <D1PageArea v-bind="args">
        <p>
          The PageArea component renders content at the level selected by its parent layout area.
        </p>
      </D1PageArea>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toHaveTextContent('PageArea component')
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1PageArea },
    template: \`
        
        <D1PageArea label="Basic Area">
          <p>This is a basic example of PageArea content. It can contain any combination of blocks, sections, or individual UI elements.</p>
        </D1PageArea>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toHaveTextContent('Basic Area')
    await expect(canvasElement).toHaveTextContent('basic example of PageArea content')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1PageArea },
    template: \`
        
        <D1PageArea>
          <template #default>Default slot</template>
          <template #headline>Headline slot</template>
          <template #label>Label slot</template>
          <template #description>Description slot</template>
          <template #caption>Caption slot</template>
          <template #trailing>
            <span data-testid="pa-trailing-slot">Trailing slot</span>
          </template>
        </D1PageArea>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toHaveTextContent('Headline slot')
    await expect(canvasElement).toHaveTextContent('Label slot')
    await expect(canvasElement).toHaveTextContent('Description slot')
    await expect(canvasElement).toHaveTextContent('Caption slot')
    await expect(canvasElement.querySelector('[data-testid="pa-trailing-slot"]')).toHaveTextContent('Trailing slot')
    await expect(canvasElement).toHaveTextContent('Default slot')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Иерархическое делегирование областей и граничные значения',
  render: () => ({
    components: { D1PageArea },
    setup() {
      const rootArea = ref<string | undefined>('container')
      const toggleArea = () => {
        rootArea.value = rootArea.value === 'container' ? 'section' : 'container'
      }
      const AreaHost = defineComponent({
        props: {
          area: {
            type: String,
            default: undefined
          }
        },
        setup(props: { area?: string }, { slots }) {
          setAreaValue(props.area ? rootArea : undefined)
          return () => h('div', { 'data-testid': 'pa-host' }, slots.default ? slots.default() : [])
        }
      })
      return { rootArea, toggleArea, AreaHost }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleArea">Toggle Root Area</button>
            <span data-testid="pa-mode">{{ rootArea }}</span>
          </div>
          <component :is="AreaHost" :area="rootArea">
            <D1PageArea data-testid="pa-level-1" tag-header="h1" label="Level One">
              <D1PageArea data-testid="pa-level-2" label="Level Two">
                <D1PageArea data-testid="pa-level-3" label="Level Three">
                  <span>Deep child</span>
                </D1PageArea>
              </D1PageArea>
            </D1PageArea>
          </component>
          <D1PageArea
            data-testid="pa-zero"
            :headline="0"
            :label="0"
            :description="0"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const level1 = canvasElement.querySelector('[data-testid="pa-level-1"]')
    const level2 = canvasElement.querySelector('[data-testid="pa-level-2"]')
    await expect(level1?.tagName).toBe('MAIN')
    await expect(level2?.tagName).toBe('SECTION')
    await expect(canvasElement.querySelector('[data-testid="pa-level-3"]')).toHaveTextContent('Level Three')

    await userEvent.click(canvas.getByRole('button', { name: 'Toggle Root Area' }))
    await waitFor(async () => {
      await expect(canvas.getByTestId('pa-mode')).toHaveTextContent('section')
      await expect(canvas.getByTestId('pa-level-1').tagName).toBe('DIV')
    })

    const zeroElement = canvas.getByTestId('pa-zero')
    await expect(zeroElement).toHaveTextContent('0')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Передача атрибутов и нативного обработчика',
  render: () => ({
    components: { D1PageArea },
    setup() {
      const clickCount = ref(0)
      const trackClick = (): void => {
        clickCount.value++
      }
      return { clickCount, trackClick }
    },
    template: \`
        <D1PageArea
          class="custom-area"
          style="max-width: 320px"
          data-testid="forwarded-area"
          tag="article"
          tag-header="h3"
          label="Activity"
          label-id="pa-activity-label"
          description="Recent project changes"
          description-id="pa-activity-description"
          :header-attrs="{ 'data-testid': 'forwarded-header' }"
          @click="trackClick"
        >
          <button type="button" class="wiki-storybook-button">Open activity</button>
        </D1PageArea>
        <output data-testid="area-click-count">{{ clickCount }}</output>
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const area = canvas.getByTestId('forwarded-area')
    await expect(area.tagName).toBe('ARTICLE')
    await expect(area).toHaveClass('custom-area')
    await expect(area).toHaveStyle({ maxWidth: '320px' })
    await expect(area).toHaveAttribute('aria-labelledby', 'pa-activity-label')
    await expect(area).toHaveAttribute('aria-describedby', 'pa-activity-description')
    await expect(canvas.getByRole('heading', { level: 3, name: 'Activity' })).toBeInTheDocument()
    await expect(canvas.getByTestId('forwarded-header')).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: 'Open activity' }))
    await expect(canvas.getByTestId('area-click-count')).toHaveTextContent(/^1$/)
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,Y as i,q as n,B as o,J as r,V as s,at as t};