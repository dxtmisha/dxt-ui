import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Ft as i,Rn as a,Tn as o,bn as s,f as c,gn as l,jn as u,mn as d,s as ee,u as te,vn as ne,vr as re,y as ie,yn as ae,yr as oe}from"./iframe-DVSrIVEG.js";import{t as se}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as f,t as ce}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as le,t as ue}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{n as p,t as de}from"./ModelInclude-DKfzDxuS-DHVMNB59.js";import{n as et,t as tt}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{d as nt,f as rt,n as it,o as at,s as ot,t as st}from"./wiki-DjMatuzr.js";import{n as ct,t as lt}from"./Button-D1hyZswr.js";import{r as ut,t as dt}from"./AreaInclude-UtPuWiAk-B9XOYdom.js";import{n as en,t as tn}from"./FocusDirectionInclude-BKo_wRdz-C73I20GQ.js";import{n as nn,t as rn}from"./Menu-JtaMIx1Z.js";var m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{d(),c(),ce(),ut(),le(),en(),de(),et(),m=class{props;event;page;text;constructor(e,t,n,r){this.props=e,this.event=t,this.page=n,this.text=r}pagination=l(()=>{let e=[],t=this.page(),n=t.pagesCount,r=t.visible;if(n<=0||r<=0)return e;let i=t.value-Math.floor(r/2);i+r>n&&(i=n-r+1),i<1&&(i=1);let a=Math.min(i+r-1,n);for(let t=i;t<=a;t++)e.push(this.getPageItem(t));return e});paginationFirst=l(()=>{let e=this.pagination.value[0],t=[];if(this.props.showEnds&&e){let n=Number(e.value),r=Math.min(this.page().ends,n-1);for(let e=1;e<=r;e++)t.push(this.getPageItem(e))}return t});paginationLast=l(()=>{let e=this.pagination.value,t=e[e.length-1],n=[];if(this.props.showEnds&&t){let e=this.page(),r=e.pagesCount,i=e.ends;if(i>0&&r>0){let e=Number(t.value),a=Math.max(e+1,r-i+1);for(let e=a;e<=r;e++)n.push(this.getPageItem(e))}}return n});showFirstEllipsis=l(()=>{let e=this.pagination.value[0];return!!(this.props.showEnds&&e&&this.page().ends<Number(e.value)-1)});showLastEllipsis=l(()=>{let e=this.pagination.value,t=e[e.length-1];return!!(this.props.showEnds&&t&&this.page().pagesCount-this.page().ends>Number(t.value))});get back(){let e=this.page(),t=e.value,n=this.text().previous;return{...this.binds,key:`item__back`,icon:this.props.iconArrowLeft,value:Math.max(1,t-1),disabled:t<=1||e.pagesCount<=0,title:n,...f.label(n),"data-event-type":`back`}}get next(){let e=this.page(),t=e.pagesCount,n=e.value,r=this.text().next;return{...this.binds,key:`item__next`,icon:this.props.iconArrowRight,value:t>0?Math.min(t,n+1):1,disabled:n>=t,title:r,...f.label(r),"data-event-type":`next`}}get first(){let e=this.page(),t=this.text().first;return{...this.binds,key:`item__first`,icon:this.props.iconArrowFirst,value:1,disabled:e.value<=1||e.pagesCount<=0,title:t,...f.label(t),"data-event-type":`first`}}get last(){let e=this.page(),t=e.pagesCount,n=this.text().last;return{...this.binds,key:`item__last`,icon:this.props.iconArrowLast,value:Math.max(1,t),disabled:e.value>=t,title:n,...f.label(n),"data-event-type":`last`}}get menu(){return r(this.bindsBase,{key:`menuControl`,label:this.page().rows.toString(),iconTrailing:this.props.iconArrowDown,...f.label(this.text().rowsPerPage)},this.props.buttonMenuAttrs??{})}get more(){let e=this.text().more;return r(this.binds,{key:`item__more`,label:e,value:this.page().value+1,...f.label(e),"data-event-type":`more`},this.props.buttonMoreAttrs??{})}get morePrev(){let e=this.text().morePrev;return r(this.binds,{key:`item__morePrev`,label:e,value:Math.max(1,this.page().value-1),...f.label(e),"data-event-type":`morePrev`},this.props.buttonMorePrevAttrs??{})}showMore(){let e=this.page();return!!(this.props.showMore&&e.pagesCount>0&&e.value<e.pagesCount)}showMorePrev(){let e=this.page();return!!(this.props.showMorePrev&&e.pagesCount>0&&e.value>1)}get binds(){return r(this.bindsBase,{onClick:this.event().onClick})}get bindsBase(){return r({hasLabelMinWidth:!1,tabindex:-1},this.props.buttonAttrs??{})}getPageItem(e){let t=this.page().value===e,n=this.text().page??``;return{...this.binds,key:`item__${e}`,label:e.toString(),value:e,selected:t,...t?f.current(`page`):{},...f.label(`${n} ${e}`.trim()),"data-event-type":`page`}}},h=1,g=class{event;modelRows;modelValue;page;emits;constructor(e,t,n,r,i){this.event=e,this.modelRows=t,this.modelValue=n,this.page=r,this.emits=i}onClick=(e,t)=>{switch(t?.type){case`more`:this.onMore(e,t);break;case`morePrev`:this.onMorePrev(e,t);break;case`rows`:{let n=this.toPositiveNumber(t.value);this.onRows(e,t),this.page().setRows(n),this.modelRows().emit(n);break}default:{let e=this.toPositiveNumber(t?.value);this.page().setValue(e),this.modelValue().emit(e)}}this.event().onClick(e,t)};onMore(e,t){this.emits?.(`more`,e,t),this.emits?.(`moreLite`,t)}onMorePrev(e,t){this.emits?.(`morePrev`,e,t),this.emits?.(`morePrevLite`,t)}onRows(e,t){this.emits?.(`rows`,e,t),this.emits?.(`rowsLite`,t)}toPositiveNumber(e){if(typeof e!=`number`&&typeof e!=`string`||typeof e==`string`&&e.trim()===``)return h;let t=Number(e);return Number.isFinite(t)&&t>=1?Math.floor(t):h}},_=class{props;event;page;text;static is(e){return!!(e?.menuRows&&e.menuRows.length>0)}constructor(e,t,n,r){this.props=e,this.event=t,this.page=n,this.text=r}menuList=l(()=>{if(this.props.menuRows)return i(this.props.menuRows,e=>({value:e,label:e.toString()}))});get binds(){let e=this.props.menuAttrs;return r({key:`menuRows`,selected:this.page().rows,list:this.menuList.value,onClick:this.event().onClick},e??{},{itemAttrs:r({"data-event-type":`rows`},e?.itemAttrs??{})})}get labelRowsPerPage(){return this.text().rowsPerPage}},v=1,y=3,b=1,x=class extends te{props;text;constructor(e,t){super(),this.props=e,this.text=t,this.updateValue(),this.updateRows()}valueItem=a(v);rowsItem=a(v);info=l(()=>{let e=this.text().info;if(e){let t=this.count;if(t<=0)return e.replace(`[item]`,`0-0`).replace(`[count]`,`0`);let n=this.rows,r=this.value*n,i=Math.max(1,Math.min(r-n+1,t)),a=Math.max(i,Math.min(r,t));return e.replace(`[item]`,`${i}-${a}`).replace(`[count]`,t.toString())}return``});get count(){return this.toNonNegativeNumber(this.props.count,0)}get ends(){return this.toNonNegativeNumber(this.props.ends,b)}get pagesCount(){return Math.ceil(this.count/this.rows)}get rows(){return this.rowsItem.value}get value(){return this.valueItem.value}get visible(){return this.toNonNegativeNumber(this.props.visible,y)}setRows(e){this.rowsItem.value=this.toPositiveNumber(e,v)}setValue(e){this.valueItem.value=this.toPositiveNumber(e,v)}onMounted=()=>{this.stopWatch(),this.updateValue(),this.updateRows(),this.registerWatch(u([()=>this.props.value,()=>this.props.modelValue],this.updateValue),u([()=>this.props.rows,()=>this.props.modelRows],this.updateRows))};updateRows=()=>{this.setRows(this.props.modelRows??this.props.rows)};updateValue=()=>{this.setValue(this.props.modelValue??this.props.value)};toNonNegativeNumber(e,t){if(e===void 0||typeof e==`string`&&e.trim()===``)return t;let n=Number(e);return Number.isFinite(n)?Math.max(0,Math.floor(n)):t}toPositiveNumber(e,t){if(e===void 0||typeof e==`string`&&e.trim()===``)return t;let n=Number(e);return Number.isFinite(n)&&n>=1?Math.floor(n):t}},S=class extends ie{constructorItems={area:{item:dt,parameters:()=>[this.props]},button:{item:m,parameters:()=>[this.props,()=>this.i(`event`),()=>this.i(`page`),()=>this.i(`text`)]},event:{item:g,parameters:()=>[()=>this.i(`eventClick`),()=>this.i(`modelRows`),()=>this.i(`modelValue`),()=>this.i(`page`),this.emits]},eventClick:{item:ue,parameters:()=>[this.props,void 0,this.emits]},focusDirection:{item:tn,parameters:()=>[()=>this.element.value,`.${this.naming.getSubClass(`button`)}:not(:disabled)`,`.${this.naming.getDesign()}-button--selected`,`${this.naming.getDesign()}-button--focus`]},menuRows:{item:_,canCreate:()=>_.is(this.props),parameters:()=>[this.props,()=>this.i(`event`),()=>this.i(`page`),()=>this.i(`text`)]},modelRows:{item:p,parameters:()=>[`rows`,this.emits]},modelValue:{item:p,parameters:()=>[`value`,this.emits]},page:{item:x,parameters:()=>[this.props,()=>this.i(`text`)]},text:{item:tt,parameters:()=>[this.props]}};constructor(e,t,n,r,i,a,o,s=!0){super(e,t,n,r,i,a,o,s),ae()&&this.i(`area`)}get aria(){return{...f.role(`navigation`),...f.label(this.i(`text`).pagination)}}get binds(){return{...this.i(`focusDirection`).binds,...this.aria}}isRender(){return!this.props.hideIfOne||this.i(`page`).pagesCount>1}},C=class extends ee{item;constructor(e,t,n,r=S){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderBack=()=>{if(this.props.showArrows){let e=this.renderButton(this.item.i(`button`).back);if(e)return[e]}return[]};renderButton=(e,t=e.selected?`selected`:void 0)=>this.components?.renderOne(`button`,r(e,{class:this.classes?.value.button}),void 0,t);renderEllipsis=(e=`ellipsis`)=>[s(`span`,{key:e,class:this.classes?.value.ellipsis,...f.hidden()},this.props.ellipsis)];renderFirst=()=>{if(this.props.showFirstLast){let e=this.renderButton(this.item.i(`button`).first);if(e)return[e]}return[]};renderFirstEllipsis=()=>this.item.i(`button`).showFirstEllipsis.value?this.renderEllipsis(`ellipsisFirst`):[];renderInfo=()=>this.props.showInfo?[s(`div`,this.getKeyClass(`info`),this.item.i(`page`).info.value)]:[];renderLast=()=>{if(this.props.showFirstLast){let e=this.renderButton(this.item.i(`button`).last);if(e)return[e]}return[]};renderLastEllipsis=()=>this.item.i(`button`).showLastEllipsis.value?this.renderEllipsis(`ellipsisLast`):[];renderMenu=()=>this.item.callInstance(`menuRows`,e=>{if(!_.is(this.props))return[];let t=[...this.renderMenuLabel(e),...this.renderMenuControl(e)];return[s(`div`,this.getKeyClass(`menuRows`),t)]},[]);renderMenuButton=e=>this.renderButton(r(this.item.i(`button`).menu,{iconTurn:e.open.value},e.binds));renderMenuControl=(e=this.item.i(`menuRows`))=>{let t=this.components?.renderOne(`menu`,e.binds,{control:this.renderMenuButton});return t?[t]:[]};renderMenuLabel=(e=this.item.i(`menuRows`))=>this.props.showRowsPerPageLabel?[s(`div`,this.getKeyClass(`menuRowsLabel`),e.labelRowsPerPage)]:[];renderMore=()=>{if(this.props.showMore&&this.item.i(`button`).showMore()){let e=this.renderButton(r(this.item.i(`button`).more,{class:this.classes?.value.more}),`more`);if(e)return[e]}return[]};renderMorePrev=()=>{if(this.props.showMorePrev&&this.item.i(`button`).showMorePrev()){let e=this.renderButton(r(this.item.i(`button`).morePrev,{class:this.classes?.value.morePrev}),`morePrev`);if(e)return[e]}return[]};renderNavigation=()=>this.props.showPagination?[s(`div`,this.getKeyClass(`navigation`),[...this.renderFirst(),...this.renderBack(),...this.renderPaginationFirst(),...this.renderFirstEllipsis(),...this.renderPagination(),...this.renderLastEllipsis(),...this.renderPaginationLast(),...this.renderNext(),...this.renderLast()])]:[];renderNext=()=>{if(this.props.showArrows){let e=this.renderButton(this.item.i(`button`).next);if(e)return[e]}return[]};renderPagination=()=>{let e=[],t=this.item.i(`button`).pagination.value,n=t.length;for(let r=0;r<n;r++){let n=this.renderButton(t[r]);n&&e.push(n)}return e};renderPaginationFirst=()=>{let e=[],t=this.item.i(`button`).paginationFirst.value,n=t.length;for(let r=0;r<n;r++){let n=this.renderButton(t[r]);n&&e.push(n)}return e};renderPaginationLast=()=>{let e=[],t=this.item.i(`button`).paginationLast.value,n=t.length;for(let r=0;r<n;r++){let n=this.renderButton(t[r]);n&&e.push(n)}return e};renderSpacer=()=>[s(`div`,this.getKeyClass(`spacer`))];initExpose(){return{}}initClasses(){return{main:{},button:this.naming.getSubClass(`button`),navigation:this.naming.getSubClass(`navigation`),more:this.naming.getSubClass(`more`),morePrev:this.naming.getSubClass(`morePrev`),info:this.naming.getSubClass(`info`),menuRows:this.naming.getSubClass(`menuRows`),menuRowsLabel:this.naming.getSubClass(`menuRows__label`),ellipsis:this.naming.getSubClass(`ellipsis`),spacer:this.naming.getSubClass(`spacer`)}}initStyles(){return{}}initRender(){if(this.item.isRender()){let e=[];return this.initSlot(`leading`,e),e.push(...this.renderMorePrev(),...this.renderMore(),...this.renderInfo(),...this.renderMenu()),this.initSlot(`info`,e),e.push(...this.renderSpacer(),...this.renderNavigation()),this.initSlot(`trailing`,e),s(`div`,r(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),e)}}},w={value:1,visible:3,ends:1,ellipsis:`...`,hideIfOne:!0,showPagination:!0,showArrows:!0,showFirstLast:!0,showRowsPerPageLabel:!0}})))()}var E,D;function O(){return(O=e((()=>{T(),E={adaptive:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`],adaptiveMore:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`],adaptiveMorePrev:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`]},D={...w,iconArrowDown:`arrow_drop_down`,iconArrowFirst:`first_page`,iconArrowLast:`last_page`,iconArrowLeft:`chevron_left`,iconArrowRight:`chevron_right`,adaptive:`lineMd`,adaptiveMore:`lineLg`,adaptiveMorePrev:`lineLg`}})))()}var k;function A(){return(A=e((()=>{d(),c(),T(),ct(),nn(),O(),k=ne({name:`D1Pagination`,inheritAttrs:!1,__name:`D1Pagination`,props:o({textFirst:{type:[String,Function]},textInfo:{type:[String,Function]},textLast:{type:[String,Function]},textMorePrev:{type:[String,Function]},textMore:{type:[String,Function]},textNext:{type:[String,Function]},textPage:{type:[String,Function]},textPagination:{type:[String,Function]},textPrevious:{type:[String,Function]},textRowsPerPage:{type:[String,Function]},area:{},modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},value:{},count:{},rows:{},menuRows:{},visible:{},ends:{},ellipsis:{},hideIfOne:{type:Boolean},showPagination:{type:Boolean},showArrows:{type:Boolean},showFirstLast:{type:Boolean},showEnds:{type:Boolean},showMore:{type:Boolean},showMorePrev:{type:Boolean},showInfo:{type:Boolean},showRowsPerPageLabel:{type:Boolean},iconArrowDown:{},iconArrowFirst:{},iconArrowLast:{},iconArrowLeft:{},iconArrowRight:{},buttonAttrs:{},buttonMoreAttrs:{},buttonMorePrevAttrs:{},buttonMenuAttrs:{},menuAttrs:{},modelRows:{},"onUpdate:rows":{type:Function},"onUpdate:modelRows":{type:Function},adaptive:{},adaptiveMore:{},adaptiveMorePrev:{}},D),emits:[`click`,`clickLite`,`update:value`,`update:modelValue`,`update:rows`,`update:modelRows`,`more`,`moreLite`,`morePrev`,`morePrevLite`,`rows`,`rowsLite`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=l(()=>({main:{"d1-pagination":!0,[`d1-pagination--adaptive--${a.adaptive}`]:n(E.adaptive,a.adaptive),[`d1-pagination--adaptiveMore--${a.adaptiveMore}`]:n(E.adaptiveMore,a.adaptiveMore),[`d1-pagination--adaptiveMorePrev--${a.adaptiveMorePrev}`]:n(E.adaptiveMorePrev,a.adaptiveMorePrev)}})),s=l(()=>({})),c=new C(`d1.pagination`,a,{emits:i,classes:o,styles:s,components:{button:lt,menu:rn},compMod:{button:{text:!0,size:`sm`,inverse:!0},selected:{secondary:!0,size:`sm`},more:{secondary:!0,size:`sm`},morePrev:{secondary:!0,size:`sm`,inverse:!0}}}),u=c.render();return t(c.expose()),u}})})))()}var j;function M(){return(M=e((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=e((()=>{st(),O(),N=[{name:`adaptive`,type:`string`,option:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`]},{name:`adaptiveMore`,type:`string`,option:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`]},{name:`adaptiveMorePrev`,type:`string`,option:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`]},{name:`area`,type:`string`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonMenuAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonMoreAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonMorePrevAttrs`,type:`ConstrBind<ButtonProps>`},{name:`count`,type:`string | number`},{name:`ellipsis`,type:`string`},{name:`ends`,type:`number`},{name:`hideIfOne`,type:`boolean`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`iconArrowFirst`,type:`IconValue<IconProps>`},{name:`iconArrowLast`,type:`IconValue<IconProps>`},{name:`iconArrowLeft`,type:`IconValue<IconProps>`},{name:`iconArrowRight`,type:`IconValue<IconProps>`},{name:`menuAttrs`,type:`ConstrBind<MenuProps>`},{name:`menuRows`,type:`number[]`},{name:`modelRows`,type:`string | number`},{name:`modelValue`,type:`string | number`},{name:`onUpdate:modelRows`,type:`((value: number) => void)`},{name:`onUpdate:modelValue`,type:`((value: number) => void)`},{name:`onUpdate:rows`,type:`((value: number) => void)`},{name:`onUpdate:value`,type:`((value: number) => void)`},{name:`rows`,type:`string | number`},{name:`showArrows`,type:`boolean`},{name:`showEnds`,type:`boolean`},{name:`showFirstLast`,type:`boolean`},{name:`showInfo`,type:`boolean`},{name:`showMore`,type:`boolean`},{name:`showMorePrev`,type:`boolean`},{name:`showPagination`,type:`boolean`},{name:`showRowsPerPageLabel`,type:`boolean`},{name:`textFirst`,type:`TextValue`},{name:`textInfo`,type:`TextValue`},{name:`textLast`,type:`TextValue`},{name:`textMore`,type:`TextValue`},{name:`textMorePrev`,type:`TextValue`},{name:`textNext`,type:`TextValue`},{name:`textPage`,type:`TextValue`},{name:`textPagination`,type:`TextValue`},{name:`textPrevious`,type:`TextValue`},{name:`textRowsPerPage`,type:`TextValue`},{name:`value`,type:`string | number`},{name:`visible`,type:`number`}],P=[{name:`info`,description:`Slot in the middle before the spacer / Слот в середине перед разделителем (spacer)`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`leading`,description:`Slot at the very beginning of the component / Слот в самом начале компонента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`trailing`,description:`Slot at the very end of the component / Слот в самом конце компонента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],F=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`more`,description:`Show more button click event / Событие клика по кнопке «Показать еще»`,properties:[{name:`event`,type:`MouseEvent`},{name:`options?`,type:`EventClickValue | undefined`}]},{name:`moreLite`,description:`Lightweight show more event / Упрощённое событие «Показать еще»`,properties:[{name:`options?`,type:`EventClickValue | undefined`}]},{name:`morePrev`,description:`Show previous button click event / Событие клика по кнопке «Показать предыдущие»`,properties:[{name:`event`,type:`MouseEvent`},{name:`options?`,type:`EventClickValue | undefined`}]},{name:`morePrevLite`,description:`Lightweight show previous event / Упрощённое событие «Показать предыдущие»`,properties:[{name:`options?`,type:`EventClickValue | undefined`}]},{name:`rows`,description:`Rows per page selection event / Событие выбора количества строк на странице`,properties:[{name:`event`,type:`MouseEvent`},{name:`options?`,type:`EventClickValue | undefined`}]},{name:`rowsLite`,description:`Lightweight rows selection event / Упрощённое событие выбора количества строк`,properties:[{name:`options?`,type:`EventClickValue | undefined`}]},{name:`update:modelRows`,description:`Model rows per page update event / Событие обновления количества строк модели`,properties:[{name:`value`,type:`number`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:rows`,description:`Rows per page update event / Событие обновления количества строк на странице`,properties:[{name:`value`,type:`number`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]}],I={component:`Pagination`,props:N,slots:P,events:F,defaults:D,wikiDesign:it}})))()}var R;function z(){return(z=e((()=>{rt(),at(),L(),R=new nt(I.component,I.props,I.defaults,I.wikiDesign,ot,se)})))()}var an=t({Pagination:()=>K,PaginationBasic:()=>q,PaginationShowMore:()=>J,PaginationTestEventsAndKeyboard:()=>Z,PaginationTestOptionsAndSlots:()=>X,PaginationVModel:()=>Y,__namedExportsOrder:()=>Q,default:()=>G}),B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{re(),M(),z(),d(),oe(),{expect:B,within:V,userEvent:H,waitFor:U,fireEvent:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/Pagination`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},K={render:e=>({components:{D1Pagination:j},setup:()=>({args:e}),template:`
      <D1Pagination v-bind="args"/>
    `}),play:async({canvasElement:e})=>{await U(()=>{let t=e.querySelector(`.d1-pagination`);t&&B(t).toHaveAttribute(`role`,`navigation`)})}},q={name:`Базовый`,render:()=>({components:{D1Pagination:j},setup(){return{}},template:`
        
        <D1Pagination
          :count="100"
          :rows="10"
        />
      
    `}),play:async({canvasElement:e})=>{await U(()=>{let t=e.querySelector(`.d1-pagination`);B(t).toBeInTheDocument(),B(t).toHaveAttribute(`role`,`navigation`);let n=t?.querySelector(`[aria-current="page"]`);B(n?.textContent?.trim()).toBe(`1`)})}},J={name:`Показать еще / Показать предыдущие`,render:()=>({components:{D1Pagination:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Pagination
            :count="100"
            :rows="10"
            :value="5"
            show-more-prev
          />

          <D1Pagination
            :count="100"
            :rows="10"
            :value="5"
            show-more
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{await U(()=>{let t=e.querySelectorAll(`.d1-pagination`);B(t.length).toBe(2),B(t[0].querySelector(`.d1-pagination__morePrev`)).toBeInTheDocument(),B(t[1].querySelector(`.d1-pagination__more`)).toBeInTheDocument()})}},Y={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Pagination:j},setup(){return{page:a(1),rows:a(10),menuRows:[5,10,20,50]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span>Page: <strong data-testid="story-page">{{ page }}</strong></span>
            <span>Rows per page: <strong data-testid="story-rows">{{ rows }}</strong></span>
            <button class="wiki-storybook-button" data-testid="story-go-page-5" @click="page = 5">Go to Page 5</button>
            <button class="wiki-storybook-button" data-testid="story-set-rows-20" @click="rows = 20">Set Rows to 20</button>
          </div>

          <D1Pagination
            v-model:value="page"
            v-model:rows="rows"
            :count="100"
            :menu-rows="menuRows"
            show-info
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e);await t(`Update page to 5 via external button`,async()=>{await H.click(n.getByTestId(`story-go-page-5`)),await U(()=>{B(n.getByTestId(`story-page`)).toHaveTextContent(`5`);let t=e.querySelector(`[aria-current="page"]`);B(t?.textContent?.trim()).toBe(`5`)})}),await t(`Update rows to 20 via external button`,async()=>{await H.click(n.getByTestId(`story-set-rows-20`)),await U(()=>{B(n.getByTestId(`story-rows`)).toHaveTextContent(`20`)})})}},X={name:`Тест: Опции навигации, слоты, тексты и адаптив lineAlways`,render:()=>({components:{D1Pagination:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Pagination
            data-testid="test-ends"
            :value="5"
            :count="200"
            :rows="10"
            :visible="5"
            :ends="2"
            ellipsis="•••"
            show-ends
            show-info
            adaptive="lineAlways"
            adaptive-more="lineAlways"
            adaptive-more-prev="lineAlways"
            text-pagination="Custom navigation"
            text-page="Step"
            text-info="[item] / [count]"
          >
            <template #leading>
              <span data-testid="slot-leading">Start</span>
            </template>
            <template #trailing>
              <span data-testid="slot-trailing">End</span>
            </template>
          </D1Pagination>

          <D1Pagination
            data-testid="test-minimal"
            value="3"
            count="60"
            rows="10"
            :show-arrows="false"
            :show-first-last="false"
            :show-rows-per-page-label="false"
            :menu-rows="[10, 20]"
            show-info
          >
            <template #info>
              <span data-testid="slot-info">Custom info slot</span>
            </template>
          </D1Pagination>

          <D1Pagination
            data-testid="test-hidden-single"
            :value="1"
            :count="5"
            :rows="10"
            hide-if-one
          />

          <D1Pagination
            data-testid="test-visible-zero"
            :value="1"
            :count="0"
            :rows="10"
            :hide-if-one="false"
            show-info
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=V(e);await U(()=>{let e=t.getByTestId(`test-ends`);B(e).toHaveAttribute(`aria-label`,`Custom navigation`),B(e).toHaveClass(`d1-pagination--adaptive--lineAlways`),B(e.querySelector(`.d1-pagination__ellipsis`)).toHaveTextContent(`•••`),B(e.querySelector(`.d1-pagination__info`)).toHaveTextContent(`41-50 / 200`),B(t.getByTestId(`slot-leading`)).toHaveTextContent(`Start`),B(t.getByTestId(`slot-trailing`)).toHaveTextContent(`End`);let n=t.getByTestId(`test-minimal`);B(t.getByTestId(`slot-info`)).toHaveTextContent(`Custom info slot`),B(n.querySelector(`.d1-pagination__menuRowsLabel`)).not.toBeInTheDocument(),B(t.queryByTestId(`test-hidden-single`)).not.toBeInTheDocument();let r=t.getByTestId(`test-visible-zero`);B(r.querySelector(`.d1-pagination__info`)).toHaveTextContent(`0-0`)})}},Z={name:`Тест: События click, more, morePrev и клавиатурная навигация`,render:()=>({components:{D1Pagination:j},setup(){let e=a(`none`);return{lastEvent:e,onMoreLite:t=>{e.value=`moreLite:`+String(t?.value??``)},onMorePrevLite:t=>{e.value=`morePrevLite:`+String(t?.value??``)},onClickLite:t=>{t?.type===`page`&&(e.value=`page:`+String(t?.value??``))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="test-event-output">{{ lastEvent }}</div>
          <D1Pagination
            data-testid="test-events-pagination"
            :value="3"
            :count="100"
            :rows="10"
            show-more
            show-more-prev
            @more-lite="onMoreLite"
            @more-prev-lite="onMorePrevLite"
            @click-lite="onClickLite"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e);await t(`Click Show More button emits moreLite with next page`,async()=>{let t=e.querySelector(`.d1-pagination__more`);B(t).toBeInTheDocument(),await H.click(t),await U(()=>{B(n.getByTestId(`test-event-output`)).toHaveTextContent(`moreLite:4`)})}),await t(`Click Show Previous button emits morePrevLite with previous page`,async()=>{let t=e.querySelector(`.d1-pagination__morePrev`);B(t).toBeInTheDocument(),await H.click(t),await U(()=>{B(n.getByTestId(`test-event-output`)).toHaveTextContent(`morePrevLite:2`)})}),await t(`Keyboard focus + Enter activates focused page via FocusDirectionInclude`,async()=>{let e=n.getByTestId(`test-events-pagination`);B(e).toHaveAttribute(`tabindex`,`0`),e.focus(),await W.keyDown(e,{key:`Enter`}),await U(()=>{B(n.getByTestId(`test-event-output`)).toHaveTextContent(`page:3`)})}),await t(`Click page 4 button updates active page and emits clickLite`,async()=>{let t=e.querySelector(`[data-event-type="page"][data-value="4"]`);B(t).toBeInTheDocument(),await H.click(t),await U(()=>{B(n.getByTestId(`test-event-output`)).toHaveTextContent(`page:4`),B(t).toHaveAttribute(`aria-current`,`page`)})})}},Q=[`Pagination`,`PaginationBasic`,`PaginationShowMore`,`PaginationVModel`,`PaginationTestOptionsAndSlots`,`PaginationTestEventsAndKeyboard`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Pagination },
    setup: () => ({ args }),
    template: \`
      <D1Pagination v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const component = canvasElement.querySelector('.d1-pagination')
      if (component) {
        expect(component).toHaveAttribute('role', 'navigation')
      }
    })
  }
  // :story-main [!] System label / Системная метка
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Базовый',
  render: () => ({
    components: { D1Pagination },
    setup() {
      return {}
    },
    template: \`
        
        <D1Pagination
          :count="100"
          :rows="10"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const component = canvasElement.querySelector('.d1-pagination')
      expect(component).toBeInTheDocument()
      expect(component).toHaveAttribute('role', 'navigation')
      const currentButton = component?.querySelector('[aria-current="page"]')
      expect(currentButton?.textContent?.trim()).toBe('1')
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Показать еще / Показать предыдущие',
  render: () => ({
    components: { D1Pagination },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Pagination
            :count="100"
            :rows="10"
            :value="5"
            show-more-prev
          />

          <D1Pagination
            :count="100"
            :rows="10"
            :value="5"
            show-more
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const components = canvasElement.querySelectorAll('.d1-pagination')
      expect(components.length).toBe(2)
      expect(components[0].querySelector('.d1-pagination__morePrev')).toBeInTheDocument()
      expect(components[1].querySelector('.d1-pagination__more')).toBeInTheDocument()
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Pagination },
    setup() {
      const page = ref(1)
      const rows = ref(10)
      const menuRows = [5, 10, 20, 50]

      return { page, rows, menuRows }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span>Page: <strong data-testid="story-page">{{ page }}</strong></span>
            <span>Rows per page: <strong data-testid="story-rows">{{ rows }}</strong></span>
            <button class="wiki-storybook-button" data-testid="story-go-page-5" @click="page = 5">Go to Page 5</button>
            <button class="wiki-storybook-button" data-testid="story-set-rows-20" @click="rows = 20">Set Rows to 20</button>
          </div>

          <D1Pagination
            v-model:value="page"
            v-model:rows="rows"
            :count="100"
            :menu-rows="menuRows"
            show-info
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Update page to 5 via external button', async () => {
      await userEvent.click(canvas.getByTestId('story-go-page-5'))
      await waitFor(() => {
        expect(canvas.getByTestId('story-page')).toHaveTextContent('5')
        const currentButton = canvasElement.querySelector('[aria-current="page"]')
        expect(currentButton?.textContent?.trim()).toBe('5')
      })
    })

    await step('Update rows to 20 via external button', async () => {
      await userEvent.click(canvas.getByTestId('story-set-rows-20'))
      await waitFor(() => {
        expect(canvas.getByTestId('story-rows')).toHaveTextContent('20')
      })
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Опции навигации, слоты, тексты и адаптив lineAlways',
  render: () => ({
    components: { D1Pagination },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Pagination
            data-testid="test-ends"
            :value="5"
            :count="200"
            :rows="10"
            :visible="5"
            :ends="2"
            ellipsis="•••"
            show-ends
            show-info
            adaptive="lineAlways"
            adaptive-more="lineAlways"
            adaptive-more-prev="lineAlways"
            text-pagination="Custom navigation"
            text-page="Step"
            text-info="[item] / [count]"
          >
            <template #leading>
              <span data-testid="slot-leading">Start</span>
            </template>
            <template #trailing>
              <span data-testid="slot-trailing">End</span>
            </template>
          </D1Pagination>

          <D1Pagination
            data-testid="test-minimal"
            value="3"
            count="60"
            rows="10"
            :show-arrows="false"
            :show-first-last="false"
            :show-rows-per-page-label="false"
            :menu-rows="[10, 20]"
            show-info
          >
            <template #info>
              <span data-testid="slot-info">Custom info slot</span>
            </template>
          </D1Pagination>

          <D1Pagination
            data-testid="test-hidden-single"
            :value="1"
            :count="5"
            :rows="10"
            hide-if-one
          />

          <D1Pagination
            data-testid="test-visible-zero"
            :value="1"
            :count="0"
            :rows="10"
            :hide-if-one="false"
            show-info
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await waitFor(() => {
      const endsComponent = canvas.getByTestId('test-ends')
      expect(endsComponent).toHaveAttribute('aria-label', 'Custom navigation')
      expect(endsComponent).toHaveClass('d1-pagination--adaptive--lineAlways')
      expect(endsComponent.querySelector('.d1-pagination__ellipsis')).toHaveTextContent('•••')
      expect(endsComponent.querySelector('.d1-pagination__info')).toHaveTextContent('41-50 / 200')
      expect(canvas.getByTestId('slot-leading')).toHaveTextContent('Start')
      expect(canvas.getByTestId('slot-trailing')).toHaveTextContent('End')

      const minimalComponent = canvas.getByTestId('test-minimal')
      expect(canvas.getByTestId('slot-info')).toHaveTextContent('Custom info slot')
      expect(minimalComponent.querySelector('.d1-pagination__menuRowsLabel')).not.toBeInTheDocument()

      expect(canvas.queryByTestId('test-hidden-single')).not.toBeInTheDocument()

      const zeroComponent = canvas.getByTestId('test-visible-zero')
      expect(zeroComponent.querySelector('.d1-pagination__info')).toHaveTextContent('0-0')
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События click, more, morePrev и клавиатурная навигация',
  render: () => ({
    components: { D1Pagination },
    setup() {
      const lastEvent = ref('none')
      const onMoreLite = (options?: EventClickValue) => {
        lastEvent.value = 'moreLite:' + String(options?.value ?? '')
      }
      const onMorePrevLite = (options?: EventClickValue) => {
        lastEvent.value = 'morePrevLite:' + String(options?.value ?? '')
      }
      const onClickLite = (options?: EventClickValue) => {
        if (options?.type === 'page') {
          lastEvent.value = 'page:' + String(options?.value ?? '')
        }
      }

      return { lastEvent, onMoreLite, onMorePrevLite, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="test-event-output">{{ lastEvent }}</div>
          <D1Pagination
            data-testid="test-events-pagination"
            :value="3"
            :count="100"
            :rows="10"
            show-more
            show-more-prev
            @more-lite="onMoreLite"
            @more-prev-lite="onMorePrevLite"
            @click-lite="onClickLite"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Click Show More button emits moreLite with next page', async () => {
      const moreButton = canvasElement.querySelector('.d1-pagination__more') as HTMLElement
      expect(moreButton).toBeInTheDocument()
      await userEvent.click(moreButton)
      await waitFor(() => {
        expect(canvas.getByTestId('test-event-output')).toHaveTextContent('moreLite:4')
      })
    })

    await step('Click Show Previous button emits morePrevLite with previous page', async () => {
      const morePrevButton = canvasElement.querySelector('.d1-pagination__morePrev') as HTMLElement
      expect(morePrevButton).toBeInTheDocument()
      await userEvent.click(morePrevButton)
      await waitFor(() => {
        expect(canvas.getByTestId('test-event-output')).toHaveTextContent('morePrevLite:2')
      })
    })

    await step('Keyboard focus + Enter activates focused page via FocusDirectionInclude', async () => {
      const container = canvas.getByTestId('test-events-pagination')
      expect(container).toHaveAttribute('tabindex', '0')
      container.focus()
      await fireEvent.keyDown(container, { key: 'Enter' })
      await waitFor(() => {
        expect(canvas.getByTestId('test-event-output')).toHaveTextContent('page:3')
      })
    })

    await step('Click page 4 button updates active page and emits clickLite', async () => {
      const pageFourButton = canvasElement.querySelector('[data-event-type="page"][data-value="4"]') as HTMLElement
      expect(pageFourButton).toBeInTheDocument()
      await userEvent.click(pageFourButton)
      await waitFor(() => {
        expect(canvas.getByTestId('test-event-output')).toHaveTextContent('page:4')
        expect(pageFourButton).toHaveAttribute('aria-current', 'page')
      })
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{Y as a,z as c,J as i,K as n,$ as o,q as r,R as s,an as t};