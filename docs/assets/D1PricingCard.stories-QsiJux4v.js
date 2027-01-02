import{n as U,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as m,Gt as r,O,V as ee,Vn as f,Yn as g,b,bi as c,dr as l,fr as u,i as te,jn as ne,mt as re,or as d,rr as ie,yi as ae,yn as oe}from"./iframe-DcaNqZNv.js";import{n as se}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as ce,t as le}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as ue,t as de}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{a,i}from"./actions-CuaJhJ1b.js";import{n,t as et}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{n as tt,t}from"./LabelInclude-DVJTFCyu-xZj2OvAP.js";import{o,s as nt}from"./icon-B8WgTzK5.js";import{n as rt,t as it}from"./DescriptionInclude-Blo8ql52-CEJC6WAP.js";import{n as at,t as ot}from"./SlotStaticInclude-WjMXWcpu-D-j-G99U.js";import{a as _,i as st}from"./badge-DizkW6f-.js";import{d as ct,f as lt,l as ut,n as dt,o as en,t as tn}from"./wiki-_4Is9OVk.js";import{n as nn,t as rn}from"./Actions-DjYgcVtT.js";import{n as an,t as on}from"./Icon-nMBRmcMw.js";import{n as sn,t as v}from"./Badge-9gfSsnuI.js";import{n as y,t as s}from"./D1Skeleton-D8JGZ40E.js";import{a as x,o as S}from"./D1Price-CB3fzyVV.js";import{n as C,t as cn}from"./Price-Bj4sbBeT.js";var w,T,E,D;function p(){return(p=U((()=>{b(),le(),it(),tt(),de(),a(),st(),nt(),x(),n(),f(),at(),w=class{props;constructor(e){this.props=e}getList(){let e=this.props.features;return ne(e)?e.map(e=>m(e)?{label:e}:e).filter(e=>r(e?.label)).map((e,h)=>({label:e.label,included:e.included!==!1,index:h})):[]}},T=class extends te{constructorItems={actions:{item:i,canCreate:()=>i.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>this.getActionsBinds(),void 0,this.emits]},badge:{item:_,canCreate:()=>_.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>this.getSkeletonBinds()]},description:rt.getConstrItem(this.props,this.naming,this.slots,()=>this.callInstance(`skeleton`,e=>e)),features:{item:w,parameters:()=>[this.props]},iconExcluded:{item:o,parameters:()=>[()=>({icon:this.props.iconExcluded}),this.naming,this.components]},iconIncluded:{item:o,parameters:()=>[()=>({icon:this.props.iconIncluded}),this.naming,this.components]},label:{item:t,canCreate:()=>t.is(this.props,this.getLabelSlots()),parameters:()=>[this.props,this.naming,void 0,this.slots,void 0,void 0,!0,()=>this.callInstance(`skeleton`,e=>e),()=>this.getHeadingTag()]},price:{item:S,canCreate:()=>S.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>this.getPriceBinds()]},skeleton:et.getConstrItem(this.props,this.naming,[`classText`]),text:ue.getConstrItem(this.props)};get binds(){let e=this.tag===`div`?void 0:this.callInstance(`label`,e=>e.is?e.id:void 0);return{...ce.labelledby(e)}}get tag(){return this.props.tag?.trim()||`article`}getActionsBinds(){return this.props.isSkeleton?{buttonAttrs:{...this.props.actionsAttrs?.buttonAttrs,isSkeleton:!0},buttonSecondaryAttrs:{...this.props.actionsAttrs?.buttonSecondaryAttrs,isSkeleton:!0}}:{}}getHeadingTag(){return this.props.tagHeader?.trim()||`h3`}getLabelSlots(){return re(this.slots?.label)?{label:this.slots.label}:void 0}getPriceBinds(){return{...oe(this.props.period)?{suffix:String(this.props.period)}:{},...this.getSkeletonBinds()}}getSkeletonBinds(){return this.props.isSkeleton?{isSkeleton:!0}:{}}},E={iconIncluded:`check`,iconExcluded:`close`,tag:`article`,tagHeader:`h3`,align:`start`},D=class extends O{item;constructor(e,h,m,r=T){super(e,h,m),this.item=this.createLogic(r)}renderFeatures=()=>{let e=this.item.i(`features`).getList();return e.length===0?[]:[d(`ul`,{...this.getKeyClass(`features`),role:`list`},e.map(e=>d(`li`,{key:e.index,class:[this.classes?.value.item,{[this.naming.getSubClass(`item--excluded`)]:!e.included}]},[...this.item.i(e.included?`iconIncluded`:`iconExcluded`).renderIcon(),...e.included?[]:[d(`span`,{class:this.classes?.value.status},`${this.item.i(`text`).notIncluded}: `)],d(`span`,{class:[this.classes?.value.text,this.getSkeletonClasses()]},this.slots?.feature?[this.slots.feature(e)]:e.label)])))]};renderPrice=()=>{let e=this.slots?.price;return e?this.renderSlot(`price`,e):this.item.callInstanceArray(`price`,e=>e.render())};renderSlot=(e,h)=>{let m=[h()];return ot.hasContent(m)?[d(`div`,this.getKeyClass(e),m)]:[]};getSkeletonClasses(){return this.item.callInstance(`skeleton`,e=>e.classes,{})}initClasses(){return{main:{},header:this.naming.getSubClass(`header`),label:this.naming.getSubClass(`label`),description:this.naming.getSubClass(`description`),price:this.naming.getSubClass(`price`),features:this.naming.getSubClass(`features`),item:this.naming.getSubClass(`item`),text:this.naming.getSubClass(`text`),status:this.naming.getSubClass(`status`),extra:this.naming.getSubClass(`extra`),actions:this.naming.getSubClass(`actions`)}}initRender(){let e=this.slots?.actions,h=this.slots?.default,m=[...this.item.callInstanceArray(`label`,e=>e.render()),...this.item.callInstanceArray(`badge`,e=>e.render())];return d(this.item.tag,u(this.getAttrs(),this.item.binds,this.getRootBindings()),[...m.length?[d(`div`,this.getKeyClass(`header`),m)]:[],...this.item.callInstanceArray(`description`,e=>e.render()),...this.renderPrice(),...this.renderFeatures(),...h?this.renderSlot(`extra`,h):[],...e?this.renderSlot(`actions`,e):this.item.callInstanceArray(`actions`,e=>e.render())])}}})))()}var k,A;function j(){return(j=U((()=>{p(),k={align:[`start`,`center`]},A={...E,align:`start`}})))()}var M;function N(){return(N=U((()=>{f(),b(),p(),nn(),sn(),an(),C(),j(),M=ie({name:`D1PricingCard`,inheritAttrs:!1,__name:`D1PricingCard`,props:l({actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},badge:{},badgeDot:{type:Boolean},badgeAttrs:{},price:{},priceOld:{},currency:{},priceAttrs:{},description:{},descriptionId:{},label:{},labelId:{},isSkeleton:{type:Boolean},textNotIncluded:{type:[String,Function]},features:{},period:{},iconIncluded:{},iconExcluded:{},tag:{},tagHeader:{},featured:{type:Boolean},align:{}},A),emits:[`actions`,`actionsLite`,`actionsTo`],setup(e,{expose:h,emit:m}){let r=e,O=g(()=>({main:{"d1-pricingCard":!0,"d1-pricingCard--featured":r.featured,[`d1-pricingCard--align--${r.align}`]:ee(k.align,r.align)}})),f=g(()=>({})),b=g(()=>({paddingByIndent:!1,align:`block`})),c=g(()=>({overlap:`static`})),l=new D(`d1.pricingCard`,r,{emits:m,classes:O,styles:f,components:{actions:rn,badge:v,icon:on,price:cn},compMod:{actions:b,badge:c,icon:{size:`xs`}}}),u=l.render();return h(l.expose()),u}})})))()}var P;function F(){return(F=U((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=U((()=>{tn(),j(),I=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`align`,type:`string`,option:[`start`,`center`]},{name:`badge`,type:`string | number | ConstrBind<BadgeProps>`},{name:`badgeAttrs`,type:`ConstrBind<BadgeProps>`},{name:`badgeDot`,type:`boolean`},{name:`currency`,type:`string`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`featured`,type:`boolean`},{name:`features`,type:`PricingCardFeatureValue[]`},{name:`iconExcluded`,type:`IconValue<IconProps>`},{name:`iconIncluded`,type:`IconValue<IconProps>`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`period`,type:`NumberOrString`},{name:`price`,type:`NumberOrString`},{name:`priceAttrs`,type:`ConstrBind<PriceProps>`},{name:`priceOld`,type:`NumberOrString`},{name:`tag`,type:`string`},{name:`tagHeader`,type:`string`},{name:`textNotIncluded`,type:`TextValue`}],L=[{name:`actions`,description:`Custom action buttons / Пользовательские кнопки действий`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`default`,description:`Extra content below the features / Доп. содержимое под возможностями`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`feature`,description:`Text of one feature / Текст одной возможности`,properties:[{name:`props`,type:`(PricingCardFeatureItem) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`price`,description:`Replaces the price / Заменяет цену`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],R=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]}],z={component:`PricingCard`,props:I,slots:L,events:R,defaults:A,wikiDesign:dt}})))()}var V;function H(){return(H=U((()=>{lt(),en(),B(),V=new ct(z.component,z.props,z.defaults,z.wikiDesign,ut,se)})))()}var h=e({PricingCard:()=>q,PricingCardFeatures:()=>J,PricingCardSlots:()=>Y,PricingCardTestSkeleton:()=>Z,PricingCardTestStates:()=>X,__namedExportsOrder:()=>Q,default:()=>K}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=U((()=>{ae(),F(),H(),y(),c(),{expect:W,within:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/PricingCard`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},q={render:e=>({components:{D1PricingCard:P},setup:()=>({args:e}),template:`
      <D1PricingCard v-bind="args" label="Pro" badge="Popular" :price="12" currency="USD" period="/ month" :features="['10 projects', { label: 'Support', included: false }]" :actions-list="[{ label: 'Choose', value: 'pro' }]"/>
    `}),play:async({canvasElement:e})=>{await W(e.querySelector(`.d1-pricingCard__label`)).toHaveTextContent(`Pro`),await W(e.querySelectorAll(`.d1-pricingCard__item`).length).toBe(2),await W(e.querySelector(`.d1-pricingCard__actions`)).toHaveTextContent(`Choose`)}},J={name:`Возможности`,render:()=>({components:{D1PricingCard:P},template:`
        
<div class="wiki-storybook-flex-column">
<D1PricingCard label="Start" :features="['1 project', { label: 'Support', included: false }]"/>
</div>
      
    `}),play:async({canvasElement:e})=>{let h=e.querySelectorAll(`.d1-pricingCard__item`);await W(h[0]).not.toHaveClass(`d1-pricingCard__item--excluded`),await W(h[1]).toHaveClass(`d1-pricingCard__item--excluded`),await W(h[1].querySelector(`.d1-pricingCard__status`)).toHaveTextContent(`Not included:`)}},Y={name:`Слоты`,render:()=>({components:{D1PricingCard:P},template:`
        
<div class="wiki-storybook-flex-column">
<D1PricingCard label="Business" :features="['Everything']">
  <template #price>On request</template>
  <template #feature="{ label }">{{ label }} and more</template>
  <template #default>Billed yearly</template>
</D1PricingCard>
</div>
      
    `}),play:async({canvasElement:e})=>{await W(e.querySelector(`.d1-pricingCard__price`)).toHaveTextContent(`On request`),await W(e.querySelector(`.d1-pricingCard__text`)).toHaveTextContent(`Everything and more`),await W(e.querySelector(`.d1-pricingCard__extra`)).toHaveTextContent(`Billed yearly`)}},X={name:`Тест: выделение, выравнивание и свои тексты`,render:()=>({components:{D1PricingCard:P},template:`
        
<div class="wiki-storybook-flex-column">
<D1PricingCard featured align="center" tag-header="h2" label="Pro" text-not-included="No" icon-included="home" icon-excluded="close" :features="[{ label: 'Support', included: false }]"/>
</div>
      
    `}),play:async({canvasElement:e})=>{let h=e.querySelector(`.d1-pricingCard`);await W(h).toHaveClass(`d1-pricingCard--featured`),await W(h).toHaveClass(`d1-pricingCard--align--center`),await W(e.querySelector(`h2`)).toHaveTextContent(`Pro`),await W(e.querySelector(`.d1-pricingCard__status`)).toHaveTextContent(`No:`),await W(e.querySelector(`.d1-pricingCard__price`)).toBeNull()}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1PricingCard:P,D1Skeleton:s},template:`
        
<div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1PricingCard label="Pro" :price="12" currency="USD" :features="['One']" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1PricingCard label="Pro" :price="12" currency="USD" :features="['One']"/></div>
</div>
      
    `}),play:async({canvasElement:e})=>{let h=G(e);await W(h.getByTestId(`skeleton`).querySelector(`[class*="skeleton__"]`)).not.toBeNull(),await W(h.getByTestId(`ready`).querySelector(`[class*="skeleton__"]`)).toBeNull()}},Q=[`PricingCard`,`PricingCardFeatures`,`PricingCardSlots`,`PricingCardTestStates`,`PricingCardTestSkeleton`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1PricingCard },
    setup: () => ({ args }),
    template: \`
      <D1PricingCard v-bind="args" label="Pro" badge="Popular" :price="12" currency="USD" period="/ month" :features="['10 projects', { label: 'Support', included: false }]" :actions-list="[{ label: 'Choose', value: 'pro' }]"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-pricingCard__label')).toHaveTextContent('Pro')
    await expect(canvasElement.querySelectorAll('.d1-pricingCard__item').length).toBe(2)
    await expect(canvasElement.querySelector('.d1-pricingCard__actions')).toHaveTextContent('Choose')
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Возможности',
  render: () => ({
    components: { D1PricingCard },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1PricingCard label="Start" :features="['1 project', { label: 'Support', included: false }]"/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-pricingCard__item')
    await expect(items[0]).not.toHaveClass('d1-pricingCard__item--excluded')
    await expect(items[1]).toHaveClass('d1-pricingCard__item--excluded')
    await expect(items[1].querySelector('.d1-pricingCard__status')).toHaveTextContent('Not included:')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1PricingCard },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1PricingCard label="Business" :features="['Everything']">
  <template #price>On request</template>
  <template #feature="{ label }">{{ label }} and more</template>
  <template #default>Billed yearly</template>
</D1PricingCard>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-pricingCard__price')).toHaveTextContent('On request')
    await expect(canvasElement.querySelector('.d1-pricingCard__text')).toHaveTextContent('Everything and more')
    await expect(canvasElement.querySelector('.d1-pricingCard__extra')).toHaveTextContent('Billed yearly')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: выделение, выравнивание и свои тексты',
  render: () => ({
    components: { D1PricingCard },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1PricingCard featured align="center" tag-header="h2" label="Pro" text-not-included="No" icon-included="home" icon-excluded="close" :features="[{ label: 'Support', included: false }]"/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('.d1-pricingCard')
    await expect(card).toHaveClass('d1-pricingCard--featured')
    await expect(card).toHaveClass('d1-pricingCard--align--center')
    await expect(canvasElement.querySelector('h2')).toHaveTextContent('Pro')
    await expect(canvasElement.querySelector('.d1-pricingCard__status')).toHaveTextContent('No:')
    await expect(canvasElement.querySelector('.d1-pricingCard__price')).toBeNull()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1PricingCard, D1Skeleton },
    template: \`
        
<div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1PricingCard label="Pro" :price="12" currency="USD" :features="['One']" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1PricingCard label="Pro" :price="12" currency="USD" :features="['One']"/></div>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,Y as i,q as n,V as o,J as r,H as s,h as t};