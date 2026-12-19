import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Rn as i,Rt as a,Tn as o,bn as s,f as c,gn as l,mn as u,s as ee,vn as te,vr as ne,y as re,yr as ie}from"./iframe-DVSrIVEG.js";import{t as d}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as f,t as p}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as m,t as ae}from"./DescriptionInclude-QkwIdXye-C_bXA2Pl.js";import{n as oe,t as h}from"./LabelInclude-BRtY_5wC-CwoejsAw.js";import{a as g,o as se}from"./D1Image-BLp3Hu1M.js";import{n as ce,t as _}from"./Image-D-vSlNal.js";import{d as v,f as le,l as y,n as b,o as x,s as ue,t as de}from"./wiki-DjMatuzr.js";import{a as et,o as S}from"./D1Actions-7B9bCKCh.js";import{n as C,t as w}from"./Actions-pSXSPSae.js";var T,E,D;function O(){return(O=e((()=>{c(),p(),ae(),oe(),et(),se(),u(),T=class extends re{constructorItems={actions:{item:S,canCreate:()=>!!(!this.props.actionsHide&&(a(this.props.actionsList)||a(this.props.actionsSecondary)||a(this.props.actionsAttrs?.list)||a(this.props.actionsAttrs?.listSecondary))),parameters:()=>[this.props,this.naming,this.components,()=>({align:`center`}),void 0,this.emits]},description:{item:m,canCreate:()=>m.is(this.props,this.slots),parameters:()=>[this.props,this.naming,this.slots]},image:{item:g,canCreate:()=>g.is(this.props),parameters:()=>[this.props,this.naming,this.components,this.emits]},label:{item:h,canCreate:()=>h.is(this.props,this.slots),parameters:()=>[this.props,this.naming,void 0,this.slots]}};get aria(){let e={},t=this.callInstance(`label`,e=>e.is?e.id:void 0),n=this.callInstance(`description`,e=>e.is?e.id:void 0);return t&&Object.assign(e,f.labelledby(t)),n&&Object.assign(e,f.describedby(n)),e}get binds(){return{...this.aria}}},E={},D=class extends ee{item;constructor(e,t,n,r=T){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderBodyImage=()=>{let e=this.item.callInstanceArray(`image`,e=>e.render());return e.length>0?[s(`div`,this.getKeyClass(`image`),e)]:[]};initExpose(){return{}}initClasses(){return{main:{},image:this.naming.getSubClass(`image`),label:this.naming.getSubClass(`label`),description:this.naming.getSubClass(`description`),actions:this.naming.getSubClass(`actions`)}}initStyles(){return{}}initRender(){let e=[...this.renderBodyImage(),...this.item.callInstanceArray(`label`,e=>e.render()),...this.item.callInstanceArray(`description`,e=>e.render())];return this.initSlot(`context`,e),e.push(...this.item.callInstanceArray(`actions`,e=>e.render())),s(`div`,r(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),e)}}})))()}var k,A;function j(){return(j=e((()=>{O(),k={size:[`sm`,`md`,`lg`]},A={...E,size:`md`}})))()}var M;function N(){return(N=e((()=>{u(),c(),O(),ce(),C(),j(),M=te({name:`D1Placeholder`,inheritAttrs:!1,__name:`D1Placeholder`,props:o({image:{},imageAttrs:{},label:{},labelId:{},description:{},descriptionId:{},actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},size:{}},A),emits:[`load`,`actions`,`actionsLite`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=l(()=>({main:{"d1-placeholder":!0,[`d1-placeholder--size--${a.size}`]:n(k.size,a.size)}})),s=l(()=>({})),c=new D(`d1.placeholder`,a,{emits:i,classes:o,styles:s,components:{image:_,actions:w}}),u=c.render();return t(c.expose()),u}})})))()}var P;function F(){return(F=e((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=e((()=>{de(),j(),I=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`(ConstrBind<ButtonProps>[] & Record<string, any> & { key?: string ; class?: ConstrClass | undefined; style?: ConstrStyles | undefined; }) | undefined`},{name:`actionsSecondary`,type:`(ConstrBind<ButtonProps>[] & Record<string, any> & { key?: string ; class?: ConstrClass | undefined; style?: ConstrStyles | undefined; }) | undefined`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]}],L=[{name:`context`,description:`Context slot inserted between description and actions / Слот контекста между описанием и действиями`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],R=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],z={component:`Placeholder`,props:I,slots:L,events:R,defaults:A,wikiDesign:b}})))()}var V;function H(){return(H=e((()=>{le(),x(),B(),V=new v(z.component,z.props,z.defaults,z.wikiDesign,ue,d)})))()}var tt=t({Placeholder:()=>J,PlaceholderBasic:()=>Y,PlaceholderSlots:()=>X,PlaceholderTestActionsAndAria:()=>Z,__namedExportsOrder:()=>Q,default:()=>q}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ne(),F(),H(),u(),x(),ie(),{expect:U,within:W,userEvent:G,waitFor:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Placeholder`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},J={},Y={name:`Базовый`,render:()=>({components:{D1Placeholder:P},setup(){return{image1:y}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Placeholder
            :image="image1"
            label="No Internet Connection"
            description="Please check your network settings and try again."
            :actions-list="[{ label: 'Retry' }]"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-placeholder`);await U(t).toBeInTheDocument(),await U(t?.querySelector(`.d1-placeholder__image`)).toBeInTheDocument(),await U(t?.querySelector(`.d1-placeholder__label`)).toHaveTextContent(`No Internet Connection`),await U(t?.querySelector(`.d1-placeholder__description`)).toHaveTextContent(`Please check your network settings`),await U(W(e).getByRole(`button`,{name:`Retry`})).toBeInTheDocument()}},X={name:`Использование слотов`,render:()=>({components:{D1Placeholder:P},setup(){return{image1:y}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Placeholder data-testid="placeholder-slots-default" :image="image1">
            <template #default>
              <span>Default Slot (Label)</span>
            </template>
            <template #description>
              <span>Description Slot</span>
            </template>
          </D1Placeholder>
          <D1Placeholder data-testid="placeholder-slots-context" label="Context Header">
            <template #context>
              <span data-testid="custom-context">Context Slot</span>
            </template>
          </D1Placeholder>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="placeholder-slots-default"]`);await U(t?.querySelector(`.d1-placeholder__label`)).toHaveTextContent(`Default Slot (Label)`),await U(t?.querySelector(`.d1-placeholder__description`)).toHaveTextContent(`Description Slot`);let n=e.querySelector(`[data-testid="placeholder-slots-context"]`);await U(n?.querySelector(`[data-testid="custom-context"]`)).toBeInTheDocument(),await U(n).toHaveTextContent(`Context Slot`)}},Z={name:`Тест: События действий, actionsHide, явные ARIA ID и числовой ноль`,render:()=>({components:{D1Placeholder:P},setup(){let e=i(!1),t=i(`none`);return{actionsHide:e,clickedValue:t,onActionsLite:e=>{t.value=String(e?.value??`clicked`)},toggleHide:()=>{e.value=!e.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleHide">Toggle Actions</button>
            <span data-testid="ph-clicked">{{ clickedValue }}</span>
          </div>
          <D1Placeholder
            data-testid="ph-aria"
            image="warning"
            label="Session Expired"
            label-id="wiki-ph-label-id"
            description="Sign in again"
            description-id="wiki-ph-desc-id"
            :actions-hide="actionsHide"
            :actions-list="[{ label: 'Sign In', value: 'sign-in' }]"
            @actions-lite="onActionsLite"
          />
          <D1Placeholder
            data-testid="ph-zero"
            :label="0"
            :description="0"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e),n=e.querySelector(`[data-testid="ph-aria"]`);await U(n).toHaveAttribute(`aria-labelledby`,`wiki-ph-label-id`),await U(n).toHaveAttribute(`aria-describedby`,`wiki-ph-desc-id`),await G.click(t.getByRole(`button`,{name:`Sign In`})),await K(()=>{U(e.querySelector(`[data-testid="ph-clicked"]`)).toHaveTextContent(`sign-in`)}),await G.click(t.getByRole(`button`,{name:`Toggle Actions`})),await K(()=>{U(e.querySelector(`[data-testid="ph-aria"]`)?.querySelectorAll(`button`).length).toBe(0)});let r=e.querySelector(`[data-testid="ph-zero"]`);await U(r?.querySelector(`.d1-placeholder__label`)).toHaveTextContent(`0`),await U(r?.querySelector(`.d1-placeholder__description`)).toHaveTextContent(`0`)}},Q=[`Placeholder`,`PlaceholderBasic`,`PlaceholderSlots`,`PlaceholderTestActionsAndAria`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Базовый',
  render: () => ({
    components: { D1Placeholder },
    setup() {
      return {
        image1
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Placeholder
            :image="image1"
            label="No Internet Connection"
            description="Please check your network settings and try again."
            :actions-list="[{ label: 'Retry' }]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-placeholder')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-placeholder__image')).toBeInTheDocument()
    await expect(component?.querySelector('.d1-placeholder__label')).toHaveTextContent('No Internet Connection')
    await expect(component?.querySelector('.d1-placeholder__description')).toHaveTextContent('Please check your network settings')
    await expect(within(canvasElement).getByRole('button', { name: 'Retry' })).toBeInTheDocument()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Placeholder },
    setup() {
      return {
        image1
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Placeholder data-testid="placeholder-slots-default" :image="image1">
            <template #default>
              <span>Default Slot (Label)</span>
            </template>
            <template #description>
              <span>Description Slot</span>
            </template>
          </D1Placeholder>
          <D1Placeholder data-testid="placeholder-slots-context" label="Context Header">
            <template #context>
              <span data-testid="custom-context">Context Slot</span>
            </template>
          </D1Placeholder>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const defaultEl = canvasElement.querySelector('[data-testid="placeholder-slots-default"]')
    await expect(defaultEl?.querySelector('.d1-placeholder__label')).toHaveTextContent('Default Slot (Label)')
    await expect(defaultEl?.querySelector('.d1-placeholder__description')).toHaveTextContent('Description Slot')

    const contextEl = canvasElement.querySelector('[data-testid="placeholder-slots-context"]')
    await expect(contextEl?.querySelector('[data-testid="custom-context"]')).toBeInTheDocument()
    await expect(contextEl).toHaveTextContent('Context Slot')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События действий, actionsHide, явные ARIA ID и числовой ноль',
  render: () => ({
    components: { D1Placeholder },
    setup() {
      const actionsHide = ref(false)
      const clickedValue = ref('none')
      const onActionsLite = (event: { value?: unknown }) => {
        clickedValue.value = String(event?.value ?? 'clicked')
      }
      const toggleHide = () => {
        actionsHide.value = !actionsHide.value
      }
      return { actionsHide, clickedValue, onActionsLite, toggleHide }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleHide">Toggle Actions</button>
            <span data-testid="ph-clicked">{{ clickedValue }}</span>
          </div>
          <D1Placeholder
            data-testid="ph-aria"
            image="warning"
            label="Session Expired"
            label-id="wiki-ph-label-id"
            description="Sign in again"
            description-id="wiki-ph-desc-id"
            :actions-hide="actionsHide"
            :actions-list="[{ label: 'Sign In', value: 'sign-in' }]"
            @actions-lite="onActionsLite"
          />
          <D1Placeholder
            data-testid="ph-zero"
            :label="0"
            :description="0"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const ariaEl = canvasElement.querySelector('[data-testid="ph-aria"]')
    await expect(ariaEl).toHaveAttribute('aria-labelledby', 'wiki-ph-label-id')
    await expect(ariaEl).toHaveAttribute('aria-describedby', 'wiki-ph-desc-id')

    await userEvent.click(canvas.getByRole('button', { name: 'Sign In' }))
    await waitFor(() => {
      expect(canvasElement.querySelector('[data-testid="ph-clicked"]')).toHaveTextContent('sign-in')
    })

    await userEvent.click(canvas.getByRole('button', { name: 'Toggle Actions' }))
    await waitFor(() => {
      expect(canvasElement.querySelector('[data-testid="ph-aria"]')?.querySelectorAll('button').length).toBe(0)
    })

    const zeroEl = canvasElement.querySelector('[data-testid="ph-zero"]')
    await expect(zeroEl?.querySelector('.d1-placeholder__label')).toHaveTextContent('0')
    await expect(zeroEl?.querySelector('.d1-placeholder__description')).toHaveTextContent('0')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,X as i,J as n,V as o,Y as r,H as s,tt as t};