import{n as H,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as r,Vn as c,Yn as a,b,dr as s,fr as ee,i,or as l,rr as u,vi as te,yi as ne}from"./iframe-iCmjGDZ9.js";import{t as re}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as ie,t as ae}from"./AreaInclude-BNP5c6tu-UBPrmDSV.js";import{d as oe,f as se,n as ce,o as le,s as ue,t as de}from"./wiki-DYkaeY2K.js";import{n as et,t}from"./getAreaValue-aJBNcsXQ-CN0-q7LH.js";import{n,t as p}from"./D1Block-BanQefGg.js";import{n as tt,t as nt}from"./D1Group-DNNArKef.js";import{n as rt,t as it}from"./D1Page-YI7eNgSf.js";import{n as m,t as h}from"./D1Section-DMYxwirr.js";var g,_,v,y;function o(){return(o=H((()=>{b(),t(),c(),g={container:`page`,page:`section`,section:`block`,block:`group`},_=class extends i{constructorItems={};get area(){return et()}get componentName(){let e=this.area;return e!==void 0&&Object.hasOwn(g,e)?g[e]??`group`:`group`}},v={},y=class extends O{item;constructor(e,d,O,r=_){super(e,d,O),this.item=this.createLogic(r)}initClasses(){return{main:{}}}initRender(){return this.components?.renderOne(this.item.componentName,ee(this.getAttrs(),this.props,this.getRootBindings(!1)),this.slots)}}})))()}var x;function S(){return(S=H((()=>{n(),x=p})))()}var C;function w(){return(w=H((()=>{tt(),C=nt})))()}var T;function E(){return(E=H((()=>{rt(),T=it})))()}var D;function f(){return(f=H((()=>{m(),D=h})))()}var k;function A(){return(A=H((()=>{o(),k={...v}})))()}var j;function M(){return(M=H((()=>{c(),o(),S(),w(),E(),f(),A(),j=u({name:`D1PageArea`,inheritAttrs:!1,__name:`D1PageArea`,props:s({label:{},labelId:{},caption:{},captionDecorative:{type:Boolean},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},tagHeader:{},headerAttrs:{},description:{},descriptionId:{},area:{},headline:{},tag:{}},k),setup(e,{expose:d,emit:O}){let r=a(()=>({main:{"d1-pageArea":!0}})),c=a(()=>({})),b=new y(`d1.pageArea`,e,{emits:O,classes:r,styles:c,components:{block:x,group:C,page:T,section:D}}),s=b.render();return d(b.expose()),s}})})))()}var N;function P(){return(P=H((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=H((()=>{de(),A(),F=[{name:`area`,type:`string`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`headerAttrs`,type:`ConstrBind<HeaderPropsBasic>`},{name:`headline`,type:`NumberOrString`},{name:`icon`,type:`IconValue<IconPropsBasic>`},{name:`iconAttrs`,type:`ConstrBind<IconPropsBasic>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`},{name:`tagHeader`,type:`string`}],I=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot / Слот по умолчанию`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`headline`,description:`Slot for headline / Слот для заголовка`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для правого контента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],L=[],R={component:`PageArea`,props:F,slots:I,events:L,defaults:k,wikiDesign:ce}})))()}var B;function V(){return(V=H((()=>{se(),le(),z(),B=new oe(R.component,R.props,R.defaults,R.wikiDesign,ue,re)})))()}var d=e({PageArea:()=>J,PageAreaSlots:()=>Y,PageAreaTestCascadeAndBoundary:()=>X,PageAreaTestForwardedAttributes:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=H((()=>{te(),P(),V(),c(),ie(),ne(),{expect:U,within:W,userEvent:G,waitFor:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/PageArea`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},J={render:e=>({components:{D1PageArea:N},setup:()=>({args:e}),template:`
      <D1PageArea v-bind="args">
        <p>
          The PageArea component renders content at the level selected by its parent layout area.
        </p>
      </D1PageArea>
    `}),play:async({canvasElement:e})=>{await U(e).toHaveTextContent(`PageArea component`)}},Y={name:`Использование слотов`,render:()=>({components:{D1PageArea:N},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{await U(e).toHaveTextContent(`Headline slot`),await U(e).toHaveTextContent(`Label slot`),await U(e).toHaveTextContent(`Description slot`),await U(e).toHaveTextContent(`Caption slot`),await U(e.querySelector(`[data-testid="pa-trailing-slot"]`)).toHaveTextContent(`Trailing slot`),await U(e).toHaveTextContent(`Default slot`)}},X={name:`Тест: Иерархическое делегирование областей и граничные значения`,render:()=>({components:{D1PageArea:N},setup(){let e=r(`container`);return{rootArea:e,toggleArea:()=>{e.value=e.value===`container`?`section`:`container`},AreaHost:u({props:{area:{type:String,default:void 0}},setup(d,{slots:O}){return ae(d.area?e:void 0),()=>l(`div`,{"data-testid":`pa-host`},O.default?O.default():[])}})}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let d=W(e),O=e.querySelector(`[data-testid="pa-level-1"]`),r=e.querySelector(`[data-testid="pa-level-2"]`);await U(O?.tagName).toBe(`MAIN`),await U(r?.tagName).toBe(`SECTION`),await U(e.querySelector(`[data-testid="pa-level-3"]`)).toHaveTextContent(`Level Three`),await G.click(d.getByRole(`button`,{name:`Toggle Root Area`})),await K(async()=>{await U(d.getByTestId(`pa-mode`)).toHaveTextContent(`section`),await U(d.getByTestId(`pa-level-1`).tagName).toBe(`DIV`)});let c=d.getByTestId(`pa-zero`);await U(c).toHaveTextContent(`0`)}},Z={name:`Тест: Передача атрибутов и нативного обработчика`,render:()=>({components:{D1PageArea:N},setup(){let e=r(0);return{clickCount:e,trackClick:()=>{e.value++}}},template:`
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
    `}),play:async({canvasElement:e})=>{let d=W(e),O=d.getByTestId(`forwarded-area`);await U(O.tagName).toBe(`ARTICLE`),await U(O).toHaveClass(`custom-area`),await U(O).toHaveStyle({maxWidth:`320px`}),await U(O).toHaveAttribute(`aria-labelledby`,`pa-activity-label`),await U(O).toHaveAttribute(`aria-describedby`,`pa-activity-description`),await U(d.getByRole(`heading`,{level:3,name:`Activity`})).toBeInTheDocument(),await U(d.getByTestId(`forwarded-header`)).toBeInTheDocument(),await G.click(d.getByRole(`button`,{name:`Open activity`})),await U(d.getByTestId(`area-click-count`)).toHaveTextContent(/^1$/)}},Q=[`PageArea`,`PageAreaSlots`,`PageAreaTestCascadeAndBoundary`,`PageAreaTestForwardedAttributes`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{B as a,$ as i,J as n,V as o,Y as r,d as t};