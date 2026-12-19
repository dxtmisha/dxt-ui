import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Rn as i,Tn as a,bn as o,f as s,gn as c,mn as l,s as u,vn as ee,vr as te,y as ne,yr as re}from"./iframe-DVSrIVEG.js";import{t as ie}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as d,t as f}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as p,t as m}from"./SkeletonInclude-CZnE6LyT-CzNBgJUs.js";import{n as ae,t as oe}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{n as se,t as ce}from"./EnabledInclude-nCwjOf_B-D8jy_00d.js";import{n as le,t as h}from"./LabelInclude-BRtY_5wC-CwoejsAw.js";import{a as g,o as _}from"./D1Image-BLp3Hu1M.js";import{n as v,t as y}from"./Image-D-vSlNal.js";import{a as b,d as x,f as ue,l as de,n as et,o as S,s as tt,t as nt}from"./wiki-DjMatuzr.js";import{a as rt,o as C}from"./D1Badge-CaqK-7Ic.js";import{n as it,t as at}from"./Badge-CvFPdO1T.js";import{n as ot,t as w}from"./D1Skeleton-F1XB6x8C.js";var T,E,D;function O(){return(O=e((()=>{s(),f(),ce(),ae(),le(),rt(),_(),p(),l(),T=class extends ne{constructorItems={badge:{item:C,canCreate:()=>C.is(this.props),parameters:()=>[this.props,this.naming,this.components,{overlap:`circular`}]},enabled:{item:se,parameters:()=>[this.props]},event:{item:oe,parameters:()=>[this.props,()=>this.i(`enabled`),this.emits]},image:{item:g,canCreate:()=>g.is(this.props),parameters:()=>[this.props,this.naming,this.components,this.emits,()=>({disabled:this.props.disabled})]},label:{item:h,canCreate:()=>h.is(this.labelProps,this.slots),parameters:()=>[()=>this.labelProps,this.naming,void 0,this.slots,void 0,void 0,void 0,()=>this.callInstance(`skeleton`,e=>e)]},skeleton:{item:m,canCreate:()=>m.is(this.props),parameters:()=>[this.props,this.naming,[`classBackground`]]}};get binds(){let e=this.i(`enabled`).isEnabled;return{...this.i(`event`).binds,tabindex:e?this.props.tabindex:void 0,...d.role(this.role),...d.label(this.props.ariaLabel??this.props.label)}}get classes(){return this.callInstance(`skeleton`,e=>e.classes,{})}get role(){if(this.tag!==`a`)return this.i(`enabled`).isEnabled?`button`:`img`}get tag(){return this.props.to||this.props.href?`a`:`div`}get labelProps(){return{label:this.getLabel(),labelId:this.props.labelId}}getLabel(){if(this.props.reduction&&this.props.label!==void 0&&this.props.label!==null){let e=String(this.props.label).trim();if(e)return e.split(/\s+/).slice(0,2).map(e=>Array.from(e)[0]?.toUpperCase()??``).join(``)}return this.props.label}},E=class extends u{item;constructor(e,t,n,r=T){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{...this.item.i(`event`).expose}}initClasses(){return{main:this.item.classes,label:this.naming.getSubClass(`label`)}}initStyles(){return{}}initRender(){return o(this.item.tag,r(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),[...this.item.callInstance(`label`,e=>e.render(),[]),...this.item.callInstance(`image`,e=>e.render(),[]),...this.item.callInstance(`badge`,e=>e.render(),[])])}},D={reduction:!0,tabindex:`0`}})))()}var k,A;function j(){return(j=e((()=>{O(),k={size:[`xs`,`sm`,`md`,`lg`,`xl`],palette:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},A={...D,size:`md`}})))()}var M;function N(){return(N=e((()=>{l(),s(),O(),v(),it(),j(),M=ee({name:`D1Avatar`,inheritAttrs:!1,__name:`D1Avatar`,props:a({label:{},labelId:{},image:{},imageAttrs:{},badge:{},badgeDot:{type:Boolean},badgeAttrs:{},isSkeleton:{type:Boolean},ariaLabel:{},to:{},href:{},value:{},detail:{},index:{},reduction:{type:Boolean},tabindex:{},focus:{type:Boolean},disabled:{type:Boolean},readonly:{type:Boolean},primary:{type:Boolean},size:{},palette:{}},A),emits:[`load`,`click`,`clickLite`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=c(()=>({main:{"d1-avatar":!0,"d1-avatar--focus":a.focus,"d1-avatar--disabled":a.disabled,"d1-avatar--readonly":a.readonly,"d1-avatar--primary":a.primary,[`d1-avatar--size--${a.size}`]:n(k.size,a.size),[`d1-palette d1-palette--${a.palette}`]:n(k.palette,a.palette)}})),s=c(()=>({})),l=new E(`d1.avatar`,a,{emits:i,classes:o,styles:s,components:{image:y,badge:at}}),u=l.render();return t(l.expose()),u}})})))()}var P;function F(){return(F=e((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=e((()=>{nt(),j(),I=[{name:`ariaLabel`,type:`string`},{name:`badge`,type:`string | number | ConstrBind<BadgeProps>`},{name:`badgeAttrs`,type:`ConstrBind<BadgeProps>`},{name:`badgeDot`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`href`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`primary`,type:`boolean`},{name:`readonly`,type:`boolean`},{name:`reduction`,type:`boolean`},{name:`size`,type:`string`,option:[`xs`,`sm`,`md`,`lg`,`xl`]},{name:`tabindex`,type:`string | number`},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`}],L=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],R=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],z={component:`Avatar`,props:I,slots:L,events:R,defaults:A,wikiDesign:et}})))()}var V;function H(){return(H=e((()=>{ue(),S(),B(),V=new x(z.component,z.props,z.defaults,z.wikiDesign,tt,ie)})))()}var st=t({Avatar:()=>K,AvatarBasic:()=>q,AvatarEvents:()=>X,AvatarReduction:()=>J,AvatarSkeleton:()=>Y,AvatarTestStatesAndLinks:()=>Z,__namedExportsOrder:()=>Q,default:()=>G}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{te(),F(),H(),ot(),l(),S(),re(),{expect:U,userEvent:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/Avatar`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},K={render:e=>({components:{D1Avatar:P},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-flex">
      <D1Avatar v-bind="args"/>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-avatar`);await U(t).toBeInTheDocument()}},q={name:`Базовые`,render:()=>({components:{D1Avatar:P},setup(){return{image1:de}},template:`
        
        <div class="wiki-storybook-flex">
          <D1Avatar label="John Doe"/>
          <D1Avatar :image="image1" aria-label="User Image"/>
          <D1Avatar label="Online User" badge-dot/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-avatar`);await U(t.length).toBe(3),await U(t[0]).toHaveTextContent(`JD`),await U(t[1]).toHaveAttribute(`aria-label`,`User Image`),await U(t[2]).toHaveTextContent(`OU`)}},J={name:`Сокращение (reduction)`,render:()=>({components:{D1Avatar:P},template:`
        
        <div class="wiki-storybook-flex">
          <D1Avatar label="Иван Иванович" :reduction="true"/>
          <D1Avatar label="Иван Иванович" :reduction="false"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-avatar`);await U(t.length).toBe(2),await U(t[0]).toHaveTextContent(`ИИ`),await U(t[1]).toHaveTextContent(`Иван Иванович`)}},Y={name:`Загрузка скелетона`,render:()=>({components:{D1Avatar:P,D1Skeleton:w},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1Avatar :is-skeleton="true" label="John Doe"/>
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-avatar`);await U(t).toBeInTheDocument(),await U(t).toHaveTextContent(`JD`)}},X={name:`События и Expose API`,render:()=>({components:{D1Avatar:P},setup(){let e=i(null),t=i(`none`);return{avatarElement:e,clickedValue:t,onClickLite:e=>{t.value=String(e.value??`empty`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Avatar
              ref="avatarElement"
              label="Alex Kim"
              value="user-99"
              :detail="{ role: 'admin' }"
              @click-lite="onClickLite"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="avatar-event-output">
            Clicked: {{ clickedValue }}
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-avatar`);await U(t).toBeInTheDocument(),await W.click(t),await U(e.querySelector(`[data-testid="avatar-event-output"]`)).toHaveTextContent(`Clicked: user-99`)}},Z={name:`Тест: Состояния, ссылки, бейджи, ноль и Unicode`,render:()=>({components:{D1Avatar:P},setup(){return{image2:b}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled + readonly</div>
            <D1Avatar label="Disabled User" disabled/>
            <D1Avatar label="Readonly User" readonly/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">focus + link</div>
            <D1Avatar label="Focus User" focus/>
            <D1Avatar label="Anchor User" href="#avatar-link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">zero + unicode + badge</div>
            <D1Avatar :label="0" :badge="0"/>
            <D1Avatar label="Nguyễn Văn" :image="image2" aria-label="Vietnamese User" label-id="avatar-custom-id"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-avatar`);await U(t.length).toBe(6),await U(t[0]).toHaveClass(`d1-avatar--disabled`),await U(t[0]).toHaveAttribute(`role`,`img`),await U(t[1]).toHaveClass(`d1-avatar--readonly`),await U(t[1]).toHaveAttribute(`role`,`img`),await U(t[2]).toHaveClass(`d1-avatar--focus`),await U(t[3].tagName).toBe(`A`),await U(t[3]).not.toHaveAttribute(`role`),await U(t[4]).toHaveTextContent(`0`),await U(t[5]).toHaveAttribute(`aria-label`,`Vietnamese User`),await U(e.querySelector(`#avatar-custom-id`)).toBeInTheDocument()}},Q=[`Avatar`,`AvatarBasic`,`AvatarReduction`,`AvatarSkeleton`,`AvatarEvents`,`AvatarTestStatesAndLinks`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Avatar },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-flex">
      <D1Avatar v-bind="args"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-avatar')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1Avatar },
    setup() {
      return { image1 }
    },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Avatar label="John Doe"/>
          <D1Avatar :image="image1" aria-label="User Image"/>
          <D1Avatar label="Online User" badge-dot/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-avatar')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveTextContent('JD')
    await expect(items[1]).toHaveAttribute('aria-label', 'User Image')
    await expect(items[2]).toHaveTextContent('OU')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Сокращение (reduction)',
  render: () => ({
    components: { D1Avatar },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Avatar label="Иван Иванович" :reduction="true"/>
          <D1Avatar label="Иван Иванович" :reduction="false"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-avatar')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveTextContent('ИИ')
    await expect(items[1]).toHaveTextContent('Иван Иванович')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка скелетона',
  render: () => ({
    components: { D1Avatar, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1Avatar :is-skeleton="true" label="John Doe"/>
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-avatar')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveTextContent('JD')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'События и Expose API',
  render: () => ({
    components: { D1Avatar },
    setup() {
      const avatarElement = ref<AvatarExposeType | null>(null)
      const clickedValue = ref<string>('none')
      const onClickLite = (payload: EventClickValue) => {
        clickedValue.value = String(payload.value ?? 'empty')
      }
      return { avatarElement, clickedValue, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Avatar
              ref="avatarElement"
              label="Alex Kim"
              value="user-99"
              :detail="{ role: 'admin' }"
              @click-lite="onClickLite"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="avatar-event-output">
            Clicked: {{ clickedValue }}
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const avatar = canvasElement.querySelector<HTMLElement>('.d1-avatar')
    await expect(avatar).toBeInTheDocument()
    await userEvent.click(avatar!)
    await expect(canvasElement.querySelector('[data-testid="avatar-event-output"]')).toHaveTextContent('Clicked: user-99')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, ссылки, бейджи, ноль и Unicode',
  render: () => ({
    components: { D1Avatar },
    setup() {
      return { image2 }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled + readonly</div>
            <D1Avatar label="Disabled User" disabled/>
            <D1Avatar label="Readonly User" readonly/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">focus + link</div>
            <D1Avatar label="Focus User" focus/>
            <D1Avatar label="Anchor User" href="#avatar-link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">zero + unicode + badge</div>
            <D1Avatar :label="0" :badge="0"/>
            <D1Avatar label="Nguyễn Văn" :image="image2" aria-label="Vietnamese User" label-id="avatar-custom-id"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-avatar')
    await expect(items.length).toBe(6)

    await expect(items[0]).toHaveClass('d1-avatar--disabled')
    await expect(items[0]).toHaveAttribute('role', 'img')

    await expect(items[1]).toHaveClass('d1-avatar--readonly')
    await expect(items[1]).toHaveAttribute('role', 'img')

    await expect(items[2]).toHaveClass('d1-avatar--focus')
    await expect(items[3].tagName).toBe('A')
    await expect(items[3]).not.toHaveAttribute('role')

    await expect(items[4]).toHaveTextContent('0')
    await expect(items[5]).toHaveAttribute('aria-label', 'Vietnamese User')
    await expect(canvasElement.querySelector('#avatar-custom-id')).toBeInTheDocument()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{Y as a,V as c,J as i,H as l,q as n,st as o,X as r,$ as s,K as t};