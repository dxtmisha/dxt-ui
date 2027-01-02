import{n as a,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as p,O,Pr as i,V,Vn as _,Yn as v,b,bi as x,dr as ee,fr as u,i as te,mt as y,or as c,rr as ne,yi as re}from"./iframe-DcaNqZNv.js";import{n as ie}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n,t as ae}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as oe,t as se}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as ce,t as m}from"./EnabledInclude-DhOm4h2O-CKGgPmp-.js";import{n as le,t as h}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{n as ue,t as g}from"./LabelInclude-DVJTFCyu-xZj2OvAP.js";import{c as de,l as et,o,s}from"./icon-B8WgTzK5.js";import{d,f,l,n as S,o as tt,t as nt}from"./wiki-_4Is9OVk.js";import{n as rt,t as it}from"./Icon-nMBRmcMw.js";import{n as at,t as ot}from"./D1Skeleton-D8JGZ40E.js";var C,w,T;function E(){return(E=a((()=>{b(),ae(),ce(),ue(),se(),s(),et(),le(),_(),C=class extends te{constructorItems={enabled:{item:m,parameters:()=>[this.props]},icon:{item:o,canCreate:()=>o.is(this.props),parameters:()=>[this.props,this.naming,this.components]},iconClose:{item:de,canCreate:()=>!!(this.props.closable&&p(this.props.iconClose)),parameters:()=>[()=>({icon:p(this.props.iconClose)?this.props.iconClose:void 0}),this.naming,this.components]},label:g.getConstrItem(this.props,this.naming,this.slots),skeleton:h.getConstrItem(this.props,this.naming,[`classBackground`]),text:oe.getConstrItem(this.props)};get aria(){if(this.props.hide)return n.hidden();let e=this.props.ariaLabel?.trim();if(!e)return{};let t=this.tag.toLowerCase();return{...t===`span`||t===`div`?n.role(this.props.closable?`group`:`img`):{},...n.label(e)}}get binds(){return this.aria}get classes(){return this.callInstance(`skeleton`,e=>e.classes,{})}get tag(){return this.props.tag?.trim()||`span`}getCloseBinds(){let e=this.i(`enabled`),t=this.i(`text`).close;return{type:`button`,disabled:e.isDisabledOrUndefined,...e.isReadonly&&!e.isDisabled?n.disabled(!0):{},...n.label(t),onClick:this.onClose}}onClose=e=>{e.stopPropagation(),this.i(`enabled`).isEnabled&&this.emits?.(`close`,e)}},w=class extends O{item;constructor(e,t,p,O=C){super(e,t,p),this.item=this.createLogic(O)}renderClose=()=>this.props.closable?y(this.slots?.close)?[c(`span`,this.getKeyClass(`close`),this.initSlot(`close`,void 0,{close:this.item.onClose}))]:[c(`button`,u(this.getKeyClass(`close`),this.item.getCloseBinds()),this.item.callInstanceArray(`iconClose`,e=>e.renderIcon()))]:[];renderIcon=()=>y(this.slots?.icon)?[c(`span`,this.getKeyClass(`icon`),this.initSlot(`icon`))]:this.item.callInstanceArray(`icon`,e=>e.renderIcon());renderIndicator=()=>this.props.dot?[c(`span`,{...this.getKeyClass(`indicator`),...n.hidden()})]:[];initClasses(){return{main:this.item.classes,indicator:this.naming.getSubClass(`indicator`),icon:this.naming.getSubClass(`icon`),label:this.naming.getSubClass(`label`),close:this.naming.getSubClass(`close`)}}initRender(){let e=[...this.renderIndicator(),...this.renderIcon(),...this.item.callInstanceArray(`label`,e=>e.render()),...this.renderClose()];return c(this.item.tag,u(this.item.binds,this.getAttrs(),this.getRootBindings()),e)}},T={tag:`span`,iconClose:`close`}})))()}var D,r;function k(){return(k=a((()=>{E(),D={size:[`sm`,`md`,`lg`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},r={...T,tonal:!0,size:`md`}})))()}var A;function j(){return(j=a((()=>{_(),b(),E(),rt(),k(),A=ne({name:`D1Tag`,inheritAttrs:!1,__name:`D1Tag`,props:ee({ariaLabel:{},readonly:{type:Boolean},disabled:{type:Boolean},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},label:{},labelId:{},isSkeleton:{type:Boolean},textClose:{type:[String,Function]},iconClose:{},tag:{},dot:{type:Boolean},closable:{type:Boolean},hide:{type:Boolean},tonal:{type:Boolean},primary:{type:Boolean},outline:{type:Boolean},size:{},roundedFull:{type:Boolean},palette:{}},r),emits:[`close`],setup(e,{expose:t,emit:p}){let O=e,i=v(()=>({main:{"d1-tag":!0,"d1-tag--disabled":O.disabled,"d1-tag--dot":O.dot,"d1-tag--closable":O.closable,"d1-tag--hide":O.hide,"d1-tag--tonal":O.tonal&&!O.primary&&!O.outline,"d1-tag--primary":O.primary,"d1-tag--outline":O.outline,[`d1-tag--size--${O.size}`]:V(D.size,O.size),"d1-tag--roundedFull":O.roundedFull,[`d1-palette d1-palette--${O.palette}`]:V(D.palette,O.palette)}})),_=v(()=>({})),b=new w(`d1.tag`,O,{emits:p,classes:i,styles:_,components:{icon:it}}),x=b.render();return t(b.expose()),x}})})))()}var M;function N(){return(N=a((()=>{j(),M=A})))()}var P,F,I,L;function R(){return(R=a((()=>{nt(),k(),P=[{name:`ariaLabel`,type:`string`},{name:`closable`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`dot`,type:`boolean`},{name:`hide`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconClose`,type:`IconValue<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`outline`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`primary`,type:`boolean`},{name:`readonly`,type:`boolean`},{name:`roundedFull`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`tag`,type:`string`},{name:`textClose`,type:`TextValue`},{name:`tonal`,type:`boolean`}],F=[{name:`close`,description:`Custom close button slot / Пользовательский слот кнопки закрытия`,properties:[{name:`props`,type:`((props: { close: (event: MouseEvent) => void; }) => any) | undefined`}]},{name:`default`,description:`Default slot for label content / Основной слот для текста метки`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`icon`,description:`Custom icon slot / Пользовательский слот иконки`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],I=[{name:`close`,description:`Emitted when the close button is clicked / Испускается при нажатии кнопки закрытия`,properties:[{name:`event`,type:`MouseEvent`}]}],L={component:`Tag`,props:P,slots:F,events:I,defaults:r,wikiDesign:S}})))()}var z;function B(){return(B=a((()=>{f(),tt(),R(),z=new d(L.component,L.props,L.defaults,L.wikiDesign,l,ie)})))()}var t=e({Tag:()=>q,TagClosable:()=>Y,TagDotAndIcon:()=>J,TagTestSkeleton:()=>Z,TagTestStates:()=>X,__namedExportsOrder:()=>Q,default:()=>K}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=a((()=>{re(),N(),B(),at(),_(),x(),{expect:H,within:U,userEvent:W,waitFor:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/Tag`,component:M,parameters:{design:`d1`,docs:{description:{component:z.getDescription()}}},argTypes:z.getWiki(),args:z.getValues()},q={render:e=>({components:{D1Tag:M},setup:()=>({args:e}),template:`
      <D1Tag v-bind="args" label="In stock" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-tag`);await H(t).toBeInTheDocument(),await H(t).toHaveTextContent(`In stock`)}},J={name:`Точка-индикатор и иконка`,render:()=>({components:{D1Tag:M},template:`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Tag dot label="In stock" data-testid="tag-dot" />
          <D1Tag icon="local_offer" label="-20% Sale" data-testid="tag-icon" />
          <D1Tag tag="div" label="Block tag" data-testid="tag-div" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByTestId(`tag-dot`)).toHaveClass(`d1-tag--dot`),await H(t.getByTestId(`tag-dot`).querySelector(`.d1-tag__indicator`)).toHaveAttribute(`aria-hidden`,`true`),await H(t.getByTestId(`tag-div`).tagName).toBe(`DIV`)}},Y={name:`Закрываемые метки и событие close`,render:()=>({components:{D1Tag:M},setup(){let e=i([`Organic`,`Free delivery`,`On sale`]),t=i(`none`);return{tags:e,removed:t,onClose:p=>{e.value=e.value.filter(e=>e!==p),t.value=p}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <D1Tag
              v-for="name in tags"
              :key="name"
              closable
              :label="name"
              :data-testid="'tag-' + name"
              @close="onClose(name)"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="tag-removed">{{ removed }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e),p=t.getByTestId(`tag-Organic`).querySelector(`button`);await W.click(p),await G(async()=>{await H(t.getByTestId(`tag-removed`)).toHaveTextContent(`Organic`)})}},X={name:`Тест: состояния disabled и hide`,render:()=>({components:{D1Tag:M},template:`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Tag disabled closable label="Disabled" data-testid="tag-disabled" />
          <D1Tag hide label="Hidden" data-testid="tag-hide" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByTestId(`tag-disabled`)).toHaveClass(`d1-tag--disabled`),await H(t.getByTestId(`tag-disabled`).querySelector(`button`)).toBeDisabled(),await H(t.getByTestId(`tag-hide`)).toHaveClass(`d1-tag--hide`),await H(t.getByTestId(`tag-hide`)).toHaveAttribute(`aria-hidden`,`true`)}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1Tag:M,D1Skeleton:ot},template:`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Tag is-skeleton label="Loading" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Tag label="Ready" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e);await H(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await H(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},Q=[`Tag`,`TagDotAndIcon`,`TagClosable`,`TagTestStates`,`TagTestSkeleton`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Tag },
    setup: () => ({ args }),
    template: \`
      <D1Tag v-bind="args" label="In stock" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-tag')
    await expect(root).toBeInTheDocument()
    await expect(root).toHaveTextContent('In stock')
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Точка-индикатор и иконка',
  render: () => ({
    components: { D1Tag },
    template: \`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Tag dot label="In stock" data-testid="tag-dot" />
          <D1Tag icon="local_offer" label="-20% Sale" data-testid="tag-icon" />
          <D1Tag tag="div" label="Block tag" data-testid="tag-div" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('tag-dot')).toHaveClass('d1-tag--dot')
    await expect(canvas.getByTestId('tag-dot').querySelector('.d1-tag__indicator')).toHaveAttribute('aria-hidden', 'true')
    await expect(canvas.getByTestId('tag-div').tagName).toBe('DIV')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Закрываемые метки и событие close',
  render: () => ({
    components: { D1Tag },
    setup() {
      const tags = ref(['Organic', 'Free delivery', 'On sale'])
      const removed = ref('none')
      const onClose = (name: string) => {
        tags.value = tags.value.filter((item: string) => item !== name)
        removed.value = name
      }
      return { tags, removed, onClose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <D1Tag
              v-for="name in tags"
              :key="name"
              closable
              :label="name"
              :data-testid="'tag-' + name"
              @close="onClose(name)"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="tag-removed">{{ removed }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const closeButton = canvas.getByTestId('tag-Organic').querySelector('button') as HTMLButtonElement
    await userEvent.click(closeButton)
    await waitFor(async () => {
      await expect(canvas.getByTestId('tag-removed')).toHaveTextContent('Organic')
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояния disabled и hide',
  render: () => ({
    components: { D1Tag },
    template: \`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Tag disabled closable label="Disabled" data-testid="tag-disabled" />
          <D1Tag hide label="Hidden" data-testid="tag-hide" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('tag-disabled')).toHaveClass('d1-tag--disabled')
    await expect(canvas.getByTestId('tag-disabled').querySelector('button')).toBeDisabled()
    await expect(canvas.getByTestId('tag-hide')).toHaveClass('d1-tag--hide')
    await expect(canvas.getByTestId('tag-hide')).toHaveAttribute('aria-hidden', 'true')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Tag, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1Tag is-skeleton label="Loading" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1Tag label="Ready" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,J as i,q as n,z as o,Y as r,B as s,t};