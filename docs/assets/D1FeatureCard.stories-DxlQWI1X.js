import{n as U,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as y,O,V as ee,Vn as d,Yn as _,Yt as h,b,bi as c,dr as l,fr as u,i,mt as f,or as p,rr as te,yi as ne,yn as re}from"./iframe-DcaNqZNv.js";import{n as ie}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as ae,t as oe}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as se,t as ce}from"./EventClickInclude-CZDKsV-9-6zwTODOM.js";import{a as le,i as m}from"./actions-CuaJhJ1b.js";import{n as ue,t as de}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{o,s}from"./icon-B8WgTzK5.js";import{a,i as v}from"./image-AM05rasv.js";import{n,t}from"./DescriptionInclude-Blo8ql52-CEJC6WAP.js";import{n as x,t as S}from"./SlotStaticInclude-WjMXWcpu-D-j-G99U.js";import{n as et,t as tt}from"./Image-CFohzWCQ.js";import{d as nt,f as rt,l as it,n as at,o as ot,t as st}from"./wiki-_4Is9OVk.js";import{n as ct,t as lt}from"./Actions-DjYgcVtT.js";import{n as ut,t as dt}from"./Icon-nMBRmcMw.js";import{n as C,t as w}from"./D1Skeleton-D8JGZ40E.js";var T,E,D;function r(){return(r=U((()=>{b(),oe(),t(),se(),le(),s(),v(),ue(),d(),x(),T=class extends i{titleId=h();constructorItems={actions:{item:m,canCreate:()=>m.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>this.getActionsBinds(),void 0,this.emits]},description:n.getConstrItem(this.props,this.naming,this.slots,()=>this.callInstance(`skeleton`,e=>e)),event:{item:ce,parameters:()=>[this.props,void 0,this.emits]},icon:{item:o,canCreate:()=>o.is(this.props),parameters:()=>[this.props,this.naming,this.components]},image:{item:a,canCreate:()=>a.is(this.props),parameters:()=>[this.props,this.naming,this.components,this.emits,()=>({tagImg:!0})]},skeleton:de.getConstrItem(this.props,this.naming,[`classText`])};get binds(){return this.tag!==`div`&&this.isTitle()?{...ae.labelledby(this.titleId)}:{}}get classes(){return{[this.naming.getStatusClass(`image`)]:this.isImage(),[this.naming.getStatusClass(`link`)]:this.isLink()}}get tag(){return this.props.tag?.trim()||`article`}get tagHeader(){return this.props.tagHeader?.trim()||`h3`}isImage(){return!f(this.slots?.media)&&a.is(this.props)}isLink(){return this.isTitle()&&(y(this.props.href)||y(this.props.to))}isTitle(){return f(this.slots?.label)||re(this.props.label)}getActionsBinds(){return this.props.isSkeleton?{buttonAttrs:{...this.props.actionsAttrs?.buttonAttrs,isSkeleton:!0},buttonSecondaryAttrs:{...this.props.actionsAttrs?.buttonSecondaryAttrs,isSkeleton:!0}}:{}}},E={tag:`article`,tagHeader:`h3`,align:`start`},D=class extends O{item;constructor(e,g,y,O=T){super(e,g,y),this.item=this.createLogic(O)}renderMedia=()=>{let e=f(this.slots?.media)?[this.slots.media()]:[...this.item.callInstanceArray(`image`,e=>e.render()),...this.item.callInstanceArray(`icon`,e=>e.renderIcon())];return S.hasContent(e)?[p(`div`,u(this.getKeyClass(`media`),{class:this.getMediaSkeletonClasses()}),e)]:[]};renderTitle=()=>{if(!this.item.isTitle())return[];let e=f(this.slots?.label)?[this.slots.label({})]:[this.props.label];return[p(this.item.tagHeader,{...this.getKeyClass(`label`),class:[this.classes?.value.label,this.getSkeletonClasses()],id:this.item.titleId},this.item.isLink()?[p(`a`,u(this.getKeyClass(`link`),this.item.i(`event`).binds),e)]:e)]};renderSlot=(e,g)=>{let y=[g()];return S.hasContent(y)?[p(`div`,this.getKeyClass(e),y)]:[]};getSkeletonClasses(){return this.item.callInstance(`skeleton`,e=>e.classes,{})}getMediaSkeletonClasses(){return this.item.callInstance(`skeleton`,e=>({[e.classesSkeleton.classBackground]:!0}),{})}initClasses(){return{main:this.item.classes,media:this.naming.getSubClass(`media`),body:this.naming.getSubClass(`body`),label:this.naming.getSubClass(`label`),link:this.naming.getSubClass(`link`),description:this.naming.getSubClass(`description`),extra:this.naming.getSubClass(`extra`),actions:this.naming.getSubClass(`actions`)}}initRender(){let e=this.slots?.actions,g=this.slots?.default;return p(this.item.tag,u(this.getAttrs(),this.item.binds,this.getRootBindings()),[...this.renderMedia(),p(`div`,this.getKeyClass(`body`),[...this.renderTitle(),...this.item.callInstanceArray(`description`,e=>e.render()),...g?this.renderSlot(`extra`,g):[],...e?this.renderSlot(`actions`,e):this.item.callInstanceArray(`actions`,e=>e.render())])])}}})))()}var k,A;function j(){return(j=U((()=>{r(),k={align:[`start`,`center`]},A={...E,align:`start`}})))()}var M;function N(){return(N=U((()=>{d(),b(),r(),ct(),ut(),et(),j(),M=te({name:`D1FeatureCard`,inheritAttrs:!1,__name:`D1FeatureCard`,props:l({actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},image:{},imageAttrs:{},description:{},descriptionId:{},to:{},href:{},target:{},value:{},detail:{},index:{},label:{},labelId:{},isSkeleton:{type:Boolean},tag:{},tagHeader:{},horizontal:{type:Boolean},align:{}},A),emits:[`click`,`clickLite`,`clickTo`,`actions`,`actionsLite`,`actionsTo`,`load`],setup(e,{expose:g,emit:y}){let O=e,d=_(()=>({main:{"d1-featureCard":!0,"d1-featureCard--horizontal":O.horizontal,[`d1-featureCard--align--${O.align}`]:ee(k.align,O.align)}})),h=_(()=>({})),b=_(()=>({paddingByIndent:!1,align:O.align===`center`?`center`:`left`})),c=new D(`d1.featureCard`,O,{emits:y,classes:d,styles:h,components:{actions:lt,icon:dt,image:tt},compMod:{actions:b,icon:{size:`4xl`}}}),l=c.render();return g(c.expose()),l}})})))()}var P;function F(){return(F=U((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=U((()=>{st(),j(),I=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`align`,type:`string`,option:[`start`,`center`]},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`horizontal`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`},{name:`tagHeader`,type:`string`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`}],L=[{name:`actions`,description:`Custom action buttons / Пользовательские кнопки действий`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`default`,description:`Extra content below the description / Доп. содержимое под описанием`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`media`,description:`Custom icon or illustration / Своя иконка или иллюстрация`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],R=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],z={component:`FeatureCard`,props:I,slots:L,events:R,defaults:A,wikiDesign:at}})))()}var V;function H(){return(H=U((()=>{rt(),ot(),B(),V=new nt(z.component,z.props,z.defaults,z.wikiDesign,it,ie)})))()}var g=e({FeatureCard:()=>q,FeatureCardLink:()=>J,FeatureCardSlots:()=>Y,FeatureCardTestLayout:()=>X,FeatureCardTestSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>K}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=U((()=>{ne(),F(),H(),C(),c(),{expect:W,within:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/FeatureCard`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},q={render:e=>({components:{D1FeatureCard:P},setup:()=>({args:e}),template:`
      <D1FeatureCard v-bind="args" icon="home" label="Fast delivery" description="We deliver within one day."/>
    `}),play:async({canvasElement:e})=>{await W(e.querySelector(`.d1-featureCard__label`)).toHaveTextContent(`Fast delivery`),await W(e.querySelector(`article`)).toHaveAttribute(`aria-labelledby`)}},J={name:`Ссылка`,render:()=>({components:{D1FeatureCard:P},template:`
        
<div class="wiki-storybook-flex-column">
<D1FeatureCard icon="home" label="Delivery" href="#delivery" :actions-list="[{ label: 'Details', value: 'details' }]"/>
</div>
      
    `}),play:async({canvasElement:e})=>{await W(e.querySelector(`.d1-featureCard__link`)).toHaveAttribute(`href`,`#delivery`),await W(e.querySelector(`.d1-featureCard`)).toHaveClass(`d1-featureCard--link`)}},Y={name:`Слоты`,render:()=>({components:{D1FeatureCard:P},template:`
        
<div class="wiki-storybook-flex-column">
<D1FeatureCard>
  <template #media>★</template>
  <template #label>Own title</template>
  <template #description>Own description</template>
  <template #default>Extra text</template>
</D1FeatureCard>
</div>
      
    `}),play:async({canvasElement:e})=>{await W(e.querySelector(`.d1-featureCard__media`)).toHaveTextContent(`★`),await W(e.querySelector(`.d1-featureCard__label`)).toHaveTextContent(`Own title`),await W(e.querySelector(`.d1-featureCard__extra`)).toHaveTextContent(`Extra text`)}},X={name:`Тест: раскладка, теги и пустые части`,render:()=>({components:{D1FeatureCard:P},template:`
        
<div class="wiki-storybook-flex-column">
<D1FeatureCard horizontal align="center" tag="div" tag-header="h2" label="Title"/>
</div>
      
    `}),play:async({canvasElement:e})=>{let g=e.querySelector(`.d1-featureCard`);await W(g).toHaveClass(`d1-featureCard--horizontal`),await W(g).toHaveClass(`d1-featureCard--align--center`),await W(g).not.toHaveAttribute(`aria-labelledby`),await W(e.querySelector(`h2`)).toHaveTextContent(`Title`),await W(e.querySelector(`.d1-featureCard__media`)).toBeNull()}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1FeatureCard:P,D1Skeleton:w},template:`
        
<div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1FeatureCard label="Title" icon="home" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1FeatureCard label="Title" icon="home"/></div>
</div>
      
    `}),play:async({canvasElement:e})=>{let g=G(e);await W(g.getByTestId(`skeleton`).querySelector(`[class*="skeleton__"]`)).not.toBeNull(),await W(g.getByTestId(`ready`).querySelector(`[class*="skeleton__"]`)).toBeNull()}},Q=[`FeatureCard`,`FeatureCardLink`,`FeatureCardSlots`,`FeatureCardTestLayout`,`FeatureCardTestSkeleton`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FeatureCard },
    setup: () => ({ args }),
    template: \`
      <D1FeatureCard v-bind="args" icon="home" label="Fast delivery" description="We deliver within one day."/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-featureCard__label')).toHaveTextContent('Fast delivery')
    await expect(canvasElement.querySelector('article')).toHaveAttribute('aria-labelledby')
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Ссылка',
  render: () => ({
    components: { D1FeatureCard },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1FeatureCard icon="home" label="Delivery" href="#delivery" :actions-list="[{ label: 'Details', value: 'details' }]"/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-featureCard__link')).toHaveAttribute('href', '#delivery')
    await expect(canvasElement.querySelector('.d1-featureCard')).toHaveClass('d1-featureCard--link')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1FeatureCard },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1FeatureCard>
  <template #media>★</template>
  <template #label>Own title</template>
  <template #description>Own description</template>
  <template #default>Extra text</template>
</D1FeatureCard>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-featureCard__media')).toHaveTextContent('★')
    await expect(canvasElement.querySelector('.d1-featureCard__label')).toHaveTextContent('Own title')
    await expect(canvasElement.querySelector('.d1-featureCard__extra')).toHaveTextContent('Extra text')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: раскладка, теги и пустые части',
  render: () => ({
    components: { D1FeatureCard },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1FeatureCard horizontal align="center" tag="div" tag-header="h2" label="Title"/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('.d1-featureCard')
    await expect(card).toHaveClass('d1-featureCard--horizontal')
    await expect(card).toHaveClass('d1-featureCard--align--center')
    await expect(card).not.toHaveAttribute('aria-labelledby')
    await expect(canvasElement.querySelector('h2')).toHaveTextContent('Title')
    await expect(canvasElement.querySelector('.d1-featureCard__media')).toBeNull()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1FeatureCard, D1Skeleton },
    template: \`
        
<div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1FeatureCard label="Title" icon="home" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1FeatureCard label="Title" icon="home"/></div>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,Y as i,q as n,V as o,J as r,H as s,g as t};