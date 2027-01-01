import{n as N,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as n,J as r,Pr as i,Tn as a,Tr as o,V,Vn as c,Yn as l,b,dr as ee,rr as te,vi as ne,w as re,yi as ie}from"./iframe-iCmjGDZ9.js";import{t as ae}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d as oe,f as se,n as ce,o as le,s as ue,t as de}from"./wiki-DYkaeY2K.js";import{n as et,t as tt}from"./Button-DAdgroZg.js";import{a as nt,c as rt,i as it,n as at,o as ot,r as st,s as ct,t as lt}from"./CarouselPagination-BCdBnE4I.js";function d(e){if(e===void 0)return;if(typeof e==`number`)return Number.isFinite(e)&&e>=0?`${e}px`:void 0;if(!n(e))return;let t=e.trim();if(t&&!t.startsWith(`-`))return/^\d+(\.\d+)?$/.test(t)?`${t}px`:t}var f,p,m,h,g,_;function v(){return(v=N((()=>{c(),b(),rt(),f=3,p=16,m=class extends re{props;naming;track;onLayoutChange;constructor(e,t,n,r){super(),this.props=e,this.naming=t,this.track=n,this.onLayoutChange=r}viewportSize=i(0);measuredGap=i(0);measuredVisible=i(0);get styles(){let e={};this.props.itemAuto||(e[this.naming.getStyle(`columns`)]=String(this.getColumns()));let t=d(this.props.gap);if(t!==void 0&&(e[this.naming.getStyle(`gap`)]=t),this.isPeekEnabled()&&typeof this.props.peek!=`boolean`){let t=d(this.props.peek);t!==void 0&&(e[this.naming.getStyle(`peek`)]=t)}return e}isPeekActive(){return this.props.itemAuto||!this.isPeekEnabled()?!1:this.track().getTotal()>this.getColumns()}getColumns(){if(this.props.itemAuto)return Math.max(1,this.measuredVisible.value||1);if(this.props.columns!==void 0){let e=Math.floor(r(this.props.columns));if(Number.isFinite(e)&&e>=1)return e}let e=this.parseItemWidthPixels();if(e&&this.viewportSize.value>0){let t=this.measuredGap.value,n=Math.floor((this.viewportSize.value+t)/(e+t));return Math.max(1,n)}return f}getMaxIndex(){let e=this.track().getTotal();return e<=0?1:this.props.snapAlign===`center`?e:Math.max(1,e-Math.max(1,this.getVisibleCount())+1)}getPaginationCount(){return this.getStops().length}getPaginationSelected(e){let t=this.getStops();if(t.length<=1)return 1;let n=0,r=1/0;for(let i=0;i<t.length;i++){let a=t[i]??1,o=Math.abs(a-e);o<r&&(r=o,n=i)}return n+1}getSlideByPagination(e){let t=this.getStops();return t.length===0?1:t[Math.max(1,Math.min(t.length,Math.floor(e)))-1]??1}getStep(){let e=Math.max(1,this.getVisibleCount()),t=this.props.step;if(t===`page`)return e;if(t===`overlap`)return Math.max(1,e-1);let n=Math.floor(r(t??1));return!Number.isFinite(n)||n<1?1:Math.min(n,e)}getStops(){if(this.track().getTotal()<=0)return[];let e=this.getMaxIndex();if(e<=1)return[1];let t=this.getStep(),n=[];for(let r=1;r<e;r+=t)n.push(r);return n[n.length-1]!==e&&n.push(e),n}getVisibleCount(){let e=this.track().getTotal();return e<=0?0:Math.min(Math.max(1,this.getColumns()),e)}update=()=>{let e=this.track().getElement();if(!e||!a())return;let t=!!this.props.vertical,n=t?e.clientHeight:e.clientWidth;if(this.viewportSize.value=n,typeof getComputedStyle==`function`){let n=getComputedStyle(e),r=t?n.rowGap:n.columnGap,i=Number.parseFloat(r);this.measuredGap.value=Number.isFinite(i)?i:0}if(this.props.itemAuto){let n=this.track().getSlides(),r=e.getBoundingClientRect(),i=0;for(let e=0;e<n.length;e++){let a=n[e];if(!a)continue;let o=a.getBoundingClientRect();(t?o.bottom>r.top+1&&o.top<r.bottom-1:o.right>r.left+1&&o.left<r.right-1)&&(i+=1)}this.measuredVisible.value=Math.max(1,i)}};onMounted=()=>{this.stopWatch(),this.registerWatch(o(()=>[this.props.columns,this.props.itemWidth,this.props.itemAuto,this.props.gap,this.props.peek,this.props.snapAlign,this.props.vertical],()=>{this.onLayoutChange?.()},{flush:`post`}))};isPeekEnabled(){let e=this.props.peek;if(e===!0)return!0;if(typeof e==`number`)return Number.isFinite(e)&&e>0;if(n(e)){let t=e.trim();return!(!t||t.startsWith(`-`)||/^0+(\.0+)?([a-z%]+)?$/i.test(t))}return!1}parseItemWidthPixels(){let e=this.props.itemWidth;if(typeof e==`number`)return Number.isFinite(e)&&e>0?e:void 0;if(n(e)){let t=e.trim();if(/^\d+(\.\d+)?(px)?$/.test(t)){let e=Number.parseFloat(t);return Number.isFinite(e)&&e>0?e:void 0}if(/^\d+(\.\d+)?rem$/i.test(t)){let e=Number.parseFloat(t);return!Number.isFinite(e)||e<=0?void 0:e*(a()&&typeof getComputedStyle==`function`&&Number.parseFloat(getComputedStyle(document.documentElement).fontSize)||p)}}}},h=class extends ct{isUpdatingLayout=!1;constructorItems={...this.getSharedItems(this.emits),layout:{item:m,conditions:()=>!0,parameters:()=>[this.props,this.naming,()=>this.i(`track`),()=>this.onLayoutChange()]}};constructor(e,t,n,r,i,a,o,V=!0){super(e,t,n,r,i,a,o,V)}get classes(){return{...super.classes,[this.naming.getStatusClass(`peek`)]:this.i(`layout`).isPeekActive()}}get styles(){return{...super.styles,...this.i(`layout`).styles}}getPaginationCount(){return this.i(`layout`).getPaginationCount()}getPaginationSelected(){return this.i(`layout`).getPaginationSelected(this.i(`selected`).get())}getVisibleCount(){return this.i(`layout`).getVisibleCount()}onPaginationSelect=e=>{let t=this.i(`layout`).getSlideByPagination(e);this.i(`selected`).set(t),this.callInstance(`autoplay`,e=>e.onInteraction())};getMaxIndex(){return this.i(`layout`).getMaxIndex()}getStep(e){return this.i(`layout`).getStep()}onTrackMetricsChange(){this.i(`layout`).update()}onLayoutChange(){if(!this.isUpdatingLayout){this.isUpdatingLayout=!0;try{this.i(`layout`).update(),this.callInstance(`selected`,e=>e.clamp()),this.callInstance(`track`,e=>e.updateMetrics())}finally{this.isUpdatingLayout=!1}}}},g=class extends nt{item;constructor(e,t,n,r=h){super(e,t,n),this.item=this.createLogic(r)}initClasses(){return{main:this.item.classes,viewport:this.naming.getSubClass(`viewport`),track:this.naming.getSubClass(`track`),item:this.naming.getSubClass(`item`),controls:this.naming.getSubClass(`controls`),previous:this.naming.getSubClass(`previous`),next:this.naming.getSubClass(`next`),autoplay:this.naming.getSubClass(`autoplay`),pagination:this.naming.getSubClass(`pagination`)}}},_={...ot,step:1,hideUnselected:!1,snap:`mandatory`,snapAlign:`start`,snapStop:`normal`,arrowsPosition:`inside`,paginationPosition:`outside`,align:`stretch`}})))()}var y,u;function x(){return(x=N((()=>{v(),y={snap:[`mandatory`,`proximity`,`none`],snapAlign:[`start`,`center`,`end`,`none`],snapStop:[`normal`,`always`],arrowsPosition:[`inside`,`outside`,`bottom`,`top`],paginationPosition:[`inside`,`outside`,`top`],align:[`stretch`,`start`,`center`,`end`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},u={..._,iconArrowLeft:`chevron_left`,iconArrowRight:`chevron_right`,iconArrowUp:`keyboard_arrow_up`,iconArrowDown:`keyboard_arrow_down`,iconPlay:`play_arrow`,iconPause:`pause`,snap:`mandatory`,snapAlign:`start`,snapStop:`normal`,arrowsPosition:`inside`,paginationPosition:`outside`,align:`stretch`}})))()}var S;function C(){return(C=N((()=>{c(),b(),v(),et(),it(),at(),x(),S=te({name:`D1CarouselMultiple`,inheritAttrs:!1,__name:`D1CarouselMultiple`,props:ee({modelSelected:{},"onUpdate:selected":{type:[Function,Array]},"onUpdate:modelSelected":{type:[Function,Array]},textCarousel:{type:[String,Function]},textPrevious:{type:[String,Function]},textNext:{type:[String,Function]},textPause:{type:[String,Function]},textPlay:{type:[String,Function]},textPagination:{type:[String,Function]},textSlide:{type:[String,Function]},ariaLabel:{},control:{type:Boolean},carouselItemAttrs:{},carouselPaginationAttrs:{},selected:{},list:{},loop:{type:Boolean},autoplay:{type:[Boolean,Number]},autoplayDelay:{},autoplayDirection:{},autoplayOnHover:{type:Boolean},pauseOnHover:{type:Boolean},pauseOnFocus:{type:Boolean},pauseOnInteraction:{type:Boolean},showArrows:{type:Boolean},hideDisabledArrows:{type:Boolean},hideArrowsIfFit:{type:Boolean},showPagination:{type:Boolean},showAutoplayControl:{type:Boolean},drag:{type:Boolean},wheel:{type:Boolean},smooth:{type:Boolean},hideUnselected:{type:Boolean},tag:{},iconArrowLeft:{},iconArrowRight:{},iconArrowUp:{},iconArrowDown:{},iconPlay:{},iconPause:{},buttonPreviousAttrs:{},buttonNextAttrs:{},buttonAutoplayAttrs:{},columns:{},itemWidth:{},gap:{},peek:{type:[Boolean,Number,String]},step:{},itemAuto:{type:Boolean},vertical:{type:Boolean},bleed:{type:Boolean},snap:{},snapAlign:{},snapStop:{},arrowsPosition:{},paginationPosition:{},align:{},palette:{}},u),emits:[`update:selected`,`update:modelSelected`,`click`,`clickLite`,`clickTo`,`change`,`reachStart`,`reachEnd`,`scroll`,`autoplayChange`],setup(e,{expose:t,emit:n}){let r=e,i=l(()=>({main:{"d1-carouselMultiple":!0,"d1-carouselMultiple--vertical":r.vertical,"d1-carouselMultiple--bleed":r.bleed,[`d1-carouselMultiple--snap--${r.snap}`]:V(y.snap,r.snap),[`d1-carouselMultiple--snapAlign--${r.snapAlign}`]:V(y.snapAlign,r.snapAlign),[`d1-carouselMultiple--snapStop--${r.snapStop}`]:V(y.snapStop,r.snapStop),[`d1-carouselMultiple--arrowsPosition--${r.arrowsPosition}`]:V(y.arrowsPosition,r.arrowsPosition),[`d1-carouselMultiple--paginationPosition--${r.paginationPosition}`]:V(y.paginationPosition,r.paginationPosition),[`d1-carouselMultiple--align--${r.align}`]:V(y.align,r.align),"d1-carouselMultiple--itemAuto":r.itemAuto,[`d1-palette d1-palette--${r.palette}`]:V(y.palette,r.palette)}})),a=l(()=>({})),o=l(()=>({roundedFull:!0,secondary:!0,size:`sm`,blur:r.arrowsPosition===`inside`})),c=new g(`d1.carouselMultiple`,r,{emits:n,classes:i,styles:a,components:{button:tt,carouselItem:st,carouselPagination:lt},compMod:{previous:o,next:o,autoplay:o}}),b=c.render();return t(c.expose()),b}})})))()}var w;function T(){return(T=N((()=>{C(),w=S})))()}var E,D,O,k;function A(){return(A=N((()=>{de(),x(),E=[{name:`align`,type:`string`,option:[`start`,`center`,`end`,`stretch`]},{name:`ariaLabel`,type:`string`},{name:`arrowsPosition`,type:`string`,option:[`inside`,`outside`,`bottom`,`top`]},{name:`autoplay`,type:`number | boolean`},{name:`autoplayDelay`,type:`number`},{name:`autoplayDirection`,type:`string`,option:[`next`,`previous`]},{name:`autoplayOnHover`,type:`boolean`},{name:`bleed`,type:`boolean`},{name:`buttonAutoplayAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonNextAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonPreviousAttrs`,type:`ConstrBind<ButtonProps>`},{name:`carouselItemAttrs`,type:`ConstrBind<CarouselItemProps>`},{name:`carouselPaginationAttrs`,type:`ConstrBind<CarouselPaginationProps>`},{name:`columns`,type:`string | number`},{name:`control`,type:`boolean`},{name:`drag`,type:`boolean`},{name:`gap`,type:`string | number`},{name:`hideArrowsIfFit`,type:`boolean`},{name:`hideDisabledArrows`,type:`boolean`},{name:`hideUnselected`,type:`boolean`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`iconArrowLeft`,type:`IconValue<IconProps>`},{name:`iconArrowRight`,type:`IconValue<IconProps>`},{name:`iconArrowUp`,type:`IconValue<IconProps>`},{name:`iconPause`,type:`IconValue<IconProps>`},{name:`iconPlay`,type:`IconValue<IconProps>`},{name:`itemAuto`,type:`boolean`},{name:`itemWidth`,type:`string | number`},{name:`list`,type:`readonly CarouselItemListItem[]`},{name:`loop`,type:`boolean`},{name:`modelSelected`,type:`string | number`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<number>`},{name:`paginationPosition`,type:`string`,option:[`inside`,`outside`,`top`]},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`pauseOnFocus`,type:`boolean`},{name:`pauseOnHover`,type:`boolean`},{name:`pauseOnInteraction`,type:`boolean`},{name:`peek`,type:`string | number | boolean`},{name:`selected`,type:`string | number`},{name:`showArrows`,type:`boolean`},{name:`showAutoplayControl`,type:`boolean`},{name:`showPagination`,type:`boolean`},{name:`smooth`,type:`boolean`},{name:`snap`,type:`string`,option:[`mandatory`,`proximity`,`none`]},{name:`snapAlign`,type:`string`,option:[`none`,`start`,`center`,`end`]},{name:`snapStop`,type:`string`,option:[`normal`,`always`]},{name:`step`,type:`string`,option:[`page`,`overlap`]},{name:`tag`,type:`string`},{name:`textCarousel`,type:`TextValue`},{name:`textNext`,type:`TextValue`},{name:`textPagination`,type:`TextValue`},{name:`textPause`,type:`TextValue`},{name:`textPlay`,type:`TextValue`},{name:`textPrevious`,type:`TextValue`},{name:`textSlide`,type:`TextValue`},{name:`vertical`,type:`boolean`},{name:`wheel`,type:`boolean`}],D=[{name:`autoplay`,description:`Slot for custom autoplay toggle button / Слот для пользовательской кнопки автовоспроизведения`,properties:[{name:`props`,type:`(CarouselSlotAutoplay) | undefined`}]},{name:`default`,description:`Default slot for slide content / Слот по умолчанию для содержимого слайдов`,properties:[{name:`props`,type:`(CarouselSlotDefault) | undefined`}]},{name:`item`,description:`Slot for customizing each slide rendered from list / Слот для кастомизации каждого слайда из list`,properties:[{name:`props`,type:`(CarouselSlotItem) | undefined`}]},{name:`next`,description:`Slot for custom next control button / Слот для пользовательской кнопки «Вперёд»`,properties:[{name:`props`,type:`(CarouselSlotControl) | undefined`}]},{name:`pagination`,description:`Slot for custom pagination component / Слот для пользовательской пагинации`,properties:[{name:`props`,type:`(CarouselSlotPagination) | undefined`}]},{name:`previous`,description:`Slot for custom previous control button / Слот для пользовательской кнопки «Назад»`,properties:[{name:`props`,type:`(CarouselSlotControl) | undefined`}]}],O=[{name:`autoplayChange`,description:`Emitted when autoplay playing state changes / Вызывается при изменении состояния автовоспроизведения`,properties:[{name:`playing`,type:`boolean`}]},{name:`change`,description:`Emitted when the active slide changes / Вызывается при смене активного слайда`,properties:[{name:`selected`,type:`number`},{name:`detail`,type:`CarouselChangeDetail`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`reachEnd`,description:`Emitted when scrolling reaches the end edge / Вызывается при достижении конечного края`},{name:`reachStart`,description:`Emitted when scrolling reaches the start edge / Вызывается при достижении начального края`},{name:`scroll`,description:`Emitted on track scroll updates / Вызывается при прокрутке дорожки`,properties:[{name:`detail`,type:`CarouselScrollDetail`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]}],k={component:`CarouselMultiple`,props:E,slots:D,events:O,defaults:u,wikiDesign:ce}})))()}var j;function M(){return(M=N((()=>{se(),le(),A(),j=new oe(k.component,k.props,k.defaults,k.wikiDesign,ue,ae)})))()}var t=e({CarouselMultiple:()=>L,CarouselMultipleBasic:()=>R,CarouselMultipleExposeApi:()=>G,CarouselMultipleItemSizing:()=>H,CarouselMultipleLayout:()=>U,CarouselMultiplePeek:()=>B,CarouselMultipleSlots:()=>W,CarouselMultipleStep:()=>s,CarouselMultipleTestColumnsGapPeek:()=>K,CarouselMultipleTestControlsAndVisibility:()=>Y,CarouselMultipleTestEventsAndDefaultSlot:()=>Z,CarouselMultipleTestInteractionAndModes:()=>X,CarouselMultipleTestNamedSlotsAndDrag:()=>Q,CarouselMultipleTestSnapAndAlign:()=>J,CarouselMultipleTestStepModes:()=>q,CarouselMultipleVModel:()=>z,__namedExportsOrder:()=>ut,default:()=>I}),P,F,I,L,R,z,B,s,H,U,W,G,K,q,J,Y,X,Z,Q,ut;function $(){return($=N((()=>{ne(),T(),M(),c(),ie(),{expect:P,userEvent:F}=__STORYBOOK_MODULE_TEST__,I={title:`Ui/CarouselMultiple`,component:w,parameters:{design:`d1`,docs:{description:{component:j.getDescription()}}},argTypes:j.getWiki(),args:j.getValues()},L={render:e=>({components:{D1CarouselMultiple:w},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
      <D1CarouselMultiple v-bind="args" style="width: 100%; height: 320px;" />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-carouselMultiple`);t&&(await P(t).toBeInTheDocument(),await P(t).toHaveAttribute(`role`,`region`),await P(t).toHaveAttribute(`aria-roledescription`,`carousel`))}},R={name:`Базовое использование`,render:()=>({components:{D1CarouselMultiple:w},setup(){return{slides:[{image:`https://picsum.photos/1200/700?random=101`,imageAttrs:{alt:`Slide 1`}},{image:`https://picsum.photos/1200/700?random=102`,imageAttrs:{alt:`Slide 2`}},{image:`https://picsum.photos/1200/700?random=103`,imageAttrs:{alt:`Slide 3`}},{image:`https://picsum.photos/1200/700?random=104`,imageAttrs:{alt:`Slide 4`}},{image:`https://picsum.photos/1200/700?random=105`,imageAttrs:{alt:`Slide 5`}},{image:`https://picsum.photos/1200/700?random=106`,imageAttrs:{alt:`Slide 6`}},{image:`https://picsum.photos/1200/700?random=107`,imageAttrs:{alt:`Slide 7`}},{image:`https://picsum.photos/1200/700?random=108`,imageAttrs:{alt:`Slide 8`}}]}},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <D1CarouselMultiple data-testid="carousel-multiple-basic" :list="slides" :columns="3" style="width: 100%; height: 320px;" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-multiple-basic"]`);await P(t).toBeInTheDocument(),await P(t).toHaveAttribute(`role`,`region`);let n=t?.querySelectorAll(`.d1-carouselMultiple__item`)??[];await P(n.length).toBe(8);let r=t?.querySelector(`.d1-carouselMultiple__next`);await P(r).toBeInTheDocument()}},z={name:`Двусторонняя привязка (v-model:selected)`,render:()=>({components:{D1CarouselMultiple:w},setup(){return{selected:i(1),slides:[{image:`https://picsum.photos/1200/700?random=111`,imageAttrs:{alt:`Slide 1`}},{image:`https://picsum.photos/1200/700?random=112`,imageAttrs:{alt:`Slide 2`}},{image:`https://picsum.photos/1200/700?random=113`,imageAttrs:{alt:`Slide 3`}},{image:`https://picsum.photos/1200/700?random=114`,imageAttrs:{alt:`Slide 4`}},{image:`https://picsum.photos/1200/700?random=115`,imageAttrs:{alt:`Slide 5`}},{image:`https://picsum.photos/1200/700?random=116`,imageAttrs:{alt:`Slide 6`}},{image:`https://picsum.photos/1200/700?random=117`,imageAttrs:{alt:`Slide 7`}},{image:`https://picsum.photos/1200/700?random=118`,imageAttrs:{alt:`Slide 8`}}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="carousel-multiple-vmodel-value">Selected: <strong>{{ selected }}</strong></span>
            <button data-testid="carousel-multiple-go-1" class="wiki-storybook-button" @click="selected = 1">1</button>
            <button data-testid="carousel-multiple-go-3" class="wiki-storybook-button" @click="selected = 3">3</button>
            <button data-testid="carousel-multiple-go-6" class="wiki-storybook-button" @click="selected = 6">6</button>
          </div>
          <D1CarouselMultiple data-testid="carousel-multiple-vmodel" v-model:selected="selected" :list="slides" :columns="3" style="width: 100%; height: 320px;" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-multiple-go-3"]`);t&&await F.click(t),await P(e.querySelector(`[data-testid="carousel-multiple-vmodel-value"]`)).toHaveTextContent(`Selected: 3`);let n=e.querySelector(`[data-testid="carousel-multiple-vmodel"] .d1-carouselMultiple__next`);n&&await F.click(n),await P(e.querySelector(`[data-testid="carousel-multiple-vmodel-value"]`)).toHaveTextContent(`Selected: 4`)}},B={name:`Условный peek`,render:()=>({components:{D1CarouselMultiple:w},setup(){let e=[{image:`https://picsum.photos/1200/700?random=121`,imageAttrs:{alt:`Peek 1`}},{image:`https://picsum.photos/1200/700?random=122`,imageAttrs:{alt:`Peek 2`}},{image:`https://picsum.photos/1200/700?random=123`,imageAttrs:{alt:`Peek 3`}},{image:`https://picsum.photos/1200/700?random=124`,imageAttrs:{alt:`Peek 4`}},{image:`https://picsum.photos/1200/700?random=125`,imageAttrs:{alt:`Peek 5`}},{image:`https://picsum.photos/1200/700?random=126`,imageAttrs:{alt:`Peek 6`}},{image:`https://picsum.photos/1200/700?random=127`,imageAttrs:{alt:`Peek 7`}},{image:`https://picsum.photos/1200/700?random=128`,imageAttrs:{alt:`Peek 8`}}];return{overflowSlides:e,fittingSlides:e.slice(0,3)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">8 slides / columns=3 / peek=true (active)</div>
            <D1CarouselMultiple data-testid="carousel-multiple-peek-active" :list="overflowSlides" :columns="3" peek style="width: 100%; height: 280px;" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">3 slides / columns=3 / peek=true (inactive — fits)</div>
            <D1CarouselMultiple data-testid="carousel-multiple-peek-fit" :list="fittingSlides" :columns="3" peek style="width: 100%; height: 280px;" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await P(e.querySelector(`[data-testid="carousel-multiple-peek-active"]`)).toHaveClass(`d1-carouselMultiple--peek`),await P(e.querySelector(`[data-testid="carousel-multiple-peek-fit"]`)).not.toHaveClass(`d1-carouselMultiple--peek`)}},s={name:`Режимы шага (page и overlap)`,render:()=>({components:{D1CarouselMultiple:w},setup(){return{pageSelected:i(1),overlapSelected:i(1),slides:[{image:`https://picsum.photos/1200/700?random=131`,imageAttrs:{alt:`Step 1`}},{image:`https://picsum.photos/1200/700?random=132`,imageAttrs:{alt:`Step 2`}},{image:`https://picsum.photos/1200/700?random=133`,imageAttrs:{alt:`Step 3`}},{image:`https://picsum.photos/1200/700?random=134`,imageAttrs:{alt:`Step 4`}},{image:`https://picsum.photos/1200/700?random=135`,imageAttrs:{alt:`Step 5`}},{image:`https://picsum.photos/1200/700?random=136`,imageAttrs:{alt:`Step 6`}},{image:`https://picsum.photos/1200/700?random=137`,imageAttrs:{alt:`Step 7`}},{image:`https://picsum.photos/1200/700?random=138`,imageAttrs:{alt:`Step 8`}},{image:`https://picsum.photos/1200/700?random=139`,imageAttrs:{alt:`Step 9`}},{image:`https://picsum.photos/1200/700?random=140`,imageAttrs:{alt:`Step 10`}}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div data-testid="carousel-multiple-step-page-label" class="wiki-storybook-item__label wiki-storybook-item__label--static">step="page" (columns=4) — selected: {{ pageSelected }}</div>
            <D1CarouselMultiple data-testid="carousel-multiple-step-page" v-model:selected="pageSelected" :list="slides" :columns="4" step="page" style="width: 100%; height: 240px;" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div data-testid="carousel-multiple-step-overlap-label" class="wiki-storybook-item__label wiki-storybook-item__label--static">step="overlap" (columns=4) — selected: {{ overlapSelected }}</div>
            <D1CarouselMultiple data-testid="carousel-multiple-step-overlap" v-model:selected="overlapSelected" :list="slides" :columns="4" step="overlap" style="width: 100%; height: 240px;" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{await t(`Advance page mode by full visible batch`,async()=>{let t=e.querySelector(`[data-testid="carousel-multiple-step-page"] .d1-carouselMultiple__next`);t&&await F.click(t),await P(e.querySelector(`[data-testid="carousel-multiple-step-page-label"]`)).toHaveTextContent(`selected: 5`)}),await t(`Advance overlap mode so last visible becomes first`,async()=>{let t=e.querySelector(`[data-testid="carousel-multiple-step-overlap"] .d1-carouselMultiple__next`);t&&await F.click(t),await P(e.querySelector(`[data-testid="carousel-multiple-step-overlap-label"]`)).toHaveTextContent(`selected: 4`)})}},H={name:`Динамический размер (itemWidth и itemAuto)`,render:()=>({components:{D1CarouselMultiple:w},setup(){return{slides:[{image:`https://picsum.photos/1200/700?random=141`,imageAttrs:{alt:`Sizing 1`}},{image:`https://picsum.photos/1200/700?random=142`,imageAttrs:{alt:`Sizing 2`}},{image:`https://picsum.photos/1200/700?random=143`,imageAttrs:{alt:`Sizing 3`}},{image:`https://picsum.photos/1200/700?random=144`,imageAttrs:{alt:`Sizing 4`}},{image:`https://picsum.photos/1200/700?random=145`,imageAttrs:{alt:`Sizing 5`}},{image:`https://picsum.photos/1200/700?random=146`,imageAttrs:{alt:`Sizing 6`}},{image:`https://picsum.photos/1200/700?random=147`,imageAttrs:{alt:`Sizing 7`}},{image:`https://picsum.photos/1200/700?random=148`,imageAttrs:{alt:`Sizing 8`}}],variableSlides:[{value:`Compact`,detail:{width:`160px`}},{value:`Wide Banner Card`,detail:{width:`320px`}},{value:`Medium`,detail:{width:`220px`}},{value:`Extra Wide Feature`,detail:{width:`360px`}},{value:`Square`,detail:{width:`190px`}},{value:`Long Showcase`,detail:{width:`300px`}}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">itemWidth="240px"</div>
            <D1CarouselMultiple data-testid="carousel-multiple-item-width" :list="slides" item-width="240px" style="width: 100%; height: 240px;" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">itemAuto (natural content width)</div>
            <D1CarouselMultiple data-testid="carousel-multiple-item-auto" :list="variableSlides" item-auto style="width: 100%; height: 140px;">
              <template #item="{ item }">
                <div class="wiki-storybook-card" :style="{ width: String(item.detail?.width ?? '200px'), height: '100%', boxSizing: 'border-box', padding: '16px' }">
                  {{ item.value }} ({{ item.detail?.width }})
                </div>
              </template>
            </D1CarouselMultiple>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await P(e.querySelector(`[data-testid="carousel-multiple-item-width"]`)).toBeInTheDocument(),await P(e.querySelector(`[data-testid="carousel-multiple-item-auto"]`)).toHaveClass(`d1-carouselMultiple--itemAuto`)}},U={name:`Ориентация и расположение элементов управления`,render:()=>({components:{D1CarouselMultiple:w},setup(){return{slides:[{image:`https://picsum.photos/1200/700?random=151`,imageAttrs:{alt:`Layout 1`}},{image:`https://picsum.photos/1200/700?random=152`,imageAttrs:{alt:`Layout 2`}},{image:`https://picsum.photos/1200/700?random=153`,imageAttrs:{alt:`Layout 3`}},{image:`https://picsum.photos/1200/700?random=154`,imageAttrs:{alt:`Layout 4`}},{image:`https://picsum.photos/1200/700?random=155`,imageAttrs:{alt:`Layout 5`}},{image:`https://picsum.photos/1200/700?random=156`,imageAttrs:{alt:`Layout 6`}}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">arrows: top, pagination: inside</div>
            <D1CarouselMultiple
              data-testid="carousel-multiple-layout-top"
              :list="slides"
              :columns="3"
              arrows-position="top"
              pagination-position="inside"
              style="width: 100%; height: 280px;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">vertical (columns=2)</div>
            <D1CarouselMultiple
              data-testid="carousel-multiple-layout-vertical"
              :list="slides"
              :columns="2"
              vertical
              pagination-position="inside"
              style="width: 100%; height: 360px;"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await P(e.querySelector(`[data-testid="carousel-multiple-layout-top"]`)).toHaveClass(`d1-carouselMultiple--arrowsPosition--top`),await P(e.querySelector(`[data-testid="carousel-multiple-layout-top"]`)).toHaveClass(`d1-carouselMultiple--paginationPosition--inside`),await P(e.querySelector(`[data-testid="carousel-multiple-layout-vertical"]`)).toHaveClass(`d1-carouselMultiple--vertical`)}},W={name:`Кастомные слоты`,render:()=>({components:{D1CarouselMultiple:w},setup(){return{slides:[{value:`promo`,index:`promo`},{value:`beta`,image:`https://picsum.photos/1200/700?random=158`,imageAttrs:{alt:`Fallback photo 1`}},{value:`gamma`,image:`https://picsum.photos/1200/700?random=159`,imageAttrs:{alt:`Fallback photo 2`}},{value:`cta`,index:`cta`},{value:`epsilon`,image:`https://picsum.photos/1200/700?random=160`,imageAttrs:{alt:`Fallback photo 3`}}]}},template:`
        
        <D1CarouselMultiple
          data-testid="carousel-multiple-slots"
          :list="slides"
          :columns="3"
          arrows-position="bottom"
          :autoplay="5000"
          style="width: 100%; height: 260px;"
        >
          <template #promo="{ index, selected }">
            <div class="wiki-storybook-card" style="box-sizing: border-box; width: 100%; height: 100%; padding: 24px;">
              Named #promo (index {{ index }}, {{ selected ? 'active' : 'idle' }})
            </div>
          </template>
          <template #cta="{ index }">
            <div class="wiki-storybook-card" style="box-sizing: border-box; width: 100%; height: 100%; padding: 24px;">
              Named #cta (index {{ index }})
            </div>
          </template>
          <template #previous="{ disabled, onClick }">
            <button data-testid="carousel-multiple-slot-prev" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Prev</button>
          </template>
          <template #next="{ disabled, onClick }">
            <button data-testid="carousel-multiple-slot-next" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Next</button>
          </template>
          <template #autoplay="{ playing, onClick }">
            <button data-testid="carousel-multiple-slot-autoplay" class="wiki-storybook-button" @click="onClick">{{ playing ? 'Pause' : 'Play' }}</button>
          </template>
          <template #pagination="{ selected, count, set }">
            <div data-testid="carousel-multiple-slot-pagination" class="wiki-storybook-flex-align-center">
              <span>{{ selected }} / {{ count }}</span>
              <button v-for="page in count" :key="page" class="wiki-storybook-button" @click="set(page)">{{ page }}</button>
            </div>
          </template>
        </D1CarouselMultiple>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-multiple-slots"]`)?.querySelectorAll(`.d1-carouselMultiple__item`)??[];await P(t.length).toBe(5),await P(t[0]).toHaveTextContent(`Named #promo`),await P(t[3]).toHaveTextContent(`Named #cta`),await P(e.querySelector(`[data-testid="carousel-multiple-slot-autoplay"]`)).toBeInTheDocument();let n=e.querySelector(`[data-testid="carousel-multiple-slot-next"]`);await P(e.querySelector(`[data-testid="carousel-multiple-slot-pagination"]`)).toHaveTextContent(`1 / 3`),n&&await F.click(n),await P(e.querySelector(`[data-testid="carousel-multiple-slot-pagination"]`)).toHaveTextContent(`2 / 3`)}},G={name:`Публичное API (expose)`,render:()=>({components:{D1CarouselMultiple:w},setup(){let e=i(),t=i(``),n=[{image:`https://picsum.photos/1200/700?random=161`,imageAttrs:{alt:`Expose 1`}},{image:`https://picsum.photos/1200/700?random=162`,imageAttrs:{alt:`Expose 2`}},{image:`https://picsum.photos/1200/700?random=163`,imageAttrs:{alt:`Expose 3`}},{image:`https://picsum.photos/1200/700?random=164`,imageAttrs:{alt:`Expose 4`}},{image:`https://picsum.photos/1200/700?random=165`,imageAttrs:{alt:`Expose 5`}},{image:`https://picsum.photos/1200/700?random=166`,imageAttrs:{alt:`Expose 6`}},{image:`https://picsum.photos/1200/700?random=167`,imageAttrs:{alt:`Expose 7`}},{image:`https://picsum.photos/1200/700?random=168`,imageAttrs:{alt:`Expose 8`}}],r=()=>{e.value&&(t.value=e.value.getSelected()+`/`+e.value.getCount()+`:`+e.value.getVisibleCount())};return{carouselReference:e,exposeStatus:t,slides:n,readStatus:r,goNext:()=>{e.value?.next(),r()},goLast:()=>{e.value?.last(),r()},goFirst:()=>{e.value?.first(),r()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CarouselMultiple
            ref="carouselReference"
            data-testid="carousel-multiple-expose"
            :list="slides"
            :columns="3"
            step="page"
            style="width: 100%; height: 280px;"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="carousel-multiple-expose-next" class="wiki-storybook-button" @click="goNext">Next</button>
            <button data-testid="carousel-multiple-expose-last" class="wiki-storybook-button" @click="goLast">Last</button>
            <button data-testid="carousel-multiple-expose-first" class="wiki-storybook-button" @click="goFirst">First</button>
          </div>
          <output data-testid="carousel-multiple-expose-output">{{ exposeStatus }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-multiple-expose-next"]`),n=e.querySelector(`[data-testid="carousel-multiple-expose-last"]`),r=e.querySelector(`[data-testid="carousel-multiple-expose-first"]`);t&&await F.click(t),await P(e.querySelector(`[data-testid="carousel-multiple-expose-output"]`)).toHaveTextContent(`4/8:3`),n&&await F.click(n),await P(e.querySelector(`[data-testid="carousel-multiple-expose-output"]`)).toHaveTextContent(`6/8:3`),r&&await F.click(r),await P(e.querySelector(`[data-testid="carousel-multiple-expose-output"]`)).toHaveTextContent(`1/8:3`)}},K={name:`Тест: columns, gap, peek, itemWidth и itemAuto`,render:()=>({components:{D1CarouselMultiple:w},setup(){let e=[{value:`1`},{value:`2`},{value:`3`},{value:`4`},{value:`5`}];return{slides:e,fitting:e.slice(0,3)}},template:`
        
        <div class="wiki-storybook-group">
          <D1CarouselMultiple data-testid="cm-test-overflow-peek" :list="slides" :columns="3" :gap="20" :peek="40" />
          <D1CarouselMultiple data-testid="cm-test-string-peek" :list="slides" :columns="2" gap="12px" peek="32px" />
          <D1CarouselMultiple data-testid="cm-test-fit-peek" :list="fitting" :columns="3" peek />
          <D1CarouselMultiple data-testid="cm-test-item-width" :list="slides" item-width="200px" />
          <D1CarouselMultiple data-testid="cm-test-item-auto" :list="slides" item-auto peek />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cm-test-overflow-peek"]`);await P(t).toHaveClass(`d1-carouselMultiple--peek`),await P(t?.style.getPropertyValue(`--d1-carouselMultiple-sys-columns`)).toBe(`3`),await P(t?.style.getPropertyValue(`--d1-carouselMultiple-sys-gap`)).toBe(`20px`),await P(t?.style.getPropertyValue(`--d1-carouselMultiple-sys-peek`)).toBe(`40px`);let n=e.querySelector(`[data-testid="cm-test-string-peek"]`);await P(n).toHaveClass(`d1-carouselMultiple--peek`),await P(n?.style.getPropertyValue(`--d1-carouselMultiple-sys-peek`)).toBe(`32px`),await P(e.querySelector(`[data-testid="cm-test-fit-peek"]`)).not.toHaveClass(`d1-carouselMultiple--peek`),await P(e.querySelector(`[data-testid="cm-test-item-auto"]`)).toHaveClass(`d1-carouselMultiple--itemAuto`),await P(e.querySelector(`[data-testid="cm-test-item-auto"]`)).not.toHaveClass(`d1-carouselMultiple--peek`)}},q={name:`Тест: числовой шаг с авто-ограничением, page и overlap`,render:()=>({components:{D1CarouselMultiple:w},setup(){return{cappedSelected:i(1),slides:Array.from({length:10},(e,t)=>({value:String(t+1)}))}},template:`
        
        <div class="wiki-storybook-flex-column">
          <output data-testid="cm-test-step-capped-out">{{ cappedSelected }}</output>
          <D1CarouselMultiple data-testid="cm-test-step-capped" v-model:selected="cappedSelected" :list="slides" :columns="3" :step="10" />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{await t(`Cap numeric step 10 to visible count 3`,async()=>{let t=e.querySelector(`[data-testid="cm-test-step-capped"] .d1-carouselMultiple__next`);t&&await F.click(t),await P(e.querySelector(`[data-testid="cm-test-step-capped-out"]`)).toHaveTextContent(`4`)})}},J={name:`Тест: Режимы snap, выравнивание, bleed и smooth`,render:()=>({components:{D1CarouselMultiple:w},setup(){return{slides:[{value:`a`},{value:`b`},{value:`c`},{value:`d`}]}},template:`
        
        <div class="wiki-storybook-group">
          <D1CarouselMultiple data-testid="cm-snap-proximity" :list="slides" :columns="2" snap="proximity" snap-align="center" snap-stop="always" align="center" bleed :smooth="false" />
          <D1CarouselMultiple data-testid="cm-snap-none" :list="slides" :columns="2" snap="none" snap-align="end" align="start" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cm-snap-proximity"]`),n=e.querySelector(`[data-testid="cm-snap-none"]`);await P(t).toHaveClass(`d1-carouselMultiple--snap--proximity`),await P(t).toHaveClass(`d1-carouselMultiple--snapAlign--center`),await P(t).toHaveClass(`d1-carouselMultiple--snapStop--always`),await P(t).toHaveClass(`d1-carouselMultiple--align--center`),await P(t).toHaveClass(`d1-carouselMultiple--bleed`),await P(n).toHaveClass(`d1-carouselMultiple--snap--none`),await P(n).toHaveClass(`d1-carouselMultiple--snapAlign--end`),await P(n).toHaveClass(`d1-carouselMultiple--align--start`)}},Y={name:`Тест: Видимость контролов, позиции и проброс атрибутов`,render:()=>({components:{D1CarouselMultiple:w},setup(){return{fittingSlides:[{value:`1`},{value:`2`}],multipleSlides:[{value:`1`},{value:`2`},{value:`3`},{value:`4`}]}},template:`
        
        <div class="wiki-storybook-group">
          <D1CarouselMultiple
            data-testid="cm-hidden-controls"
            :list="multipleSlides"
            :columns="2"
            :show-arrows="false"
            :show-pagination="false"
            autoplay
            :show-autoplay-control="false"
          />
          <D1CarouselMultiple
            data-testid="cm-hide-disabled"
            :list="multipleSlides"
            :columns="2"
            arrows-position="outside"
            pagination-position="top"
            hide-disabled-arrows
            :button-previous-attrs="{ 'data-custom': 'prev' }"
            :button-next-attrs="{ 'data-custom': 'next' }"
            :button-autoplay-attrs="{ 'data-custom': 'auto' }"
            :carousel-pagination-attrs="{ type: 'fraction' }"
            :carousel-item-attrs="{ 'data-item': 'custom' }"
            autoplay
          />
          <D1CarouselMultiple
            data-testid="cm-fit-hide-arrows"
            :list="fittingSlides"
            :columns="3"
            :hide-arrows-if-fit="true"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cm-hidden-controls"]`);await P(t?.querySelector(`.d1-carouselMultiple__previous`)).toBeNull(),await P(t?.querySelector(`.d1-carouselMultiple__next`)).toBeNull(),await P(t?.querySelector(`.d1-carouselMultiple__pagination`)).toBeNull(),await P(t?.querySelector(`.d1-carouselMultiple__autoplay`)).toBeNull();let n=e.querySelector(`[data-testid="cm-hide-disabled"]`);await P(n).toHaveClass(`d1-carouselMultiple--arrowsPosition--outside`),await P(n).toHaveClass(`d1-carouselMultiple--paginationPosition--top`),await P(n?.querySelector(`.d1-carouselMultiple__previous`)).toBeNull(),await P(n?.querySelector(`[data-custom="next"]`)).toBeInTheDocument(),await P(n?.querySelector(`[data-custom="auto"]`)).toBeInTheDocument(),await P(n?.querySelector(`[data-item="custom"]`)).toBeInTheDocument();let r=e.querySelector(`[data-testid="cm-fit-hide-arrows"]`);await P(r?.querySelector(`.d1-carouselMultiple__next`)).toBeNull()}},X={name:`Тест: Loop, drag, wheel, control=false, hideUnselected, tag, тексты ARIA и параметры autoplay`,render:()=>({components:{D1CarouselMultiple:w},setup(){return{slides:[{value:`1`},{value:`2`},{value:`3`},{value:`4`}]}},template:`
        
        <D1CarouselMultiple
          data-testid="cm-modes"
          :list="slides"
          :columns="2"
          tag="section"
          aria-label="Multi gallery"
          text-carousel="Gallery"
          text-previous="Back"
          text-next="Forward"
          text-pause="Hold"
          text-play="Run"
          text-pagination="Pages"
          text-slide="Item [index]"
          loop
          drag
          wheel
          :control="false"
          hide-unselected
          :autoplay="true"
          :autoplay-delay="5000"
          autoplay-direction="previous"
          :pause-on-hover="false"
          :pause-on-focus="false"
          pause-on-interaction
          icon-arrow-left="arrow_back"
          icon-arrow-right="arrow_forward"
          icon-arrow-up="arrow_upward"
          icon-arrow-down="arrow_downward"
          icon-play="play_circle"
          icon-pause="pause_circle"
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cm-modes"]`);await P(t?.tagName).toBe(`SECTION`),await P(t).toHaveAttribute(`aria-label`,`Multi gallery`),await P(t).toHaveClass(`d1-carouselMultiple--drag`);let n=t?.querySelector(`.d1-carouselMultiple__previous`),r=t?.querySelector(`.d1-carouselMultiple__next`);await P(n).toHaveAttribute(`aria-label`,`Back`),await P(r).toHaveAttribute(`aria-label`,`Forward`)}},Z={name:`Тест: Данные событий и режим слота default`,render:()=>({components:{D1CarouselMultiple:w},setup(){let e=i(``),t=i(``);return{lastChange:e,lastScroll:t,onChange:(t,n)=>{e.value=t+`:`+n.previous+`:`+n.total+`:`+n.visible},onScroll:e=>{t.value=String(e.isStart)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CarouselMultiple
            data-testid="cm-events"
            :columns="2"
            :selected="1"
            @change="onChange"
            @scroll="onScroll"
          >
            <div class="wiki-storybook-card">Custom A</div>
            <div class="wiki-storybook-card">Custom B</div>
            <div class="wiki-storybook-card">Custom C</div>
            <div class="wiki-storybook-card">Custom D</div>
          </D1CarouselMultiple>
          <output data-testid="cm-change-output">{{ lastChange }}</output>
          <output data-testid="cm-scroll-output">{{ lastScroll }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cm-events"]`)?.querySelector(`.d1-carouselMultiple__next`);t&&await F.click(t),await P(e.querySelector(`[data-testid="cm-change-output"]`)).toHaveTextContent(`2:1:4:2`)}},Q={name:`Тест: Именованные слоты item.index, защита прототипа, без дубля картинки и защита dragstart`,render:()=>({components:{D1CarouselMultiple:w},setup(){return{slides:[{value:`promo`,index:`promo`,image:`https://picsum.photos/600/400?random=171`},{value:`fallback`,image:`https://picsum.photos/600/400?random=172`},{value:`blocked`,index:`__proto__`,image:`https://picsum.photos/600/400?random=173`}]}},template:`
        
        <D1CarouselMultiple data-testid="cm-test-named-drag" :list="slides" :columns="3" drag style="width: 100%; height: 220px;">
          <template #promo="{ item }">
            <div data-testid="cm-test-promo-slot" class="wiki-storybook-card" style="width: 100%; height: 100%; padding: 12px;">
              <img data-testid="cm-test-drag-img" :src="String(item.image)" alt="Promo media" style="width: 48px; height: 32px; object-fit: cover;">
              <span>Promo: {{ item.value }}</span>
            </div>
          </template>
          <template #item="{ item }">
            <div data-testid="cm-test-item-fallback" class="wiki-storybook-card" style="width: 100%; height: 100%; padding: 12px;">
              Item: {{ item.value }}
            </div>
          </template>
        </D1CarouselMultiple>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cm-test-named-drag"]`)?.querySelectorAll(`.d1-carouselMultiple__item`)??[];await P(t.length).toBe(3),await P(t[0]).toHaveTextContent(`Promo: promo`),await P(t[0]?.hasAttribute(`index`)).toBe(!1),await P(t[1]).toHaveTextContent(`Item: fallback`),await P(t[2]).toHaveTextContent(`Item: blocked`);let n=e.querySelector(`[data-testid="cm-test-drag-img"]`);if(n){let e=new Event(`dragstart`,{bubbles:!0,cancelable:!0});n.dispatchEvent(e),await P(e.defaultPrevented).toBe(!0)}}},ut=[`CarouselMultiple`,`CarouselMultipleBasic`,`CarouselMultipleVModel`,`CarouselMultiplePeek`,`CarouselMultipleStep`,`CarouselMultipleItemSizing`,`CarouselMultipleLayout`,`CarouselMultipleSlots`,`CarouselMultipleExposeApi`,`CarouselMultipleTestColumnsGapPeek`,`CarouselMultipleTestStepModes`,`CarouselMultipleTestSnapAndAlign`,`CarouselMultipleTestControlsAndVisibility`,`CarouselMultipleTestInteractionAndModes`,`CarouselMultipleTestEventsAndDefaultSlot`,`CarouselMultipleTestNamedSlotsAndDrag`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CarouselMultiple },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
      <D1CarouselMultiple v-bind="args" style="width: 100%; height: 320px;" />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const carouselElement = canvasElement.querySelector('.d1-carouselMultiple')
    if (carouselElement) {
      await expect(carouselElement).toBeInTheDocument()
      await expect(carouselElement).toHaveAttribute('role', 'region')
      await expect(carouselElement).toHaveAttribute('aria-roledescription', 'carousel')
    }
  }
  // :story-main [!] System label / Системная метка
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=101', imageAttrs: { alt: 'Slide 1' } },
        { image: 'https://picsum.photos/1200/700?random=102', imageAttrs: { alt: 'Slide 2' } },
        { image: 'https://picsum.photos/1200/700?random=103', imageAttrs: { alt: 'Slide 3' } },
        { image: 'https://picsum.photos/1200/700?random=104', imageAttrs: { alt: 'Slide 4' } },
        { image: 'https://picsum.photos/1200/700?random=105', imageAttrs: { alt: 'Slide 5' } },
        { image: 'https://picsum.photos/1200/700?random=106', imageAttrs: { alt: 'Slide 6' } },
        { image: 'https://picsum.photos/1200/700?random=107', imageAttrs: { alt: 'Slide 7' } },
        { image: 'https://picsum.photos/1200/700?random=108', imageAttrs: { alt: 'Slide 8' } }
      ]
      return { slides }
    },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <D1CarouselMultiple data-testid="carousel-multiple-basic" :list="slides" :columns="3" style="width: 100%; height: 320px;" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const carouselElement = canvasElement.querySelector('[data-testid="carousel-multiple-basic"]')
    await expect(carouselElement).toBeInTheDocument()
    await expect(carouselElement).toHaveAttribute('role', 'region')
    const slides = carouselElement?.querySelectorAll('.d1-carouselMultiple__item') ?? []
    await expect(slides.length).toBe(8)
    const nextButton = carouselElement?.querySelector('.d1-carouselMultiple__next')
    await expect(nextButton).toBeInTheDocument()
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model:selected)',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const selected = ref(1)
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=111', imageAttrs: { alt: 'Slide 1' } },
        { image: 'https://picsum.photos/1200/700?random=112', imageAttrs: { alt: 'Slide 2' } },
        { image: 'https://picsum.photos/1200/700?random=113', imageAttrs: { alt: 'Slide 3' } },
        { image: 'https://picsum.photos/1200/700?random=114', imageAttrs: { alt: 'Slide 4' } },
        { image: 'https://picsum.photos/1200/700?random=115', imageAttrs: { alt: 'Slide 5' } },
        { image: 'https://picsum.photos/1200/700?random=116', imageAttrs: { alt: 'Slide 6' } },
        { image: 'https://picsum.photos/1200/700?random=117', imageAttrs: { alt: 'Slide 7' } },
        { image: 'https://picsum.photos/1200/700?random=118', imageAttrs: { alt: 'Slide 8' } }
      ]
      return { selected, slides }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="carousel-multiple-vmodel-value">Selected: <strong>{{ selected }}</strong></span>
            <button data-testid="carousel-multiple-go-1" class="wiki-storybook-button" @click="selected = 1">1</button>
            <button data-testid="carousel-multiple-go-3" class="wiki-storybook-button" @click="selected = 3">3</button>
            <button data-testid="carousel-multiple-go-6" class="wiki-storybook-button" @click="selected = 6">6</button>
          </div>
          <D1CarouselMultiple data-testid="carousel-multiple-vmodel" v-model:selected="selected" :list="slides" :columns="3" style="width: 100%; height: 320px;" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const slideThreeButton = canvasElement.querySelector('[data-testid="carousel-multiple-go-3"]')
    if (slideThreeButton) {
      await userEvent.click(slideThreeButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-vmodel-value"]')).toHaveTextContent('Selected: 3')
    const nextButton = canvasElement.querySelector('[data-testid="carousel-multiple-vmodel"] .d1-carouselMultiple__next')
    if (nextButton) {
      await userEvent.click(nextButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-vmodel-value"]')).toHaveTextContent('Selected: 4')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Условный peek',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const overflowSlides = [
        { image: 'https://picsum.photos/1200/700?random=121', imageAttrs: { alt: 'Peek 1' } },
        { image: 'https://picsum.photos/1200/700?random=122', imageAttrs: { alt: 'Peek 2' } },
        { image: 'https://picsum.photos/1200/700?random=123', imageAttrs: { alt: 'Peek 3' } },
        { image: 'https://picsum.photos/1200/700?random=124', imageAttrs: { alt: 'Peek 4' } },
        { image: 'https://picsum.photos/1200/700?random=125', imageAttrs: { alt: 'Peek 5' } },
        { image: 'https://picsum.photos/1200/700?random=126', imageAttrs: { alt: 'Peek 6' } },
        { image: 'https://picsum.photos/1200/700?random=127', imageAttrs: { alt: 'Peek 7' } },
        { image: 'https://picsum.photos/1200/700?random=128', imageAttrs: { alt: 'Peek 8' } }
      ]
      const fittingSlides = overflowSlides.slice(0, 3)
      return { overflowSlides, fittingSlides }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">8 slides / columns=3 / peek=true (active)</div>
            <D1CarouselMultiple data-testid="carousel-multiple-peek-active" :list="overflowSlides" :columns="3" peek style="width: 100%; height: 280px;" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">3 slides / columns=3 / peek=true (inactive — fits)</div>
            <D1CarouselMultiple data-testid="carousel-multiple-peek-fit" :list="fittingSlides" :columns="3" peek style="width: 100%; height: 280px;" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-peek-active"]')).toHaveClass('d1-carouselMultiple--peek')
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-peek-fit"]')).not.toHaveClass('d1-carouselMultiple--peek')
  }
}`,...B.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Режимы шага (page и overlap)',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const pageSelected = ref(1)
      const overlapSelected = ref(1)
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=131', imageAttrs: { alt: 'Step 1' } },
        { image: 'https://picsum.photos/1200/700?random=132', imageAttrs: { alt: 'Step 2' } },
        { image: 'https://picsum.photos/1200/700?random=133', imageAttrs: { alt: 'Step 3' } },
        { image: 'https://picsum.photos/1200/700?random=134', imageAttrs: { alt: 'Step 4' } },
        { image: 'https://picsum.photos/1200/700?random=135', imageAttrs: { alt: 'Step 5' } },
        { image: 'https://picsum.photos/1200/700?random=136', imageAttrs: { alt: 'Step 6' } },
        { image: 'https://picsum.photos/1200/700?random=137', imageAttrs: { alt: 'Step 7' } },
        { image: 'https://picsum.photos/1200/700?random=138', imageAttrs: { alt: 'Step 8' } },
        { image: 'https://picsum.photos/1200/700?random=139', imageAttrs: { alt: 'Step 9' } },
        { image: 'https://picsum.photos/1200/700?random=140', imageAttrs: { alt: 'Step 10' } }
      ]
      return { pageSelected, overlapSelected, slides }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div data-testid="carousel-multiple-step-page-label" class="wiki-storybook-item__label wiki-storybook-item__label--static">step="page" (columns=4) — selected: {{ pageSelected }}</div>
            <D1CarouselMultiple data-testid="carousel-multiple-step-page" v-model:selected="pageSelected" :list="slides" :columns="4" step="page" style="width: 100%; height: 240px;" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div data-testid="carousel-multiple-step-overlap-label" class="wiki-storybook-item__label wiki-storybook-item__label--static">step="overlap" (columns=4) — selected: {{ overlapSelected }}</div>
            <D1CarouselMultiple data-testid="carousel-multiple-step-overlap" v-model:selected="overlapSelected" :list="slides" :columns="4" step="overlap" style="width: 100%; height: 240px;" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    await step('Advance page mode by full visible batch', async () => {
      const pageNextButton = canvasElement.querySelector('[data-testid="carousel-multiple-step-page"] .d1-carouselMultiple__next')
      if (pageNextButton) {
        await userEvent.click(pageNextButton)
      }
      await expect(canvasElement.querySelector('[data-testid="carousel-multiple-step-page-label"]')).toHaveTextContent('selected: 5')
    })
    await step('Advance overlap mode so last visible becomes first', async () => {
      const overlapNextButton = canvasElement.querySelector('[data-testid="carousel-multiple-step-overlap"] .d1-carouselMultiple__next')
      if (overlapNextButton) {
        await userEvent.click(overlapNextButton)
      }
      await expect(canvasElement.querySelector('[data-testid="carousel-multiple-step-overlap-label"]')).toHaveTextContent('selected: 4')
    })
  }
}`,...s.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Динамический размер (itemWidth и itemAuto)',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=141', imageAttrs: { alt: 'Sizing 1' } },
        { image: 'https://picsum.photos/1200/700?random=142', imageAttrs: { alt: 'Sizing 2' } },
        { image: 'https://picsum.photos/1200/700?random=143', imageAttrs: { alt: 'Sizing 3' } },
        { image: 'https://picsum.photos/1200/700?random=144', imageAttrs: { alt: 'Sizing 4' } },
        { image: 'https://picsum.photos/1200/700?random=145', imageAttrs: { alt: 'Sizing 5' } },
        { image: 'https://picsum.photos/1200/700?random=146', imageAttrs: { alt: 'Sizing 6' } },
        { image: 'https://picsum.photos/1200/700?random=147', imageAttrs: { alt: 'Sizing 7' } },
        { image: 'https://picsum.photos/1200/700?random=148', imageAttrs: { alt: 'Sizing 8' } }
      ]
      const variableSlides = [
        { value: 'Compact', detail: { width: '160px' } },
        { value: 'Wide Banner Card', detail: { width: '320px' } },
        { value: 'Medium', detail: { width: '220px' } },
        { value: 'Extra Wide Feature', detail: { width: '360px' } },
        { value: 'Square', detail: { width: '190px' } },
        { value: 'Long Showcase', detail: { width: '300px' } }
      ]
      return { slides, variableSlides }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">itemWidth="240px"</div>
            <D1CarouselMultiple data-testid="carousel-multiple-item-width" :list="slides" item-width="240px" style="width: 100%; height: 240px;" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">itemAuto (natural content width)</div>
            <D1CarouselMultiple data-testid="carousel-multiple-item-auto" :list="variableSlides" item-auto style="width: 100%; height: 140px;">
              <template #item="{ item }">
                <div class="wiki-storybook-card" :style="{ width: String(item.detail?.width ?? '200px'), height: '100%', boxSizing: 'border-box', padding: '16px' }">
                  {{ item.value }} ({{ item.detail?.width }})
                </div>
              </template>
            </D1CarouselMultiple>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-item-width"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-item-auto"]')).toHaveClass('d1-carouselMultiple--itemAuto')
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Ориентация и расположение элементов управления',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=151', imageAttrs: { alt: 'Layout 1' } },
        { image: 'https://picsum.photos/1200/700?random=152', imageAttrs: { alt: 'Layout 2' } },
        { image: 'https://picsum.photos/1200/700?random=153', imageAttrs: { alt: 'Layout 3' } },
        { image: 'https://picsum.photos/1200/700?random=154', imageAttrs: { alt: 'Layout 4' } },
        { image: 'https://picsum.photos/1200/700?random=155', imageAttrs: { alt: 'Layout 5' } },
        { image: 'https://picsum.photos/1200/700?random=156', imageAttrs: { alt: 'Layout 6' } }
      ]
      return { slides }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">arrows: top, pagination: inside</div>
            <D1CarouselMultiple
              data-testid="carousel-multiple-layout-top"
              :list="slides"
              :columns="3"
              arrows-position="top"
              pagination-position="inside"
              style="width: 100%; height: 280px;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">vertical (columns=2)</div>
            <D1CarouselMultiple
              data-testid="carousel-multiple-layout-vertical"
              :list="slides"
              :columns="2"
              vertical
              pagination-position="inside"
              style="width: 100%; height: 360px;"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-layout-top"]')).toHaveClass('d1-carouselMultiple--arrowsPosition--top')
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-layout-top"]')).toHaveClass('d1-carouselMultiple--paginationPosition--inside')
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-layout-vertical"]')).toHaveClass('d1-carouselMultiple--vertical')
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Кастомные слоты',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const slides = [
        { value: 'promo', index: 'promo' },
        { value: 'beta', image: 'https://picsum.photos/1200/700?random=158', imageAttrs: { alt: 'Fallback photo 1' } },
        { value: 'gamma', image: 'https://picsum.photos/1200/700?random=159', imageAttrs: { alt: 'Fallback photo 2' } },
        { value: 'cta', index: 'cta' },
        { value: 'epsilon', image: 'https://picsum.photos/1200/700?random=160', imageAttrs: { alt: 'Fallback photo 3' } }
      ]
      return { slides }
    },
    template: \`
        
        <D1CarouselMultiple
          data-testid="carousel-multiple-slots"
          :list="slides"
          :columns="3"
          arrows-position="bottom"
          :autoplay="5000"
          style="width: 100%; height: 260px;"
        >
          <template #promo="{ index, selected }">
            <div class="wiki-storybook-card" style="box-sizing: border-box; width: 100%; height: 100%; padding: 24px;">
              Named #promo (index {{ index }}, {{ selected ? 'active' : 'idle' }})
            </div>
          </template>
          <template #cta="{ index }">
            <div class="wiki-storybook-card" style="box-sizing: border-box; width: 100%; height: 100%; padding: 24px;">
              Named #cta (index {{ index }})
            </div>
          </template>
          <template #previous="{ disabled, onClick }">
            <button data-testid="carousel-multiple-slot-prev" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Prev</button>
          </template>
          <template #next="{ disabled, onClick }">
            <button data-testid="carousel-multiple-slot-next" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Next</button>
          </template>
          <template #autoplay="{ playing, onClick }">
            <button data-testid="carousel-multiple-slot-autoplay" class="wiki-storybook-button" @click="onClick">{{ playing ? 'Pause' : 'Play' }}</button>
          </template>
          <template #pagination="{ selected, count, set }">
            <div data-testid="carousel-multiple-slot-pagination" class="wiki-storybook-flex-align-center">
              <span>{{ selected }} / {{ count }}</span>
              <button v-for="page in count" :key="page" class="wiki-storybook-button" @click="set(page)">{{ page }}</button>
            </div>
          </template>
        </D1CarouselMultiple>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const slotsRoot = canvasElement.querySelector('[data-testid="carousel-multiple-slots"]')
    const slideElements = slotsRoot?.querySelectorAll('.d1-carouselMultiple__item') ?? []
    await expect(slideElements.length).toBe(5)
    await expect(slideElements[0]).toHaveTextContent('Named #promo')
    await expect(slideElements[3]).toHaveTextContent('Named #cta')
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-slot-autoplay"]')).toBeInTheDocument()
    const nextButton = canvasElement.querySelector('[data-testid="carousel-multiple-slot-next"]')
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-slot-pagination"]')).toHaveTextContent('1 / 3')
    if (nextButton) {
      await userEvent.click(nextButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-slot-pagination"]')).toHaveTextContent('2 / 3')
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Публичное API (expose)',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const carouselReference = ref<CarouselMultipleExpose>()
      const exposeStatus = ref<string>('')
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=161', imageAttrs: { alt: 'Expose 1' } },
        { image: 'https://picsum.photos/1200/700?random=162', imageAttrs: { alt: 'Expose 2' } },
        { image: 'https://picsum.photos/1200/700?random=163', imageAttrs: { alt: 'Expose 3' } },
        { image: 'https://picsum.photos/1200/700?random=164', imageAttrs: { alt: 'Expose 4' } },
        { image: 'https://picsum.photos/1200/700?random=165', imageAttrs: { alt: 'Expose 5' } },
        { image: 'https://picsum.photos/1200/700?random=166', imageAttrs: { alt: 'Expose 6' } },
        { image: 'https://picsum.photos/1200/700?random=167', imageAttrs: { alt: 'Expose 7' } },
        { image: 'https://picsum.photos/1200/700?random=168', imageAttrs: { alt: 'Expose 8' } }
      ]
      const readStatus = () => {
        if (!carouselReference.value) {
          return
        }
        exposeStatus.value = carouselReference.value.getSelected() + '/' + carouselReference.value.getCount() + ':' + carouselReference.value.getVisibleCount()
      }
      const goNext = () => {
        carouselReference.value?.next()
        readStatus()
      }
      const goLast = () => {
        carouselReference.value?.last()
        readStatus()
      }
      const goFirst = () => {
        carouselReference.value?.first()
        readStatus()
      }
      return { carouselReference, exposeStatus, slides, readStatus, goNext, goLast, goFirst }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CarouselMultiple
            ref="carouselReference"
            data-testid="carousel-multiple-expose"
            :list="slides"
            :columns="3"
            step="page"
            style="width: 100%; height: 280px;"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="carousel-multiple-expose-next" class="wiki-storybook-button" @click="goNext">Next</button>
            <button data-testid="carousel-multiple-expose-last" class="wiki-storybook-button" @click="goLast">Last</button>
            <button data-testid="carousel-multiple-expose-first" class="wiki-storybook-button" @click="goFirst">First</button>
          </div>
          <output data-testid="carousel-multiple-expose-output">{{ exposeStatus }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const nextButton = canvasElement.querySelector('[data-testid="carousel-multiple-expose-next"]')
    const lastButton = canvasElement.querySelector('[data-testid="carousel-multiple-expose-last"]')
    const firstButton = canvasElement.querySelector('[data-testid="carousel-multiple-expose-first"]')
    if (nextButton) {
      await userEvent.click(nextButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-expose-output"]')).toHaveTextContent('4/8:3')
    if (lastButton) {
      await userEvent.click(lastButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-expose-output"]')).toHaveTextContent('6/8:3')
    if (firstButton) {
      await userEvent.click(firstButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-multiple-expose-output"]')).toHaveTextContent('1/8:3')
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Тест: columns, gap, peek, itemWidth и itemAuto',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const slides = [
        { value: '1' },
        { value: '2' },
        { value: '3' },
        { value: '4' },
        { value: '5' }
      ]
      const fitting = slides.slice(0, 3)
      return { slides, fitting }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1CarouselMultiple data-testid="cm-test-overflow-peek" :list="slides" :columns="3" :gap="20" :peek="40" />
          <D1CarouselMultiple data-testid="cm-test-string-peek" :list="slides" :columns="2" gap="12px" peek="32px" />
          <D1CarouselMultiple data-testid="cm-test-fit-peek" :list="fitting" :columns="3" peek />
          <D1CarouselMultiple data-testid="cm-test-item-width" :list="slides" item-width="200px" />
          <D1CarouselMultiple data-testid="cm-test-item-auto" :list="slides" item-auto peek />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const overflowElement = canvasElement.querySelector('[data-testid="cm-test-overflow-peek"]') as HTMLElement | null
    await expect(overflowElement).toHaveClass('d1-carouselMultiple--peek')
    await expect(overflowElement?.style.getPropertyValue('--d1-carouselMultiple-sys-columns')).toBe('3')
    await expect(overflowElement?.style.getPropertyValue('--d1-carouselMultiple-sys-gap')).toBe('20px')
    await expect(overflowElement?.style.getPropertyValue('--d1-carouselMultiple-sys-peek')).toBe('40px')
    const stringPeekElement = canvasElement.querySelector('[data-testid="cm-test-string-peek"]') as HTMLElement | null
    await expect(stringPeekElement).toHaveClass('d1-carouselMultiple--peek')
    await expect(stringPeekElement?.style.getPropertyValue('--d1-carouselMultiple-sys-peek')).toBe('32px')
    await expect(canvasElement.querySelector('[data-testid="cm-test-fit-peek"]')).not.toHaveClass('d1-carouselMultiple--peek')
    await expect(canvasElement.querySelector('[data-testid="cm-test-item-auto"]')).toHaveClass('d1-carouselMultiple--itemAuto')
    await expect(canvasElement.querySelector('[data-testid="cm-test-item-auto"]')).not.toHaveClass('d1-carouselMultiple--peek')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: числовой шаг с авто-ограничением, page и overlap',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const cappedSelected = ref(1)
      const slides = Array.from({ length: 10 }, (_item, index) => ({ value: String(index + 1) }))
      return { cappedSelected, slides }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <output data-testid="cm-test-step-capped-out">{{ cappedSelected }}</output>
          <D1CarouselMultiple data-testid="cm-test-step-capped" v-model:selected="cappedSelected" :list="slides" :columns="3" :step="10" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    await step('Cap numeric step 10 to visible count 3', async () => {
      const nextButton = canvasElement.querySelector('[data-testid="cm-test-step-capped"] .d1-carouselMultiple__next')
      if (nextButton) {
        await userEvent.click(nextButton)
      }
      await expect(canvasElement.querySelector('[data-testid="cm-test-step-capped-out"]')).toHaveTextContent('4')
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режимы snap, выравнивание, bleed и smooth',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const slides = [{ value: 'a' }, { value: 'b' }, { value: 'c' }, { value: 'd' }]
      return { slides }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1CarouselMultiple data-testid="cm-snap-proximity" :list="slides" :columns="2" snap="proximity" snap-align="center" snap-stop="always" align="center" bleed :smooth="false" />
          <D1CarouselMultiple data-testid="cm-snap-none" :list="slides" :columns="2" snap="none" snap-align="end" align="start" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const proximityElement = canvasElement.querySelector('[data-testid="cm-snap-proximity"]')
    const noneElement = canvasElement.querySelector('[data-testid="cm-snap-none"]')
    await expect(proximityElement).toHaveClass('d1-carouselMultiple--snap--proximity')
    await expect(proximityElement).toHaveClass('d1-carouselMultiple--snapAlign--center')
    await expect(proximityElement).toHaveClass('d1-carouselMultiple--snapStop--always')
    await expect(proximityElement).toHaveClass('d1-carouselMultiple--align--center')
    await expect(proximityElement).toHaveClass('d1-carouselMultiple--bleed')
    await expect(noneElement).toHaveClass('d1-carouselMultiple--snap--none')
    await expect(noneElement).toHaveClass('d1-carouselMultiple--snapAlign--end')
    await expect(noneElement).toHaveClass('d1-carouselMultiple--align--start')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Видимость контролов, позиции и проброс атрибутов',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const fittingSlides = [{ value: '1' }, { value: '2' }]
      const multipleSlides = [{ value: '1' }, { value: '2' }, { value: '3' }, { value: '4' }]
      return { fittingSlides, multipleSlides }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1CarouselMultiple
            data-testid="cm-hidden-controls"
            :list="multipleSlides"
            :columns="2"
            :show-arrows="false"
            :show-pagination="false"
            autoplay
            :show-autoplay-control="false"
          />
          <D1CarouselMultiple
            data-testid="cm-hide-disabled"
            :list="multipleSlides"
            :columns="2"
            arrows-position="outside"
            pagination-position="top"
            hide-disabled-arrows
            :button-previous-attrs="{ 'data-custom': 'prev' }"
            :button-next-attrs="{ 'data-custom': 'next' }"
            :button-autoplay-attrs="{ 'data-custom': 'auto' }"
            :carousel-pagination-attrs="{ type: 'fraction' }"
            :carousel-item-attrs="{ 'data-item': 'custom' }"
            autoplay
          />
          <D1CarouselMultiple
            data-testid="cm-fit-hide-arrows"
            :list="fittingSlides"
            :columns="3"
            :hide-arrows-if-fit="true"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hiddenElement = canvasElement.querySelector('[data-testid="cm-hidden-controls"]')
    await expect(hiddenElement?.querySelector('.d1-carouselMultiple__previous')).toBeNull()
    await expect(hiddenElement?.querySelector('.d1-carouselMultiple__next')).toBeNull()
    await expect(hiddenElement?.querySelector('.d1-carouselMultiple__pagination')).toBeNull()
    await expect(hiddenElement?.querySelector('.d1-carouselMultiple__autoplay')).toBeNull()

    const disabledElement = canvasElement.querySelector('[data-testid="cm-hide-disabled"]')
    await expect(disabledElement).toHaveClass('d1-carouselMultiple--arrowsPosition--outside')
    await expect(disabledElement).toHaveClass('d1-carouselMultiple--paginationPosition--top')
    await expect(disabledElement?.querySelector('.d1-carouselMultiple__previous')).toBeNull()
    await expect(disabledElement?.querySelector('[data-custom="next"]')).toBeInTheDocument()
    await expect(disabledElement?.querySelector('[data-custom="auto"]')).toBeInTheDocument()
    await expect(disabledElement?.querySelector('[data-item="custom"]')).toBeInTheDocument()

    const fitElement = canvasElement.querySelector('[data-testid="cm-fit-hide-arrows"]')
    await expect(fitElement?.querySelector('.d1-carouselMultiple__next')).toBeNull()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Loop, drag, wheel, control=false, hideUnselected, tag, тексты ARIA и параметры autoplay',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const slides = [{ value: '1' }, { value: '2' }, { value: '3' }, { value: '4' }]
      return { slides }
    },
    template: \`
        
        <D1CarouselMultiple
          data-testid="cm-modes"
          :list="slides"
          :columns="2"
          tag="section"
          aria-label="Multi gallery"
          text-carousel="Gallery"
          text-previous="Back"
          text-next="Forward"
          text-pause="Hold"
          text-play="Run"
          text-pagination="Pages"
          text-slide="Item [index]"
          loop
          drag
          wheel
          :control="false"
          hide-unselected
          :autoplay="true"
          :autoplay-delay="5000"
          autoplay-direction="previous"
          :pause-on-hover="false"
          :pause-on-focus="false"
          pause-on-interaction
          icon-arrow-left="arrow_back"
          icon-arrow-right="arrow_forward"
          icon-arrow-up="arrow_upward"
          icon-arrow-down="arrow_downward"
          icon-play="play_circle"
          icon-pause="pause_circle"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const modesElement = canvasElement.querySelector('[data-testid="cm-modes"]')
    await expect(modesElement?.tagName).toBe('SECTION')
    await expect(modesElement).toHaveAttribute('aria-label', 'Multi gallery')
    await expect(modesElement).toHaveClass('d1-carouselMultiple--drag')
    const previousButton = modesElement?.querySelector('.d1-carouselMultiple__previous')
    const nextButton = modesElement?.querySelector('.d1-carouselMultiple__next')
    await expect(previousButton).toHaveAttribute('aria-label', 'Back')
    await expect(nextButton).toHaveAttribute('aria-label', 'Forward')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Данные событий и режим слота default',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const lastChange = ref<string>('')
      const lastScroll = ref<string>('')
      const onChange = (selected: number, detail: CarouselChangeDetail) => {
        lastChange.value = selected + ':' + detail.previous + ':' + detail.total + ':' + detail.visible
      }
      const onScroll = (detail: CarouselScrollDetail) => {
        lastScroll.value = String(detail.isStart)
      }
      return { lastChange, lastScroll, onChange, onScroll }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CarouselMultiple
            data-testid="cm-events"
            :columns="2"
            :selected="1"
            @change="onChange"
            @scroll="onScroll"
          >
            <div class="wiki-storybook-card">Custom A</div>
            <div class="wiki-storybook-card">Custom B</div>
            <div class="wiki-storybook-card">Custom C</div>
            <div class="wiki-storybook-card">Custom D</div>
          </D1CarouselMultiple>
          <output data-testid="cm-change-output">{{ lastChange }}</output>
          <output data-testid="cm-scroll-output">{{ lastScroll }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const carouselElement = canvasElement.querySelector('[data-testid="cm-events"]')
    const nextButton = carouselElement?.querySelector('.d1-carouselMultiple__next')
    if (nextButton) {
      await userEvent.click(nextButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cm-change-output"]')).toHaveTextContent('2:1:4:2')
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Именованные слоты item.index, защита прототипа, без дубля картинки и защита dragstart',
  render: () => ({
    components: { D1CarouselMultiple },
    setup() {
      const slides = [
        { value: 'promo', index: 'promo', image: 'https://picsum.photos/600/400?random=171' },
        { value: 'fallback', image: 'https://picsum.photos/600/400?random=172' },
        { value: 'blocked', index: '__proto__', image: 'https://picsum.photos/600/400?random=173' }
      ]
      return { slides }
    },
    template: \`
        
        <D1CarouselMultiple data-testid="cm-test-named-drag" :list="slides" :columns="3" drag style="width: 100%; height: 220px;">
          <template #promo="{ item }">
            <div data-testid="cm-test-promo-slot" class="wiki-storybook-card" style="width: 100%; height: 100%; padding: 12px;">
              <img data-testid="cm-test-drag-img" :src="String(item.image)" alt="Promo media" style="width: 48px; height: 32px; object-fit: cover;">
              <span>Promo: {{ item.value }}</span>
            </div>
          </template>
          <template #item="{ item }">
            <div data-testid="cm-test-item-fallback" class="wiki-storybook-card" style="width: 100%; height: 100%; padding: 12px;">
              Item: {{ item.value }}
            </div>
          </template>
        </D1CarouselMultiple>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector('[data-testid="cm-test-named-drag"]')
    const slideItems = rootElement?.querySelectorAll('.d1-carouselMultiple__item') ?? []
    await expect(slideItems.length).toBe(3)
    await expect(slideItems[0]).toHaveTextContent('Promo: promo')
    await expect(slideItems[0]?.hasAttribute('index')).toBe(false)
    await expect(slideItems[1]).toHaveTextContent('Item: fallback')
    await expect(slideItems[2]).toHaveTextContent('Item: blocked')
    const imageElement = canvasElement.querySelector('[data-testid="cm-test-drag-img"]')
    if (imageElement) {
      const dragStartEvent = new Event('dragstart', { bubbles: true, cancelable: true })
      imageElement.dispatchEvent(dragStartEvent)
      await expect(dragStartEvent.defaultPrevented).toBe(true)
    }
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{U as a,s as c,$ as d,j as f,H as i,z as l,R as n,B as o,M as p,G as r,W as s,L as t,t as u};