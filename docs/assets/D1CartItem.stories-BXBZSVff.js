import{n as B,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{An as n,B as r,Gt as i,O,Pr as _,V as ee,Vn as s,Yn as c,Yt as te,b,bi as ne,dr as re,fr as u,i as ie,or as d,rr,yi as oe,yn as f}from"./iframe-DcaNqZNv.js";import{n as se}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as p,t as ce}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as le,t as ue}from"./EventClickInclude-CZDKsV-9-6zwTODOM.js";import{n as de,t as et}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as tt,t as nt}from"./EnabledInclude-DhOm4h2O-CKGgPmp-.js";import{n as rt,t as it}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{a,i as at}from"./image-AM05rasv.js";import{n as ot,t as h}from"./SlotStaticInclude-WjMXWcpu-D-j-G99U.js";import{n as st,t as ct}from"./Image-CFohzWCQ.js";import{n as lt,t as ut}from"./Cell-B9jVcjMh.js";import{a as g,d as dt,f as en,l as tn,n as nn,o,r as rn,t as an}from"./wiki-_4Is9OVk.js";import{n as on,t as sn}from"./Button-vVoLmbHD.js";import{n as cn,t as ln}from"./D1Skeleton-D8JGZ40E.js";import{a as un,o as v}from"./D1Price-CB3fzyVV.js";import{n as dn,t as er}from"./Checkbox-CkabTny9.js";import{n as tr,t as nr}from"./Price-Bj4sbBeT.js";import{n as ae,t as ir}from"./D1Quantity-Ch1bxpoE.js";var y,l,x,S;function C(){return(C=B((()=>{s(),b(),ce(),tt(),le(),et(),at(),un(),rt(),ot(),y=class{props;enabled;emits;quantityElement=_(void 0);constructor(e,t,n){this.props=e,this.enabled=t,this.emits=n}focusQuantity(){this.quantityElement.value?.focus()}onFavorite=()=>{if(this.props.disabled)return;let e=!this.props.favorite;this.emits?.(`update:favorite`,e),this.emits?.(`favorite`,e)};onQuantityChange=(e,t)=>{this.emits?.(`quantityChange`,e,t)};onQuantityRemove=()=>{this.onRemove()};onQuantityUpdate=e=>{this.emits?.(`update:quantity`,e)};onRemove=()=>{this.props.disabled||this.props.readonly||this.props.removable===!1||this.emits?.(`remove`)};onSelect=e=>{this.enabled().isEnabled&&!this.props.unavailable&&(this.emits?.(`update:selected`,e),this.emits?.(`select`,e))};toggleSelected=()=>{this.onSelect(!this.props.selected)}},l=class extends ie{titleId=te();constructorItems={enabled:{item:nt,parameters:()=>[this.props]},event:{item:y,parameters:()=>[this.props,()=>this.i(`enabled`),this.emits]},eventClick:{item:ue,parameters:()=>[this.props,()=>this.i(`enabled`),this.emits]},image:{item:a,canCreate:()=>a.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>this.getImageExtra()]},price:{item:v,canCreate:()=>v.is(this.props),parameters:()=>[this.props,this.naming,this.components,()=>this.getPriceExtra()]},skeleton:it.getConstrItem(this.props,this.naming,[`classText`]),text:de.getConstrItem(this.props)};get aria(){return{...i(this.props.ariaLabel)?p.label(this.props.ariaLabel):f(this.props.label)||this.slots?.title?p.labelledby(this.titleId):{},...p.disabled(this.i(`enabled`).isDisabled),...p.readonly(this.i(`enabled`).isReadonly)}}get binds(){return{"data-divider":this.props.divider===!1?void 0:`active`,...this.aria}}get classes(){return{[this.naming.getStatusClass(`link`)]:this.isLink()}}get slotData(){let e=this.i(`event`);return{value:this.props.value,label:this.props.label,description:this.props.description,meta:this.props.meta,status:this.getStatusText(),price:this.props.price,priceOld:this.props.priceOld,currency:this.props.currency,quantity:this.props.quantity,selected:!!this.props.selected,favorite:!!this.props.favorite,unavailable:!!this.props.unavailable,readonly:this.i(`enabled`).isReadonly,disabled:this.i(`enabled`).isDisabled,compact:!!this.props.compact,remove:e.onRemove,toggleFavorite:e.onFavorite,toggleSelected:e.toggleSelected}}isFavoriteShown(){return!!this.props.favoriteShow}isLeading(){return!!(this.slots?.leading||this.isSelectable()||this.isMedia())}isLink(){return i(this.props.href)||i(this.props.to)}isMedia(){return!!this.slots?.media||a.is(this.props)}isQuantityInteractive(){return f(this.props.quantity)&&!this.i(`enabled`).isReadonly&&!this.props.unavailable}isQuantityStatic(){return f(this.props.quantity)&&this.i(`enabled`).isReadonly&&!this.props.unavailable}isRemovable(){return this.props.removable!==!1&&!this.i(`enabled`).isReadonly}isSelectable(){return!!this.props.selectable}isTrailing(){return!!(this.slots?.price||v.is(this.props)||this.slots?.quantity||this.isQuantityInteractive()||this.isQuantityStatic()||this.slots?.actions||this.isFavoriteShown()||this.isRemovable()||this.slots?.trailing)}getButtonFavoriteBinds(){let e=!!this.props.favorite,t=e?this.props.iconFavoriteActive:this.props.iconFavorite;return{...i(t)?{icon:t}:{},ariaLabel:this.i(`text`).favorite,"aria-pressed":e?`true`:`false`,selected:e,disabled:this.i(`enabled`).isDisabled,isSkeleton:this.props.isSkeleton,onClick:this.i(`event`).onFavorite}}getButtonRemoveBinds(){return{...i(this.props.iconDelete)?{icon:this.props.iconDelete}:{},ariaLabel:this.i(`text`).delete,disabled:this.i(`enabled`).isDisabled,isSkeleton:this.props.isSkeleton,onClick:this.i(`event`).onRemove}}getCellBinds(){return u({divider:this.props.divider!==!1,iconTop:!0,selected:!!this.props.selected,disabled:this.i(`enabled`).isDisabled,readonly:this.i(`enabled`).isReadonly,isSkeleton:this.props.isSkeleton},this.props.cellAttrs??{})}getCheckboxBinds(){let e=f(this.props.label)?`${this.i(`text`).selectItem}: ${String(this.props.label)}`:this.i(`text`).selectItem;return u({modelValue:!!this.props.selected,block:!1,disabled:this.i(`enabled`).isDisabled||!!this.props.unavailable,readonly:this.i(`enabled`).isReadonly,isSkeleton:this.props.isSkeleton,inputAttrs:{"aria-label":e},"onUpdate:modelValue":this.i(`event`).onSelect},this.props.checkboxAttrs??{})}getQuantityBinds(){let e=this.i(`event`);return u({ref:e.quantityElement,modelValue:this.props.quantity,alwaysOpen:!0,removable:this.props.removable!==!1,disabled:this.i(`enabled`).isDisabled||!!this.props.unavailable,readonly:this.i(`enabled`).isReadonly,language:this.props.language,isSkeleton:this.props.isSkeleton,"onUpdate:modelValue":e.onQuantityUpdate,onChange:e.onQuantityChange,onRemove:e.onQuantityRemove},this.props.quantityAttrs??{})}getQuantityStaticText(){let e=n(this.props.quantity);return`× ${e===void 0?String(this.props.quantity??``):r.getInstance(this.props.language).number(e)}${i(this.props.unit)?` ${this.props.unit}`:``}`}getStatusText(){if(i(this.props.status))return this.props.status;if(this.props.unavailable)return this.i(`text`).unavailable}getImageExtra(){return{alt:f(this.props.label)?String(this.props.label):``,size:`cover`}}getPriceExtra(){return{...this.props.language?{language:this.props.language}:{},...this.props.isSkeleton?{isSkeleton:!0}:{}}}},x=class extends O{item;constructor(e,t,n,r=l){super(e,t,n),this.item=this.createLogic(r)}renderLeading=()=>{if(this.slots?.leading){let e=[this.slots.leading(this.item.slotData)];return h.hasContent(e)?e:[]}let e=[];return this.item.isSelectable()&&e.push(...this.renderCheckbox()),this.item.isMedia()&&e.push(...this.renderMedia()),e};renderCheckbox=()=>this.components?.render(`checkbox`,u(this.item.getCheckboxBinds(),{class:this.classes?.value.checkbox}),void 0,`checkbox`)??[];renderMedia=()=>{let e=this.slots?.media?[this.slots.media(this.item.slotData)]:this.item.callInstanceArray(`image`,e=>e.render());if(!h.hasContent(e))return[];let t=[this.classes?.value.media,this.getSkeletonClasses()];return this.item.isLink()?[d(`a`,u(this.getKeyClass(`media`),this.item.i(`eventClick`).binds,{class:t,tabindex:-1,"aria-hidden":`true`}),e)]:[d(`div`,{key:`media`,class:t},e)]};renderTitle=()=>{let e=this.slots?.title?[this.slots.title(this.item.slotData)]:f(this.props.label)?[this.props.label]:[];return h.hasContent(e)?[d(`span`,{key:`title`,id:this.item.titleId,class:[this.classes?.value.title,this.getSkeletonClasses()]},this.item.isLink()?[d(`a`,u(this.getKeyClass(`link`),this.item.i(`eventClick`).binds),e)]:e)]:[]};renderStatus=()=>{let e=this.item.getStatusText(),t=this.slots?.status?[this.slots.status(this.item.slotData)]:i(e)?[e]:[];return h.hasContent(t)?[d(`span`,{key:`status`,class:[this.classes?.value.status,this.getSkeletonClasses()]},t)]:[]};renderMeta=()=>{if(this.slots?.meta){let e=[this.slots.meta(this.item.slotData)];return h.hasContent(e)?[d(`span`,{key:`meta`,class:[this.classes?.value.meta,this.getSkeletonClasses()]},e)]:[]}let e=[];return i(this.props.meta)&&e.push(this.props.meta),f(this.props.description)&&e.push(String(this.props.description)),e.length===0?[]:[d(`span`,{key:`meta`,class:[this.classes?.value.meta,this.getSkeletonClasses()]},e.join(` · `))]};renderPrice=()=>{if(this.slots?.price){let e=[this.slots.price(this.item.slotData)];return h.hasContent(e)?[d(`div`,this.getKeyClass(`price`),e)]:[]}return this.item.callInstanceArray(`price`,e=>e.render(this.getPriceSlots()))};renderQuantity=()=>{if(this.slots?.quantity){let e=[this.slots.quantity(this.item.slotData)];return h.hasContent(e)?[d(`div`,this.getKeyClass(`quantity`),e)]:[]}return this.item.isQuantityInteractive()?this.components?.render(`quantity`,u(this.item.getQuantityBinds(),{class:this.classes?.value.quantity}),void 0,`quantity`)??[]:this.item.isQuantityStatic()?[d(`span`,{key:`quantityStatic`,class:[this.classes?.value.quantityStatic,this.getSkeletonClasses()]},this.item.getQuantityStaticText())]:[]};renderActions=()=>{if(this.slots?.actions){let e=[this.slots.actions(this.item.slotData)];return h.hasContent(e)?[d(`div`,this.getKeyClass(`actions`),e)]:[]}let e=[];return this.item.isFavoriteShown()&&e.push(...this.components?.render(`button`,u(this.item.getButtonFavoriteBinds(),this.props.buttonFavoriteAttrs??{},{class:this.classes?.value.favorite}),void 0,`favorite`)??[]),this.item.isRemovable()&&e.push(...this.components?.render(`button`,u(this.item.getButtonRemoveBinds(),this.props.buttonRemoveAttrs??{},{class:this.classes?.value.remove}),void 0,`remove`)??[]),e.length===0?[]:[d(`div`,this.getKeyClass(`actions`),e)]};renderTrailing=()=>{let e=[...this.renderPrice(),...this.renderQuantity(),...this.renderActions()];if(this.slots?.trailing){let t=[this.slots.trailing(this.item.slotData)];h.hasContent(t)&&e.push(...t)}return e};renderBody=()=>{let e=[];return this.slots?.body&&e.push(this.slots.body(this.item.slotData)),this.slots?.default&&e.push(this.slots.default(this.item.slotData)),h.hasContent(e)?[d(`div`,this.getKeyClass(`body`),e)]:[]};getPriceSlots(){let e={prefix:`pricePrefix`,value:`priceValue`,old:`priceOld`,discount:`priceDiscount`,suffix:`priceSuffix`},t={};return Object.entries(e).forEach(([e,n])=>{let r=this.slots?.[n];r&&(t[e]=r)}),t}getSkeletonClasses(){return this.item.callInstance(`skeleton`,e=>e.classes,{})}buildCellSlots(){let e={};this.item.isLeading()&&(e.leading=()=>this.renderLeading());let t=this.renderTitle();t.length>0&&(e.default=()=>t);let n=this.renderStatus();n.length>0&&(e.caption=()=>n);let r=this.renderMeta();r.length>0&&(e.description=()=>r),this.item.isTrailing()&&(e.trailing=()=>this.renderTrailing());let i=this.renderBody();return i.length>0&&(e.body=()=>i),e}initExpose(){let e=this.item.i(`event`);return{focusQuantity:()=>e.focusQuantity(),remove:()=>e.onRemove(),toggleFavorite:()=>e.onFavorite(),toggleSelected:()=>e.toggleSelected()}}initClasses(){return{main:this.item.classes,cell:this.naming.getSubClass(`cell`),checkbox:this.naming.getSubClass(`checkbox`),media:this.naming.getSubClass(`media`),image:this.naming.getSubClass(`image`),title:this.naming.getSubClass(`title`),link:this.naming.getSubClass(`link`),meta:this.naming.getSubClass(`meta`),status:this.naming.getSubClass(`status`),price:this.naming.getSubClass(`price`),quantity:this.naming.getSubClass(`quantity`),quantityStatic:this.naming.getSubClass(`quantityStatic`),actions:this.naming.getSubClass(`actions`),favorite:this.naming.getSubClass(`favorite`),remove:this.naming.getSubClass(`remove`),body:this.naming.getSubClass(`body`)}}initRender(){let e=this.components?.is(`cell`)?this.components.render(`cell`,u(this.item.getCellBinds(),{class:this.classes?.value.cell}),this.buildCellSlots(),`cell`)??[]:[...this.renderLeading(),...this.renderTitle(),...this.renderStatus(),...this.renderMeta(),...this.renderTrailing(),...this.renderBody()];return d(this.props.tag??`article`,u(this.getAttrs(),this.item.binds,this.getRootBindings()),e)}},S={tag:`article`,divider:!0,removable:!0,iconDelete:`delete`,iconFavorite:`favorite_border`,iconFavoriteActive:`favorite`}})))()}var w;function T(){return(T=B((()=>{ae(),w=ir})))()}var E,D;function m(){return(m=B((()=>{C(),E={palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},D={...S}})))()}var k;function A(){return(A=B((()=>{s(),b(),C(),on(),lt(),dn(),st(),tr(),T(),m(),k=rr({name:`D1CartItem`,inheritAttrs:!1,__name:`D1CartItem`,props:re({ariaLabel:{},description:{},descriptionId:{},readonly:{type:Boolean},disabled:{type:Boolean},to:{},href:{},target:{},value:{},detail:{},index:{},image:{},imageAttrs:{},label:{},labelId:{},price:{},priceOld:{},currency:{},priceAttrs:{},quantity:{},quantityAttrs:{},isSkeleton:{type:Boolean},textDelete:{type:[String,Function]},textFavorite:{type:[String,Function]},textQuantity:{type:[String,Function]},textSelectItem:{type:[String,Function]},textUnavailable:{type:[String,Function]},meta:{},status:{},unit:{},language:{},selectable:{type:Boolean},selected:{type:Boolean},removable:{type:Boolean},favoriteShow:{type:Boolean},favorite:{type:Boolean},divider:{type:Boolean},compact:{type:Boolean},unavailable:{type:Boolean},iconDelete:{},iconFavorite:{},iconFavoriteActive:{},tag:{},cellAttrs:{},checkboxAttrs:{},buttonFavoriteAttrs:{},buttonRemoveAttrs:{},"onUpdate:quantity":{type:[Function,Array]},"onUpdate:selected":{type:[Function,Array]},"onUpdate:favorite":{type:[Function,Array]},palette:{}},D),emits:[`click`,`clickLite`,`clickTo`,`update:quantity`,`update:selected`,`update:favorite`,`quantityChange`,`select`,`favorite`,`remove`],setup(e,{expose:t,emit:n}){let r=e,i=c(()=>({main:{"d1-cartItem":!0,"d1-cartItem--compact":r.compact,"d1-cartItem--disabled":r.disabled,"d1-cartItem--readonly":r.readonly,"d1-cartItem--selected":r.selected,"d1-cartItem--unavailable":r.unavailable,[`d1-palette d1-palette--${r.palette}`]:ee(E.palette,r.palette)}})),O=c(()=>({})),_=new x(`d1.cartItem`,r,{emits:n,classes:i,styles:O,components:{button:sn,cell:ut,checkbox:er,image:ct,price:nr,quantity:w},compMod:{cell:c(()=>({padding:r.compact?`sm`:`md`,palette:r.palette})),quantity:c(()=>({size:`sm`,palette:r.palette})),favorite:c(()=>({size:`sm`,text:!0,roundedFull:!0,palette:r.favorite?`red`:r.palette})),remove:c(()=>({size:`sm`,text:!0,roundedFull:!0,palette:r.palette}))}}),s=_.render();return t(_.expose()),s}})})))()}var j;function M(){return(M=B((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=B((()=>{an(),m(),N=[{name:`ariaLabel`,type:`string`},{name:`buttonFavoriteAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonRemoveAttrs`,type:`ConstrBind<ButtonProps>`},{name:`cellAttrs`,type:`ConstrBind<CellProps>`},{name:`checkboxAttrs`,type:`ConstrBind<CheckboxProps>`},{name:`compact`,type:`boolean`},{name:`currency`,type:`string`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`favorite`,type:`boolean`},{name:`favoriteShow`,type:`boolean`},{name:`href`,type:`string`},{name:`iconDelete`,type:`IconValue<IconProps>`},{name:`iconFavorite`,type:`IconValue<IconProps>`},{name:`iconFavoriteActive`,type:`IconValue<IconProps>`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`language`,type:`string`},{name:`meta`,type:`string`},{name:`onUpdate:favorite`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:quantity`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<boolean>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`price`,type:`NumberOrString`},{name:`priceAttrs`,type:`ConstrBind<PriceProps>`},{name:`priceOld`,type:`NumberOrString`},{name:`quantity`,type:`NumberOrString`},{name:`quantityAttrs`,type:`ConstrBind<QuantityProps>`},{name:`readonly`,type:`boolean`},{name:`removable`,type:`boolean`},{name:`selectable`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`status`,type:`string`},{name:`tag`,type:`string`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textDelete`,type:`TextValue`},{name:`textFavorite`,type:`TextValue`},{name:`textQuantity`,type:`TextValue`},{name:`textSelectItem`,type:`TextValue`},{name:`textUnavailable`,type:`TextValue`},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`unavailable`,type:`boolean`},{name:`unit`,type:`string`},{name:`value`,type:`EventClickValue['value']`}],P=[{name:`actions`,description:`Replaces the favorite and remove action buttons / Заменяет кнопки избранного и удаления`,properties:[{name:`props`,type:`(CartItemSlotData) | undefined`}]},{name:`body`,description:`Replaces the bottom body row inside Cell / Заменяет нижнюю строку body внутри Cell`,properties:[{name:`props`,type:`(CartItemSlotData) | undefined`}]},{name:`default`,description:`Extra content rendered in the bottom body area / Дополнительное содержимое в нижней области body`,properties:[{name:`props`,type:`(CartItemSlotData) | undefined`}]},{name:`leading`,description:`Replaces the leading area (checkbox + media) inside Cell / Заменяет левую область (чекбокс + фото) внутри Cell`,properties:[{name:`props`,type:`(CartItemSlotData) | undefined`}]},{name:`media`,description:`Replaces the thumbnail media element / Заменяет миниатюру товара`,properties:[{name:`props`,type:`(CartItemSlotData) | undefined`}]},{name:`meta`,description:`Replaces the meta/description line inside Cell / Заменяет строку метаданных и описания внутри Cell`,properties:[{name:`props`,type:`(CartItemSlotData) | undefined`}]},{name:`price`,description:`Replaces the Price component / Заменяет компонент Price`,properties:[{name:`props`,type:`(CartItemSlotData) | undefined`}]},{name:`priceDiscount`,description:`Replaces the discount badge / Заменяет скидку`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`priceOld`,description:`Replaces the old price / Заменяет старую цену`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`pricePrefix`,description:`Content before the price / Содержимое перед ценой`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`priceSuffix`,description:`Content after the price / Содержимое после цены`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`priceValue`,description:`Replaces the current price value / Заменяет текущее значение цены`,properties:[{name:`props`,type:`(PriceSlotData) | undefined`}]},{name:`quantity`,description:`Replaces the Quantity stepper or static counter / Заменяет счётчик Quantity или статичное количество`,properties:[{name:`props`,type:`(CartItemSlotData) | undefined`}]},{name:`status`,description:`Replaces the status/caption badge inside Cell / Заменяет статус/подпись внутри Cell`,properties:[{name:`props`,type:`(CartItemSlotData) | undefined`}]},{name:`title`,description:`Replaces the title inside Cell / Заменяет заголовок товара внутри Cell`,properties:[{name:`props`,type:`(CartItemSlotData) | undefined`}]},{name:`trailing`,description:`Extra trailing content appended inside Cell trailing slot / Дополнительный контент в правой части Cell`,properties:[{name:`props`,type:`(CartItemSlotData) | undefined`}]}],F=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`favorite`,description:`Emitted when favorite state toggles / Испускается при переключении состояния избранного`,properties:[{name:`value`,type:`boolean`}]},{name:`quantityChange`,description:`Emitted when quantity changes with full payload / Испускается при изменении количества с полными данными`,properties:[{name:`value`,type:`number`},{name:`data`,type:`QuantityEventData`}]},{name:`remove`,description:`Emitted when the item is requested to be removed / Испускается при запросе удаления позиции`},{name:`select`,description:`Emitted when selection state changes / Испускается при изменении состояния выбора`,properties:[{name:`value`,type:`boolean`}]},{name:`update:favorite`,description:`Emitted for v-model:favorite synchronization / Испускается для синхронизации v-model:favorite`,properties:[{name:`value`,type:`boolean`}]},{name:`update:quantity`,description:`Emitted for v-model:quantity synchronization / Испускается для синхронизации v-model:quantity`,properties:[{name:`value`,type:`number`}]},{name:`update:selected`,description:`Emitted for v-model:selected synchronization / Испускается для синхронизации v-model:selected`,properties:[{name:`value`,type:`boolean`}]}],I={component:`CartItem`,props:N,slots:P,events:F,defaults:D,wikiDesign:nn}})))()}var R;function z(){return(z=B((()=>{en(),o(),L(),R=new dt(I.component,I.props,I.defaults,I.wikiDesign,tn,se)})))()}var t=e({CartItem:()=>K,CartItemEvents:()=>X,CartItemSelectable:()=>q,CartItemSlots:()=>Y,CartItemStates:()=>J,CartItemTestSkeleton:()=>Z,__namedExportsOrder:()=>Q,default:()=>G}),V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=B((()=>{oe(),M(),z(),cn(),s(),o(),ne(),{expect:V,within:H,userEvent:U,waitFor:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/CartItem`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},K={render:e=>({components:{D1CartItem:j},setup:()=>({args:e}),template:`
      <D1CartItem
      v-bind="args"
      label="Organic Milk 3.2%"
      meta="1 L"
      :price="120"
      :price-old="150"
      currency="USD"
      :quantity="2"
      language="en-US"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-cartItem`);await V(t).toBeInTheDocument(),await V(t).toHaveTextContent(`Organic Milk 3.2%`),await V(t).toHaveTextContent(`1 L`)}},q={name:`Выбор, избранное и количество`,render:()=>({components:{D1CartItem:j},setup(){let e=_(2),t=_(!0),n=_(!1),r=_(0);return{image1:g,quantity:e,selected:t,favorite:n,removedCount:r,onRemove:()=>{r.value++}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CartItem
            v-model:quantity="quantity"
            v-model:selected="selected"
            v-model:favorite="favorite"
            label="Organic Milk 3.2%"
            meta="1 L"
            description="Farm fresh"
            :image="image1"
            :price="120"
            :price-old="150"
            currency="USD"
            language="en-US"
            selectable
            favorite-show
            data-testid="cart-selectable"
            @remove="onRemove"
          />
          <div class="wiki-storybook-card" data-testid="cart-selectable-output">
            qty={{ quantity }}, selected={{ selected }}, favorite={{ favorite }}, removed={{ removedCount }}
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e),n=t.getByTestId(`cart-selectable`),r=t.getByTestId(`cart-selectable-output`),i=n.querySelector(`.d1-cartItem__favorite`);await V(i).not.toBeNull(),await U.click(i),await W(()=>{V(r).toHaveTextContent(`favorite=true`)});let O=n.querySelector(`.d1-cartItem__remove`);await V(O).not.toBeNull(),await U.click(O),await W(()=>{V(r).toHaveTextContent(`removed=1`)})}},J={name:`Состояния unavailable, readonly и compact`,render:()=>({components:{D1CartItem:j},setup(){return{image1:g,image2:rn}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CartItem
            label="Sourdough Bread"
            meta="450 g"
            :image="image1"
            :price="95"
            currency="USD"
            :quantity="2"
            unit="pcs"
            readonly
            language="en-US"
            data-testid="cart-readonly"
          />
          <D1CartItem
            label="Seasonal Strawberries"
            meta="500 g"
            :image="image2"
            :price="240"
            currency="USD"
            :quantity="1"
            selectable
            unavailable
            language="en-US"
            data-testid="cart-unavailable"
          />
          <D1CartItem
            label="Compact Checkout Row"
            meta="250 g"
            :image="image1"
            :price="80"
            currency="USD"
            :quantity="1"
            unit="pcs"
            compact
            readonly
            language="en-US"
            data-testid="cart-compact"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e),n=t.getByTestId(`cart-readonly`),r=t.getByTestId(`cart-unavailable`),i=t.getByTestId(`cart-compact`);await V(n).toHaveClass(`d1-cartItem--readonly`),await V(n.querySelector(`.d1-cartItem__quantityStatic`)).toHaveTextContent(`× 2 pcs`),await V(n.querySelector(`.d1-cartItem__remove`)).toBeNull(),await V(r).toHaveClass(`d1-cartItem--unavailable`),await V(r.querySelector(`.d1-cartItem__status`)).toHaveTextContent(`Unavailable`),await V(i).toHaveClass(`d1-cartItem--compact`)}},Y={name:`Пользовательские слоты`,render:()=>({components:{D1CartItem:j},setup(){return{image1:g}},template:`
        
        <D1CartItem
          label="Artisan Cheese"
          meta="300 g"
          :image="image1"
          :price="320"
          currency="USD"
          :quantity="1"
          language="en-US"
          data-testid="cart-slots"
        >
          <template #status>Chilled</template>
          <template #body>
            <div data-testid="cart-body-note">Pack separately with ice gel</div>
          </template>
        </D1CartItem>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await V(t.getByTestId(`cart-slots`).querySelector(`.d1-cartItem__status`)).toHaveTextContent(`Chilled`),await V(t.getByTestId(`cart-body-note`)).toHaveTextContent(`Pack separately with ice gel`)}},X={name:`События`,render:()=>({components:{D1CartItem:j},setup(){let e=_(1),t=_(!1),n=_(!1),r=_(`none`);return{quantity:e,selected:t,favorite:n,lastEvent:r,onSelect:e=>{r.value=`select:`+e},onFavorite:e=>{r.value=`favorite:`+e},onQuantityChange:(e,t)=>{r.value=`quantityChange:`+e+`:`+t.source},onRemove:()=>{r.value=`remove`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CartItem
            v-model:quantity="quantity"
            v-model:selected="selected"
            v-model:favorite="favorite"
            label="Gala Apples"
            meta="1 kg"
            :price="180"
            currency="USD"
            selectable
            favorite-show
            language="en-US"
            data-testid="cart-events"
            @select="onSelect"
            @favorite="onFavorite"
            @quantity-change="onQuantityChange"
            @remove="onRemove"
          />
          <div class="wiki-storybook-card" data-testid="cart-events-output">{{ lastEvent }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e),n=t.getByTestId(`cart-events`),r=t.getByTestId(`cart-events-output`);await U.click(n.querySelector(`.d1-cartItem__favorite`)),await W(()=>{V(r).toHaveTextContent(`favorite:true`)}),await U.click(n.querySelector(`.d1-cartItem__remove`)),await W(()=>{V(r).toHaveTextContent(`remove`)})}},Z={name:`Тест: состояние скелетона и disabled`,render:()=>({components:{D1CartItem:j,D1Skeleton:ln},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="cart-skeleton">
              <D1CartItem label="Loading product" meta="500 g" :price="150" :quantity="1" is-skeleton language="en-US"/>
            </div>
          </D1Skeleton>
          <D1CartItem label="Disabled product" :price="150" :quantity="1" disabled language="en-US" data-testid="cart-disabled"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await V(t.getByTestId(`cart-skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await V(t.getByTestId(`cart-disabled`)).toHaveClass(`d1-cartItem--disabled`)}},Q=[`CartItem`,`CartItemSelectable`,`CartItemStates`,`CartItemSlots`,`CartItemEvents`,`CartItemTestSkeleton`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CartItem },
    setup: () => ({ args }),
    template: \`
      <D1CartItem
      v-bind="args"
      label="Organic Milk 3.2%"
      meta="1 L"
      :price="120"
      :price-old="150"
      currency="USD"
      :quantity="2"
      language="en-US"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-cartItem')
    await expect(root).toBeInTheDocument()
    await expect(root).toHaveTextContent('Organic Milk 3.2%')
    await expect(root).toHaveTextContent('1 L')
  }
  // :story-main [!] System label / Системная метка
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Выбор, избранное и количество',
  render: () => ({
    components: { D1CartItem },
    setup() {
      const quantity = ref(2)
      const selected = ref(true)
      const favorite = ref(false)
      const removedCount = ref(0)
      const onRemove = () => {
        removedCount.value++
      }
      return { image1, quantity, selected, favorite, removedCount, onRemove }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CartItem
            v-model:quantity="quantity"
            v-model:selected="selected"
            v-model:favorite="favorite"
            label="Organic Milk 3.2%"
            meta="1 L"
            description="Farm fresh"
            :image="image1"
            :price="120"
            :price-old="150"
            currency="USD"
            language="en-US"
            selectable
            favorite-show
            data-testid="cart-selectable"
            @remove="onRemove"
          />
          <div class="wiki-storybook-card" data-testid="cart-selectable-output">
            qty={{ quantity }}, selected={{ selected }}, favorite={{ favorite }}, removed={{ removedCount }}
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('cart-selectable')
    const output = canvas.getByTestId('cart-selectable-output')

    const favoriteButton = container.querySelector('.d1-cartItem__favorite') as HTMLButtonElement
    await expect(favoriteButton).not.toBeNull()
    await userEvent.click(favoriteButton)
    await waitFor(() => {
      expect(output).toHaveTextContent('favorite=true')
    })

    const removeButton = container.querySelector('.d1-cartItem__remove') as HTMLButtonElement
    await expect(removeButton).not.toBeNull()
    await userEvent.click(removeButton)
    await waitFor(() => {
      expect(output).toHaveTextContent('removed=1')
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Состояния unavailable, readonly и compact',
  render: () => ({
    components: { D1CartItem },
    setup() {
      return { image1, image2 }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CartItem
            label="Sourdough Bread"
            meta="450 g"
            :image="image1"
            :price="95"
            currency="USD"
            :quantity="2"
            unit="pcs"
            readonly
            language="en-US"
            data-testid="cart-readonly"
          />
          <D1CartItem
            label="Seasonal Strawberries"
            meta="500 g"
            :image="image2"
            :price="240"
            currency="USD"
            :quantity="1"
            selectable
            unavailable
            language="en-US"
            data-testid="cart-unavailable"
          />
          <D1CartItem
            label="Compact Checkout Row"
            meta="250 g"
            :image="image1"
            :price="80"
            currency="USD"
            :quantity="1"
            unit="pcs"
            compact
            readonly
            language="en-US"
            data-testid="cart-compact"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const readonlyRow = canvas.getByTestId('cart-readonly')
    const unavailableRow = canvas.getByTestId('cart-unavailable')
    const compactRow = canvas.getByTestId('cart-compact')

    await expect(readonlyRow).toHaveClass('d1-cartItem--readonly')
    await expect(readonlyRow.querySelector('.d1-cartItem__quantityStatic')).toHaveTextContent('× 2 pcs')
    await expect(readonlyRow.querySelector('.d1-cartItem__remove')).toBeNull()

    await expect(unavailableRow).toHaveClass('d1-cartItem--unavailable')
    await expect(unavailableRow.querySelector('.d1-cartItem__status')).toHaveTextContent('Unavailable')

    await expect(compactRow).toHaveClass('d1-cartItem--compact')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Пользовательские слоты',
  render: () => ({
    components: { D1CartItem },
    setup() {
      return { image1 }
    },
    template: \`
        
        <D1CartItem
          label="Artisan Cheese"
          meta="300 g"
          :image="image1"
          :price="320"
          currency="USD"
          :quantity="1"
          language="en-US"
          data-testid="cart-slots"
        >
          <template #status>Chilled</template>
          <template #body>
            <div data-testid="cart-body-note">Pack separately with ice gel</div>
          </template>
        </D1CartItem>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('cart-slots').querySelector('.d1-cartItem__status')).toHaveTextContent('Chilled')
    await expect(canvas.getByTestId('cart-body-note')).toHaveTextContent('Pack separately with ice gel')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'События',
  render: () => ({
    components: { D1CartItem },
    setup() {
      const quantity = ref(1)
      const selected = ref(false)
      const favorite = ref(false)
      const lastEvent = ref('none')
      const onSelect = (value: boolean) => {
        lastEvent.value = 'select:' + value
      }
      const onFavorite = (value: boolean) => {
        lastEvent.value = 'favorite:' + value
      }
      const onQuantityChange = (value: number, data: QuantityEventData) => {
        lastEvent.value = 'quantityChange:' + value + ':' + data.source
      }
      const onRemove = () => {
        lastEvent.value = 'remove'
      }
      return { quantity, selected, favorite, lastEvent, onSelect, onFavorite, onQuantityChange, onRemove }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CartItem
            v-model:quantity="quantity"
            v-model:selected="selected"
            v-model:favorite="favorite"
            label="Gala Apples"
            meta="1 kg"
            :price="180"
            currency="USD"
            selectable
            favorite-show
            language="en-US"
            data-testid="cart-events"
            @select="onSelect"
            @favorite="onFavorite"
            @quantity-change="onQuantityChange"
            @remove="onRemove"
          />
          <div class="wiki-storybook-card" data-testid="cart-events-output">{{ lastEvent }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const container = canvas.getByTestId('cart-events')
    const output = canvas.getByTestId('cart-events-output')

    await userEvent.click(container.querySelector('.d1-cartItem__favorite') as HTMLButtonElement)
    await waitFor(() => {
      expect(output).toHaveTextContent('favorite:true')
    })

    await userEvent.click(container.querySelector('.d1-cartItem__remove') as HTMLButtonElement)
    await waitFor(() => {
      expect(output).toHaveTextContent('remove')
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона и disabled',
  render: () => ({
    components: { D1CartItem, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="cart-skeleton">
              <D1CartItem label="Loading product" meta="500 g" :price="150" :quantity="1" is-skeleton language="en-US"/>
            </div>
          </D1Skeleton>
          <D1CartItem label="Disabled product" :price="150" :quantity="1" disabled language="en-US" data-testid="cart-disabled"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('cart-skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('cart-disabled')).toHaveClass('d1-cartItem--disabled')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{J as a,R as c,Y as i,z as l,X as n,t as o,q as r,$ as s,K as t};