import{n as U,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as r,V,Vn as g,Yn as S,b,bi as c,dr as s,fr as u,i as ee,or as v,rr as te,yi as ne}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as p,t}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{a as re,i}from"./actions-CuaJhJ1b.js";import{n as ie,t as ae}from"./LabelInclude-DVJTFCyu-xZj2OvAP.js";import{a,i as oe}from"./image-AM05rasv.js";import{n as se,t as ce}from"./DescriptionInclude-Blo8ql52-CEJC6WAP.js";import{n as le,t as ue}from"./Image-CFohzWCQ.js";import{a as _,d,f,l,n as x,o,t as C}from"./wiki-_4Is9OVk.js";import{n as w,t as de}from"./Actions-DjYgcVtT.js";var T,E,D;function y(){return(y=U((()=>{b(),t(),ce(),ie(),re(),oe(),g(),T=class extends ee{constructorItems={actions:{item:i,canCreate:()=>i.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>({align:i.isSecondary(this.props)?`right`:`center`}),void 0,this.emits]},description:se.getConstrItem(this.props,this.naming,this.slots),image:{item:a,canCreate:()=>a.is(this.props),parameters:()=>[this.props,this.naming,this.components,this.emits]},label:ae.getConstrItem(this.props,this.naming,this.slots)};get aria(){let e={},m=this.callInstance(`label`,e=>e.is?e.id:void 0),O=this.callInstance(`description`,e=>e.is?e.id:void 0);return m&&Object.assign(e,p.labelledby(m)),O&&Object.assign(e,p.describedby(O)),e}get binds(){return{...this.aria}}},E={},D=class extends O{item;constructor(e,m,O,r=T){super(e,m,O),this.item=this.createLogic(r)}renderBodyImage=()=>{let e=this.item.callInstanceArray(`image`,e=>e.render());return e.length>0?[v(`div`,this.getKeyClass(`image`),e)]:[]};initClasses(){return{main:{},image:this.naming.getSubClass(`image`),label:this.naming.getSubClass(`label`),description:this.naming.getSubClass(`description`),actions:this.naming.getSubClass(`actions`)}}initRender(){let e=[...this.renderBodyImage(),...this.item.callInstanceArray(`label`,e=>e.render()),...this.item.callInstanceArray(`description`,e=>e.render())];return this.initSlot(`context`,e),e.push(...this.item.callInstanceArray(`actions`,e=>e.render())),v(`div`,u(this.getAttrs(),this.item.binds,this.getRootBindings()),e)}}})))()}var k,A;function j(){return(j=U((()=>{y(),k={size:[`sm`,`md`,`lg`]},A={...E,size:`md`}})))()}var M;function N(){return(N=U((()=>{g(),b(),y(),le(),w(),j(),M=te({name:`D1Placeholder`,inheritAttrs:!1,__name:`D1Placeholder`,props:s({image:{},imageAttrs:{},label:{},labelId:{},description:{},descriptionId:{},actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},size:{}},A),emits:[`load`,`actions`,`actionsLite`,`actionsTo`],setup(e,{expose:m,emit:O}){let r=e,g=S(()=>({main:{"d1-placeholder":!0,[`d1-placeholder--size--${r.size}`]:V(k.size,r.size)}})),b=S(()=>({})),c=new D(`d1.placeholder`,r,{emits:O,classes:g,styles:b,components:{image:ue,actions:de}}),s=c.render();return m(c.expose()),s}})})))()}var P;function F(){return(F=U((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=U((()=>{C(),j(),I=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]}],L=[{name:`context`,description:`Context slot inserted between description and actions / Слот контекста между описанием и действиями`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],R=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],z={component:`Placeholder`,props:I,slots:L,events:R,defaults:A,wikiDesign:x}})))()}var h;function H(){return(H=U((()=>{f(),o(),B(),h=new d(z.component,z.props,z.defaults,z.wikiDesign,l,n)})))()}var m=e({Placeholder:()=>Y,PlaceholderSlots:()=>X,PlaceholderTestActionsAndAria:()=>Z,__namedExportsOrder:()=>Q,default:()=>J}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=U((()=>{ne(),F(),H(),g(),o(),c(),{expect:W,within:G,userEvent:K,waitFor:q}=__STORYBOOK_MODULE_TEST__,J={title:`Ui/Placeholder`,component:P,parameters:{design:`d1`,docs:{description:{component:h.getDescription()}}},argTypes:h.getWiki(),args:h.getValues()},Y={},X={name:`Использование слотов`,render:()=>({components:{D1Placeholder:P},setup(){return{image1:_}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let m=e.querySelector(`[data-testid="placeholder-slots-default"]`);await W(m?.querySelector(`.d1-placeholder__label`)).toHaveTextContent(`Default Slot (Label)`),await W(m?.querySelector(`.d1-placeholder__description`)).toHaveTextContent(`Description Slot`);let O=e.querySelector(`[data-testid="placeholder-slots-context"]`);await W(O?.querySelector(`[data-testid="custom-context"]`)).toBeInTheDocument(),await W(O).toHaveTextContent(`Context Slot`)}},Z={name:`Тест: События действий, actionsHide, явные ARIA ID и числовой ноль`,render:()=>({components:{D1Placeholder:P},setup(){let e=r(!1),m=r(`none`);return{actionsHide:e,clickedValue:m,onActionsLite:e=>{m.value=String(e?.value??`clicked`)},toggleHide:()=>{e.value=!e.value}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let m=G(e),O=e.querySelector(`[data-testid="ph-aria"]`);await W(O).toHaveAttribute(`aria-labelledby`,`wiki-ph-label-id`),await W(O).toHaveAttribute(`aria-describedby`,`wiki-ph-desc-id`),await K.click(m.getByRole(`button`,{name:`Sign In`})),await q(()=>{W(e.querySelector(`[data-testid="ph-clicked"]`)).toHaveTextContent(`sign-in`)}),await K.click(m.getByRole(`button`,{name:`Toggle Actions`})),await q(()=>{W(e.querySelector(`[data-testid="ph-aria"]`)?.querySelectorAll(`button`).length).toBe(0)});let r=e.querySelector(`[data-testid="ph-zero"]`);await W(r?.querySelector(`.d1-placeholder__label`)).toHaveTextContent(`0`),await W(r?.querySelector(`.d1-placeholder__description`)).toHaveTextContent(`0`)}},Q=[`Placeholder`,`PlaceholderSlots`,`PlaceholderTestActionsAndAria`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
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
}`,...Z.parameters?.docs?.source}}}})))()}export{h as a,$ as i,Y as n,H as o,X as r,m as t};