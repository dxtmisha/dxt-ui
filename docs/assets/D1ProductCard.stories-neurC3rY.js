import{n as U,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{An as n,At as r,Gt as h,O,Pr as y,Vn as S,Yn as x,Yt as v,b,dr as ee,fr as d,i as te,or as f,rr,tt as p,vi as re,yi as ie,yn as m,zt as ae}from"./iframe-iCmjGDZ9.js";import{t as oe}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as se,t as ce}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as le,t as ue}from"./EventClickInclude-CZDKsV-9-DaRn3ij0.js";import{n as de,t as et}from"./TextInclude-BohJ98qL-BY9XCQfV.js";import{a as tt,i}from"./actions-BqWbsQoU.js";import{n as nt,t as rt}from"./SkeletonInclude-Dwxu1AHn-D-M0vedI.js";import{n as it,t as at}from"./DescriptionInclude-Blo8ql52-Deekklix.js";import{n as ot,t as g}from"./SlotStaticInclude-WjMXWcpu-DNFxBpVa.js";import{n as st,t as _}from"./SchemaStaticInclude-D-PV5YoS-DZPbYfAQ.js";import{a as ct,d as lt,f as ut,l,n as dt,o,s as en,t as tn}from"./wiki-DYkaeY2K.js";import{n as nn,t as rn}from"./Actions-Cze7kUzO.js";import{n as an,t as on}from"./D1Skeleton-Th4b0LdO.js";import{a,c,n as sn,o as cn,s,t as ln}from"./D1CardMedia-b3t4tB4p.js";import{a as un,o as dn}from"./D1Price-LNse8_p4.js";import{n as er,t as tr}from"./Price-B1Arjvhy.js";import{a as nr,o as ne}from"./D1Rating-Bcp0RFWu.js";import{n as ir,t as ar}from"./Rating-C7icFJiQ.js";var C,w,T,E;function D(){return(D=U((()=>{S(),b(),ae(),st(),ce(),at(),le(),et(),tt(),cn(),un(),nr(),nt(),ot(),C=class{props;getHref;constructor(e,t){this.props=e,this.getHref=t}get binds(){return this.is()?_.scope(`Product`):{}}get titleBinds(){return this.is()?_.property(`name`):{}}is(){return!(!this.props.schema||this.props.isSkeleton)}render(){return this.is()?[f(`div`,{key:`schema`,hidden:!0},[...this.renderTag(`meta`,_.meta(`description`,this.getDescription())),...this.renderTag(`link`,_.link(`image`,this.getImage())),...this.renderTag(`link`,_.link(`url`,this.getHref())),...this.renderBrand(),...this.renderOffer(),...this.renderRating()])]:[]}getDescription(){let e=this.props.description;return r(e)?e:void 0}getImage(){let e=this.props.carouselAttrs?.list,t=Array.isArray(e)?e[0]:void 0,n=this.props.image??(p(t)&&`image`in t?t.image:void 0),h=p(n)&&`value`in n?n.value:n;return r(h)?h:void 0}renderBrand(){return this.props.brandHide||!h(this.props.brand)?[]:this.renderItem(`brand`,`Brand`,[...this.renderTag(`meta`,_.meta(`name`,this.props.brand))])}renderItem(e,t,n){return[f(`div`,{key:e,..._.property(e),..._.scope(t)},n)]}renderOffer(){let e=n(this.props.price??this.props.priceAttrs?.value),t=this.props.currency??this.props.priceAttrs?.currency;return e===void 0||!h(t)?[]:this.renderItem(`offers`,`Offer`,[...this.renderTag(`meta`,_.meta(`price`,e)),...this.renderTag(`meta`,_.meta(`priceCurrency`,t)),...this.renderTag(`link`,_.link(`availability`,_.url(this.props.unavailable?`OutOfStock`:`InStock`)))])}renderRating(){let e=n(this.props.rating??this.props.ratingAttrs?.value),t=n(this.props.ratingCount??this.props.ratingAttrs?.count),r=this.props.ratingAttrs?.max??5;return this.props.ratingHide||e===void 0||!t?[]:this.renderItem(`aggregateRating`,`AggregateRating`,[...this.renderTag(`meta`,_.meta(`ratingValue`,Math.min(r,Math.max(0,e)))),...this.renderTag(`meta`,_.meta(`ratingCount`,t)),...this.renderTag(`meta`,_.meta(`bestRating`,r))])}renderTag(e,t){return t.itemprop?[f(e,{key:t.itemprop,...t})]:[]}},w=class extends te{titleId=v();constructorItems={actions:{item:i,canCreate:()=>i.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>this.getActionsBinds(),void 0,this.emits]},autoplayOnHover:{item:s,canCreate:()=>s.is(this.props),parameters:()=>[this.props]},description:it.getConstrItem(this.props,this.naming,this.slots,()=>this.callInstance(`skeleton`,e=>e)),event:{item:ue,parameters:()=>[this.props,void 0,this.emits]},media:{item:a,parameters:()=>[()=>this.getMediaProps(),this.naming,this.components,()=>this.getSkeletonBinds(),this.emits]},price:{item:dn,parameters:()=>[this.props,this.naming,this.components,()=>this.getSkeletonBinds()]},rating:{item:ne,parameters:()=>[this.props,this.naming,this.components,()=>this.getSkeletonBinds()]},schema:{item:C,parameters:()=>[this.props,()=>this.i(`event`).binds.href]},skeleton:rt.getConstrItem(this.props,this.naming,[`classText`]),text:de.getConstrItem(this.props)};get binds(){return{...this.i(`schema`).binds,...this.callInstance(`autoplayOnHover`,e=>e.binds,{}),...m(this.props.label)||this.slots?.title?se.labelledby(this.titleId):{}}}get classes(){return{[this.naming.getStatusClass(`link`)]:this.isLink()}}get slotData(){return{label:this.props.label,brand:this.props.brand,price:this.props.price,priceOld:this.props.priceOld,currency:this.props.currency,rating:this.props.rating,ratingCount:this.props.ratingCount,stock:this.props.stock,unavailable:!!this.props.unavailable}}isLink(){return h(this.props.href)||h(this.props.to)}isMedia(){return a.is(this.props)||!!(this.slots?.media||this.slots?.badges||this.slots?.mediaActions||this.slots?.mediaBottomActions||this.slots?.overlay)}getUnavailableLabel(){if(!(!this.props.unavailable||h(this.props.stock)||this.slots?.stock))return this.i(`text`).unavailable}getActionsBinds(){return{...this.props.unavailable?{inert:!0}:{},...this.props.isSkeleton?{buttonAttrs:{...this.props.actionsAttrs?.buttonAttrs,isSkeleton:!0},buttonSecondaryAttrs:{...this.props.actionsAttrs?.buttonSecondaryAttrs,isSkeleton:!0}}:{}}}getMediaProps(){let e=this.callInstance(`autoplayOnHover`,e=>({autoplayOnHover:void 0,carouselAttrs:e.carouselAttrs}),{}),t={...this.props,...e},n=this.props.label,r=m(n)?{alt:String(n)}:{},h=t.carouselAttrs&&m(n)?{ariaLabel:String(n),...t.carouselAttrs}:t.carouselAttrs;return{...t,actionsInert:!!this.props.unavailable,imageAttrs:c.getAttrs(r,t.image,t.imageAttrs),carouselAttrs:c.getCarouselAttrs(r,h)}}getSkeletonBinds(){return this.props.isSkeleton?{isSkeleton:!0}:{}}},T={tag:`article`,titleTag:`h3`},E=class extends O{item;constructor(e,t,n,r=w){super(e,t,n),this.item=this.createLogic(r)}renderMedia=()=>this.item.isMedia()?this.renderPart(`media`,()=>this.item.i(`media`).render(this.getSlots({default:`media`,badges:`badges`,actions:`mediaActions`,bottomActions:`mediaBottomActions`,overlay:`overlay`}),void 0,()=>!0)):[];renderTitle=()=>{let e=this.slots?.title,t=e?[e(this.item.slotData)]:m(this.props.label)?[this.props.label]:[];return g.hasContent(t)?[f(this.props.titleTag??`h3`,{...this.getKeyClass(`title`),class:[this.classes?.value.title,this.getSkeletonClasses()],id:this.item.titleId,...this.item.i(`schema`).titleBinds},this.item.isLink()?[f(`a`,d(this.getKeyClass(`link`),this.item.i(`event`).binds),t)]:t)]:[]};renderRating=()=>{let e=this.slots?.rating;return e?this.renderPart(`rating`,()=>[e(this.item.slotData)]):this.item.i(`rating`).render(this.getSlots({item:`ratingItem`,value:`ratingValue`,count:`ratingCount`}))};renderPrice=()=>{let e=this.slots?.price;return e?this.renderPart(`price`,()=>[e(this.item.slotData)]):this.item.i(`price`).render(this.getSlots({prefix:`pricePrefix`,value:`priceValue`,old:`priceOld`,discount:`priceDiscount`,suffix:`priceSuffix`}))};renderPart=(e,t,n,r)=>{let h=t();return g.hasContent(h)?[f(`div`,d(this.getKeyClass(e),{class:n,inert:r||void 0}),h)]:[]};renderText=(e,t)=>this.renderPart(e,()=>{let n=this.slots?.[e];return n?[n(this.item.slotData)]:t?[t]:[]},this.getSkeletonClasses());renderUnavailable=()=>{let e=this.item.getUnavailableLabel();return e?[f(`span`,{key:`status`,class:this.naming.getSubClass(`status`)},e)]:[]};getSkeletonClasses(){return this.item.callInstance(`skeleton`,e=>e.classes,{})}getSlots(e){let t={};return Object.entries(e).forEach(([e,n])=>{let r=this.slots?.[n];r&&(t[e]=r)}),t}initClasses(){return{main:this.item.classes,media:this.naming.getSubClass(`media`),body:this.naming.getSubClass(`body`),header:this.naming.getSubClass(`header`),brand:this.naming.getSubClass(`brand`),title:this.naming.getSubClass(`title`),link:this.naming.getSubClass(`link`),rating:this.naming.getSubClass(`rating`),description:this.naming.getSubClass(`description`),price:this.naming.getSubClass(`price`),stock:this.naming.getSubClass(`stock`),actions:this.naming.getSubClass(`actions`),footer:this.naming.getSubClass(`footer`)}}initRender(){let e=[...this.renderText(`header`),...this.props.brandHide?[]:this.renderText(`brand`,this.props.brand),...this.renderTitle(),...this.props.ratingHide?[]:this.renderRating(),...this.item.callInstanceArray(`description`,e=>e.render()),...this.renderPrice(),...this.props.stockHide?[]:this.renderText(`stock`,this.props.stock),...this.renderUnavailable()];this.initSlot(`default`,e,this.item.slotData);let t=this.slots?.actions;return e.push(...t?this.renderPart(`actions`,()=>[t(this.item.slotData)],void 0,this.item.slotData.unavailable):this.item.callInstanceArray(`actions`,e=>e.render()),...this.renderText(`footer`)),f(this.props.tag??`article`,d(this.getAttrs(),this.item.binds,this.getRootBindings()),[...this.renderMedia(),...this.item.i(`schema`).render(),f(`div`,this.getKeyClass(`body`),e)])}}})))()}var u;function k(){return(k=U((()=>{sn(),u=ln})))()}var A;function j(){return(j=U((()=>{D(),A={...T}})))()}var M;function N(){return(N=U((()=>{S(),D(),nn(),k(),er(),ir(),j(),M=rr({name:`D1ProductCard`,inheritAttrs:!1,__name:`D1ProductCard`,props:ee({actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},image:{},imageAttrs:{},carouselAttrs:{},autoplayOnHover:{type:[Boolean,Number]},badges:{},badgesDirection:{},mediaActionsList:{},actionsInert:{type:Boolean},cardMediaAttrs:{},price:{},priceOld:{},currency:{},priceAttrs:{},rating:{},ratingCount:{},ratingAttrs:{},schema:{type:Boolean},description:{},descriptionId:{},to:{},href:{},target:{},value:{},detail:{},index:{},label:{},labelId:{},isSkeleton:{type:Boolean},textUnavailable:{type:[String,Function]},brand:{},stock:{},brandHide:{type:Boolean},ratingHide:{type:Boolean},stockHide:{type:Boolean},tag:{},titleTag:{},horizontal:{type:Boolean},stretched:{type:Boolean},unavailable:{type:Boolean}},A),emits:[`click`,`clickLite`,`clickTo`,`actions`,`actionsLite`,`actionsTo`,`mediaActions`,`mediaActionsLite`,`mediaActionsTo`],setup(e,{expose:t,emit:n}){let r=e,h=x(()=>({main:{"d1-productCard":!0,"d1-productCard--horizontal":r.horizontal,"d1-productCard--stretched":r.stretched,"d1-productCard--unavailable":r.unavailable}})),O=x(()=>({})),y=x(()=>({paddingByIndent:!1,align:`right`})),S=x(()=>({inheritRounded:!0})),v=new E(`d1.productCard`,r,{emits:n,classes:h,styles:O,components:{actions:rn,cardMedia:u,price:tr,rating:ar},compMod:{actions:y,cardMedia:S}}),b=v.render();return t(v.expose()),b}})})))()}var P;function F(){return(F=U((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=U((()=>{tn(),j(),I=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsInert`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`autoplayOnHover`,type:`number | boolean`},{name:`badges`,type:`CardMediaBadge<BadgeProps>[]`},{name:`badgesDirection`,type:`string`,option:[`vertical`,`horizontal`]},{name:`brand`,type:`string`},{name:`brandHide`,type:`boolean`},{name:`cardMediaAttrs`,type:`ConstrBind<CardMediaProps>`},{name:`carouselAttrs`,type:`ConstrBind<CarouselProps>`},{name:`currency`,type:`string`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`horizontal`,type:`boolean`},{name:`href`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`mediaActionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`price`,type:`NumberOrString`},{name:`priceAttrs`,type:`ConstrBind<PriceProps>`},{name:`priceOld`,type:`NumberOrString`},{name:`rating`,type:`NumberOrString`},{name:`ratingAttrs`,type:`ConstrBind<RatingProps>`},{name:`ratingCount`,type:`NumberOrString`},{name:`ratingHide`,type:`boolean`},{name:`schema`,type:`boolean`},{name:`stock`,type:`string`},{name:`stockHide`,type:`boolean`},{name:`stretched`,type:`boolean`},{name:`tag`,type:`string`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textUnavailable`,type:`TextValue`},{name:`titleTag`,type:`string`},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`unavailable`,type:`boolean`},{name:`value`,type:`EventClickValue['value']`}],L=[{name:`actions`,description:`Replaces the footer buttons / Заменяет кнопки в подвале`,properties:[{name:`props`,type:`(ProductCardSlotData) | undefined`}]},{name:`badges`,description:`Replaces the badges / Заменяет бейджи`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`brand`,description:`Replaces the brand / Заменяет бренд`,properties:[{name:`props`,type:`(ProductCardSlotData) | undefined`}]},{name:`default`,description:`Additional content of the body, between price and buttons / Дополнительное содержимое между ценой и кнопками`,properties:[{name:`props`,type:`(ProductCardSlotData) | undefined`}]},{name:`description`,description:`Additional description content / Дополнительное содержимое описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`footer`,description:`Content after the buttons / Содержимое после кнопок`,properties:[{name:`props`,type:`(ProductCardSlotData) | undefined`}]},{name:`header`,description:`Content before the brand / Содержимое перед брендом`,properties:[{name:`props`,type:`(ProductCardSlotData) | undefined`}]},{name:`media`,description:`Replaces the image or carousel / Заменяет изображение или карусель`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`mediaActions`,description:`Replaces the buttons over the media / Заменяет кнопки поверх медиа`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`mediaBottomActions`,description:`Buttons in the bottom corner of the media / Кнопки в нижнем углу медиа`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`overlay`,description:`Content over the bottom of the media / Содержимое поверх нижней части медиа`,properties:[{name:`props`,type:`(CardMediaSlotData) | undefined`}]},{name:`price`,description:`Replaces the whole price / Заменяет всю цену`,properties:[{name:`props`,type:`(ProductCardSlotData) | undefined`}]},{name:`priceDiscount`,description:`Replaces the discount / Заменяет скидку`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`priceOld`,description:`Replaces the old price / Заменяет старую цену`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`pricePrefix`,description:`Content before the price / Содержимое перед ценой`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`priceSuffix`,description:`Content after the price / Содержимое после цены`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`priceValue`,description:`Replaces the current price / Заменяет текущую цену`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`rating`,description:`Replaces the whole rating / Заменяет весь рейтинг`,properties:[{name:`props`,type:`(ProductCardSlotData) | undefined`}]},{name:`ratingCount`,description:`Replaces the number of reviews / Заменяет количество отзывов`,properties:[{name:`props`,type:`(RatingSlotData) | undefined`}]},{name:`ratingItem`,description:`Replaces one star / Заменяет одну звезду`,properties:[{name:`props`,type:`(RatingStar) | undefined`}]},{name:`ratingValue`,description:`Replaces the rating value / Заменяет значение рейтинга`,properties:[{name:`props`,type:`(RatingSlotData) | undefined`}]},{name:`stock`,description:`Replaces the availability text / Заменяет текст о наличии`,properties:[{name:`props`,type:`(ProductCardSlotData) | undefined`}]},{name:`title`,description:`Replaces the title text / Заменяет текст названия`,properties:[{name:`props`,type:`(ProductCardSlotData) | undefined`}]}],R=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`mediaActions`,description:`Click on a button over the media / Клик по кнопке поверх медиа`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`mediaActionsLite`,description:`Click without the event / Клик без события`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`mediaActionsTo`,description:`Route navigation / Переход по маршруту`,properties:[{name:`value`,type:`EventClickValue`}]}],z={component:`ProductCard`,props:I,slots:L,events:R,defaults:A,wikiDesign:dt}})))()}var V;function H(){return(H=U((()=>{ut(),o(),B(),V=new lt(z.component,z.props,z.defaults,z.wikiDesign,en,oe)})))()}var t=e({ProductCard:()=>J,ProductCardSlots:()=>Y,ProductCardTestCases:()=>X,ProductCardTestSchema:()=>Z,ProductCardTestSkeleton:()=>Q,__namedExportsOrder:()=>$,default:()=>q}),W,G,K,q,J,Y,X,Z,Q,$;function or(){return(or=U((()=>{re(),F(),H(),an(),S(),o(),ie(),{expect:W,within:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/ProductCard`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},J={render:e=>({components:{D1ProductCard:P},setup:()=>({args:e}),template:`
      <div style="max-width: 320px;">
      <D1ProductCard v-bind="args" :actions-secondary="undefined" image="https://picsum.photos/800/600?random=1" :badges="['New']" brand="Acme" label="Wireless headphones" description="Noise cancelling" :rating="4.5" :rating-count="128" :price="75" :price-old="100" currency="USD" stock="In stock" :actions-list="[{ label: 'Buy', value: 'buy' }]"/>
    </div>
    `}),play:async({canvasElement:e})=>{await W(e.querySelector(`.d1-productCard__title`)).toHaveTextContent(`Wireless headphones`),await W(e.querySelector(`.d1-productCard__actions`)).toHaveTextContent(`Buy`)}},Y={name:`Слоты`,render:()=>({components:{D1ProductCard:P},setup(){return{image1:l,image2:ct}},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1ProductCard label="Lamp" :price="30" currency="USD">
    <template #header>Editor choice</template>
    <template #pricePrefix>from</template>
    <template #footer>Free delivery</template>
  </D1ProductCard>
        </div>
      
    `}),play:async({canvasElement:e})=>{await W(e.querySelector(`.d1-productCard__header`)).toHaveTextContent(`Editor choice`),await W(e.querySelector(`.d1-productCard__footer`)).toHaveTextContent(`Free delivery`)}},X={name:`Тест: состояний, ссылки и событий`,render:()=>({components:{D1ProductCard:P},setup(){let e=y(``);return{log:e,onActions:()=>{e.value=`actions`},onMediaActions:()=>{e.value=`media`},image1:l}},template:`
        
        <div class="wiki-storybook-flex-column">
  <div class="wiki-storybook-flex-column">
    <D1ProductCard label="Plain" data-testid="plain"/>
    <D1ProductCard label="Linked" href="#product" stretched horizontal :image="image1" data-testid="link"/>
    <D1ProductCard label="Gone" unavailable data-testid="gone"/>
    <D1ProductCard label="Buying" :actions-list="[{ label: 'Buy', value: 'buy' }]" :media-actions-list="[{ label: 'Like', value: 'like' }]" @actions="onActions" @mediaActions="onMediaActions" data-testid="events"/>
    <div class="wiki-storybook-card" data-testid="log">{{ log }}</div>
  </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await W(t.getByTestId(`plain`).querySelector(`.d1-productCard__media`)).toBeNull(),await W(t.getByRole(`link`,{name:`Linked`})).toHaveAttribute(`href`,`#product`),await W(t.getByTestId(`link`)).toHaveClass(`d1-productCard--stretched`,`d1-productCard--horizontal`),await W(t.getByTestId(`gone`)).toHaveClass(`d1-productCard--unavailable`),await K.click(t.getByRole(`button`,{name:`Buy`})),await W(t.getByTestId(`log`)).toHaveTextContent(`actions`),await K.click(t.getByRole(`button`,{name:`Like`})),await W(t.getByTestId(`log`)).toHaveTextContent(`media`)}},Z={name:`Тест: микроразметка schema.org и изображение`,render:()=>({components:{D1ProductCard:P},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1ProductCard label="Chair" image="/chair.png" :price="75" currency="USD" :rating="4" :rating-count="7" schema data-testid="schema"/>
  <D1ProductCard label="Chair" :price="75" currency="USD" data-testid="plain"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e),n=t.getByTestId(`schema`);await W(n).toHaveAttribute(`itemtype`,`https://schema.org/Product`),await W(n.querySelector(`[itemprop="price"]`)).toHaveAttribute(`content`,`75`),await W(n.querySelector(`img`)).toHaveAttribute(`alt`,`Chair`),await W(t.getByTestId(`plain`).querySelector(`[itemprop]`)).toBeNull()}},Q={name:`Тест: состояние скелетона`,render:()=>({components:{D1ProductCard:P,D1Skeleton:on},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1ProductCard label="Chair" :price="75" currency="USD" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1ProductCard label="Chair" :price="75" currency="USD"/></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await W(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await W(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},$=[`ProductCard`,`ProductCardSlots`,`ProductCardTestCases`,`ProductCardTestSchema`,`ProductCardTestSkeleton`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ProductCard },
    setup: () => ({ args }),
    template: \`
      <div style="max-width: 320px;">
      <D1ProductCard v-bind="args" :actions-secondary="undefined" image="https://picsum.photos/800/600?random=1" :badges="['New']" brand="Acme" label="Wireless headphones" description="Noise cancelling" :rating="4.5" :rating-count="128" :price="75" :price-old="100" currency="USD" stock="In stock" :actions-list="[{ label: 'Buy', value: 'buy' }]"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-productCard__title')).toHaveTextContent('Wireless headphones')
    await expect(canvasElement.querySelector('.d1-productCard__actions')).toHaveTextContent('Buy')
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1ProductCard },
    setup() {
      return { image1, image2 }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1ProductCard label="Lamp" :price="30" currency="USD">
    <template #header>Editor choice</template>
    <template #pricePrefix>from</template>
    <template #footer>Free delivery</template>
  </D1ProductCard>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-productCard__header')).toHaveTextContent('Editor choice')
    await expect(canvasElement.querySelector('.d1-productCard__footer')).toHaveTextContent('Free delivery')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояний, ссылки и событий',
  render: () => ({
    components: { D1ProductCard },
    setup() {
      const log = ref('')
      const onActions = () => {
        log.value = 'actions'
      }
      const onMediaActions = () => {
        log.value = 'media'
      }
      return { log, onActions, onMediaActions, image1 }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <div class="wiki-storybook-flex-column">
    <D1ProductCard label="Plain" data-testid="plain"/>
    <D1ProductCard label="Linked" href="#product" stretched horizontal :image="image1" data-testid="link"/>
    <D1ProductCard label="Gone" unavailable data-testid="gone"/>
    <D1ProductCard label="Buying" :actions-list="[{ label: 'Buy', value: 'buy' }]" :media-actions-list="[{ label: 'Like', value: 'like' }]" @actions="onActions" @mediaActions="onMediaActions" data-testid="events"/>
    <div class="wiki-storybook-card" data-testid="log">{{ log }}</div>
  </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('plain').querySelector('.d1-productCard__media')).toBeNull()
    await expect(canvas.getByRole('link', { name: 'Linked' })).toHaveAttribute('href', '#product')
    await expect(canvas.getByTestId('link')).toHaveClass('d1-productCard--stretched', 'd1-productCard--horizontal')
    await expect(canvas.getByTestId('gone')).toHaveClass('d1-productCard--unavailable')
    await userEvent.click(canvas.getByRole('button', { name: 'Buy' }))
    await expect(canvas.getByTestId('log')).toHaveTextContent('actions')
    await userEvent.click(canvas.getByRole('button', { name: 'Like' }))
    await expect(canvas.getByTestId('log')).toHaveTextContent('media')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: микроразметка schema.org и изображение',
  render: () => ({
    components: { D1ProductCard },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1ProductCard label="Chair" image="/chair.png" :price="75" currency="USD" :rating="4" :rating-count="7" schema data-testid="schema"/>
  <D1ProductCard label="Chair" :price="75" currency="USD" data-testid="plain"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvas.getByTestId('schema')
    await expect(card).toHaveAttribute('itemtype', 'https://schema.org/Product')
    await expect(card.querySelector('[itemprop="price"]')).toHaveAttribute('content', '75')
    await expect(card.querySelector('img')).toHaveAttribute('alt', 'Chair')
    await expect(canvas.getByTestId('plain').querySelector('[itemprop]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1ProductCard, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1ProductCard label="Chair" :price="75" currency="USD" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1ProductCard label="Chair" :price="75" currency="USD"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{V as a,or as i,J as n,H as o,Y as r,t};