import{n as H,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Jn as n,O as r,Pr as i,Tr as a,V,Vn as s,Yn as c,Yt as l,b,dr as ee,fr as d,i as te,ir as ne,or as f,rr as re,vi as ie,vn as ae,w as oe,yi as se}from"./iframe-iCmjGDZ9.js";import{t as ce}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as le,r as ue}from"./AreaInclude-BNP5c6tu-UBPrmDSV.js";import{n as p,t as de}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as et,t as tt}from"./EventClickInclude-CZDKsV-9-DaRn3ij0.js";import{n as nt,t as rt}from"./TextInclude-BohJ98qL-BY9XCQfV.js";import{n as m,t as it}from"./ModelInclude-DKfzDxuS-DCRlIL1K.js";import{d as at,f as ot,n as st,o as ct,s as lt,t as ut}from"./wiki-DYkaeY2K.js";import{n as dt,t as en}from"./Button-DAdgroZg.js";import{n as tn,t as nn}from"./FocusDirectionInclude-aDR7Y7Oz-LY1_mvo7.js";import{n as rn,t as an}from"./Menu-BqLszUZK.js";var h,g,_,v,y,u,x,S,C,w,T,E;function D(){return(D=H((()=>{s(),b(),de(),le(),et(),tn(),it(),rt(),h=class{props;event;page;text;constructor(e,t,n,r){this.props=e,this.event=t,this.page=n,this.text=r}pagination=c(()=>{let e=[],t=this.page(),n=t.pagesCount,r=t.visible;if(n<=0||r<=0)return e;let i=t.value-Math.floor(r/2);i+r>n&&(i=n-r+1),i<1&&(i=1);let a=Math.min(i+r-1,n);for(let t=i;t<=a;t++)e.push(this.getPageItem(t));return e});paginationFirst=c(()=>{let e=this.pagination.value[0],t=[];if(this.props.showEnds&&e){let n=Number(e.value),r=Math.min(this.page().ends,n-1);for(let e=1;e<=r;e++)t.push(this.getPageItem(e))}return t});paginationLast=c(()=>{let e=this.pagination.value,t=e[e.length-1],n=[];if(this.props.showEnds&&t){let e=this.page(),r=e.pagesCount,i=e.ends;if(i>0&&r>0){let e=Number(t.value),a=Math.max(e+1,r-i+1);for(let e=a;e<=r;e++)n.push(this.getPageItem(e))}}return n});showFirstEllipsis=c(()=>{let e=this.pagination.value[0];return!!(this.props.showEnds&&e&&this.page().ends<Number(e.value)-1)});showLastEllipsis=c(()=>{let e=this.pagination.value,t=e[e.length-1];return!!(this.props.showEnds&&t&&this.page().pagesCount-this.page().ends>Number(t.value))});get back(){let e=this.page(),t=e.value,n=this.text().previous;return{iconDir:!0,...this.binds,key:`item__back`,icon:this.props.iconArrowLeft,value:Math.max(1,t-1),disabled:t<=1||e.pagesCount<=0,title:n,...p.label(n),"data-event-type":`back`}}get next(){let e=this.page(),t=e.pagesCount,n=e.value,r=this.text().next;return{iconDir:!0,...this.binds,key:`item__next`,icon:this.props.iconArrowRight,value:t>0?Math.min(t,n+1):1,disabled:n>=t,title:r,...p.label(r),"data-event-type":`next`}}get first(){let e=this.page(),t=this.text().first;return{iconDir:!0,...this.binds,key:`item__first`,icon:this.props.iconArrowFirst,value:1,disabled:e.value<=1||e.pagesCount<=0,title:t,...p.label(t),"data-event-type":`first`}}get last(){let e=this.page(),t=e.pagesCount,n=this.text().last;return{iconDir:!0,...this.binds,key:`item__last`,icon:this.props.iconArrowLast,value:Math.max(1,t),disabled:e.value>=t,title:n,...p.label(n),"data-event-type":`last`}}get menu(){let e=this.page().rows.toString();return d(this.bindsBase,{key:`menuControl`,label:e,iconTrailing:this.props.iconArrowDown,...p.label(`${this.text().rowsPerPage}: ${e}`)},this.props.buttonMenuAttrs??{})}get more(){let e=this.text().more;return d(this.binds,{key:`item__more`,label:e,value:this.page().value+1,...p.label(e),"data-event-type":`more`},this.props.buttonMoreAttrs??{})}get morePrev(){let e=this.text().morePrev;return d(this.binds,{key:`item__morePrev`,label:e,value:Math.max(1,this.page().value-1),...p.label(e),"data-event-type":`morePrev`},this.props.buttonMorePrevAttrs??{})}showMore(){let e=this.page();return!!(this.props.showMore&&e.pagesCount>0&&e.value<e.pagesCount)}showMorePrev(){let e=this.page();return!!(this.props.showMorePrev&&e.pagesCount>0&&e.value>1)}get binds(){return d(this.bindsBase,{onClick:this.event().onClick})}get bindsBase(){return d({hasLabelMinWidth:!1},this.props.buttonAttrs??{})}getPageItem(e){let t=this.page().value===e,n=this.text().page??``;return{...this.binds,key:`item__${e}`,label:e.toString(),value:e,selected:t,...t?p.current(`page`):{},...p.label(`${n} ${e}`.trim()),"data-event-type":`page`}}},g=1,_=class{event;modelRows;modelValue;page;emits;constructor(e,t,n,r,i){this.event=e,this.modelRows=t,this.modelValue=n,this.page=r,this.emits=i}onClick=(e,t)=>{switch(t?.type){case`more`:this.onMore(e,t);break;case`morePrev`:this.onMorePrev(e,t);break;case`rows`:{let n=this.toPositiveNumber(t.value);this.onRows(e,t),this.page().setRows(n),this.modelRows().emit(n);break}default:{let e=this.toPositiveNumber(t?.value);this.page().setValue(e),this.modelValue().emit(e)}}this.event().onClick(e,t)};onMore(e,t){this.emits?.(`more`,e,t),this.emits?.(`moreLite`,t)}onMorePrev(e,t){this.emits?.(`morePrev`,e,t),this.emits?.(`morePrevLite`,t)}onRows(e,t){this.emits?.(`rows`,e,t),this.emits?.(`rowsLite`,t)}toPositiveNumber(e){if(typeof e!=`number`&&typeof e!=`string`||typeof e==`string`&&e.trim()===``)return g;let t=Number(e);return Number.isFinite(t)&&t>=1?Math.floor(t):g}},v=class{props;event;page;text;static is(e){return!!(e?.menuRows&&e.menuRows.length>0)}constructor(e,t,n,r){this.props=e,this.event=t,this.page=n,this.text=r}menuList=c(()=>{if(this.props.menuRows)return ae(this.props.menuRows,e=>({value:e,label:e.toString()}))});get binds(){let e=this.props.menuAttrs;return d({key:`menuRows`,selected:this.page().rows,list:this.menuList.value,onClick:this.event().onClick},e??{},{itemAttrs:d({"data-event-type":`rows`},e?.itemAttrs??{})})}get labelRowsPerPage(){return this.text().rowsPerPage}},y=1,u=10,x=3,S=1,C=class extends oe{props;text;modelValue;constructor(e,t,n){super(),this.props=e,this.text=t,this.modelValue=n,this.updateValue(),this.updateRows()}valueItem=i(y);rowsItem=i(u);info=c(()=>{let e=this.text().info;if(e){let t=this.count;if(t<=0)return e.replace(`[item]`,`0-0`).replace(`[count]`,`0`);let n=this.rows,r=this.value*n,i=Math.max(1,Math.min(r-n+1,t)),a=Math.max(i,Math.min(r,t));return e.replace(`[item]`,`${i}-${a}`).replace(`[count]`,t.toString())}return``});get count(){return this.toNonNegativeNumber(this.props.count,0)}get ends(){return this.toNonNegativeNumber(this.props.ends,S)}get pagesCount(){return Math.ceil(this.count/this.rows)}get rows(){return this.rowsItem.value}get value(){let e=this.valueItem.value,t=this.pagesCount;return t>0?Math.min(e,t):e}get visible(){return this.toNonNegativeNumber(this.props.visible,x)}setRows(e){this.rowsItem.value=this.toPositiveNumber(e,u)}setValue(e){this.valueItem.value=this.toPositiveNumber(e,y)}onMounted=()=>{this.stopWatch(),this.updateValue(),this.updateRows(),this.registerWatch(a([()=>this.props.value,()=>this.props.modelValue],this.updateValue),a([()=>this.props.rows,()=>this.props.modelRows],this.updateRows),a([this.valueItem,()=>this.pagesCount],this.updateOutOfRange,{flush:`post`})),this.updateOutOfRange()};updateOutOfRange=()=>{let e=this.pagesCount;e>0&&this.valueItem.value>e&&(this.setValue(e),this.modelValue().emit(e))};updateRows=()=>{this.setRows(this.props.modelRows??this.props.rows)};updateValue=()=>{this.setValue(this.props.modelValue??this.props.value)};toNonNegativeNumber(e,t){if(e===void 0||typeof e==`string`&&e.trim()===``)return t;let n=Number(e);return Number.isFinite(n)?Math.max(0,Math.floor(n)):t}toPositiveNumber(e,t){if(e===void 0||typeof e==`string`&&e.trim()===``)return t;let n=Number(e);return Number.isFinite(n)&&n>=1?Math.floor(n):t}},w=class extends te{constructorItems={area:{item:ue,parameters:()=>[this.props]},button:{item:h,parameters:()=>[this.props,()=>this.i(`event`),()=>this.i(`page`),()=>this.i(`text`)]},event:{item:_,parameters:()=>[()=>this.i(`eventClick`),()=>this.i(`modelRows`),()=>this.i(`modelValue`),()=>this.i(`page`),this.emits]},eventClick:{item:tt,parameters:()=>[this.props,void 0,this.emits]},focusDirection:{item:nn,parameters:()=>[()=>this.element.value?.querySelector(`.${this.naming.getSubClass(`navigation`)}`)??void 0,`.${this.naming.getSubClass(`button`)}:not(:disabled)`,`.${this.naming.getDesign()}-button--selected`,`${this.naming.getDesign()}-button--focus`]},menuRows:{item:v,canCreate:()=>v.is(this.props),parameters:()=>[this.props,()=>this.i(`event`),()=>this.i(`page`),()=>this.i(`text`)]},modelRows:{item:m,parameters:()=>[`rows`,this.emits]},modelValue:{item:m,parameters:()=>[`value`,this.emits]},page:{item:C,parameters:()=>[this.props,()=>this.i(`text`),()=>this.i(`modelValue`)]},text:nt.getConstrItem(this.props)};id=l();constructor(e,t,n,r,i,a,V,s=!0){super(e,t,n,r,i,a,V,s),ne()&&this.i(`area`)}get aria(){return{...p.role(`navigation`),...p.label(this.i(`text`).pagination)}}get binds(){return{...this.aria}}get navigationBinds(){return{...p.role(`toolbar`),...p.label(this.i(`text`).pagination),...this.i(`focusDirection`).binds}}getNavigationItemBinds(e,t){return this.i(`focusDirection`).bindsItem({id:e===`page`?`${this.id}-page-${t}`:`${this.id}-${e}`})}isRender(){return!this.props.hideIfOne||this.i(`page`).pagesCount>1||this.isRowsChoice()}isRowsChoice(){return v.is(this.props)&&this.i(`page`).count>Math.min(...this.props.menuRows??[])}},T=class extends r{item;constructor(e,t,n,r=w){super(e,t,n),this.item=this.createLogic(r)}toNavigationItems=e=>e.map(e=>{let t=e.props?.[`data-event-type`];return t?n(e,this.item.getNavigationItemBinds(t,e.props?.value)):e});renderBack=()=>{if(this.props.showArrows){let e=this.renderButton(this.item.i(`button`).back);if(e)return[e]}return[]};renderButton=(e,t=e.selected?`selected`:void 0)=>this.components?.renderOne(`button`,d(e,{class:this.classes?.value.button}),void 0,t);renderEllipsis=(e=`ellipsis`)=>[f(`span`,{key:e,class:this.classes?.value.ellipsis,...p.hidden()},this.props.ellipsis)];renderFirst=()=>{if(this.props.showFirstLast){let e=this.renderButton(this.item.i(`button`).first);if(e)return[e]}return[]};renderFirstEllipsis=()=>this.item.i(`button`).showFirstEllipsis.value?this.renderEllipsis(`ellipsisFirst`):[];renderInfo=()=>this.props.showInfo?[f(`div`,this.getKeyClass(`info`),this.item.i(`page`).info.value)]:[];renderLast=()=>{if(this.props.showFirstLast){let e=this.renderButton(this.item.i(`button`).last);if(e)return[e]}return[]};renderLastEllipsis=()=>this.item.i(`button`).showLastEllipsis.value?this.renderEllipsis(`ellipsisLast`):[];renderMenu=()=>this.item.callInstance(`menuRows`,e=>{if(!v.is(this.props))return[];let t=[...this.renderMenuLabel(e),...this.renderMenuControl(e)];return[f(`div`,this.getKeyClass(`menuRows`),t)]},[]);renderMenuButton=e=>this.renderButton(d(this.item.i(`button`).menu,{iconTurn:e.open.value},e.binds));renderMenuControl=(e=this.item.i(`menuRows`))=>{let t=this.components?.renderOne(`menu`,e.binds,{control:this.renderMenuButton});return t?[t]:[]};renderMenuLabel=(e=this.item.i(`menuRows`))=>this.props.showRowsPerPageLabel?[f(`div`,this.getKeyClass(`menuRowsLabel`),e.labelRowsPerPage)]:[];renderMore=()=>{if(this.props.showMore&&this.item.i(`button`).showMore()){let e=this.renderButton(d(this.item.i(`button`).more,{class:this.classes?.value.more}),`more`);if(e)return[e]}return[]};renderMorePrev=()=>{if(this.props.showMorePrev&&this.item.i(`button`).showMorePrev()){let e=this.renderButton(d(this.item.i(`button`).morePrev,{class:this.classes?.value.morePrev}),`morePrev`);if(e)return[e]}return[]};renderNavigation=()=>this.props.showPagination?[f(`div`,d(this.getKeyClass(`navigation`),this.item.navigationBinds),this.toNavigationItems([...this.renderFirst(),...this.renderBack(),...this.renderPaginationFirst(),...this.renderFirstEllipsis(),...this.renderPagination(),...this.renderLastEllipsis(),...this.renderPaginationLast(),...this.renderNext(),...this.renderLast()]))]:[];renderNext=()=>{if(this.props.showArrows){let e=this.renderButton(this.item.i(`button`).next);if(e)return[e]}return[]};renderPagination=()=>{let e=[],t=this.item.i(`button`).pagination.value,n=t.length;for(let r=0;r<n;r++){let n=this.renderButton(t[r]);n&&e.push(n)}return e};renderPaginationFirst=()=>{let e=[],t=this.item.i(`button`).paginationFirst.value,n=t.length;for(let r=0;r<n;r++){let n=this.renderButton(t[r]);n&&e.push(n)}return e};renderPaginationLast=()=>{let e=[],t=this.item.i(`button`).paginationLast.value,n=t.length;for(let r=0;r<n;r++){let n=this.renderButton(t[r]);n&&e.push(n)}return e};renderSpacer=()=>[f(`div`,this.getKeyClass(`spacer`))];initClasses(){return{main:{},button:this.naming.getSubClass(`button`),navigation:this.naming.getSubClass(`navigation`),more:this.naming.getSubClass(`more`),morePrev:this.naming.getSubClass(`morePrev`),info:this.naming.getSubClass(`info`),menuRows:this.naming.getSubClass(`menuRows`),menuRowsLabel:this.naming.getSubClass(`menuRows__label`),ellipsis:this.naming.getSubClass(`ellipsis`),spacer:this.naming.getSubClass(`spacer`)}}initRender(){if(this.item.isRender()){let e=[];return this.initSlot(`leading`,e),e.push(...this.renderMorePrev(),...this.renderMore(),...this.renderInfo(),...this.renderMenu()),this.initSlot(`info`,e),e.push(...this.renderSpacer(),...this.renderNavigation()),this.initSlot(`trailing`,e),f(`div`,d(this.getAttrs(),this.item.binds,this.getRootBindings()),e)}}},E={value:1,visible:3,ends:1,ellipsis:`...`,hideIfOne:!0,showPagination:!0,showArrows:!0,showFirstLast:!0,showRowsPerPageLabel:!0}})))()}var O,k;function A(){return(A=H((()=>{D(),O={adaptive:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`],adaptiveMore:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`],adaptiveMorePrev:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`]},k={...E,iconArrowDown:`arrow_drop_down`,iconArrowFirst:`first_page`,iconArrowLast:`last_page`,iconArrowLeft:`chevron_left`,iconArrowRight:`chevron_right`,adaptive:`lineMd`,adaptiveMore:`lineLg`,adaptiveMorePrev:`lineLg`}})))()}var j;function M(){return(M=H((()=>{s(),b(),D(),dt(),rn(),A(),j=re({name:`D1Pagination`,inheritAttrs:!1,__name:`D1Pagination`,props:ee({textFirst:{type:[String,Function]},textInfo:{type:[String,Function]},textLast:{type:[String,Function]},textMorePrev:{type:[String,Function]},textMore:{type:[String,Function]},textNext:{type:[String,Function]},textPage:{type:[String,Function]},textPagination:{type:[String,Function]},textPrevious:{type:[String,Function]},textRowsPerPage:{type:[String,Function]},area:{},modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},value:{},count:{},rows:{},menuRows:{},visible:{},ends:{},ellipsis:{},hideIfOne:{type:Boolean},showPagination:{type:Boolean},showArrows:{type:Boolean},showFirstLast:{type:Boolean},showEnds:{type:Boolean},showMore:{type:Boolean},showMorePrev:{type:Boolean},showInfo:{type:Boolean},showRowsPerPageLabel:{type:Boolean},iconArrowDown:{},iconArrowFirst:{},iconArrowLast:{},iconArrowLeft:{},iconArrowRight:{},buttonAttrs:{},buttonMoreAttrs:{},buttonMorePrevAttrs:{},buttonMenuAttrs:{},menuAttrs:{},modelRows:{},"onUpdate:rows":{type:[Function,Array]},"onUpdate:modelRows":{type:[Function,Array]},adaptive:{},adaptiveMore:{},adaptiveMorePrev:{}},k),emits:[`click`,`clickLite`,`clickTo`,`update:value`,`update:modelValue`,`update:rows`,`update:modelRows`,`more`,`moreLite`,`morePrev`,`morePrevLite`,`rows`,`rowsLite`],setup(e,{expose:t,emit:n}){let r=e,i=c(()=>({main:{"d1-pagination":!0,[`d1-pagination--adaptive--${r.adaptive}`]:V(O.adaptive,r.adaptive),[`d1-pagination--adaptiveMore--${r.adaptiveMore}`]:V(O.adaptiveMore,r.adaptiveMore),[`d1-pagination--adaptiveMorePrev--${r.adaptiveMorePrev}`]:V(O.adaptiveMorePrev,r.adaptiveMorePrev)}})),a=c(()=>({})),s=new T(`d1.pagination`,r,{emits:n,classes:i,styles:a,components:{button:en,menu:an},compMod:{button:{text:!0,size:`sm`,inverse:!0},selected:{secondary:!0,size:`sm`},more:{secondary:!0,size:`sm`},morePrev:{secondary:!0,size:`sm`,inverse:!0}}}),l=s.render();return t(s.expose()),l}})})))()}var N;function P(){return(P=H((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=H((()=>{ut(),A(),F=[{name:`adaptive`,type:`string`,option:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`]},{name:`adaptiveMore`,type:`string`,option:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`]},{name:`adaptiveMorePrev`,type:`string`,option:[`lineAlways`,`lineSm`,`lineMd`,`lineLg`,`lineXl`,`line2xl`]},{name:`area`,type:`string`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonMenuAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonMoreAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonMorePrevAttrs`,type:`ConstrBind<ButtonProps>`},{name:`count`,type:`string | number`},{name:`ellipsis`,type:`string`},{name:`ends`,type:`number`},{name:`hideIfOne`,type:`boolean`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`iconArrowFirst`,type:`IconValue<IconProps>`},{name:`iconArrowLast`,type:`IconValue<IconProps>`},{name:`iconArrowLeft`,type:`IconValue<IconProps>`},{name:`iconArrowRight`,type:`IconValue<IconProps>`},{name:`menuAttrs`,type:`ConstrBind<MenuProps>`},{name:`menuRows`,type:`number[]`},{name:`modelRows`,type:`string | number`},{name:`modelValue`,type:`string | number`},{name:`onUpdate:modelRows`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:rows`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<number>`},{name:`rows`,type:`string | number`},{name:`showArrows`,type:`boolean`},{name:`showEnds`,type:`boolean`},{name:`showFirstLast`,type:`boolean`},{name:`showInfo`,type:`boolean`},{name:`showMore`,type:`boolean`},{name:`showMorePrev`,type:`boolean`},{name:`showPagination`,type:`boolean`},{name:`showRowsPerPageLabel`,type:`boolean`},{name:`textFirst`,type:`TextValue`},{name:`textInfo`,type:`TextValue`},{name:`textLast`,type:`TextValue`},{name:`textMore`,type:`TextValue`},{name:`textMorePrev`,type:`TextValue`},{name:`textNext`,type:`TextValue`},{name:`textPage`,type:`TextValue`},{name:`textPagination`,type:`TextValue`},{name:`textPrevious`,type:`TextValue`},{name:`textRowsPerPage`,type:`TextValue`},{name:`value`,type:`string | number`},{name:`visible`,type:`number`}],I=[{name:`info`,description:`Slot in the middle before the spacer / Слот в середине перед разделителем (spacer)`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`leading`,description:`Slot at the very beginning of the component / Слот в самом начале компонента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]},{name:`trailing`,description:`Slot at the very end of the component / Слот в самом конце компонента`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],L=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`more`,description:`Show more button click event / Событие клика по кнопке «Показать еще»`,properties:[{name:`event`,type:`MouseEvent`},{name:`options?`,type:`EventClickValue | undefined`}]},{name:`moreLite`,description:`Lightweight show more event / Упрощённое событие «Показать еще»`,properties:[{name:`options?`,type:`EventClickValue | undefined`}]},{name:`morePrev`,description:`Show previous button click event / Событие клика по кнопке «Показать предыдущие»`,properties:[{name:`event`,type:`MouseEvent`},{name:`options?`,type:`EventClickValue | undefined`}]},{name:`morePrevLite`,description:`Lightweight show previous event / Упрощённое событие «Показать предыдущие»`,properties:[{name:`options?`,type:`EventClickValue | undefined`}]},{name:`rows`,description:`Rows per page selection event / Событие выбора количества строк на странице`,properties:[{name:`event`,type:`MouseEvent`},{name:`options?`,type:`EventClickValue | undefined`}]},{name:`rowsLite`,description:`Lightweight rows selection event / Упрощённое событие выбора количества строк`,properties:[{name:`options?`,type:`EventClickValue | undefined`}]},{name:`update:modelRows`,description:`Model rows per page update event / Событие обновления количества строк модели`,properties:[{name:`value`,type:`number`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:rows`,description:`Rows per page update event / Событие обновления количества строк на странице`,properties:[{name:`value`,type:`number`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]}],R={component:`Pagination`,props:F,slots:I,events:L,defaults:k,wikiDesign:st}})))()}var B;function o(){return(o=H((()=>{ot(),ct(),z(),B=new at(R.component,R.props,R.defaults,R.wikiDesign,lt,ce)})))()}var t=e({Pagination:()=>J,PaginationShowMore:()=>Y,PaginationTestEventsAndKeyboard:()=>Q,PaginationTestOptionsAndSlots:()=>Z,PaginationVModel:()=>X,__namedExportsOrder:()=>on,default:()=>q}),U,W,G,K,q,J,Y,X,Z,Q,on;function $(){return($=H((()=>{ie(),P(),o(),s(),se(),{expect:U,within:W,userEvent:G,waitFor:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/Pagination`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},J={render:e=>({components:{D1Pagination:N},setup:()=>({args:e}),template:`
      <D1Pagination v-bind="args"/>
    `}),play:async({canvasElement:e})=>{await K(()=>{let t=e.querySelector(`.d1-pagination`);t&&U(t).toHaveAttribute(`role`,`navigation`)})}},Y={name:`Показать еще / Показать предыдущие`,render:()=>({components:{D1Pagination:N},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{await K(()=>{let t=e.querySelectorAll(`.d1-pagination`);U(t.length).toBe(2),U(t[0].querySelector(`.d1-pagination__morePrev`)).toBeInTheDocument(),U(t[1].querySelector(`.d1-pagination__more`)).toBeInTheDocument()})}},X={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Pagination:N},setup(){return{page:i(1),rows:i(10),menuRows:[5,10,20,50]}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=W(e);await t(`Update page to 5 via external button`,async()=>{await G.click(n.getByTestId(`story-go-page-5`)),await K(()=>{U(n.getByTestId(`story-page`)).toHaveTextContent(`5`);let t=e.querySelector(`[aria-current="page"]`);U(t?.textContent?.trim()).toBe(`5`)})}),await t(`Update rows to 20 via external button`,async()=>{await G.click(n.getByTestId(`story-set-rows-20`)),await K(()=>{U(n.getByTestId(`story-rows`)).toHaveTextContent(`20`)})})}},Z={name:`Тест: Опции навигации, слоты, тексты и адаптив lineAlways`,render:()=>({components:{D1Pagination:N},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=W(e);await K(()=>{let e=t.getByTestId(`test-ends`);U(e).toHaveAttribute(`aria-label`,`Custom navigation`),U(e).toHaveClass(`d1-pagination--adaptive--lineAlways`),U(e.querySelector(`.d1-pagination__ellipsis`)).toHaveTextContent(`•••`),U(e.querySelector(`.d1-pagination__info`)).toHaveTextContent(`41-50 / 200`),U(t.getByTestId(`slot-leading`)).toHaveTextContent(`Start`),U(t.getByTestId(`slot-trailing`)).toHaveTextContent(`End`);let n=t.getByTestId(`test-minimal`);U(t.getByTestId(`slot-info`)).toHaveTextContent(`Custom info slot`),U(n.querySelector(`.d1-pagination__menuRowsLabel`)).not.toBeInTheDocument(),U(t.queryByTestId(`test-hidden-single`)).not.toBeInTheDocument();let r=t.getByTestId(`test-visible-zero`);U(r.querySelector(`.d1-pagination__info`)).toHaveTextContent(`0-0`)})}},Q={name:`Тест: События click, more, morePrev и клавиатурная навигация`,render:()=>({components:{D1Pagination:N},setup(){let e=i(`none`);return{lastEvent:e,onMoreLite:t=>{e.value=`moreLite:`+String(t?.value??``)},onMorePrevLite:t=>{e.value=`morePrevLite:`+String(t?.value??``)},onClickLite:t=>{t?.type===`page`&&(e.value=`page:`+String(t?.value??``))}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=W(e);await t(`Click Show More button emits moreLite with next page`,async()=>{let t=e.querySelector(`.d1-pagination__more`);U(t).toBeInTheDocument(),await G.click(t),await K(()=>{U(n.getByTestId(`test-event-output`)).toHaveTextContent(`moreLite:4`)})}),await t(`Click Show Previous button emits morePrevLite with previous page`,async()=>{let t=e.querySelector(`.d1-pagination__morePrev`);U(t).toBeInTheDocument(),await G.click(t),await K(()=>{U(n.getByTestId(`test-event-output`)).toHaveTextContent(`morePrevLite:2`)})}),await t(`Arrows move the active button of the panel, Enter activates it`,async()=>{let e=n.getByTestId(`test-events-pagination`);U(e).not.toHaveAttribute(`tabindex`),e.querySelector(`[role="toolbar"]`).focus(),await G.keyboard(`{ArrowRight}`),await G.keyboard(`{Enter}`),await K(()=>{U(n.getByTestId(`test-event-output`)).toHaveTextContent(`page:3`)})}),await t(`Click page 4 button updates active page and emits clickLite`,async()=>{let t=e.querySelector(`[data-event-type="page"][data-value="4"]`);U(t).toBeInTheDocument(),await G.click(t),await K(()=>{U(n.getByTestId(`test-event-output`)).toHaveTextContent(`page:4`),U(t).toHaveAttribute(`aria-current`,`page`)})})}},on=[`Pagination`,`PaginationShowMore`,`PaginationVModel`,`PaginationTestOptionsAndSlots`,`PaginationTestEventsAndKeyboard`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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

    await step('Arrows move the active button of the panel, Enter activates it', async () => {
      const container = canvas.getByTestId('test-events-pagination')
      expect(container).not.toHaveAttribute('tabindex')
      const panel = container.querySelector('[role="toolbar"]') as HTMLElement
      panel.focus()
      await userEvent.keyboard('{ArrowRight}')
      await userEvent.keyboard('{Enter}')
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
}`,...Q.parameters?.docs?.source}}}})))()}export{$ as a,X as i,J as n,B as o,Y as r,o as s,t};