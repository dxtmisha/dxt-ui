import{n as j,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Fn as n,It as r,J as i,Ln as a,O,Pr as s,Tr as c,Vn as l,Yn as p,b as ee,bi as te,dr,fr as d,ft as re,i as ie,or as f,rr,u,un,v as se,w as ce,yi as le,zt as ue}from"./iframe-DcaNqZNv.js";import{n as de}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as m,t as et}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as tt,t as nt}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as rt,t as it}from"./ModelInclude-DKfzDxuS-BxqRTkHg.js";import{a as at,i as ot}from"./window-C39ySBEJ.js";import{d as st,f as ct,l as lt,n as ut,o as dt,s as en,t as tn}from"./wiki-_4Is9OVk.js";import{n as nn,t as rn}from"./Window-BzcuHEmU.js";import{n as an,t as on}from"./Button-vVoLmbHD.js";import{n as sn,t as cn}from"./Icon-nMBRmcMw.js";import{a as ln,o as oe}from"./D1Carousel-oJ4K6vaL.js";import{n as dn,t as er}from"./Carousel-CdL4T7GL.js";import{a as tr,o as nr}from"./D1CollageBar-vK9ktYKy.js";import{n as ae,t as ir}from"./CollageBar-B7x-u9_w.js";import{a as ar,n as or,o as sr,t as cr}from"./D1GalleryThumbnails-DIYGWMZR.js";import{a as lr,n as ur,o as ne,t as ei}from"./D1ImageZoom-BG1wNEQD.js";var h,g,_,v,y,b,x,S,ti,ni,C,ri,ii,ai;function w(){return(w=j((()=>{ue(),n(),l(),ee(),et(),it(),nt(),oe(),nr(),sr(),ne(),ot(),h=class{selected;zoom;constructor(e,t){this.selected=e,this.zoom=t}onKeydown=e=>{e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||r(e.target,!0)||this.execute(e)&&e.preventDefault()};execute(e){switch(e.key){case`ArrowLeft`:return this.move(e,-1),!0;case`ArrowRight`:return this.move(e,1),!0;case`+`:case`=`:return this.zoom().zoomIn(),!0;case`-`:case`_`:return this.zoom().zoomOut(),!0;case`0`:return this.zoom().reset(),!0;default:return!1}}move(e,t){let n=e.currentTarget instanceof HTMLElement?e.currentTarget:void 0;(un(n)?t===-1:t===1)?this.selected().next():this.selected().previous()}},g=class{static is(e){if(!e)return!1;let t=new a(e.image);return!!t.extension&&!t.isNeutral()&&!t.isImage()}static getDownload(e){return e?.download||(this.is(e)?e?.image:void 0)}static getIcon(e){return e&&this.is(e)&&new a(e.image).icon||void 0}static getName(e){return new a(e.image).name}static getThumbnails(e){return e?.map(e=>{let t=e.thumbnail?void 0:this.getIcon(e);return t?{...e,thumbnail:t}:e})}},_=`[data-gallery-interface]`,v=class extends se{props;open;hidden=s(!1);body;manual=!1;pressed=!1;over=!1;tabbing=!1;constructor(e,t){super(),this.props=e,this.open=t}onMounted=()=>{this.stopWatch(),this.registerWatch(c(this.open,e=>e?this.show():this.reset(),{immediate:!0}))};getBinds(){return{"data-gallery-hidden":this.hidden.value?``:void 0,tabindex:-1,onVnodeMounted:this.onBody,onPointermove:this.onPointermove,onPointerdown:this.onPointerdown,onPointerup:this.onPointerup,onPointercancel:this.onPointerup,onPointerleave:this.onPointerleave,onKeydownCapture:this.onKeydown,onWheelPassiveCapture:this.onActivity,onFocusin:this.onActivity}}show=()=>{this.manual=!1,this.hidden.value=!1,this.wait()};hide=()=>{this.manual=!0,this.hidden.value=!0,this.stopTimeout(),this.body?.focus({preventScroll:!0})};reset(){this.stopTimeout(),this.manual=!1,this.pressed=!1,this.over=!1,this.tabbing=!1,this.hidden.value=!1}isBusy(){if(this.pressed||this.over)return!0;let e=this.tabbing?this.body?.ownerDocument.activeElement:void 0;return!!(e&&this.body?.contains(e)&&e.closest(_))}getDelay(){return Math.max(0,i(this.props.hideDelay??3e3))}wait(){let e=this.getDelay();this.stopTimeout(),e>0&&this.open()&&this.startTimeout(this.onTimeout,e)}onTimeout=()=>{this.isBusy()?this.wait():this.hidden.value=!0};onBody=e=>{this.body=e.el instanceof HTMLElement?e.el:void 0};onActivity=()=>{this.manual||this.show()};onPointermove=e=>{this.pressed=e.buttons>0,this.over=e.pointerType===`mouse`&&e.target instanceof Element&&!!e.target.closest(_),this.onActivity()};onPointerdown=()=>{this.pressed=!0,this.tabbing=!1,this.show()};onPointerup=()=>{this.pressed=!1};onPointerleave=()=>{this.over=!1,this.pressed=!1};onKeydown=e=>{e.key===`Tab`&&(this.tabbing=!0),this.manual&&e.key!==`Tab`||this.show()}},y=class{props;interfaceState;text;zoom;constructor(e,t,n,r){this.props=e,this.interfaceState=t,this.text=n,this.zoom=r}getCloseBinds(e){return d(this.toBinds(this.text().close,this.props.iconClose,this.props.buttonCloseAttrs),{class:e,"data-gallery-close":!0})}getDownloadBinds(e){return this.toBinds(this.text().download,this.props.iconDownload,this.props.buttonDownloadAttrs,{href:e,download:``,target:`_blank`,onVnodeBeforeUnmount:this.keepFocus})}getHideBinds(){return this.toBinds(this.text().hide,this.props.iconHide,this.props.buttonHideAttrs,{onClick:this.interfaceState().hide})}getZoomInBinds(){return this.toBinds(this.text().zoomIn,this.props.iconZoomIn,this.props.buttonZoomInAttrs,{...m.disabled(this.zoom().isMax()),onClick:this.zoom().zoomIn})}getZoomOutBinds(){return this.toBinds(this.text().zoomOut,this.props.iconZoomOut,this.props.buttonZoomOutAttrs,{...m.disabled(!this.zoom().isZoomed()),onClick:this.zoom().zoomOut})}getZoomResetBinds(){return this.toBinds(this.text().zoomReset,this.props.iconZoomReset,this.props.buttonZoomResetAttrs,{...m.disabled(!this.zoom().isZoomed()),onClick:this.zoom().reset})}keepFocus=e=>{let t=e.el;t instanceof HTMLElement&&t===document.activeElement&&t.closest(`[data-gallery-body]`)?.querySelector(`[data-gallery-close]`)?.focus({preventScroll:!0})};toBinds(e,t,n,r={}){return d({icon:t,hasLabelMinWidth:!1,title:e,...m.label(e),...r},n??{})}},b=class extends ce{props;selected;zoom;emits;item=s(!1);constructor(e,t,n,r){super(),this.props=e,this.selected=t,this.zoom=n,this.emits=r,this.item.value=this.getProp()}open=e=>{e!==void 0&&this.selected().set(e),this.item.value=!0};close=()=>{this.item.value=!1};onWindow=e=>{this.item.value=e.open,e.open?this.focusAfterOpen(e.element):(this.stopAnimationFrame(),this.zoom().reset()),this.emits?.(`window`,e)};onMounted=()=>{this.stopWatch(),this.registerWatch(c(()=>this.getProp(),e=>{this.item.value=e}))};focusAfterOpen(e){this.startAnimationFrame(()=>{this.startAnimationFrame(()=>{let t=e?.querySelector(`[data-gallery-body]`);t&&!t.contains(document.activeElement)&&t.querySelector(`[data-gallery-close]`)?.focus({preventScroll:!0})})})}getProp(){return!!(this.props.open||this.props.modelOpen)}},x=class extends ce{props;model;zoom;emits;item=s(1);constructor(e,t,n,r){super(),this.props=e,this.model=t,this.zoom=n,this.emits=r,this.item.value=this.toIndex(this.props.modelSelected??this.props.selected)}get(){return this.item.value}getTotal(){return this.props.list?.length??0}set=e=>{let t=this.toIndex(e);u(this.item,t)&&(this.zoom().reset(),this.emits?.(`change`,t,this.props.list?.[t-1]),this.model().emit(t))};next=()=>{this.item.value>=this.getTotal()?this.props.loop&&this.set(1):this.set(this.item.value+1)};previous=()=>{this.item.value<=1?this.props.loop&&this.set(this.getTotal()):this.set(this.item.value-1)};onMounted=()=>{this.stopWatch(),this.registerWatch(c(()=>this.props.modelSelected??this.props.selected,e=>{e!==void 0&&u(this.item,this.toIndex(e))&&this.zoom().reset()}),c(()=>this.getTotal(),()=>{this.set(this.item.value)}))};toIndex(e){let t=Math.max(1,Math.floor(i(e??1))),n=this.getTotal();return n>0?Math.min(n,t):t}},S=40,ti=class{selected;start;constructor(e){this.selected=e}getBinds(){return{onTouchstartPassive:this.onTouchStart,onTouchendPassive:this.onTouchEnd,onTouchcancelPassive:this.onTouchCancel}}onTouchStart=e=>{let t=e.touches.length===1?e.touches[0]:void 0;this.start=t?{x:t.clientX,y:t.clientY}:void 0};onTouchEnd=e=>{let t=this.start,n=e.changedTouches[0];if(this.start=void 0,!t||!n)return;let r=n.clientX-t.x;Math.abs(r)<S||Math.abs(r)<=Math.abs(n.clientY-t.y)||(r<0===un()?this.selected().previous():this.selected().next())};onTouchCancel=()=>{this.start=void 0}},ni=.001,C=class{props;isFile;emits;item=s(1);constructor(e,t,n){this.props=e,this.isFile=t,this.emits=n}isMax(){return this.item.value>=this.getMax()}isZoomed(){return this.item.value>1}get(){return this.item.value}getMax(){return this.isFile()||this.props.showZoomControls===!1?1:Math.max(1,i(this.props.imageZoomAttrs?.maxZoom??this.props.maxZoom??4))}set=e=>{let t=Math.min(this.getMax(),Math.max(1,i(e)));u(this.item,re(t,ni))&&this.emits?.(`zoom`,this.item.value)};zoomIn=()=>{this.set(this.item.value+this.getStep())};zoomOut=()=>{this.set(this.item.value-this.getStep())};reset=()=>{this.set(1)};getStep(){let e=i(this.props.imageZoomAttrs?.zoomStep??this.props.zoomStep??.5);return e>0?e:.5}},ri=class extends ie{constructorItems={carousel:{item:ln,parameters:()=>[this.props,this.naming,this.components,()=>({selected:this.i(`selected`).get(),loop:this.props.loop,showArrows:this.props.showArrows,showPagination:!1,buttonPreviousAttrs:{...this.i(`swipe`).getBinds(),"data-gallery-interface":`previous`},buttonNextAttrs:{...this.i(`swipe`).getBinds(),"data-gallery-interface":`next`},"onUpdate:selected":this.i(`selected`).set})]},collageBar:{item:tr,parameters:()=>[()=>({collageBarAttrs:this.props.collageBarAttrs}),this.naming,this.components,()=>({position:`bottom`,tag:`div`})]},control:{item:h,parameters:()=>[()=>this.i(`selected`),()=>this.i(`zoom`)]},galleryThumbnails:{item:ar,canCreate:()=>this.isThumbnails(),parameters:()=>[this.props,this.naming,this.components,()=>({list:g.getThumbnails(this.props.list),selected:this.i(`selected`).get(),"onUpdate:selected":this.i(`selected`).set})]},imageZoom:{item:lr,parameters:()=>[this.props,this.naming,this.components,()=>({maxZoom:this.props.maxZoom,zoomStep:this.props.zoomStep,showControls:!1,...this.props.showZoomControls===!1?{disabled:!0}:{}})]},interfaceState:{item:v,parameters:()=>[this.props,()=>this.i(`open`).item.value]},modelOpen:{item:rt,parameters:()=>[`open`,this.emits]},modelSelected:{item:rt,parameters:()=>[`selected`,this.emits]},navigation:{item:y,parameters:()=>[this.props,()=>this.i(`interfaceState`),()=>this.i(`text`),()=>this.i(`zoom`)]},open:{item:b,parameters:()=>[this.props,()=>this.i(`selected`),()=>this.i(`zoom`),this.emits]},selected:{item:x,parameters:()=>[this.props,()=>this.i(`modelSelected`),()=>this.i(`zoom`),this.emits]},swipe:{item:ti,parameters:()=>[()=>this.i(`selected`)]},text:tt.getConstrItem(this.props),window:{item:at,parameters:()=>[this.props,this.naming,this.components,()=>({fullscreen:!0,open:this.i(`open`).item.value,ariaLabel:this.props.ariaLabel??this.i(`text`).gallery,onWindow:this.i(`open`).onWindow}),void 0,void 0,void 0,void 0,()=>this.i(`modelOpen`)]},zoom:{item:C,parameters:()=>[this.props,()=>g.is(this.getItem()),this.emits]}};constructor(e,t,n,r,i,a,O){super(e,t,n,r,i,a,O),this.i(`open`),this.i(`selected`),this.i(`interfaceState`)}isThumbnails(){return this.props.showThumbnails!==!1&&this.i(`selected`).getTotal()>1}getItem(){return this.props.list?.[this.i(`selected`).get()-1]}getFileBinds(e){return{...m.role(`img`),...m.label(e.alt??g.getName(e))}}getSlides(){let e=this.props.list??[],t=this.i(`selected`).get(),n=e.length;return e.map((e,r)=>{let i=r+1,a=Math.abs(i-t);return{item:e,index:i,selected:a===0,near:a<=1||!!(this.props.loop&&a===n-1)}})}getSlideBinds(e){return{key:String(e.item.key??`${e.item.image}-${e.index}`),inert:!e.selected||void 0,...m.role(`group`),...m.label(this.i(`text`).slide?.replace(`[index]`,String(e.index)))}}getCounterBinds(){return{key:`counter`,...m.live(`polite`)}}getCounter(){let e=this.i(`selected`).getTotal();if(e!==0)return this.i(`text`).galleryCounter?.replace(`[index]`,String(this.i(`selected`).get())).replace(`[count]`,String(e))}},ii={showArrows:!0,showCounter:!0,showThumbnails:!0,showZoomControls:!0,showHideButton:!0,hideDelay:3e3,maxZoom:4,zoomStep:.5,iconClose:`close`,iconDownload:`download`,iconHide:`visibility_off`,iconZoomIn:`zoom_in`,iconZoomOut:`zoom_out`,iconZoomReset:`fit_screen`},ai=class extends O{item;constructor(e,t,n,r=ri){super(e,t,n),this.item=this.createLogic(r)}renderBody=e=>f(`div`,d({key:`body`,class:this.classes?.value.body,"data-gallery-body":!0,onKeydown:this.item.i(`control`).onKeydown},this.item.i(`interfaceState`).getBinds()),[this.renderToolbar(e),...this.item.i(`carousel`).render({default:()=>this.item.getSlides().map(this.renderSlide)},{class:this.classes?.value.carousel}),...this.renderBar()]);renderBar=()=>{let e=this.item.getItem(),t=e?this.initSlot(`caption`,void 0,{item:e,index:this.item.i(`selected`).get()}):void 0,n=t?void 0:e?.caption,r=this.renderThumbnails();return!n&&!t&&r.length===0?[]:this.item.i(`collageBar`).render({body:()=>[t,...r]},{label:n,class:this.classes?.value.caption,"data-gallery-interface":`bottom`},()=>!0)};renderThumbnails=()=>this.item.callInstance(`galleryThumbnails`,e=>e.render(void 0,{class:this.classes?.value.galleryThumbnails},()=>this.item.isThumbnails()),[]);renderSlide=e=>{let t=this.item.i(`zoom`),n=g.is(e.item),r=e.near&&!n?this.item.i(`imageZoom`).render(void 0,{image:e.item.image,alt:e.item.alt,zoom:e.selected?t.get():1,"onUpdate:zoom":e.selected?t.set:void 0},void 0,`imageZoom-${e.index}`):[];return f(`div`,d(this.item.getSlideBinds(e),{class:this.classes?.value.slide}),n?[this.renderFile(e.item)]:r)};renderFile=e=>f(`div`,d(this.item.getFileBinds(e),{key:`file`,class:this.classes?.value.file}),this.components?.render(`icon`,{icon:g.getIcon(e)},void 0,`file`)??[]);renderToolbar=e=>{let t=this.item.i(`navigation`),n=[];this.props.showZoomControls!==!1&&n.push(...this.renderButton(`zoomOut`,t.getZoomOutBinds()),...this.renderButton(`zoomReset`,t.getZoomResetBinds()),...this.renderButton(`zoomIn`,t.getZoomInBinds()));let r=this.item.getItem(),i=g.getDownload(r)??(this.props.showDownload?r?.image:void 0);return i&&n.push(...this.renderButton(`download`,t.getDownloadBinds(i))),this.props.showHideButton!==!1&&n.push(...this.renderButton(`hide`,t.getHideBinds())),n.push(...this.renderButton(`close`,t.getCloseBinds(e.classesWindow.close))),f(`div`,{key:`toolbar`,class:this.classes?.value.toolbar,"data-gallery-interface":`top`},[f(`div`,d(this.item.getCounterBinds(),{class:this.classes?.value.counter}),this.props.showCounter===!1?void 0:this.item.getCounter()),f(`div`,{key:`actions`,class:this.classes?.value.actions},n)])};initExpose(){return{toOpen:e=>this.item.i(`open`).open(e),toClose:()=>this.item.i(`open`).close(),getOpen:()=>this.item.i(`open`).item.value,getSelected:()=>this.item.i(`selected`).get(),setSelected:e=>this.item.i(`selected`).set(e),next:()=>this.item.i(`selected`).next(),previous:()=>this.item.i(`selected`).previous(),zoomIn:()=>this.item.i(`zoom`).zoomIn(),zoomOut:()=>this.item.i(`zoom`).zoomOut(),resetZoom:()=>this.item.i(`zoom`).reset()}}initClasses(){return{main:{},window:this.naming.getSubClass(`window`),body:this.naming.getSubClass(`body`),toolbar:this.naming.getSubClass(`toolbar`),counter:this.naming.getSubClass(`counter`),actions:this.naming.getSubClass(`actions`),download:this.naming.getSubClass(`download`),zoomOut:this.naming.getSubClass(`zoomOut`),zoomReset:this.naming.getSubClass(`zoomReset`),zoomIn:this.naming.getSubClass(`zoomIn`),hide:this.naming.getSubClass(`hide`),close:this.naming.getSubClass(`close`),carousel:this.naming.getSubClass(`carousel`),slide:this.naming.getSubClass(`slide`),file:this.naming.getSubClass(`file`),imageZoom:this.naming.getSubClass(`imageZoom`),caption:this.naming.getSubClass(`caption`),galleryThumbnails:this.naming.getSubClass(`galleryThumbnails`)}}initRender(){return this.item.i(`window`).render({control:e=>this.initSlot(`control`,void 0,{...e,openAt:this.item.i(`open`).open}),default:this.renderBody},d(this.getAttrs(),this.getRootBindings(!1)))}renderButton=(e,t)=>this.components?.render(`button`,d(t,{class:this.classes?.value[e]}),void 0,e)??[]}})))()}var oi;function si(){return(si=j((()=>{or(),oi=cr})))()}var ci;function li(){return(li=j((()=>{ur(),ci=ei})))()}var T;function E(){return(E=j((()=>{w(),T={...ii}})))()}var ui;function di(){return(di=j((()=>{l(),w(),an(),dn(),ae(),si(),sn(),li(),nn(),E(),ui=rr({name:`D1Gallery`,inheritAttrs:!1,__name:`D1Gallery`,props:dr({carouselAttrs:{},galleryThumbnailsAttrs:{},imageZoomAttrs:{},disabled:{type:Boolean},autoClose:{type:Boolean},disableFocusReturn:{type:Boolean},windowAttrs:{},ariaLabel:{},modelSelected:{},"onUpdate:selected":{type:[Function,Array]},"onUpdate:modelSelected":{type:[Function,Array]},textDownload:{type:[String,Function]},textGalleryCounter:{type:[String,Function]},textGallery:{type:[String,Function]},textHide:{type:[String,Function]},textSlide:{type:[String,Function]},textZoomIn:{type:[String,Function]},textZoomOut:{type:[String,Function]},textZoomReset:{type:[String,Function]},list:{},open:{type:Boolean},modelOpen:{type:Boolean},selected:{},loop:{type:Boolean},showArrows:{type:Boolean},showCounter:{type:Boolean},showThumbnails:{type:Boolean},showZoomControls:{type:Boolean},showDownload:{type:Boolean},showHideButton:{type:Boolean},hideDelay:{},maxZoom:{},zoomStep:{},collageBarAttrs:{},iconClose:{},iconHide:{},iconDownload:{},iconZoomIn:{},iconZoomOut:{},iconZoomReset:{},buttonCloseAttrs:{},buttonHideAttrs:{},buttonDownloadAttrs:{},buttonZoomInAttrs:{},buttonZoomOutAttrs:{},buttonZoomResetAttrs:{}},T),emits:[`update:open`,`update:modelOpen`,`update:selected`,`update:modelSelected`,`change`,`window`,`zoom`],setup(e,{expose:t,emit:n}){let r=p(()=>({main:{"d1-gallery":!0},body:{"d1-gallery__body":!0,"d1-dark":!0}})),i=p(()=>({})),a=p(()=>({roundedFull:!0,secondary:!0,blur:!0,size:`sm`})),O=new ai(`d1.gallery`,e,{emits:n,classes:r,styles:i,components:{button:on,carousel:er,collageBar:ir,galleryThumbnails:oi,icon:cn,imageZoom:ci,window:rn},compMod:{zoomOut:a,zoomReset:a,zoomIn:a,download:a,hide:a,close:a,collageBar:{textAlign:`center`},carousel:{buttonPreviousAttrs:{blur:!0},buttonNextAttrs:{blur:!0}}}}),s=O.render();return t(O.expose()),s}})})))()}var D;function ea(){return(ea=j((()=>{di(),D=ui})))()}var ta,na,ra,o;function ia(){return(ia=j((()=>{tn(),E(),ta=[{name:`ariaLabel`,type:`string`},{name:`autoClose`,type:`boolean`},{name:`buttonCloseAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonDownloadAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonHideAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonZoomInAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonZoomOutAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonZoomResetAttrs`,type:`ConstrBind<ButtonProps>`},{name:`carouselAttrs`,type:`ConstrBind<CarouselProps>`},{name:`collageBarAttrs`,type:`ConstrBind<CollageBarPropsBasic>`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`galleryThumbnailsAttrs`,type:`ConstrBind<GalleryThumbnailsProps>`},{name:`hideDelay`,type:`string | number`},{name:`iconClose`,type:`IconValue<IconProps>`},{name:`iconDownload`,type:`IconValue<IconProps>`},{name:`iconHide`,type:`IconValue<IconProps>`},{name:`iconZoomIn`,type:`IconValue<IconProps>`},{name:`iconZoomOut`,type:`IconValue<IconProps>`},{name:`iconZoomReset`,type:`IconValue<IconProps>`},{name:`imageZoomAttrs`,type:`ConstrBind<ImageZoomProps>`},{name:`list`,type:`GalleryItem[]`},{name:`loop`,type:`boolean`},{name:`maxZoom`,type:`number`},{name:`modelOpen`,type:`boolean`},{name:`modelSelected`,type:`string | number`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<number>`},{name:`open`,type:`boolean`},{name:`selected`,type:`string | number`},{name:`showArrows`,type:`boolean`},{name:`showCounter`,type:`boolean`},{name:`showDownload`,type:`boolean`},{name:`showHideButton`,type:`boolean`},{name:`showThumbnails`,type:`boolean`},{name:`showZoomControls`,type:`boolean`},{name:`textDownload`,type:`TextValue`},{name:`textGallery`,type:`TextValue`},{name:`textGalleryCounter`,type:`TextValue`},{name:`textHide`,type:`TextValue`},{name:`textSlide`,type:`TextValue`},{name:`textZoomIn`,type:`TextValue`},{name:`textZoomOut`,type:`TextValue`},{name:`textZoomReset`,type:`TextValue`},{name:`windowAttrs`,type:`ConstrBind<WindowProps>`},{name:`zoomStep`,type:`number`}],na=[{name:`caption`,properties:[{name:`props`,type:`(GallerySlotCaption) | undefined`}]},{name:`control`,properties:[{name:`props`,type:`(GallerySlotControl) | undefined`}]}],ra=[{name:`change`,properties:[{name:`selected`,type:`number`},{name:`item`,type:`GalleryItem | undefined`}]},{name:`update:modelOpen`,description:`Update model open event/ Событие обновления открытия модели`,properties:[{name:`value`,type:`boolean`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:open`,description:`Update open event/ Событие обновления открытия`,properties:[{name:`value`,type:`boolean`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]},{name:`window`,properties:[{name:`options`,type:`WindowEmitOptions`}]},{name:`zoom`,properties:[{name:`zoom`,type:`number`}]}],o={component:`Gallery`,props:ta,slots:na,events:ra,defaults:T,wikiDesign:ut}})))()}var k;function A(){return(A=j((()=>{ct(),dt(),ia(),k=new st(o.component,o.props,o.defaults,o.wikiDesign,lt,de)})))()}var t=e({Gallery:()=>B,GalleryDownload:()=>G,GalleryEventChange:()=>q,GalleryEventWindow:()=>J,GalleryEventZoom:()=>Y,GalleryExposeApi:()=>X,GalleryFiles:()=>K,GalleryInterface:()=>W,GalleryLoop:()=>H,GalleryMinimal:()=>U,GallerySlots:()=>Z,GalleryTestProps:()=>Q,GalleryVModel:()=>V,__namedExportsOrder:()=>oa,default:()=>aa}),M,N,P,F,I,L,R,z,aa,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,oa;function $(){return($=j((()=>{le(),ea(),A(),l(),dt(),te(),M=`https://picsum.photos/id/10/1600/1000`,N=`https://picsum.photos/id/11/1600/1000`,P=`https://picsum.photos/id/29/900/1400`,{expect:F,within:I,userEvent:L,waitFor:R,fireEvent:z}=__STORYBOOK_MODULE_TEST__,aa={title:`Ui/Gallery`,component:D,parameters:{design:`d1`,docs:{description:{component:k.getDescription()}}},argTypes:k.getWiki(),args:k.getValues()},B={render:e=>({components:{D1Gallery:D},setup:()=>({args:e}),template:`
      <D1Gallery v-bind="args" :list="[{ image: image1 }, { image: image2 }]">
      <template #control="{ binds, openAt }">
        <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
      </template>
    </D1Gallery>
    `}),play:async({canvasElement:e})=>{let t=I(e);await F(t.getByRole(`button`,{name:`Open`})).toBeInTheDocument()}},V={name:`Двусторонняя связь`,render:()=>({components:{D1Gallery:D},setup(){return{list:[{image:M,alt:`First`,caption:`First caption`},{image:N,alt:`Second`,caption:`Second caption`},{image:P,alt:`Third`}],open:s(!1),selected:s(1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="open = true; selected = 2">Open the second</button>
          <div class="wiki-storybook-card">open: {{ open }}, selected: {{ selected }}</div>
          <D1Gallery :list="list" v-model:open="open" v-model:selected="selected">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e);await(async e=>L.click(t.getByRole(`button`,{name:e})))(`Open the second`),await(async e=>{await R(()=>F(r(`.d1-gallery__counter`)).toHaveTextContent(e)),await new Promise(e=>requestAnimationFrame(()=>e(void 0)))})(`2 / 3`),await(async e=>z.keyDown(r(`.d1-gallery__body`),{key:e}))(`ArrowRight`),await R(()=>F(t.getByText(`open: true, selected: 3`)).toBeInTheDocument()),await new Promise(e=>setTimeout(e,200)),await L.click(r(`[data-gallery-close]`)),await R(()=>F(n()).toBeNull()),await R(()=>F(t.getByText(`open: false, selected: 3`)).toBeInTheDocument(),{timeout:3e3})}},H={name:`Зацикливание`,render:()=>({components:{D1Gallery:D},setup(){return{list:[{image:M,alt:`First`,caption:`First caption`},{image:N,alt:`Second`,caption:`Second caption`},{image:P,alt:`Third`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list" loop>
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(3)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e),i=()=>r(`.d1-gallery__counter`),a=async e=>L.click(t.getByRole(`button`,{name:e})),O=async e=>{await R(()=>F(i()).toHaveTextContent(e)),await new Promise(e=>requestAnimationFrame(()=>e(void 0)))},s=async e=>z.keyDown(r(`.d1-gallery__body`),{key:e});await a(`Open`),await O(`3 / 3`),await s(`ArrowRight`),await R(()=>F(i()).toHaveTextContent(`1 / 3`)),await s(`ArrowLeft`),await R(()=>F(i()).toHaveTextContent(`3 / 3`)),await new Promise(e=>setTimeout(e,200)),await L.click(r(`[data-gallery-close]`)),await R(()=>F(n()).toBeNull())}},U={name:`Только изображение`,render:()=>({components:{D1Gallery:D},setup(){return{list:[{image:M,alt:`First`,caption:`First caption`},{image:N,alt:`Second`,caption:`Second caption`},{image:P,alt:`Third`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list" :show-arrows="false" :show-counter="false" :show-thumbnails="false" :show-zoom-controls="false">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e);await(async e=>L.click(t.getByRole(`button`,{name:e})))(`Open`),await R(()=>F(r(`[data-gallery-close]`)).toBeInTheDocument()),await new Promise(e=>requestAnimationFrame(()=>e(void 0))),await F(r(`.d1-gallery__counter`)).toHaveTextContent(``),await F(r(`.d1-gallery__zoomIn`)).toBeNull(),await F(r(`.d1-gallery__galleryThumbnails`)).toBeNull(),await F(n()?.querySelector(`[aria-label="Next"]`)).toBeNull(),await new Promise(e=>setTimeout(e,200)),await L.click(r(`[data-gallery-close]`)),await R(()=>F(n()).toBeNull())}},W={name:`Скрытие интерфейса`,render:()=>({components:{D1Gallery:D},setup(){return{list:[{image:M,alt:`First`},{image:N,alt:`Second`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list" :hide-delay="1500" show-download>
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e);await L.click(t.getByRole(`button`,{name:`Open`})),await R(()=>F(r(`.d1-gallery__download`)).toHaveAttribute(`download`)),await new Promise(e=>requestAnimationFrame(()=>e(void 0))),await L.click(r(`.d1-gallery__hide`)),await R(()=>F(r(`.d1-gallery__body`)).toHaveAttribute(`data-gallery-hidden`)),await z.pointerDown(r(`.d1-gallery__body`)),await R(()=>F(r(`.d1-gallery__body`)).not.toHaveAttribute(`data-gallery-hidden`)),await new Promise(e=>setTimeout(e,200)),await L.click(r(`[data-gallery-close]`)),await R(()=>F(n()).toBeNull())}},G={name:`Кнопка скачивания`,render:()=>({components:{D1Gallery:D},setup(){return{list:[{image:M,alt:`With download`,download:M},{image:N,alt:`Without download`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e);await L.click(t.getByRole(`button`,{name:`Open`})),await(async e=>{await R(()=>F(r(`.d1-gallery__counter`)).toHaveTextContent(e)),await new Promise(e=>requestAnimationFrame(()=>e(void 0)))})(`1 / 2`),await F(r(`.d1-gallery__download`)).toHaveAttribute(`href`,`https://picsum.photos/id/10/1600/1000`),await F(r(`.d1-gallery__download`)).toHaveAttribute(`download`),await(async e=>z.keyDown(r(`.d1-gallery__body`),{key:e}))(`ArrowRight`),await R(()=>F(r(`.d1-gallery__download`)).toBeNull()),await new Promise(e=>setTimeout(e,200)),await L.click(r(`[data-gallery-close]`)),await R(()=>F(n()).toBeNull())}},K={name:`PDF и другие файлы`,render:()=>({components:{D1Gallery:D},setup(){return{list:[{image:en,alt:`Document`},{image:M,alt:`Photo`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e);await L.click(t.getByRole(`button`,{name:`Open`})),await(async e=>{await R(()=>F(r(`.d1-gallery__counter`)).toHaveTextContent(e)),await new Promise(e=>requestAnimationFrame(()=>e(void 0)))})(`1 / 2`),await R(()=>F(r(`.d1-gallery__file`)).toBeInTheDocument()),await F(r(`.d1-gallery__file`)).toHaveAttribute(`aria-label`,`Document`),await F(r(`.d1-gallery__download`)).toHaveAttribute(`href`,en),await F(r(`.d1-gallery__zoomIn`)).toHaveAttribute(`aria-disabled`,`true`),await(async e=>z.keyDown(r(`.d1-gallery__body`),{key:e}))(`ArrowRight`),await R(()=>F(r(`.d1-gallery__download`)).toBeNull()),await new Promise(e=>setTimeout(e,200)),await L.click(r(`[data-gallery-close]`)),await R(()=>F(n()).toBeNull())}},q={name:`Событие смены изображения`,render:()=>({components:{D1Gallery:D},setup(){let e=[{image:M,alt:`First`,caption:`First caption`},{image:N,alt:`Second`,caption:`Second caption`},{image:P,alt:`Third`}],t=s(`No event`);return{list:e,message:t,onChange:(e,n)=>{t.value=e+` `+n?.alt}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1Gallery :list="list" @change="onChange">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e);await(async e=>L.click(t.getByRole(`button`,{name:e})))(`Open`),await(async e=>{await R(()=>F(r(`.d1-gallery__counter`)).toHaveTextContent(e)),await new Promise(e=>requestAnimationFrame(()=>e(void 0)))})(`1 / 3`),await(async e=>z.keyDown(r(`.d1-gallery__body`),{key:e}))(`ArrowRight`),await R(()=>F(t.getByText(`2 Second`)).toBeInTheDocument()),await new Promise(e=>setTimeout(e,200)),await L.click(r(`[data-gallery-close]`)),await R(()=>F(n()).toBeNull())}},J={name:`Событие окна`,render:()=>({components:{D1Gallery:D},setup(){let e=[{image:M,alt:`First`,caption:`First caption`},{image:N,alt:`Second`,caption:`Second caption`},{image:P,alt:`Third`}],t=s(`No event`);return{list:e,message:t,onWindow:e=>{t.value=`open: `+e.open}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1Gallery :list="list" @window="onWindow">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e);await(async e=>L.click(t.getByRole(`button`,{name:e})))(`Open`),await(async e=>{await R(()=>F(r(`.d1-gallery__counter`)).toHaveTextContent(e)),await new Promise(e=>requestAnimationFrame(()=>e(void 0)))})(`1 / 3`),await R(()=>F(t.getByText(`open: true`)).toBeInTheDocument()),await new Promise(e=>setTimeout(e,200)),await L.click(r(`[data-gallery-close]`)),await R(()=>F(n()).toBeNull()),await R(()=>F(t.getByText(`open: false`)).toBeInTheDocument(),{timeout:3e3})}},Y={name:`Событие масштаба`,render:()=>({components:{D1Gallery:D},setup(){let e=[{image:M,alt:`First`,caption:`First caption`},{image:N,alt:`Second`,caption:`Second caption`},{image:P,alt:`Third`}],t=s(`No event`);return{list:e,message:t,onZoom:e=>{t.value=`Zoom: `+e}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1Gallery :list="list" @zoom="onZoom">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e);await(async e=>L.click(t.getByRole(`button`,{name:e})))(`Open`),await(async e=>{await R(()=>F(r(`.d1-gallery__counter`)).toHaveTextContent(e)),await new Promise(e=>requestAnimationFrame(()=>e(void 0)))})(`1 / 3`),await L.click(r(`.d1-gallery__zoomIn`)),await R(()=>F(t.getByText(`Zoom: 1.5`)).toBeInTheDocument()),await new Promise(e=>setTimeout(e,200)),await L.click(r(`[data-gallery-close]`)),await R(()=>F(n()).toBeNull())}},X={name:`Методы`,render:()=>({components:{D1Gallery:D},setup(){return{list:[{image:M,alt:`First`,caption:`First caption`},{image:N,alt:`Second`,caption:`Second caption`},{image:P,alt:`Third`}],element:s(),state:s(``),onZoom:()=>void 0}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="element?.toOpen(2)">toOpen(2)</button>
            <button type="button" class="wiki-storybook-button" @click="element?.next()">next()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.previous()">previous()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.setSelected(3)">setSelected(3)</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomIn()">zoomIn()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomOut()">zoomOut()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.resetZoom()">resetZoom()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.toClose()">toClose()</button>
            <button type="button" class="wiki-storybook-button" @click="state = element?.getOpen() + ' ' + element?.getSelected()">getOpen()</button>
          </div>
          <div class="wiki-storybook-card">{{ state }}</div>
          <D1Gallery ref="element" :list="list" @zoom="onZoom"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e),i=()=>r(`.d1-gallery__counter`),a=async e=>{await R(()=>F(i()).toHaveTextContent(e)),await new Promise(e=>requestAnimationFrame(()=>e(void 0)))},O=async e=>z.click(t.getByText(e,{selector:`button`}));await O(`toOpen(2)`),await a(`2 / 3`),await O(`next()`),await R(()=>F(i()).toHaveTextContent(`3 / 3`)),await O(`previous()`),await R(()=>F(i()).toHaveTextContent(`2 / 3`)),await O(`setSelected(3)`),await R(()=>F(i()).toHaveTextContent(`3 / 3`)),await O(`zoomIn()`),await R(()=>F(r(`.d1-gallery__zoomOut`)).not.toHaveAttribute(`aria-disabled`,`true`)),await O(`zoomOut()`),await R(()=>F(r(`.d1-gallery__zoomOut`)).toHaveAttribute(`aria-disabled`,`true`)),await O(`zoomIn()`),await O(`resetZoom()`),await R(()=>F(r(`.d1-gallery__zoomReset`)).toHaveAttribute(`aria-disabled`,`true`)),await O(`toClose()`),await R(()=>F(n()).toBeNull()),await z.click(t.getByText(`getOpen()`,{selector:`button`})),await R(()=>F(t.getByText(`false 3`)).toBeInTheDocument())}},Z={name:`Слоты`,render:()=>({components:{D1Gallery:D},setup(){return{list:[{image:M,alt:`First`,caption:`First caption`},{image:N,alt:`Second`,caption:`Second caption`},{image:P,alt:`Third`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(2)">Start from the second</button>
            </template>
            <template #caption="{ item, index }">
              <strong>{{ index }}. {{ item.alt }}</strong>
            </template>
          </D1Gallery>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e);await(async e=>L.click(t.getByRole(`button`,{name:e})))(`Start from the second`),await(async e=>{await R(()=>F(r(`.d1-gallery__counter`)).toHaveTextContent(e)),await new Promise(e=>requestAnimationFrame(()=>e(void 0)))})(`2 / 3`),await F(r(`.d1-gallery__caption`)).toHaveTextContent(`2. Second`),await new Promise(e=>setTimeout(e,200)),await L.click(r(`[data-gallery-close]`)),await R(()=>F(n()).toBeNull())}},Q={name:`Тест: Тексты, иконки, атрибуты и ограничения`,render:()=>({components:{D1Gallery:D},setup(){return{list:[{image:M,alt:`First`,caption:`First caption`},{image:N,alt:`Second`,caption:`Second caption`},{image:P,alt:`Third`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list"
            aria-label="Holiday"
            text-gallery-counter="[index] of [count]"
            text-zoom-in="Closer"
            text-zoom-out="Farther"
            text-zoom-reset="Fit"
            icon-close="close"
            icon-zoom-in="add"
            icon-zoom-out="remove"
            icon-zoom-reset="close"
            :max-zoom="2"
            :zoom-step="1"
            :button-close-attrs="{ 'data-testid': 'close' }"
            :button-zoom-in-attrs="{ 'data-testid': 'in' }"
            :button-zoom-out-attrs="{ 'data-testid': 'out' }"
            :button-zoom-reset-attrs="{ 'data-testid': 'fit' }"
            :carousel-attrs="{ 'data-testid': 'track' }"
            :gallery-thumbnails-attrs="{ 'data-testid': 'strip' }"
            :image-zoom-attrs="{ 'data-testid': 'picture' }"
            :window-attrs="{ 'data-testid': 'layer' }">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=I(e),n=()=>document.querySelector(`.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]`),r=e=>n()?.querySelector(e);await(async e=>L.click(t.getByRole(`button`,{name:e})))(`Open`),await(async e=>{await R(()=>F(r(`.d1-gallery__counter`)).toHaveTextContent(e)),await new Promise(e=>requestAnimationFrame(()=>e(void 0)))})(`1 of 3`),await F(document.querySelector(`[data-testid="layer"]`)).toBeInTheDocument(),await F(r(`[data-testid="close"]`)).toBeInTheDocument(),await F(r(`[data-testid="track"]`)).toBeInTheDocument(),await F(r(`[data-testid="strip"]`)).toBeInTheDocument(),await F(r(`[data-testid="picture"]`)).toBeInTheDocument(),await F(r(`[data-testid="out"]`)).toHaveAttribute(`aria-label`,`Farther`),await F(r(`[data-testid="fit"]`)).toHaveAttribute(`aria-label`,`Fit`),await F(r(`[data-testid="in"]`)).toHaveAttribute(`aria-label`,`Closer`),await L.click(r(`[data-testid="in"]`)),await R(()=>F(r(`[data-testid="in"]`)).toHaveAttribute(`aria-disabled`,`true`)),await new Promise(e=>setTimeout(e,200)),await L.click(r(`[data-gallery-close]`)),await R(()=>F(n()).toBeNull())}},oa=[`Gallery`,`GalleryVModel`,`GalleryLoop`,`GalleryMinimal`,`GalleryInterface`,`GalleryDownload`,`GalleryFiles`,`GalleryEventChange`,`GalleryEventWindow`,`GalleryEventZoom`,`GalleryExposeApi`,`GallerySlots`,`GalleryTestProps`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Gallery },
    setup: () => ({ args }),
    template: \`
      <D1Gallery v-bind="args" :list="[{ image: image1 }, { image: image2 }]">
      <template #control="{ binds, openAt }">
        <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
      </template>
    </D1Gallery>
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Open' })).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя связь',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            const open = ref(false)
            const selected = ref(1)
            return { list, open, selected }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="open = true; selected = 2">Open the second</button>
          <div class="wiki-storybook-card">open: {{ open }}, selected: {{ selected }}</div>
          <D1Gallery :list="list" v-model:open="open" v-model:selected="selected">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }
    const key = async (name: string) => fireEvent.keyDown(find('.d1-gallery__body')!, { key: name })

    await press('Open the second')
    await opened('2 / 3')
    await key('ArrowRight')
    await waitFor(() => expect(canvas.getByText('open: true, selected: 3')).toBeInTheDocument())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
    await waitFor(() => expect(canvas.getByText('open: false, selected: 3')).toBeInTheDocument(), { timeout: 3000 })
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Зацикливание',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list" loop>
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(3)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }
    const key = async (name: string) => fireEvent.keyDown(find('.d1-gallery__body')!, { key: name })

    await press('Open')
    await opened('3 / 3')
    await key('ArrowRight')
    await waitFor(() => expect(counter()).toHaveTextContent('1 / 3'))
    await key('ArrowLeft')
    await waitFor(() => expect(counter()).toHaveTextContent('3 / 3'))

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Только изображение',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list" :show-arrows="false" :show-counter="false" :show-thumbnails="false" :show-zoom-controls="false">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))

    await press('Open')
    await waitFor(() => expect(find('[data-gallery-close]')).toBeInTheDocument())
    await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    await expect(counter()).toHaveTextContent('')
    await expect(find('.d1-gallery__zoomIn')).toBeNull()
    await expect(find('.d1-gallery__galleryThumbnails')).toBeNull()
    await expect(gallery()?.querySelector('[aria-label="Next"]')).toBeNull()

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Скрытие интерфейса',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' }
            ]
            return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list" :hide-delay="1500" show-download>
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)

    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await waitFor(() => expect(find('.d1-gallery__download')).toHaveAttribute('download'))
    await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    await userEvent.click(find('.d1-gallery__hide')!)
    await waitFor(() => expect(find('.d1-gallery__body')).toHaveAttribute('data-gallery-hidden'))
    await fireEvent.pointerDown(find('.d1-gallery__body')!)
    await waitFor(() => expect(find('.d1-gallery__body')).not.toHaveAttribute('data-gallery-hidden'))

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка скачивания',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'With download', download: image1 },
              { image: image2, alt: 'Without download' }
            ]
            return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }
    const key = async (name: string) => fireEvent.keyDown(find('.d1-gallery__body')!, { key: name })

    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await opened('1 / 2')
    await expect(find('.d1-gallery__download')).toHaveAttribute('href', 'https://picsum.photos/id/10/1600/1000')
    await expect(find('.d1-gallery__download')).toHaveAttribute('download')
    await key('ArrowRight')
    await waitFor(() => expect(find('.d1-gallery__download')).toBeNull())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'PDF и другие файлы',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: demoPdf, alt: 'Document' },
              { image: image1, alt: 'Photo' }
            ]
            return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }
    const key = async (name: string) => fireEvent.keyDown(find('.d1-gallery__body')!, { key: name })

    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await opened('1 / 2')
    await waitFor(() => expect(find('.d1-gallery__file')).toBeInTheDocument())
    await expect(find('.d1-gallery__file')).toHaveAttribute('aria-label', 'Document')
    await expect(find('.d1-gallery__download')).toHaveAttribute('href', demoPdf)
    await expect(find('.d1-gallery__zoomIn')).toHaveAttribute('aria-disabled', 'true')
    await key('ArrowRight')
    await waitFor(() => expect(find('.d1-gallery__download')).toBeNull())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Событие смены изображения',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            const message = ref('No event')
            const onChange = (selected: number, item?: GalleryItem) => {
              message.value = selected + ' ' + item?.alt
            }
            return { list, message, onChange }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1Gallery :list="list" @change="onChange">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }
    const key = async (name: string) => fireEvent.keyDown(find('.d1-gallery__body')!, { key: name })

    await press('Open')
    await opened('1 / 3')
    await key('ArrowRight')
    await waitFor(() => expect(canvas.getByText('2 Second')).toBeInTheDocument())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Событие окна',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            const message = ref('No event')
            const onWindow = (options: WindowEmitOptions) => {
              message.value = 'open: ' + options.open
            }
            return { list, message, onWindow }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1Gallery :list="list" @window="onWindow">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }

    await press('Open')
    await opened('1 / 3')
    await waitFor(() => expect(canvas.getByText('open: true')).toBeInTheDocument())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
    await waitFor(() => expect(canvas.getByText('open: false')).toBeInTheDocument(), { timeout: 3000 })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Событие масштаба',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            const message = ref('No event')
            const onZoom = (zoom: number) => {
              message.value = 'Zoom: ' + zoom
            }
            return { list, message, onZoom }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1Gallery :list="list" @zoom="onZoom">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }

    await press('Open')
    await opened('1 / 3')
    await userEvent.click(find('.d1-gallery__zoomIn')!)
    await waitFor(() => expect(canvas.getByText('Zoom: 1.5')).toBeInTheDocument())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Методы',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            const element = ref<GalleryExpose>()
            const state = ref('')
            const onZoom = () => undefined
            return { list, element, state, onZoom }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="element?.toOpen(2)">toOpen(2)</button>
            <button type="button" class="wiki-storybook-button" @click="element?.next()">next()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.previous()">previous()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.setSelected(3)">setSelected(3)</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomIn()">zoomIn()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomOut()">zoomOut()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.resetZoom()">resetZoom()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.toClose()">toClose()</button>
            <button type="button" class="wiki-storybook-button" @click="state = element?.getOpen() + ' ' + element?.getSelected()">getOpen()</button>
          </div>
          <div class="wiki-storybook-card">{{ state }}</div>
          <D1Gallery ref="element" :list="list" @zoom="onZoom"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }

    const click = async (name: string) => fireEvent.click(canvas.getByText(name, { selector: 'button' }))

    await click('toOpen(2)')
    await opened('2 / 3')
    await click('next()')
    await waitFor(() => expect(counter()).toHaveTextContent('3 / 3'))
    await click('previous()')
    await waitFor(() => expect(counter()).toHaveTextContent('2 / 3'))
    await click('setSelected(3)')
    await waitFor(() => expect(counter()).toHaveTextContent('3 / 3'))
    await click('zoomIn()')
    await waitFor(() => expect(find('.d1-gallery__zoomOut')).not.toHaveAttribute('aria-disabled', 'true'))
    await click('zoomOut()')
    await waitFor(() => expect(find('.d1-gallery__zoomOut')).toHaveAttribute('aria-disabled', 'true'))
    await click('zoomIn()')
    await click('resetZoom()')
    await waitFor(() => expect(find('.d1-gallery__zoomReset')).toHaveAttribute('aria-disabled', 'true'))
    await click('toClose()')
    await waitFor(() => expect(gallery()).toBeNull())
    await fireEvent.click(canvas.getByText('getOpen()', { selector: 'button' }))
    await waitFor(() => expect(canvas.getByText('false 3')).toBeInTheDocument())
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(2)">Start from the second</button>
            </template>
            <template #caption="{ item, index }">
              <strong>{{ index }}. {{ item.alt }}</strong>
            </template>
          </D1Gallery>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }

    await press('Start from the second')
    await opened('2 / 3')
    await expect(find('.d1-gallery__caption')).toHaveTextContent('2. Second')

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Тексты, иконки, атрибуты и ограничения',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list"
            aria-label="Holiday"
            text-gallery-counter="[index] of [count]"
            text-zoom-in="Closer"
            text-zoom-out="Farther"
            text-zoom-reset="Fit"
            icon-close="close"
            icon-zoom-in="add"
            icon-zoom-out="remove"
            icon-zoom-reset="close"
            :max-zoom="2"
            :zoom-step="1"
            :button-close-attrs="{ 'data-testid': 'close' }"
            :button-zoom-in-attrs="{ 'data-testid': 'in' }"
            :button-zoom-out-attrs="{ 'data-testid': 'out' }"
            :button-zoom-reset-attrs="{ 'data-testid': 'fit' }"
            :carousel-attrs="{ 'data-testid': 'track' }"
            :gallery-thumbnails-attrs="{ 'data-testid': 'strip' }"
            :image-zoom-attrs="{ 'data-testid': 'picture' }"
            :window-attrs="{ 'data-testid': 'layer' }">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }

    await press('Open')
    await opened('1 of 3')
    await expect(document.querySelector('[data-testid="layer"]')).toBeInTheDocument()
    await expect(find('[data-testid="close"]')).toBeInTheDocument()
    await expect(find('[data-testid="track"]')).toBeInTheDocument()
    await expect(find('[data-testid="strip"]')).toBeInTheDocument()
    await expect(find('[data-testid="picture"]')).toBeInTheDocument()
    await expect(find('[data-testid="out"]')).toHaveAttribute('aria-label', 'Farther')
    await expect(find('[data-testid="fit"]')).toHaveAttribute('aria-label', 'Fit')
    await expect(find('[data-testid="in"]')).toHaveAttribute('aria-label', 'Closer')
    await userEvent.click(find('[data-testid="in"]')!)
    await waitFor(() => expect(find('[data-testid="in"]')).toHaveAttribute('aria-disabled', 'true'))

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{J as a,K as c,U as d,Z as f,A as g,k as h,q as i,W as l,$ as m,B as n,Y as o,V as p,G as r,X as s,t,H as u};