import{n as U,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as _,Gt as r,O,Vn as y,Yn as o,Yt as x,b,bi as c,dr as u,fr as d,i as ee,or as f,rr as te,yi as ne,yn as p}from"./iframe-DcaNqZNv.js";import{n as re}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as ie,t as ae}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as oe,t as m}from"./EventClickInclude-CZDKsV-9-6zwTODOM.js";import{a as se,i}from"./actions-CuaJhJ1b.js";import{n as ce,t as le}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{n as ue,t as de}from"./DescriptionInclude-Blo8ql52-CEJC6WAP.js";import{n as et,t as g}from"./SlotStaticInclude-WjMXWcpu-D-j-G99U.js";import{n,t as v}from"./SchemaStaticInclude-D-PV5YoS-LCA4cqMD.js";import{d as tt,f as nt,l as rt,n as it,o as at,t as ot}from"./wiki-_4Is9OVk.js";import{n as st,t as ct}from"./Actions-DjYgcVtT.js";import{a,n as lt,o as ut,t as dt}from"./D1ArticleMeta-CaQJipIV.js";import{c as en,l,s}from"./D1CardMedia-C7f1LaQU.js";import{n as tn,t as S}from"./CardMedia-By-yltkp.js";import{n as nn,t as rn}from"./D1Skeleton-D8JGZ40E.js";var C,w,T,E;function D(){return(D=U((()=>{y(),b(),n(),ae(),de(),oe(),se(),ut(),en(),ce(),et(),C=class{props;getHref;getDateTime;constructor(e,t,_){this.props=e,this.getHref=t,this.getDateTime=_}get binds(){return this.is()?v.scope(`Article`):{}}get titleBinds(){return this.is()?v.property(`headline`):{}}is(){return!(!this.props.schema||this.props.isSkeleton)}render(){return this.is()?[f(`div`,{key:`schema`,hidden:!0},[...v.renderMeta(`datePublished`,this.getDateTime()),...v.renderLink(`url`,this.getHref()),...v.renderLink(`image`,_(this.props.image)?this.props.image:void 0),...this.renderAuthor()])]:[]}renderAuthor(){return this.props.author?[f(`div`,{key:`author`,...v.item(`author`,`Person`)},v.renderMeta(`name`,this.props.author))]:[]}},w=class extends ee{titleId=x();constructorItems={actions:{item:i,canCreate:()=>i.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>this.getSkeletonActionsBinds(),void 0,this.emits]},description:ue.getConstrItem(this.props,this.naming,this.slots,()=>this.callInstance(`skeleton`,e=>e)),event:{item:m,parameters:()=>[this.props,void 0,this.emits]},media:{item:s,parameters:()=>[()=>this.getMediaProps(),this.naming,this.components,()=>this.getSkeletonBinds(),this.emits]},meta:{item:a,canCreate:()=>a.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>this.getSkeletonBinds()]},schema:{item:C,parameters:()=>[this.props,()=>this.i(`event`).binds.href,()=>this.getDateTime()]},skeleton:le.getConstrItem(this.props,this.naming,[`classText`])};get binds(){return{...this.i(`schema`).binds,...p(this.props.label)||this.slots?.title?ie.labelledby(this.titleId):{}}}get classes(){return{[this.naming.getStatusClass(`link`)]:this.isLink()}}get slotData(){return{label:this.props.label,rubric:this.props.rubric,author:this.props.author,date:this.props.date}}isLink(){return r(this.props.href)||r(this.props.to)}isMedia(){return s.is(this.props)||!!(this.slots?.media||this.slots?.badges||this.slots?.mediaActions)}getDateTime(){let e=this.props.date;if(typeof e==`string`)return e||void 0;let t=e==null?void 0:new Date(e);return t&&!Number.isNaN(t.getTime())?t.toISOString():void 0}getMediaProps(){let e=this.props.label,t=p(e)?{alt:String(e)}:{};return{...this.props,imageAttrs:l.getAttrs(t,this.props.image,this.props.imageAttrs),carouselAttrs:l.getCarouselAttrs(t,this.props.carouselAttrs)}}getSkeletonActionsBinds(){return this.props.isSkeleton?{buttonAttrs:{...this.props.actionsAttrs?.buttonAttrs,isSkeleton:!0},buttonSecondaryAttrs:{...this.props.actionsAttrs?.buttonSecondaryAttrs,isSkeleton:!0}}:{}}getSkeletonBinds(){return this.props.isSkeleton?{isSkeleton:!0}:{}}},T={tag:`article`,titleTag:`h3`},E=class extends O{item;constructor(e,t,_,r=w){super(e,t,_),this.item=this.createLogic(r)}renderMedia=()=>this.item.isMedia()?this.renderPart(`media`,()=>this.item.i(`media`).render({...this.slots?.media?{default:this.slots.media}:{},...this.slots?.badges?{badges:this.slots.badges}:{},...this.slots?.mediaActions?{actions:this.slots.mediaActions}:{}},void 0,()=>!0)):[];renderTitle=()=>{let e=this.slots?.title,t=e?[e(this.item.slotData)]:p(this.props.label)?[this.props.label]:[];return g.hasContent(t)?[f(this.props.titleTag??`h3`,{...this.getKeyClass(`title`),class:[this.classes?.value.title,this.getSkeletonClasses()],id:this.item.titleId,...this.item.i(`schema`).titleBinds},this.item.isLink()?[f(`a`,d(this.getKeyClass(`link`),this.item.i(`event`).binds),t)]:t)]:[]};renderPart=(e,t,_)=>{let r=t();return g.hasContent(r)?[f(`div`,d(this.getKeyClass(e),{class:_}),r)]:[]};getSkeletonClasses(){return this.item.callInstance(`skeleton`,e=>e.classes,{})}initClasses(){return{main:this.item.classes,media:this.naming.getSubClass(`media`),body:this.naming.getSubClass(`body`),rubric:this.naming.getSubClass(`rubric`),title:this.naming.getSubClass(`title`),link:this.naming.getSubClass(`link`),description:this.naming.getSubClass(`description`),articleMeta:this.naming.getSubClass(`articleMeta`),actions:this.naming.getSubClass(`actions`),footer:this.naming.getSubClass(`footer`)}}initRender(){let{rubric:e,meta:t,actions:_,footer:r}=this.slots??{},O=this.item.slotData,y=[...this.renderPart(`rubric`,()=>e?[e(O)]:this.props.rubric?[this.props.rubric]:[],this.getSkeletonClasses()),...this.renderTitle(),...this.item.callInstanceArray(`description`,e=>e.render()),...t?this.renderPart(`articleMeta`,()=>[t(O)]):this.item.callInstanceArray(`meta`,e=>e.render())];return this.initSlot(`default`,y,O),y.push(..._?this.renderPart(`actions`,()=>[_(O)]):this.item.callInstanceArray(`actions`,e=>e.render()),...r?this.renderPart(`footer`,()=>[r(O)]):[]),f(this.props.tag??`article`,d(this.getAttrs(),this.item.binds,this.getRootBindings()),[...this.renderMedia(),...this.item.i(`schema`).render(),f(`div`,this.getKeyClass(`body`),y)])}}})))()}var h;function k(){return(k=U((()=>{lt(),h=dt})))()}var A;function j(){return(j=U((()=>{D(),A={...T}})))()}var M;function N(){return(N=U((()=>{y(),D(),st(),k(),tn(),j(),M=te({name:`D1ArticleCard`,inheritAttrs:!1,__name:`D1ArticleCard`,props:u({actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},author:{},date:{},readingTime:{},views:{},articleMetaAttrs:{},image:{},imageAttrs:{},carouselAttrs:{},autoplayOnHover:{type:[Boolean,Number]},badges:{},badgesDirection:{},mediaActionsList:{},actionsInert:{type:Boolean},cardMediaAttrs:{},schema:{type:Boolean},description:{},descriptionId:{},to:{},href:{},target:{},value:{},detail:{},index:{},label:{},labelId:{},isSkeleton:{type:Boolean},rubric:{},tag:{},titleTag:{},horizontal:{type:Boolean},featured:{type:Boolean},stretched:{type:Boolean}},A),emits:[`click`,`clickLite`,`clickTo`,`actions`,`actionsLite`,`actionsTo`,`mediaActions`,`mediaActionsLite`,`mediaActionsTo`],setup(e,{expose:t,emit:_}){let r=e,O=o(()=>({main:{"d1-articleCard":!0,"d1-articleCard--horizontal":r.horizontal,"d1-articleCard--featured":r.featured,"d1-articleCard--stretched":r.stretched}})),y=o(()=>({})),x=o(()=>({paddingByIndent:!1,align:`right`})),b=o(()=>({inheritRounded:!0})),c=new E(`d1.articleCard`,r,{emits:_,classes:O,styles:y,components:{actions:ct,articleMeta:h,cardMedia:S},compMod:{actions:x,cardMedia:b}}),u=c.render();return t(c.expose()),u}})})))()}var P;function F(){return(F=U((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=U((()=>{ot(),j(),I=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsInert`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`articleMetaAttrs`,type:`ConstrBind<ArticleMetaProps>`},{name:`author`,type:`string`},{name:`autoplayOnHover`,type:`number | boolean`},{name:`badges`,type:`CardMediaBadge<BadgeProps>[]`},{name:`badgesDirection`,type:`string`,option:[`vertical`,`horizontal`]},{name:`cardMediaAttrs`,type:`ConstrBind<CardMediaProps>`},{name:`carouselAttrs`,type:`ConstrBind<CarouselProps>`},{name:`date`,type:`NumberOrStringOrDate`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`featured`,type:`boolean`},{name:`horizontal`,type:`boolean`},{name:`href`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`mediaActionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`readingTime`,type:`NumberOrString`},{name:`rubric`,type:`string`},{name:`schema`,type:`boolean`},{name:`stretched`,type:`boolean`},{name:`tag`,type:`string`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`titleTag`,type:`string`},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`},{name:`views`,type:`NumberOrString`}],L=[{name:`actions`,description:`Replaces the footer buttons / Заменяет кнопки в подвале`,properties:[{name:`props`,type:`(ArticleCardSlotData) | undefined`}]},{name:`badges`,description:`Replaces the badges / Заменяет бейджи`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`default`,description:`Additional content of the body / Дополнительное содержимое тела карточки`,properties:[{name:`props`,type:`(ArticleCardSlotData) | undefined`}]},{name:`description`,description:`Additional description content / Дополнительное содержимое описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`footer`,description:`Content after the buttons / Содержимое после кнопок`,properties:[{name:`props`,type:`(ArticleCardSlotData) | undefined`}]},{name:`media`,description:`Replaces the image or carousel / Заменяет изображение или карусель`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`mediaActions`,description:`Replaces the buttons over the media / Заменяет кнопки поверх медиа`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`meta`,description:`Replaces the author, date and counters / Заменяет автора, дату и счётчики`,properties:[{name:`props`,type:`(ArticleCardSlotData) | undefined`}]},{name:`rubric`,description:`Replaces the category / Заменяет рубрику`,properties:[{name:`props`,type:`(ArticleCardSlotData) | undefined`}]},{name:`title`,description:`Replaces the title text / Заменяет текст заголовка`,properties:[{name:`props`,type:`(ArticleCardSlotData) | undefined`}]}],R=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`mediaActions`,description:`Click on a button over the media / Клик по кнопке поверх медиа`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`mediaActionsLite`,description:`Click without the event / Клик без события`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`mediaActionsTo`,description:`Route navigation / Переход по маршруту`,properties:[{name:`value`,type:`EventClickValue`}]}],z={component:`ArticleCard`,props:I,slots:L,events:R,defaults:A,wikiDesign:it}})))()}var V;function H(){return(H=U((()=>{nt(),at(),B(),V=new tt(z.component,z.props,z.defaults,z.wikiDesign,rt,re)})))()}var t=e({ArticleCard:()=>q,ArticleCardLayout:()=>Y,ArticleCardSlots:()=>J,ArticleCardTestEmpty:()=>X,ArticleCardTestSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>K}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=U((()=>{ne(),F(),H(),nn(),c(),{expect:W,within:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/ArticleCard`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},q={render:e=>({components:{D1ArticleCard:P},setup:()=>({args:e}),template:`
      <D1ArticleCard v-bind="args" rubric="World" label="City opens a new bridge" href="#bridge" description="The crossing shortens the way to the centre by twenty minutes." author="Anna Lee" date="2026-12-31" :reading-time="5" :views="1200"/>
    `}),play:async({canvasElement:e})=>{await W(e.querySelector(`.d1-articleCard__title a`)).toHaveAttribute(`href`,`#bridge`),await W(e.querySelector(`.d1-articleCard__rubric`)).toHaveTextContent(`World`)}},J={name:`Слоты`,render:()=>({components:{D1ArticleCard:P},template:`
        
<div class="wiki-storybook-flex-column">
<D1ArticleCard label="Title">
  <template #rubric>Own category</template>
  <template #footer>Updated an hour ago</template>
</D1ArticleCard>
</div>
      
    `}),play:async({canvasElement:e})=>{await W(e.querySelector(`.d1-articleCard__rubric`)).toHaveTextContent(`Own category`),await W(e.querySelector(`.d1-articleCard__footer`)).toHaveTextContent(`Updated an hour ago`)}},Y={name:`Раскладки`,render:()=>({components:{D1ArticleCard:P},template:`
        
<div class="wiki-storybook-flex-column">
<D1ArticleCard horizontal stretched label="Horizontal card" href="#one"/>
<D1ArticleCard featured label="Featured card"/>
</div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-articleCard`);await W(t[0]).toHaveClass(`d1-articleCard--horizontal`),await W(t[0]).toHaveClass(`d1-articleCard--stretched`),await W(t[1]).toHaveClass(`d1-articleCard--featured`)}},X={name:`Тест: пустые части и микроразметка`,render:()=>({components:{D1ArticleCard:P},template:`
        
<div class="wiki-storybook-flex-column">
<D1ArticleCard data-testid="empty" label="Only a title"/>
<D1ArticleCard data-testid="schema" label="Marked up" date="2026-12-31" schema/>
</div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await W(t.getByTestId(`empty`).querySelector(`.d1-articleCard__rubric`)).toBeNull(),await W(t.getByTestId(`empty`).querySelector(`[itemprop]`)).toBeNull(),await W(t.getByTestId(`schema`)).toHaveAttribute(`itemtype`,`https://schema.org/Article`)}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1ArticleCard:P,D1Skeleton:rn},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1ArticleCard label="Title" rubric="World" date="2026-12-31" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1ArticleCard label="Title" rubric="World" date="2026-12-31"/></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await W(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton__"]`)).not.toBeNull(),await W(t.getByTestId(`ready`).querySelector(`[class*="skeleton__"]`)).toBeNull()}},Q=[`ArticleCard`,`ArticleCardSlots`,`ArticleCardLayout`,`ArticleCardTestEmpty`,`ArticleCardTestSkeleton`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ArticleCard },
    setup: () => ({ args }),
    template: \`
      <D1ArticleCard v-bind="args" rubric="World" label="City opens a new bridge" href="#bridge" description="The crossing shortens the way to the centre by twenty minutes." author="Anna Lee" date="2026-12-31" :reading-time="5" :views="1200"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-articleCard__title a')).toHaveAttribute('href', '#bridge')
    await expect(canvasElement.querySelector('.d1-articleCard__rubric')).toHaveTextContent('World')
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1ArticleCard },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1ArticleCard label="Title">
  <template #rubric>Own category</template>
  <template #footer>Updated an hour ago</template>
</D1ArticleCard>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-articleCard__rubric')).toHaveTextContent('Own category')
    await expect(canvasElement.querySelector('.d1-articleCard__footer')).toHaveTextContent('Updated an hour ago')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Раскладки',
  render: () => ({
    components: { D1ArticleCard },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1ArticleCard horizontal stretched label="Horizontal card" href="#one"/>
<D1ArticleCard featured label="Featured card"/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const cards = canvasElement.querySelectorAll('.d1-articleCard')
    await expect(cards[0]).toHaveClass('d1-articleCard--horizontal')
    await expect(cards[0]).toHaveClass('d1-articleCard--stretched')
    await expect(cards[1]).toHaveClass('d1-articleCard--featured')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: пустые части и микроразметка',
  render: () => ({
    components: { D1ArticleCard },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1ArticleCard data-testid="empty" label="Only a title"/>
<D1ArticleCard data-testid="schema" label="Marked up" date="2026-12-31" schema/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('empty').querySelector('.d1-articleCard__rubric')).toBeNull()
    await expect(canvas.getByTestId('empty').querySelector('[itemprop]')).toBeNull()
    await expect(canvas.getByTestId('schema')).toHaveAttribute('itemtype', 'https://schema.org/Article')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1ArticleCard, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1ArticleCard label="Title" rubric="World" date="2026-12-31" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1ArticleCard label="Title" rubric="World" date="2026-12-31"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton__"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton__"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,t as i,Y as n,V as o,J as r,H as s,q as t};