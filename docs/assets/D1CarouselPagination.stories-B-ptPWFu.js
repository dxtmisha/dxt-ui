import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,Ct as r,E as i,En as a,Rn as o,Tn as ee,Wn as s,_t as te,bn as c,d as ne,f as l,gn as u,ht as re,jn as ie,mn as d,q as f,s as ae,u as oe,v as se,vn as ce,vr as le,y as ue,yr as de,yt as et}from"./iframe-DVSrIVEG.js";import{t as tt}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as p,t as nt}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as rt,t as it}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{n as at,t as ot}from"./ModelInclude-DKfzDxuS-DHVMNB59.js";import{n as st,t as ct}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{d as lt,f as ut,n as dt,o as en,s as tn,t as nn}from"./wiki-DjMatuzr.js";import{n as rn,t as an}from"./FrameAbstract-BZkrplbI-DwOW4kro.js";import{a as on,n as sn,o as cn,t as ln}from"./D1CarouselPaginationItem-D_kzBj9e.js";var m;function h(){return(h=e((()=>{d(),l(),et(),an(),m=class e extends rn{props;element;static is(e){return e?.control!==!1}constructor(e,t){super(),this.props=e,this.element=t}get binds(){return this.isFocusable()?{onKeydown:this.onKeydown}:{}}isFocusable(){return e.is(this.props)}isRtl(){return te(s(this.element))}set(e){e>=this.getMin()&&e<=this.getMax()&&(this.setIndex(e),this.focus(e))}focus(e){if(!r())return;let t=e??this.getIndex();this.startFrame(()=>{(s(this.element)?.querySelector(this.getSelector(t)))?.focus()})}first(){this.set(this.getMin())}last(){this.set(this.getMax())}next(){this.set(this.getIndex()+1)}previous(){this.set(this.getIndex()-1)}onKeydown=e=>{if(!e.isComposing&&this.isFocusable())switch(e.key){case`ArrowRight`:e.preventDefault(),this.isRtl()?this.previous():this.next();break;case`ArrowDown`:e.preventDefault(),this.next();break;case`ArrowLeft`:e.preventDefault(),this.isRtl()?this.next():this.previous();break;case`ArrowUp`:e.preventDefault(),this.previous();break;case`Home`:e.preventDefault(),this.first();break;case`End`:e.preventDefault(),this.last()}}}})))()}var g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{l(),h(),d(),nt(),rt(),ot(),st(),on(),g=3,_=5,v=`xs`,y=`sm`,b=`md`,x=`none`,S=class e{props;selected;static is(e){return!!e?.dynamic}constructor(e,t){this.props=e,this.selected=t}is(){return e.is(this.props)}getScale(e,t,n){if(!this.is())return b;if(e<t||e>n)return x;let r=this.selected().total.value;return e===t&&t>1||e===n&&n<r?v:n-t+1>=_&&(e===t+1&&t>1||e===n-1&&n<r)?y:b}getVisible(){let e=f(this.props.visible);return e>0?Math.max(g,Math.floor(e)):_}getWindow(){let e=this.selected(),t=e.total.value;if(!this.is())return{windowStart:1,windowEnd:t};let n=this.getVisible();if(t<=n)return{windowStart:1,windowEnd:t};let r=Math.floor(n/2),i=e.item.value-r,a=i+n-1;return i<1?(i=1,a=n):a>t&&(a=t,i=t-n+1),{windowStart:i,windowEnd:a}}},C=class e extends m{props;element;selected;static is(e){return m.is(e)&&e?.type!==`fraction`&&e?.type!==`progressbar`}constructor(e,t,n){super(e,t),this.props=e,this.element=t,this.selected=n}isFocusable(){return e.is(this.props)}getIndex(){return this.selected().item.value}getMin(){return 1}getMax(){return this.selected().total.value}getSelector(e){return`[data-value="${e}"]`}setIndex(e){this.selected().set(e)}},w=class{props;selected;dynamic;static isItems(e){return e?.type!==`fraction`&&e?.type!==`progressbar`&&Math.floor(f(e?.count))>0}constructor(e,t,n){this.props=e,this.selected=t,this.dynamic=n}list=u(()=>{let e=this.selected(),t=e.total.value;if(t<=0)return[];let n=e.item.value,{windowStart:r,windowEnd:i}=this.getWindow(t),a=[];for(let e=r;e<=i;e+=1)a.push({value:e,selected:e===n,scale:this.getScale(e,r,i)});return a});get fractionText(){let e=this.selected(),t=e.item.value,n=e.total.value;return re(this.props.template||`[active] / [total]`,{active:t,total:n,count:n,current:t,item:t,index:t,selected:t})}get percent(){let e=this.selected(),t=e.total.value;return t<=0?0:e.item.value/t*100}isHide(){return!!(this.props.hideIfOne&&this.selected().total.value<=1)}getScale(e,t,n){return this.dynamic?.()?.getScale(e,t,n)??`md`}getWindow(e){return this.dynamic?.()?.getWindow()??{windowStart:1,windowEnd:e}}},T=class extends oe{props;model;emits;constructor(e,t,n){super(),this.props=e,this.model=t,this.emits=n,this.update()}item=o(1);total=u(()=>Math.floor(f(this.props.count)));get(){return this.item.value}set=e=>{let t=this.toIndex(e);ne(this.item,t)&&(this.emits?.(`change`,t),this.model?.().emit(t))};next=()=>{this.item.value<this.total.value&&this.set(this.item.value+1)};previous=()=>{this.item.value>1&&this.set(this.item.value-1)};onMounted=()=>{this.stopWatch(),this.update(),this.registerWatch(ie(()=>[this.props.modelSelected,this.props.selected,this.props.count],this.update))};getSelected(){return this.toIndex(this.props.modelSelected??this.props.selected??this.item.value)}update=()=>{se(this.item,this.getSelected())};toIndex(e){let t=this.total.value;if(t>0){let n=i(e??1);if(Number.isFinite(n)&&n>=1)return Math.min(t,Math.floor(n))}return 1}},E=class extends ue{constructorItems={carouselPaginationItem:{item:cn,canCreate:()=>w.isItems(this.props),parameters:()=>[this.props,this.naming,this.components,()=>({type:this.getItemType(),vertical:this.props.vertical,readonly:this.props.control===!1||void 0,textSlide:this.props.textSlide,onClick:this.onClick})]},dynamic:{item:S,canCreate:()=>S.is(this.props),parameters:()=>[this.props,()=>this.i(`selected`)]},event:{item:it,parameters:()=>[void 0,void 0,this.emits]},focus:{item:C,canCreate:()=>C.is(this.props),parameters:()=>[this.props,this.element,()=>this.i(`selected`)]},items:{item:w,parameters:()=>[this.props,()=>this.i(`selected`),()=>this.callInstance(`dynamic`,e=>e)]},model:{item:at,parameters:()=>[`selected`,this.emits]},selected:{item:T,parameters:()=>[this.props,()=>this.i(`model`),this.emits]},text:{item:ct,parameters:()=>[this.props]}};get aria(){return{...p.role(`tablist`),...p.orientation(this.props.vertical?`vertical`:`horizontal`),...p.label(this.i(`text`).pagination)}}get binds(){return{...this.callInstance(`focus`,e=>e.binds,{}),...this.aria}}get classes(){return{[this.naming.getStatusClass(`hide`)]:this.isHide()}}get styles(){return{[this.naming.getStyle(`percent`)]:`${this.i(`items`).percent}%`}}get tag(){return this.props.tag||`div`}isHide(){return this.i(`items`).isHide()}onClick=(e,t)=>{if(this.props.control!==!1){if(t?.value!==void 0){let e=Number(t.value);Number.isFinite(e)&&this.i(`selected`).set(e)}this.i(`event`).onClick(e,t)}};getItemType(){switch(this.props.type){case`dot`:case`line`:case`bullet`:return this.props.type;default:return`bullet`}}},D={tag:`div`,count:0,visible:5,hideIfOne:!0,template:`[active] / [total]`,control:!0,type:`bullet`},O=class extends ae{item;constructor(e,t,n,r=E){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderFraction=()=>{let e=this.item.i(`selected`),t=this.item.i(`items`),n={...this.getKeyClass(`fraction`),...p.live(`polite`)},r=this.initSlot(`fraction`,void 0,{binds:n,active:e.item.value,total:e.total.value,text:t.fractionText});return r?[r]:[c(`div`,n,t.fractionText)]};renderProgress=()=>{let e=this.item.i(`selected`),t=this.item.i(`items`),n=e.item.value,r=e.total.value,i={...this.getKeyClass(`progress`),...p.role(`progressbar`),...p.valueMinMax(r>0?n:0,+(r>0),r)},a=this.initSlot(`progress`,void 0,{binds:i,active:n,total:r,percent:t.percent});return a?[a]:[c(`div`,i,[c(`div`,this.getKeyClass(`progressBar`))])]};initExpose(){return{getSelected:()=>this.item.i(`selected`).get(),getCount:()=>this.item.i(`selected`).total.value,set:e=>this.item.i(`selected`).set(e),next:()=>this.item.i(`selected`).next(),previous:()=>this.item.i(`selected`).previous()}}initClasses(){return{main:this.item.classes,item:this.naming.getSubClass(`item`),fraction:this.naming.getSubClass(`fraction`),progress:this.naming.getSubClass(`progress`),progressBar:this.naming.getSubClass(`progressBar`)}}initStyles(){return this.item.styles}initRender(){if(this.item.isHide())return;let e=this.props.type??`bullet`,t;switch(e){case`fraction`:t=this.renderFraction();break;case`progressbar`:t=this.renderProgress();break;default:{let e=this.slots?.item;t=this.item.callInstance(`carouselPaginationItem`,t=>t.renderList(this.item.i(`items`).list.value,e?{default:e}:void 0),[])}}return c(this.item.tag,a(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),t)}}})))()}var A;function j(){return(j=e((()=>{sn(),A=ln})))()}var M,N;function P(){return(P=e((()=>{k(),M={type:[`bullet`,`dot`,`line`,`fraction`,`progressbar`],palette:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},N={...D,type:`bullet`}})))()}var F;function I(){return(I=e((()=>{d(),l(),k(),j(),P(),F=ce({name:`D1CarouselPagination`,inheritAttrs:!1,__name:`D1CarouselPagination`,props:ee({modelSelected:{},"onUpdate:selected":{type:Function},"onUpdate:modelSelected":{type:Function},textPagination:{type:[String,Function]},textSlide:{type:[String,Function]},control:{type:Boolean},itemAttrs:{},selected:{},count:{},visible:{},hideIfOne:{type:Boolean},tag:{},template:{},type:{},vertical:{type:Boolean},dynamic:{type:Boolean},palette:{}},N),emits:[`click`,`clickLite`,`update:selected`,`update:modelSelected`,`change`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=u(()=>({main:{"d1-carouselPagination":!0,[`d1-carouselPagination--type--${a.type}`]:n(M.type,a.type),"d1-carouselPagination--vertical":a.vertical,"d1-carouselPagination--dynamic":a.dynamic,[`d1-palette d1-palette--${a.palette}`]:n(M.palette,a.palette)}})),ee=u(()=>({})),s=new O(`d1.carouselPagination`,a,{emits:i,classes:o,styles:ee,components:{carouselPaginationItem:A}}),te=s.render();return t(s.expose()),te}})})))()}var L;function R(){return(R=e((()=>{I(),L=F})))()}var z,B,V,H;function un(){return(un=e((()=>{nn(),P(),z=[{name:`control`,type:`boolean`},{name:`count`,type:`string | number`},{name:`dynamic`,type:`boolean`},{name:`hideIfOne`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<CarouselPaginationItemProps>`},{name:`modelSelected`,type:`string | number`},{name:`onUpdate:modelSelected`,type:`((value: number) => void)`},{name:`onUpdate:selected`,type:`((value: number) => void)`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`selected`,type:`string | number`},{name:`tag`,type:`string`},{name:`template`,type:`string`},{name:`textPagination`,type:`TextValue`},{name:`textSlide`,type:`TextValue`},{name:`type`,type:`string`,option:[`bullet`,`dot`,`line`,`fraction`,`progressbar`]},{name:`vertical`,type:`boolean`},{name:`visible`,type:`string | number`}],B=[{name:`fraction`,description:`Slot for custom rendering of fraction text / Слот для кастомного рендеринга дроби`,properties:[{name:`props`,type:`((props: { binds: CarouselPaginationFractionBinds; active: number; total: number; text: string; }) => VNode<RendererNode, RendererElement, { ...; }>[]) | undefined`}]},{name:`item`,description:`Slot for custom content inside each CarouselPaginationItem / Слот для пользовательского содержимого внутри каждого CarouselPaginationItem`,properties:[{name:`props`,type:`((props: CarouselPaginationItemSlotDefault) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`progress`,description:`Slot for custom rendering of progress bar / Слот для кастомного рендеринга полосы прогресса`,properties:[{name:`props`,type:`((props: { binds: CarouselPaginationProgressBinds; active: number; total: number; percent: number; }) => VNode<RendererNode, RendererElement, { ...; }>[]) | undefined`}]}],V=[{name:`change`,description:`Slide change event / Событие смены слайда`,properties:[{name:`selected`,type:`number`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]}],H={component:`CarouselPagination`,props:z,slots:B,events:V,defaults:N,wikiDesign:dt}})))()}var U;function W(){return(W=e((()=>{ut(),en(),un(),U=new lt(H.component,H.props,H.defaults,H.wikiDesign,tn,tt)})))()}var dn=t({CarouselPagination:()=>q,CarouselPaginationBasic:()=>J,CarouselPaginationSlots:()=>X,CarouselPaginationTestExposeAndKeyboard:()=>Q,CarouselPaginationTestModesAndBoundaries:()=>Z,CarouselPaginationVModel:()=>Y,__namedExportsOrder:()=>tr,default:()=>er}),G,K,er,q,J,Y,X,Z,Q,tr;function $(){return($=e((()=>{le(),R(),W(),d(),de(),{expect:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,er={title:`Ui/CarouselPagination`,component:L,parameters:{design:`d1`,docs:{description:{component:U.getDescription()}}},argTypes:U.getWiki(),args:U.getValues()},q={render:e=>({components:{D1CarouselPagination:L},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
      <D1CarouselPagination v-bind="args" />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-carouselPagination`);t&&await G(t).toBeInTheDocument()}},J={name:`Типы отображения`,render:()=>({components:{D1CarouselPagination:L},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Bullet</div>
            <D1CarouselPagination data-testid="cp-bullet" :count="5" :selected="2" type="bullet" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dot</div>
            <D1CarouselPagination data-testid="cp-dot" :count="5" :selected="2" type="dot" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dynamic</div>
            <D1CarouselPagination data-testid="cp-dynamic" :count="10" :selected="5" dynamic :visible="5" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Line</div>
            <D1CarouselPagination data-testid="cp-line" :count="5" :selected="2" type="line" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Fraction</div>
            <D1CarouselPagination data-testid="cp-fraction" :count="5" :selected="2" type="fraction" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Progress bar</div>
            <D1CarouselPagination data-testid="cp-progressbar" :count="5" :selected="2" type="progressbar" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await G(e.querySelector(`[data-testid="cp-bullet"]`)).toHaveClass(`d1-carouselPagination--type--bullet`),await G(e.querySelector(`[data-testid="cp-dot"]`)).toHaveClass(`d1-carouselPagination--type--dot`),await G(e.querySelector(`[data-testid="cp-dynamic"]`)).toHaveClass(`d1-carouselPagination--dynamic`),await G(e.querySelector(`[data-testid="cp-line"]`)).toHaveClass(`d1-carouselPagination--type--line`),await G(e.querySelector(`[data-testid="cp-fraction"]`)).toHaveTextContent(`2 / 5`),await G(e.querySelector(`[data-testid="cp-progressbar"] [role="progressbar"]`)).toHaveAttribute(`aria-valuenow`,`2`)}},Y={name:`Двусторонняя привязка (v-model:selected)`,render:()=>({components:{D1CarouselPagination:L},setup(){return{selected:o(1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="cp-vmodel-value">Current slide: <strong>{{ selected }}</strong></span>
            <button data-testid="cp-btn-1" class="wiki-storybook-button" @click="selected = 1">Slide 1</button>
            <button data-testid="cp-btn-3" class="wiki-storybook-button" @click="selected = 3">Slide 3</button>
            <button data-testid="cp-btn-5" class="wiki-storybook-button" @click="selected = 5">Slide 5</button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
            <D1CarouselPagination data-testid="cp-vmodel" v-model:selected="selected" :count="5" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cp-btn-3"]`);t&&await K.click(t),await G(e.querySelector(`[data-testid="cp-vmodel-value"]`)).toHaveTextContent(`Current slide: 3`);let n=e.querySelectorAll(`[data-testid="cp-vmodel"] .d1-carouselPagination__item`)[3];n&&await K.click(n),await G(e.querySelector(`[data-testid="cp-vmodel-value"]`)).toHaveTextContent(`Current slide: 4`)}},X={name:`Кастомные слоты`,render:()=>({components:{D1CarouselPagination:L},setup(){return{selected:o(2)}},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
          <D1CarouselPagination
            data-testid="cp-slots"
            v-model:selected="selected"
            :count="4"
            tag="nav"
            :item-attrs="{ style: 'width: auto; height: auto; padding: 4px 10px; font-size: 12px;' }"
          >
            <template #item="{ value, selected: isItemSelected }">
              <span>{{ isItemSelected ? '[' + value + ']' : value }}</span>
            </template>
          </D1CarouselPagination>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cp-slots"]`);await G(t?.tagName).toBe(`NAV`);let n=t?.querySelectorAll(`button`)??[];await G(n.length).toBe(4),await G(n[1]).toHaveTextContent(`[2]`),n[2]&&await K.click(n[2]),await G(n[2]).toHaveAttribute(`aria-selected`,`true`),await G(n[2]).toHaveTextContent(`[3]`)}},Z={name:`Тест: Вертикальный режим, control=false, hideIfOne, template и слоты`,render:()=>({components:{D1CarouselPagination:L},template:`
        
        <div class="wiki-storybook-group">
          <D1CarouselPagination data-testid="cp-vertical" :count="4" :selected="2" vertical />
          <D1CarouselPagination data-testid="cp-readonly" :count="3" :selected="1" :control="false" />
          <D1CarouselPagination data-testid="cp-hidden" :count="1" :selected="1" :hide-if-one="true" />
          <D1CarouselPagination data-testid="cp-single-visible" :count="1" :selected="1" :hide-if-one="false" />
          <D1CarouselPagination data-testid="cp-template" type="fraction" :count="6" :selected="3" template="Step [active] of [total]" />
          <D1CarouselPagination data-testid="cp-slot-fraction" type="fraction" :count="4" :selected="2">
            <template #fraction="{ binds, active, total }">
              <span v-bind="binds">Custom {{ active }}/{{ total }}</span>
            </template>
          </D1CarouselPagination>
          <D1CarouselPagination data-testid="cp-slot-progress" type="progressbar" :count="4" :selected="2">
            <template #progress="{ binds, percent }">
              <div v-bind="binds">Pct {{ percent }}%</div>
            </template>
          </D1CarouselPagination>
        </div>
      
    `}),play:async({canvasElement:e})=>{await G(e.querySelector(`[data-testid="cp-vertical"]`)).toHaveClass(`d1-carouselPagination--vertical`),await G(e.querySelector(`[data-testid="cp-hidden"]`)).toBeNull(),await G(e.querySelector(`[data-testid="cp-single-visible"]`)).toBeInTheDocument(),await G(e.querySelector(`[data-testid="cp-template"]`)).toHaveTextContent(`Step 3 of 6`),await G(e.querySelector(`[data-testid="cp-slot-fraction"]`)).toHaveTextContent(`Custom 2/4`),await G(e.querySelector(`[data-testid="cp-slot-progress"]`)).toHaveTextContent(`Pct 50%`);let t=e.querySelectorAll(`[data-testid="cp-readonly"] .d1-carouselPagination__item`);t[2]&&await K.click(t[2]),await G(t[0]).toHaveAttribute(`aria-selected`,`true`)}},Q={name:`Тест: Методы expose, события и клавиатурная навигация`,render:()=>({components:{D1CarouselPagination:L},setup(){let e=o(),t=o(1),n=o(0);return{paginationRef:e,selected:t,lastChange:n,onChange:e=>{n.value=e},goNext:()=>e.value?.next(),goPrevious:()=>e.value?.previous(),setFour:()=>e.value?.set(4)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CarouselPagination
            ref="paginationRef"
            data-testid="cp-expose"
            v-model:selected="selected"
            :count="5"
            @change="onChange"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="cp-next" class="wiki-storybook-button" @click="goNext">Next</button>
            <button data-testid="cp-set4" class="wiki-storybook-button" @click="setFour">Set 4</button>
            <button data-testid="cp-prev" class="wiki-storybook-button" @click="goPrevious">Prev</button>
          </div>
          <output data-testid="cp-state">{{ selected }}:{{ lastChange }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cp-next"]`),n=e.querySelector(`[data-testid="cp-set4"]`),r=e.querySelector(`[data-testid="cp-prev"]`);t&&await K.click(t),await G(e.querySelector(`[data-testid="cp-state"]`)).toHaveTextContent(`2:2`),n&&await K.click(n),await G(e.querySelector(`[data-testid="cp-state"]`)).toHaveTextContent(`4:4`),r&&await K.click(r),await G(e.querySelector(`[data-testid="cp-state"]`)).toHaveTextContent(`3:3`)}},tr=[`CarouselPagination`,`CarouselPaginationBasic`,`CarouselPaginationVModel`,`CarouselPaginationSlots`,`CarouselPaginationTestModesAndBoundaries`,`CarouselPaginationTestExposeAndKeyboard`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CarouselPagination },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
      <D1CarouselPagination v-bind="args" />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector('.d1-carouselPagination')
    if (rootElement) {
      await expect(rootElement).toBeInTheDocument()
    }
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Типы отображения',
  render: () => ({
    components: { D1CarouselPagination },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Bullet</div>
            <D1CarouselPagination data-testid="cp-bullet" :count="5" :selected="2" type="bullet" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dot</div>
            <D1CarouselPagination data-testid="cp-dot" :count="5" :selected="2" type="dot" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dynamic</div>
            <D1CarouselPagination data-testid="cp-dynamic" :count="10" :selected="5" dynamic :visible="5" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Line</div>
            <D1CarouselPagination data-testid="cp-line" :count="5" :selected="2" type="line" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Fraction</div>
            <D1CarouselPagination data-testid="cp-fraction" :count="5" :selected="2" type="fraction" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Progress bar</div>
            <D1CarouselPagination data-testid="cp-progressbar" :count="5" :selected="2" type="progressbar" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="cp-bullet"]')).toHaveClass('d1-carouselPagination--type--bullet')
    await expect(canvasElement.querySelector('[data-testid="cp-dot"]')).toHaveClass('d1-carouselPagination--type--dot')
    await expect(canvasElement.querySelector('[data-testid="cp-dynamic"]')).toHaveClass('d1-carouselPagination--dynamic')
    await expect(canvasElement.querySelector('[data-testid="cp-line"]')).toHaveClass('d1-carouselPagination--type--line')
    await expect(canvasElement.querySelector('[data-testid="cp-fraction"]')).toHaveTextContent('2 / 5')
    await expect(canvasElement.querySelector('[data-testid="cp-progressbar"] [role="progressbar"]')).toHaveAttribute('aria-valuenow', '2')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model:selected)',
  render: () => ({
    components: { D1CarouselPagination },
    setup() {
      const selected = ref(1)
      return { selected }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="cp-vmodel-value">Current slide: <strong>{{ selected }}</strong></span>
            <button data-testid="cp-btn-1" class="wiki-storybook-button" @click="selected = 1">Slide 1</button>
            <button data-testid="cp-btn-3" class="wiki-storybook-button" @click="selected = 3">Slide 3</button>
            <button data-testid="cp-btn-5" class="wiki-storybook-button" @click="selected = 5">Slide 5</button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
            <D1CarouselPagination data-testid="cp-vmodel" v-model:selected="selected" :count="5" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const slideThreeButton = canvasElement.querySelector('[data-testid="cp-btn-3"]')
    if (slideThreeButton) {
      await userEvent.click(slideThreeButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cp-vmodel-value"]')).toHaveTextContent('Current slide: 3')
    const fourthBullet = canvasElement.querySelectorAll('[data-testid="cp-vmodel"] .d1-carouselPagination__item')[3]
    if (fourthBullet) {
      await userEvent.click(fourthBullet)
    }
    await expect(canvasElement.querySelector('[data-testid="cp-vmodel-value"]')).toHaveTextContent('Current slide: 4')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Кастомные слоты',
  render: () => ({
    components: { D1CarouselPagination },
    setup() {
      const selected = ref(2)
      return { selected }
    },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
          <D1CarouselPagination
            data-testid="cp-slots"
            v-model:selected="selected"
            :count="4"
            tag="nav"
            :item-attrs="{ style: 'width: auto; height: auto; padding: 4px 10px; font-size: 12px;' }"
          >
            <template #item="{ value, selected: isItemSelected }">
              <span>{{ isItemSelected ? '[' + value + ']' : value }}</span>
            </template>
          </D1CarouselPagination>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const navElement = canvasElement.querySelector('[data-testid="cp-slots"]')
    await expect(navElement?.tagName).toBe('NAV')
    const buttons = navElement?.querySelectorAll('button') ?? []
    await expect(buttons.length).toBe(4)
    await expect(buttons[1]).toHaveTextContent('[2]')
    if (buttons[2]) {
      await userEvent.click(buttons[2])
    }
    await expect(buttons[2]).toHaveAttribute('aria-selected', 'true')
    await expect(buttons[2]).toHaveTextContent('[3]')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Вертикальный режим, control=false, hideIfOne, template и слоты',
  render: () => ({
    components: { D1CarouselPagination },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1CarouselPagination data-testid="cp-vertical" :count="4" :selected="2" vertical />
          <D1CarouselPagination data-testid="cp-readonly" :count="3" :selected="1" :control="false" />
          <D1CarouselPagination data-testid="cp-hidden" :count="1" :selected="1" :hide-if-one="true" />
          <D1CarouselPagination data-testid="cp-single-visible" :count="1" :selected="1" :hide-if-one="false" />
          <D1CarouselPagination data-testid="cp-template" type="fraction" :count="6" :selected="3" template="Step [active] of [total]" />
          <D1CarouselPagination data-testid="cp-slot-fraction" type="fraction" :count="4" :selected="2">
            <template #fraction="{ binds, active, total }">
              <span v-bind="binds">Custom {{ active }}/{{ total }}</span>
            </template>
          </D1CarouselPagination>
          <D1CarouselPagination data-testid="cp-slot-progress" type="progressbar" :count="4" :selected="2">
            <template #progress="{ binds, percent }">
              <div v-bind="binds">Pct {{ percent }}%</div>
            </template>
          </D1CarouselPagination>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="cp-vertical"]')).toHaveClass('d1-carouselPagination--vertical')
    await expect(canvasElement.querySelector('[data-testid="cp-hidden"]')).toBeNull()
    await expect(canvasElement.querySelector('[data-testid="cp-single-visible"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-testid="cp-template"]')).toHaveTextContent('Step 3 of 6')
    await expect(canvasElement.querySelector('[data-testid="cp-slot-fraction"]')).toHaveTextContent('Custom 2/4')
    await expect(canvasElement.querySelector('[data-testid="cp-slot-progress"]')).toHaveTextContent('Pct 50%')

    const readonlyItems = canvasElement.querySelectorAll('[data-testid="cp-readonly"] .d1-carouselPagination__item')
    if (readonlyItems[2]) {
      await userEvent.click(readonlyItems[2])
    }
    await expect(readonlyItems[0]).toHaveAttribute('aria-selected', 'true')
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Методы expose, события и клавиатурная навигация',
  render: () => ({
    components: { D1CarouselPagination },
    setup() {
      const paginationRef = ref<CarouselPaginationExpose>()
      const selected = ref(1)
      const lastChange = ref<number>(0)
      const onChange = (value: number) => {
        lastChange.value = value
      }
      const goNext = () => paginationRef.value?.next()
      const goPrevious = () => paginationRef.value?.previous()
      const setFour = () => paginationRef.value?.set(4)
      return { paginationRef, selected, lastChange, onChange, goNext, goPrevious, setFour }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CarouselPagination
            ref="paginationRef"
            data-testid="cp-expose"
            v-model:selected="selected"
            :count="5"
            @change="onChange"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="cp-next" class="wiki-storybook-button" @click="goNext">Next</button>
            <button data-testid="cp-set4" class="wiki-storybook-button" @click="setFour">Set 4</button>
            <button data-testid="cp-prev" class="wiki-storybook-button" @click="goPrevious">Prev</button>
          </div>
          <output data-testid="cp-state">{{ selected }}:{{ lastChange }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const nextButton = canvasElement.querySelector('[data-testid="cp-next"]')
    const setFourButton = canvasElement.querySelector('[data-testid="cp-set4"]')
    const prevButton = canvasElement.querySelector('[data-testid="cp-prev"]')
    if (nextButton) {
      await userEvent.click(nextButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cp-state"]')).toHaveTextContent('2:2')
    if (setFourButton) {
      await userEvent.click(setFourButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cp-state"]')).toHaveTextContent('4:4')
    if (prevButton) {
      await userEvent.click(prevButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cp-state"]')).toHaveTextContent('3:3')
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{dn as a,W as c,Y as i,J as n,$ as o,X as r,U as s,q as t};