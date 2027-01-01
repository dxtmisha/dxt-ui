import{n as q,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as n,Ir as r,O as i,Pr as a,Tn as o,Tr as s,V,Vn as l,Yn as u,_r as d,b,dr as p,fr as m,h,i as g,ir as _,or as v,rr,vi as te,vn as ne,w as re,yi as ie,zt as ae}from"./iframe-iCmjGDZ9.js";import{t as oe}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as y,t as se}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as ce,t as le}from"./TextInclude-BohJ98qL-BY9XCQfV.js";import{n as ue,t as de}from"./SkeletonInclude-Dwxu1AHn-D-M0vedI.js";import{n as et,t as tt}from"./ResizeObserverInstance-DG-IQPYA-DFDCohlW.js";import{d as nt,f as rt,n as it,o as at,s as ot,t as st}from"./wiki-DYkaeY2K.js";import{a as f,i as ct,o as x,r as S,s as lt}from"./ChartContextInclude-DS_8bLqc-vWABHCxJ.js";import{n as ut,t as dt}from"./D1Skeleton-Th4b0LdO.js";import{a as C,n as en,o as tn,t as nn}from"./D1ChartAxis-ChO5fAbR.js";import{a as rn,n as an,o as on,t as sn}from"./D1ChartGrid-Ct2krK-O.js";import{a as cn,n as ln,o as un,t as dn}from"./D1ChartLegend-C132EkkR.js";import{a as er,n as tr,o as nr,t as ee}from"./D1ChartReferenceLine-2nSfJKzz.js";import{a as ir,n as ar,o as or,t as sr}from"./D1ChartSeriesBar-CvB-JOdz.js";import{a as cr,n as lr,o as ur,t as dr}from"./D1ChartSeriesBoxplot-zyPfNX4I.js";import{a as ei,n as ti,o as ni,t as ri}from"./D1ChartSeriesCandlestick-bgJk1xFN.js";import{a as ii,n as ai,o as oi,t as si}from"./D1ChartSeriesHeatmap-DARtcQj7.js";import{a as ci,n as li,o as ui,t as di}from"./D1ChartSeriesLine-BVW2I1J0.js";import{a as ea,n as ta,o as na,t as ra}from"./D1ChartSeriesLollipop-D8YdNHsE.js";import{a as ia,n as aa,o as oa,t as sa}from"./D1ChartSeriesRange-2-EEO_fq.js";import{a as ca,n as la,o as ua,t as da}from"./D1ChartSeriesScatter-3u_oUdIH.js";import{a as eo,n as to,o as no,t as ro}from"./D1ChartSeriesWaterfall-hsml4cmS.js";import{a as io,n as ao,o as oo,t as so}from"./D1ChartTooltip-gjpWVZBx.js";var w;function T(){return(T=q((()=>{l(),f(),w=class{context;constructor(e){this.context=e,_()&&d(lt,e)}}})))()}var E,D,O,k,A,j,M,N;function P(){return(P=q((()=>{l(),f(),b(),ae(),tt(),se(),T(),le(),tn(),on(),un(),er(),ir(),cr(),ei(),ii(),ci(),ea(),ia(),ca(),eo(),oo(),ue(),E=class e{props;downsample;registeredSeries=r(new Map);constructor(e,t){this.props=e,this.downsample=t}list=u(()=>{let e=x.normalizeSeriesList(this.props.data,this.props.type??`line`),t=this.registeredSeries.value,n;if(t.size===0)n=e;else{n=[];let r=new Set;for(let i of e){let e=t.get(i.name);e?n.push({...e}):n.push(i),r.add(i.name)}for(let[e,i]of t.entries())r.has(e)||n.push({...i})}let r=this.downsample();return r?r.downsampleSeriesList(n,this.props.direction??`x`):n});registerSeries(t){let n=this.registeredSeries.value.get(t.name);if(n&&e.isSameRegistration(n,t))return;let r=new Map(this.registeredSeries.value);r.set(t.name,t),this.registeredSeries.value=r}unregisterSeries(e){if(!this.registeredSeries.value.has(e))return;let t=new Map(this.registeredSeries.value);t.delete(e),this.registeredSeries.value=t}static isSameRegistration(e,t){if(e.name!==t.name||e.label!==t.label||e.type!==t.type||e.direction!==t.direction||e.palette!==t.palette||e.data.length!==t.data.length||e.paletteGradient?.[0]!==t.paletteGradient?.[0]||e.paletteGradient?.[1]!==t.paletteGradient?.[1])return!1;if(e.data!==t.data)for(let n=0;n<e.data.length;n++){let r=e.data[n],i=t.data[n];if(r.label!==i.label||r.size!==i.size||r.value!==i.value||r.open!==i.open||r.high!==i.high||r.low!==i.low||r.close!==i.close||r.min!==i.min||r.q1!==i.q1||r.median!==i.median||r.q3!==i.q3||r.max!==i.max||r.isTotal!==i.isTotal||r.palette!==i.palette||r.showLabel!==i.showLabel||JSON.stringify(r.outliers??null)!==JSON.stringify(i.outliers??null)||JSON.stringify(r.x)!==JSON.stringify(i.x)||JSON.stringify(r.y??null)!==JSON.stringify(i.y??null))return!1}return JSON.stringify(e.attrs??null)===JSON.stringify(t.attrs??null)}},D=class{props;canvasElement;scale;series;emits;pointerX=a(-1);pointerY=a(-1);focusedElement=a();elementModeRequested=a(!1);keyboardFocus=a();lastEmittedKey=``;constructor(e,t,n,r,i){this.props=e,this.canvasElement=t,this.scale=n,this.series=r,this.emits=i}sortedSeries=u(()=>{let e=this.getPrimaryKey();return this.series().list.value.map(t=>({entry:t,order:[...t.coordinates.keys()].filter(n=>Number.isFinite(t.coordinates[n][e])).sort((n,r)=>t.coordinates[n][e]-t.coordinates[r][e])}))});indicesByValue=u(()=>{let e=new Map;for(let t of this.series().list.value){if(e.has(t.name))continue;let n=new Map;t.coordinates.forEach((e,t)=>{let r=String(e.valueByAxis);n.has(r)||n.set(r,t)}),e.set(t.name,{entry:t,indices:n})}return e});focus=u(()=>{if(this.props.disabled)return;if(this.keyboardFocus.value)return this.resolveFocusFromKeyboard(this.keyboardFocus.value);let e=this.series().list.value,t=this.pointerX.value,n=this.pointerY.value;if(!(e.length===0||t<0||n<0))return this.isFocusByElement()&&this.focusedElement.value?this.resolveFocusFromElement(this.focusedElement.value):this.findNearest(t,n)});tooltipPosition=u(()=>{let e=this.focus.value;if(!e)return;let t=this.scale();if(this.isFocusByElement()&&this.focusedElement.value&&o()){let e=this.focusedElement.value.getBoundingClientRect(),t=this.canvasElement.value?.getBoundingClientRect();if(t)return{x:e.left-t.left+e.width/2,y:e.top-t.top}}let n=e.x,r=e.y;if(this.props.groupTooltip){let e=t.direction===`x`,i=this.getPointsAt(e?n:r);if(t.isStacked()){let a=0;for(let n of i)a+=e?t.height-n.valueY:n.valueX;e?r=t.height-a:n=a}else for(let t of i)e&&t.valueY<r?r=t.valueY:!e&&t.valueX>n&&(n=t.valueX)}let i=this.getUnitSize(o()?this.canvasElement.value?.getBoundingClientRect():void 0);return{x:n*i.x,y:r*i.y}});tooltipItems=u(()=>{if(!this.focus.value)return[];let e=this.series().list.value,t=[];for(let n of e){let e=this.getFocusIndex(n.name);if(e===void 0)continue;let r=n.coordinates[e];r&&!r.isNull&&t.push({name:n.name,label:r.labelByAxis,seriesLabel:n.label,palette:r.palette??n.palette})}return t});isFocusByElement(){return this.elementModeRequested.value&&!this.props.groupTooltip}getFocusIndex(e){let t=this.focus.value;if(!t)return;if(t.name===e)return t.index;if(!this.props.groupTooltip)return;let n=this.sortedSeries.value.find(t=>t.entry.name===e);if(!n)return;let{entry:r,order:i}=n,a=this.getPrimaryKey(),o=a===`valueX`?t.x:t.y;for(let e=this.findPosition(r.coordinates,i,o);e<i.length;e++){let t=i[e],n=r.coordinates[t];if(n[a]!==o)break;if(!n.isNull)return t}}activateFocusByElement(){this.elementModeRequested.value=!0}clearFocus=()=>{this.pointerX.value=-1,this.pointerY.value=-1,this.focusedElement.value=void 0,this.keyboardFocus.value=void 0,this.emitIfChanged()};onKeydown=e=>{if(this.props.disabled)return;if(e.key===`Escape`){this.focus.value&&(e.preventDefault(),this.clearFocus());return}if(e.key===`Enter`||e.key===` `){this.focus.value&&(e.preventDefault(),this.onSelect());return}let t=this.series().list.value.filter(e=>e.coordinates.some(e=>!e.isNull));if(t.length===0)return;let n=this.focus.value,r=n?Math.max(0,t.findIndex(e=>e.name===n.name)):0,i=t[r],a=this.getValidIndices(i.coordinates);if(a.length===0)return;let o=n?Math.max(0,a.indexOf(n.index)):0,s=r,V=n?.index??a[0];switch(e.key){case`ArrowRight`:V=n?a[Math.min(a.length-1,o+1)]:a[0];break;case`ArrowLeft`:V=n?a[Math.max(0,o-1)]:a[a.length-1];break;case`ArrowDown`:case`ArrowUp`:{let i=e.key===`ArrowDown`?1:-1;s=n?(r+i+t.length)%t.length:i>0?0:t.length-1;let a=this.getValidIndices(t[s].coordinates);V=a.includes(V)?V:a[Math.min(o,a.length-1)]??0;break}case`Home`:V=a[0];break;case`End`:V=a[a.length-1];break;default:return}e.preventDefault();let l=t[s];l.coordinates[V]&&(this.focusedElement.value=void 0,this.keyboardFocus.value={name:l.name,index:V},this.emitIfChanged())};onPointerMove=e=>{if(this.props.disabled||!o()||!this.canvasElement.value)return;let t=this.canvasElement.value.getBoundingClientRect(),n,r;if(`changedTouches`in e&&e.changedTouches.length>0?(n=e.changedTouches[0].clientX,r=e.changedTouches[0].clientY):`clientX`in e&&(n=e.clientX,r=e.clientY),n===void 0||r===void 0)return;let i=this.getUnitSize(t);this.keyboardFocus.value=void 0,this.pointerX.value=(n-t.left)/i.x,this.pointerY.value=(r-t.top)/i.y,this.updateElementAtPoint(n,r),this.emitIfChanged()};onSelect=e=>{if(this.props.disabled)return;e&&this.onPointerMove(e);let t=this.focus.value;t&&this.emits?.(`select`,t)};getPointsAt(e){let t=this.getPrimaryKey(),n=[];for(let{entry:r,order:i}of this.sortedSeries.value)for(let a=this.findPosition(r.coordinates,i,e);a<i.length;a++){let o=r.coordinates[i[a]];if(o[t]!==e)break;n.push(o)}return n}getPrimaryKey(){return this.scale().direction===`x`?`valueX`:`valueY`}getUnitSize(e){let{width:t,height:n,resolution:r}=this.scale();return{x:e?.width&&t?e.width/t:r,y:e?.height&&n?e.height/n:r}}getValidIndices(e){return e.map((e,t)=>e.isNull?-1:t).filter(e=>e>=0)}updateElementAtPoint(e,t){if(!this.isFocusByElement()||!o()||typeof document.elementsFromPoint!=`function`)return;let r=document.elementsFromPoint(e,t);this.focusedElement.value=void 0;for(let e of r)if((e instanceof HTMLElement||e instanceof SVGElement)&&n(e.dataset.chartFocus)){this.focusedElement.value=e;return}}emitIfChanged(){let e=this.focus.value,t=e?`${e.name}:${e.index}:${e.x}:${e.y}`:``;t!==this.lastEmittedKey&&(this.lastEmittedKey=t,this.emits?.(`focusChange`,e))}findNearest(e,t){let n=this.getPrimaryKey(),r=n===`valueX`?e:t,i,a=0,o=1/0;return this.sortedSeries.value.forEach(({entry:s,order:V},l)=>{let u=s.coordinates,d=this.findPosition(u,V,r);for(let b of[1,-1])for(let p=b>0?d:d-1;p>=0&&p<V.length;p+=b){let d=V[p],b=u[d],m=b[n]-r;if(m*m>o)break;if(b.isNull)continue;let h=b.valueX-e,g=b.valueY-t,_=h*h+g*g;(_<o||_===o&&i&&l===a&&d<i.index)&&(i={name:s.name,x:b.valueX,y:b.valueY,index:d},a=l,o=_)}}),i}findPosition(e,t,n){let r=this.getPrimaryKey(),i=0,a=t.length;for(;i<a;){let o=i+a>>1;e[t[o]][r]<n?i=o+1:a=o}return i}resolveFocusFromElement(e){let t=e.dataset.chartFocus??``,n=this.indicesByValue.value.get(t),r=n?.indices.get(e.dataset.chartValue??``);if(!n||r===void 0)return;let i=n.entry.coordinates[r];return{name:t,x:i.valueX,y:i.valueY,index:r}}resolveFocusFromKeyboard({name:e,index:t}){let n=this.series().list.value.find(t=>t.name===e)?.coordinates[t];if(n&&!n.isNull)return{name:e,x:n.valueX,y:n.valueY,index:t}}},O=class extends re{props;element;naming;frameId;constructor(e,t,n){super(),this.props=e,this.element=t,this.naming=n}onMounted=()=>{this.schedule()};onUnmounted=()=>{this.cancel()};schedule=()=>{o()&&this.frameId===void 0&&(typeof requestAnimationFrame==`function`?this.frameId=requestAnimationFrame(()=>{this.frameId=void 0,this.checkCollisions()}):this.checkCollisions())};cancel=()=>{this.frameId!==void 0&&typeof cancelAnimationFrame==`function`&&cancelAnimationFrame(this.frameId),this.frameId=void 0};checkCollisions=()=>{if(!o()||!this.element.value)return;let e=Array.from(this.element.value.querySelectorAll(`[data-chart-label="true"]`),e=>({label:e,rectangle:e.getBoundingClientRect(),priority:e.dataset.chartLabelPriority===`true`}));if(!e.length)return;let t=`${this.naming.getSubClass(`label`)}--hide`,n=Number(this.props.labelCollisionGap??2),r=Number.isFinite(n)?n:2,i=[],a=({label:e,rectangle:n,priority:a})=>{let o=n.width!==0||n.height!==0,s=o&&i.some(e=>!(n.right+r<=e.left||n.left-r>=e.right||n.bottom+r<=e.top||n.top-r>=e.bottom));!o||a&&s||i.push(n),e.classList.toggle(t,s),s?e.setAttribute(`data-chart-label-hidden`,`true`):e.removeAttribute(`data-chart-label-hidden`)};for(let t of e)t.priority&&a(t);for(let t=e.length-1;t>=0;t--)e[t].priority||a(e[t])}},k=class{props;data;scale;constructor(e,t,n){this.props=e,this.data=t,this.scale=n}list=h(()=>{let e=this.scale(),t=this.props.type??`line`;return ne(this.data().list.value,n=>({...n,resolvedType:n.type??t,coordinates:e.toCoordinates(n.data)}))},[]);legendItems=u(()=>this.list.value.map(e=>({name:e.name,label:e.label??e.name,palette:e.palette,type:e.resolvedType})));pointsByAxis=u(()=>this.list.value.map(e=>{let t=new Map;for(let n of e.coordinates)!n.isNull&&!t.has(n.indexByAxis)&&t.set(n.indexByAxis,n);return{series:e,points:t}}));getSeriesByName(e){return this.list.value.find(t=>t.name===e)?.coordinates??[]}getSeriesByType(e){return this.list.value.filter(t=>t.resolvedType===e)}getPeerPointsAtAxis(e,t){let n=[];if(Number.isNaN(e.indexByAxis))return n;for(let{series:r,points:i}of this.pointsByAxis.value){if(t&&r.resolvedType!==t)continue;let a=i.get(e.indexByAxis);a&&n.push({name:r.name,value:a.pointByAxis,item:a})}return n}getSeriesPosition(e){return this.list.value.findIndex(t=>t.name===e)}getSeriesPositionByType(e,t){return this.getSeriesByType(e).findIndex(e=>e.name===t)}},A=class extends re{props;canvasElement;onResizeCallback;measuredWidth=a(0);measuredHeight=a(0);observedElements=new Set;pendingWidth=0;pendingHeight=0;constructor(e,t,n){super(),this.props=e,this.canvasElement=t,this.onResizeCallback=n}get rawWidth(){return typeof this.props.width==`number`&&Number.isFinite(this.props.width)?Math.max(0,this.props.width):this.measuredWidth.value}get rawHeight(){return typeof this.props.height==`number`&&Number.isFinite(this.props.height)?Math.max(0,this.props.height):this.measuredHeight.value}isReady(){return this.rawWidth>0||this.rawHeight>0}onMounted=()=>{this.syncObserver(),this.updateSize(),this.stopWatch(),this.registerWatch(s(()=>this.canvasElement.value,()=>{this.syncObserver(),this.updateSize()}))};onUnmounted=()=>{et.getInstance().unobserveAll(this.observedElements,this)};measure(){let e=this.canvasElement.value;if(!e)return!1;let t=e.getBoundingClientRect(),n=t.width||e.clientWidth,r=t.height||e.clientHeight;return n===this.measuredWidth.value&&r===this.measuredHeight.value?!1:(this.pendingWidth=n,this.pendingHeight=r,!0)}apply(){this.measuredWidth.value=this.pendingWidth,this.measuredHeight.value=this.pendingHeight,this.onResizeCallback?.()}updateSize=()=>{if(!o()||!this.canvasElement.value)return;let e=this.canvasElement.value.getBoundingClientRect(),t=e.width||this.canvasElement.value.clientWidth,n=e.height||this.canvasElement.value.clientHeight;(t!==this.measuredWidth.value||n!==this.measuredHeight.value)&&(this.measuredWidth.value=t,this.measuredHeight.value=n,this.onResizeCallback?.())};syncObserver(){if(!o())return;let e=new Set;this.canvasElement.value&&e.add(this.canvasElement.value),et.getInstance().sync(this.observedElements,e,this)}},j=class extends g{canvasElement=r();constructorItems={chartAxisX:{item:C,canCreate:()=>this.isShowAxisX(),parameters:()=>[this.props,this.naming,this.components,()=>({axis:`x`}),`x`]},chartAxisY:{item:C,canCreate:()=>this.isShowAxisY(),parameters:()=>[this.props,this.naming,this.components,()=>({axis:`y`}),`y`]},chartGrid:{item:rn,canCreate:()=>!!this.components?.is(`chartGrid`),parameters:()=>[this.props,this.naming,this.components,()=>({lineStyle:this.props.gridLineStyle})]},chartLegend:{item:cn,canCreate:()=>!!this.props.showLegend&&!!this.components?.is(`chartLegend`),parameters:()=>[this.props,this.naming,this.components,()=>({onSelect:e=>this.emits?.(`legendSelect`,e)})]},chartReferenceLine:{item:nr,canCreate:()=>!!this.components?.is(`chartReferenceLine`),parameters:()=>[this.props,this.naming,this.components]},chartSeriesBar:{item:or,canCreate:()=>!!this.components?.is(`chartSeriesBar`),parameters:()=>[this.props,this.naming,this.components]},chartSeriesBoxplot:{item:ur,canCreate:()=>!!this.components?.is(`chartSeriesBoxplot`),parameters:()=>[this.props,this.naming,this.components]},chartSeriesCandlestick:{item:ni,canCreate:()=>!!this.components?.is(`chartSeriesCandlestick`),parameters:()=>[this.props,this.naming,this.components]},chartSeriesHeatmap:{item:oi,canCreate:()=>!!this.components?.is(`chartSeriesHeatmap`),parameters:()=>[this.props,this.naming,this.components]},chartSeriesLine:{item:ui,canCreate:()=>!!this.components?.is(`chartSeriesLine`),parameters:()=>[this.props,this.naming,this.components]},chartSeriesLollipop:{item:na,canCreate:()=>!!this.components?.is(`chartSeriesLollipop`),parameters:()=>[this.props,this.naming,this.components]},chartSeriesRange:{item:oa,canCreate:()=>!!this.components?.is(`chartSeriesRange`),parameters:()=>[this.props,this.naming,this.components]},chartSeriesScatter:{item:ua,canCreate:()=>!!this.components?.is(`chartSeriesScatter`),parameters:()=>[this.props,this.naming,this.components]},chartSeriesWaterfall:{item:no,canCreate:()=>!!this.components?.is(`chartSeriesWaterfall`),parameters:()=>[this.props,this.naming,this.components]},chartTooltip:{item:io,canCreate:()=>this.props.showTooltip!==!1&&!!this.components?.is(`chartTooltip`),parameters:()=>[this.props,this.naming,this.components]},data:{item:E,parameters:()=>[this.props,()=>this.callInstance(`downsample`,e=>e)]},downsample:{item:S,canCreate:()=>S.is(this.props),parameters:()=>[this.props]},focus:{item:D,parameters:()=>[this.props,this.canvasElement,()=>this.i(`scale`),()=>this.i(`series`),this.emits]},overlap:{item:O,parameters:()=>[this.props,this.element,this.naming]},provide:{item:w,parameters:()=>[this.createContext()]},scale:{item:ct,parameters:()=>[()=>this.props,{getRawWidth:()=>this.i(`size`).rawWidth,getRawHeight:()=>this.i(`size`).rawHeight,getSeriesList:()=>this.i(`data`).list.value,defaultDirection:`x`,defaultResolution:2,defaultPaddingX:4,defaultPaddingY:0,defaultPaddingTop:4,defaultTickCountX:4,defaultTickCountY:4,defaultTickRounding:.1}]},series:{item:k,parameters:()=>[this.props,()=>this.i(`data`),()=>this.i(`scale`)]},size:{item:A,parameters:()=>[this.props,this.canvasElement,()=>this.i(`overlap`).schedule()]},skeleton:de.getConstrItem(this.props,this.naming),text:ce.getConstrItem(this.props)};constructor(e,t,n,r,i,a,o,s=!0){super(e,t,n,r,i,a,o,s),_()&&this.i(`provide`),this.i(`size`),this.i(`overlap`)}get aria(){return{...y.role(`figure`),...y.label(this.props.ariaLabel??this.i(`text`).chart),...y.disabled(!!this.props.disabled)}}get binds(){return{...this.aria}}get canvasBinds(){let e=this.i(`focus`);return{tabindex:this.props.disabled?-1:0,onClick:e.onSelect,onMousemove:e.onPointerMove,onMouseleave:e.clearFocus,onTouchmovePassive:e.onPointerMove,onTouchend:e.clearFocus,onKeydown:e.onKeydown}}get classes(){let e=this.isRender(),t=this.props.denseThreshold??12,n=e?x.getGridLinesX(this.props.gridLines).length:0;return{[this.naming.getStatusClass(`dense`)]:e&&t>0&&n>=t,[this.naming.getStatusClass(`empty`)]:e&&this.isEmpty(),[this.naming.getStatusClass(`ready`)]:e&&this.i(`size`).isReady()}}get emptyText(){return this.i(`text`).noData??`No data`}get expose(){return{updateSize:()=>this.i(`size`).updateSize(),updateOverlap:()=>this.i(`overlap`).schedule(),getFocus:()=>this.i(`focus`).focus.value,clearFocus:()=>this.i(`focus`).clearFocus()}}isEmpty(){let e=this.i(`data`).list.value;return e.length===0||e.every(e=>e.data.every(e=>x.isDataPointNull(e)))}isShowAxisX(){let e=this.props.axisVisibility??`all`;return e!==`y`&&e!==`none`}isRender(){return!this.props.clientOnly||this.isMounted.value}isShowAxisY(){let e=this.props.axisVisibility??`all`;return e!==`x`&&e!==`none`}getSkeletonBackgroundClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classBackground,``)}getSkeletonNoneClass(){return this.callInstance(`skeleton`,e=>e.classesSkeleton.classNone,``)}createContext(){return{getDirection:()=>this.i(`scale`).direction,getGridVisibility:()=>this.props.gridVisibility??`all`,isBaseline:()=>this.props.showBaseline??!0,getGridLineStyle:()=>this.props.gridLineStyle??`solid`,isDisabled:()=>!!this.props.disabled,isStacked:()=>this.i(`scale`).isStacked(),isShowTooltip:()=>this.props.showTooltip!==!1,isCompact:()=>!!this.props.compact,getResolution:()=>this.i(`scale`).resolution,getWidth:()=>this.i(`scale`).width,getHeight:()=>this.i(`scale`).height,getViewBox:()=>this.i(`scale`).viewBox,getPaddingX:()=>this.i(`scale`).paddingX,getPaddingY:()=>this.i(`scale`).paddingY,getPaddingTop:()=>this.i(`scale`).paddingTop,getPaddingSizeX:()=>this.i(`scale`).paddingSizeX,getPaddingSizeY:()=>this.i(`scale`).paddingSizeY,getMinX:()=>this.i(`scale`).minX.value,getMaxX:()=>this.i(`scale`).maxX.value,getMinY:()=>this.i(`scale`).minY.value,getMaxY:()=>this.i(`scale`).maxY.value,getMinByAxis:()=>this.i(`scale`).minByAxis,getMaxByAxis:()=>this.i(`scale`).maxByAxis,getGridLines:()=>this.props.gridLines,getTickListX:()=>this.i(`scale`).tickListX.value,getTickListY:()=>this.i(`scale`).tickListY.value,getTickRounding:()=>this.i(`scale`).tickRounding,getPointVisibility:()=>this.props.pointVisibility,getLabelVisibility:()=>this.props.labelVisibility,getDenseThreshold:()=>this.props.denseThreshold??12,getMaxPoints:()=>this.props.maxPoints,getSeriesList:()=>this.i(`series`).list.value,getLegendItems:()=>this.i(`series`).legendItems.value,getSeriesByName:e=>this.i(`series`).getSeriesByName(e),getSeriesByType:e=>this.i(`series`).getSeriesByType(e),getPeerPointsAtAxis:(e,t)=>this.i(`series`).getPeerPointsAtAxis(e,t),getSeriesPosition:e=>this.i(`series`).getSeriesPosition(e),getSeriesPositionByType:(e,t)=>this.i(`series`).getSeriesPositionByType(e,t),getFocus:()=>this.i(`focus`).focus.value,getFocusIndex:e=>this.i(`focus`).getFocusIndex(e),getTooltipPosition:()=>this.i(`focus`).tooltipPosition.value,getTooltipItems:()=>this.i(`focus`).tooltipItems.value,toCoordinates:e=>this.i(`scale`).toCoordinates(e),toCoordinateItem:e=>this.i(`scale`).toCoordinateItem(e),registerSeries:e=>this.i(`data`).registerSeries(e),unregisterSeries:e=>this.i(`data`).unregisterSeries(e),activateFocusByElement:()=>this.i(`focus`).activateFocusByElement(),requestOverlapUpdate:()=>this.i(`overlap`).schedule()}}},M=class extends i{item;constructor(e,t,n,r=j){super(e,t,n),this.item=this.createLogic(r)}renderTop=()=>[v(`div`,{class:this.classes?.value.top,"aria-hidden":`true`})];renderAxisX=()=>{if(!this.item.isShowAxisX())return[];let e=[];return this.slots?.axisX?this.initSlot(`axisX`,e,{}):e.push(...this.item.callInstanceArray(`chartAxisX`,e=>e.render())),e.length===0?[]:[v(`div`,{class:this.classes?.value.axisX},e)]};renderAxisY=()=>{if(!this.item.isShowAxisY())return[];let e=[];return this.slots?.axisY?this.initSlot(`axisY`,e,{}):e.push(...this.item.callInstanceArray(`chartAxisY`,e=>e.render())),e.length===0?[]:[v(`div`,{class:this.classes?.value.axisY},e)]};renderGrid=()=>{let e=[];return this.slots?.grid?this.initSlot(`grid`,e,{}):e.push(...this.item.callInstanceArray(`chartGrid`,e=>e.render())),e};renderSeries=()=>{let e=[];if(this.slots?.default)return this.initSlot(`default`,e,{}),e;if(!this.item.i(`size`).isReady())return e;for(let t of this.item.i(`series`).list.value){let n;switch(t.resolvedType){case`bar`:n=this.item.callInstance(`chartSeriesBar`,e=>e.renderItem(t,this.props.seriesAttrs,{labelVisibility:this.props.labelVisibility}));break;case`boxplot`:n=this.item.callInstance(`chartSeriesBoxplot`,e=>e.renderItem(t,this.props.seriesAttrs));break;case`candlestick`:n=this.item.callInstance(`chartSeriesCandlestick`,e=>e.renderItem(t,this.props.seriesAttrs));break;case`heatmap`:n=this.item.callInstance(`chartSeriesHeatmap`,e=>e.renderItem(t,this.props.seriesAttrs,{labelVisibility:this.props.labelVisibility}));break;case`lollipop`:n=this.item.callInstance(`chartSeriesLollipop`,e=>e.renderItem(t,this.props.seriesAttrs,{labelVisibility:this.props.labelVisibility}));break;case`range`:n=this.item.callInstance(`chartSeriesRange`,e=>e.renderItem(t,this.props.seriesAttrs));break;case`reference`:n=this.item.callInstance(`chartReferenceLine`,e=>e.renderItem(t,this.props.seriesAttrs));break;case`scatter`:n=this.item.callInstance(`chartSeriesScatter`,e=>e.renderItem(t,this.props.seriesAttrs,{labelVisibility:this.props.labelVisibility}));break;case`waterfall`:n=this.item.callInstance(`chartSeriesWaterfall`,e=>e.renderItem(t,this.props.seriesAttrs,{labelVisibility:this.props.labelVisibility}));break;default:n=this.item.callInstance(`chartSeriesLine`,e=>e.renderItem(t,this.props.seriesAttrs,{labelVisibility:this.props.labelVisibility,pointVisibility:this.props.pointVisibility}))}n&&e.push(n)}return e};renderTooltip=()=>{let e=[];return this.slots?.tooltip?this.initSlot(`tooltip`,e,{}):e.push(...this.item.callInstanceArray(`chartTooltip`,e=>e.render())),e};renderEmpty=()=>{let e=[];if(this.slots?.empty)return this.initSlot(`empty`,e,{}),[v(`div`,{class:this.classes?.value.empty},e)];let t=this.item.getSkeletonBackgroundClass(),n=this.item.getSkeletonNoneClass();return[v(`div`,{class:this.classes?.value.empty},[v(`span`,{class:[this.classes?.value.emptyLine,t],"aria-hidden":`true`}),v(`div`,{class:[this.classes?.value.emptyLabel,n]},this.item.emptyText)])]};renderCanvas=()=>{let e=this.item.i(`size`).isReady(),t=this.item.isEmpty(),n=!!this.slots?.default;return[v(`div`,m(this.item.canvasBinds,{ref:this.item.canvasElement,class:this.classes?.value.canvas}),[...e?this.renderGrid():[],...e||n?this.renderSeries():[],...t?this.renderEmpty():[],...e&&!t?this.renderTooltip():[]])]};renderLegend=()=>{let e=[];return this.slots?.legend?this.initSlot(`legend`,e,{}):this.props.showLegend&&e.push(...this.item.callInstanceArray(`chartLegend`,e=>e.render())),e.length===0?[]:[v(`div`,{class:this.classes?.value.legend},e)]};renderBody=()=>v(`div`,{class:this.classes?.value.body},[...this.renderTop(),...this.renderAxisY(),...this.renderCanvas(),...this.renderAxisX(),...this.renderLegend()]);initExpose(){return this.item.expose}initClasses(){return{main:this.item.classes,body:this.naming.getSubClass(`body`),top:this.naming.getSubClass(`top`),axisX:this.naming.getSubClass(`axisX`),axisY:this.naming.getSubClass(`axisY`),canvas:this.naming.getSubClass(`canvas`),empty:this.naming.getSubClass(`empty`),emptyLine:this.naming.getSubClass(`emptyLine`),emptyLabel:this.naming.getSubClass(`emptyLabel`),legend:this.naming.getSubClass(`legend`)}}initRender(){return v(`div`,m(this.getAttrs(),this.item.binds,this.getRootBindings()),this.item.isRender()?[this.renderBody()]:[])}},N={direction:`x`,gridVisibility:`all`,gridLineStyle:`solid`,showBaseline:!0,resolution:2,denseThreshold:12,labelCollisionGap:2,tickCountX:4,tickCountY:4,tickRounding:.1,paddingX:4,paddingY:0,paddingTop:4,showTooltip:!0,groupTooltip:!0,type:`line`,axisVisibility:`all`}})))()}var F;function I(){return(I=q((()=>{en(),F=nn})))()}var L;function R(){return(R=q((()=>{an(),L=sn})))()}var co;function lo(){return(lo=q((()=>{ln(),co=dn})))()}var uo;function es(){return(es=q((()=>{tr(),uo=ee})))()}var ts;function ns(){return(ns=q((()=>{ar(),ts=sr})))()}var rs;function is(){return(is=q((()=>{lr(),rs=dr})))()}var as;function os(){return(os=q((()=>{ti(),as=ri})))()}var ss;function cs(){return(cs=q((()=>{ai(),ss=si})))()}var ls;function us(){return(us=q((()=>{li(),ls=di})))()}var ds;function ec(){return(ec=q((()=>{ta(),ds=ra})))()}var tc;function nc(){return(nc=q((()=>{aa(),tc=sa})))()}var rc;function ic(){return(ic=q((()=>{la(),rc=da})))()}var ac;function oc(){return(oc=q((()=>{to(),ac=ro})))()}var sc;function cc(){return(cc=q((()=>{ao(),sc=so})))()}var z,B;function c(){return(c=q((()=>{P(),z={axisVisibility:[`all`,`x`,`y`,`none`],size:[`sm`,`md`,`lg`]},B={...N,axisVisibility:`all`,size:`md`}})))()}var lc;function uc(){return(uc=q((()=>{l(),b(),P(),I(),R(),lo(),es(),ns(),is(),os(),cs(),us(),ec(),nc(),ic(),oc(),cc(),c(),lc=rr({name:`D1Chart`,inheritAttrs:!1,__name:`D1Chart`,props:p({width:{},height:{},resolution:{},direction:{},minX:{},maxX:{},minY:{},maxY:{},tickCountX:{},tickCountY:{},tickRounding:{},stackedX:{type:Boolean},stackedY:{type:Boolean},gridLines:{},paddingX:{},paddingY:{},paddingTop:{},maxPoints:{},clientOnly:{type:Boolean},isSkeleton:{type:Boolean},textChart:{type:[String,Function]},textNoData:{type:[String,Function]},chartAxisAttrs:{},chartGridAttrs:{},chartLegendAttrs:{},chartReferenceLineAttrs:{},chartSeriesBarAttrs:{},chartSeriesBoxplotAttrs:{},chartSeriesCandlestickAttrs:{},chartSeriesHeatmapAttrs:{},chartSeriesLineAttrs:{},chartSeriesLollipopAttrs:{},chartSeriesRangeAttrs:{},chartSeriesScatterAttrs:{},chartSeriesWaterfallAttrs:{},chartTooltipAttrs:{},type:{},data:{},gridVisibility:{},showBaseline:{type:Boolean},gridLineStyle:{},showLegend:{type:Boolean},pointVisibility:{},labelVisibility:{},showTooltip:{type:Boolean},groupTooltip:{type:Boolean},denseThreshold:{},labelCollisionGap:{},ariaLabel:{},seriesAttrs:{},compact:{type:Boolean},disabled:{type:Boolean},auto:{type:Boolean},axisVisibility:{},size:{}},B),emits:[`focusChange`,`legendSelect`,`select`],setup(e,{expose:t,emit:n}){let r=e,i=u(()=>({main:{"d1-chart":!0,"d1-chart--compact":r.compact,"d1-chart--disabled":r.disabled,"d1-chart--auto":r.auto,[`d1-chart--axisVisibility--${r.axisVisibility}`]:V(z.axisVisibility,r.axisVisibility),[`d1-chart--size--${r.size}`]:V(z.size,r.size)}})),a=u(()=>({})),o=new M(`d1.chart`,r,{emits:n,classes:i,styles:a,components:{chartAxis:F,chartGrid:L,chartLegend:co,chartReferenceLine:uo,chartSeriesBar:ts,chartSeriesBoxplot:rs,chartSeriesCandlestick:as,chartSeriesHeatmap:ss,chartSeriesLine:ls,chartSeriesLollipop:ds,chartSeriesRange:tc,chartSeriesScatter:rc,chartSeriesWaterfall:ac,chartTooltip:sc}}),s=o.render();return t(o.expose()),s}})})))()}var H;function U(){return(U=q((()=>{uc(),H=lc})))()}var dc,el,tl,W;function nl(){return(nl=q((()=>{st(),c(),dc=[{name:`ariaLabel`,type:`string`},{name:`auto`,type:`boolean`},{name:`axisVisibility`,type:`string`,option:[`all`,`x`,`y`,`none`]},{name:`chartAxisAttrs`,type:`ConstrBind<ChartAxisProps>`},{name:`chartGridAttrs`,type:`ConstrBind<ChartGridProps>`},{name:`chartLegendAttrs`,type:`ConstrBind<ChartLegendProps>`},{name:`chartReferenceLineAttrs`,type:`ConstrBind<ChartReferenceLineProps>`},{name:`chartSeriesBarAttrs`,type:`ConstrBind<ChartSeriesBarProps>`},{name:`chartSeriesBoxplotAttrs`,type:`ConstrBind<ChartSeriesBoxplotProps>`},{name:`chartSeriesCandlestickAttrs`,type:`ConstrBind<ChartSeriesCandlestickProps>`},{name:`chartSeriesHeatmapAttrs`,type:`ConstrBind<ChartSeriesHeatmapProps>`},{name:`chartSeriesLineAttrs`,type:`ConstrBind<ChartSeriesLineProps>`},{name:`chartSeriesLollipopAttrs`,type:`ConstrBind<ChartSeriesLollipopProps>`},{name:`chartSeriesRangeAttrs`,type:`ConstrBind<ChartSeriesRangeProps>`},{name:`chartSeriesScatterAttrs`,type:`ConstrBind<ChartSeriesScatterProps>`},{name:`chartSeriesWaterfallAttrs`,type:`ConstrBind<ChartSeriesWaterfallProps>`},{name:`chartTooltipAttrs`,type:`ConstrBind<ChartTooltipPropsBasic>`},{name:`clientOnly`,type:`boolean`},{name:`compact`,type:`boolean`},{name:`data`,type:`ChartDataList | ChartSeriesList`},{name:`denseThreshold`,type:`number`},{name:`direction`,type:`string`,option:[`x`,`y`]},{name:`disabled`,type:`boolean`},{name:`gridLines`,type:`ChartGridLineList`},{name:`gridLineStyle`,type:`string`,option:[`solid`,`dashed`,`dotted`]},{name:`gridVisibility`,type:`string`,option:[`all`,`x`,`y`,`none`]},{name:`groupTooltip`,type:`boolean`},{name:`height`,type:`number`},{name:`isSkeleton`,type:`boolean`},{name:`labelCollisionGap`,type:`number`},{name:`labelVisibility`,type:`string`,option:[`all`,`none`,`edge`,`start`,`end`]},{name:`maxPoints`,type:`number`},{name:`maxX`,type:`number`},{name:`maxY`,type:`number`},{name:`minX`,type:`number`},{name:`minY`,type:`number`},{name:`paddingTop`,type:`number`},{name:`paddingX`,type:`number`},{name:`paddingY`,type:`number`},{name:`pointVisibility`,type:`string`,option:[`all`,`none`,`edge`,`start`,`end`]},{name:`resolution`,type:`number`},{name:`seriesAttrs`,type:`ConstrItem`},{name:`showBaseline`,type:`boolean`},{name:`showLegend`,type:`boolean`},{name:`showTooltip`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`stackedX`,type:`boolean`},{name:`stackedY`,type:`boolean`},{name:`textChart`,type:`TextValue`},{name:`textNoData`,type:`TextValue`},{name:`tickCountX`,type:`number`},{name:`tickCountY`,type:`number`},{name:`tickRounding`,type:`number`},{name:`type`,type:`string`,option:[`bar`,`boxplot`,`candlestick`,`heatmap`,`line`,`lollipop`,`range`,`reference`,`scatter`,`waterfall`]},{name:`width`,type:`number`}],el=[{name:`axisX`,description:`Custom X-axis slot / Пользовательский слот оси X`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]},{name:`axisY`,description:`Custom Y-axis slot / Пользовательский слот оси Y`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]},{name:`default`,description:`Custom series and overlays placed inside the chart canvas / Пользовательские серии и слои внутри области графика`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]},{name:`empty`,description:`Custom empty state slot rendered when all series have no data / Пользовательский слот пустого состояния при отсутствии данных`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]},{name:`grid`,description:`Custom grid layer slot / Пользовательский слот слоя сетки`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]},{name:`legend`,description:`Custom legend slot / Пользовательский слот легенды`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]},{name:`tooltip`,description:`Custom tooltip slot / Пользовательский слот подсказки`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]}],tl=[{name:`focusChange`,description:`Fired when active focus point changes / Вызывается при изменении активной точки фокуса`,properties:[{name:`item`,type:`ChartFocusItem | undefined`}]},{name:`legendSelect`,description:`Fired when a legend item is selected / Вызывается при выборе элемента легенды`,properties:[{name:`item`,type:`ChartLegendItem`}]},{name:`select`,description:`Fired when a focused data point or bar is clicked or activated via Enter/Space / Вызывается при клике или активации (Enter/Space) точки или столбца`,properties:[{name:`item`,type:`ChartFocusItem`}]}],W={component:`Chart`,props:dc,slots:el,events:tl,defaults:B,wikiDesign:it}})))()}var G;function K(){return(K=q((()=>{rt(),at(),nl(),G=new nt(W.component,W.props,W.defaults,W.wikiDesign,ot,oe)})))()}var t=e({Chart:()=>Y,ChartEmptyAndSkeleton:()=>Q,ChartGridAndAxes:()=>Z,ChartSeriesTypes:()=>X,ChartTestInteractiveAndOptions:()=>$,__namedExportsOrder:()=>al,default:()=>il}),J,rl,il,Y,X,Z,Q,$,al;function ol(){return(ol=q((()=>{te(),U(),K(),ut(),ie(),{expect:J,waitFor:rl}=__STORYBOOK_MODULE_TEST__,il={title:`Ui/Chart`,component:H,parameters:{design:`d1`,docs:{description:{component:G.getDescription()}}},argTypes:G.getWiki(),args:G.getValues()},Y={render:e=>({components:{D1Chart:H},setup:()=>({args:e}),template:`
      <D1Chart
      v-bind="args"
      aria-label="Revenue trend"
      show-legend
      :width="520"
      :height="220"
      :data="args.data ?? [{ name: 'revenue', label: 'Revenue', type: 'line', data: [{ x: 1, y: 24 }, { x: 2, y: 52 }, { x: 3, y: 41 }, { x: 4, y: 78 }, { x: 5, y: 66 }] }]"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chart`);await J(t).toBeInTheDocument(),await J(t).toHaveAttribute(`role`,`figure`),await J(t?.querySelector(`.d1-chart__canvas`)).toBeInTheDocument(),await J(t?.querySelector(`.d1-chart__legend`)).toBeInTheDocument()}},X={name:`Композиция серий и легенда`,render:()=>({components:{D1Chart:H},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bar + line + legend</div>
            <D1Chart
              data-testid="chart-combo"
              aria-label="Combined bar and line chart"
              show-legend
              :width="440"
              :height="200"
              :data="[
                { name: 'sales', label: 'Sales', type: 'bar', data: [{ x: 1, y: 35 }, { x: 2, y: 60 }, { x: 3, y: 48 }, { x: 4, y: 82 }] },
                { name: 'plan', label: 'Plan', type: 'line', data: [{ x: 1, y: 40 }, { x: 2, y: 55 }, { x: 3, y: 58 }, { x: 4, y: 75 }] }
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="chart-combo"]`);await J(t).toBeInTheDocument(),await J(t?.querySelector(`.d1-chart__legend`)).toBeInTheDocument(),await J(t?.querySelectorAll(`svg`).length).toBeGreaterThanOrEqual(2)}},Z={name:`Сетка, оси и компактный режим`,render:()=>({components:{D1Chart:H},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">dashed y-grid + axisVisibility: y</div>
            <D1Chart
              data-testid="chart-dashed"
              aria-label="Dashed horizontal grid chart"
              axis-visibility="y"
              grid-visibility="y"
              grid-line-style="dashed"
              :width="380"
              :height="180"
              :data="[{ x: 1, y: 20 }, { x: 2, y: 65 }, { x: 3, y: 45 }, { x: 4, y: 90 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compact + no axes</div>
            <D1Chart
              data-testid="chart-compact"
              aria-label="Compact chart"
              compact
              axis-visibility="none"
              grid-visibility="none"
              :show-baseline="false"
              :width="380"
              :height="140"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 50 }, { x: 3, y: 40 }, { x: 4, y: 75 }]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="chart-dashed"]`),n=e.querySelector(`[data-testid="chart-compact"]`);await J(t).toHaveClass(`d1-chart--axisVisibility--y`),await J(t?.querySelector(`.d1-chart__axisX`)).toBeNull(),await J(t?.querySelector(`.d1-chart__axisY`)).toBeInTheDocument(),await J(n).toHaveClass(`d1-chart--compact`),await J(n?.querySelector(`.d1-chart__axisX`)).toBeNull(),await J(n?.querySelector(`.d1-chart__axisY`)).toBeNull()}},Q={name:`Пустое состояние и скелетон`,render:()=>({components:{D1Chart:H,D1Skeleton:dt},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <D1Chart
              data-testid="chart-empty"
              aria-label="Empty chart"
              text-no-data="No metrics available"
              :width="360"
              :height="160"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <D1Skeleton :active="true">
              <D1Chart
                data-testid="chart-skeleton"
                aria-label="Loading chart"
                is-skeleton
                :width="360"
                :height="160"
                :data="[]"
              />
            </D1Skeleton>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="chart-empty"]`),n=e.querySelector(`[data-testid="chart-skeleton"]`);await J(t).toHaveClass(`d1-chart--empty`),await J(t?.querySelector(`.d1-chart__emptyLabel`)?.textContent).toBe(`No metrics available`),await J(n).toHaveClass(`d1-chart--empty`)}},$={name:`Тест: Клавиатурная навигация, отключённое состояние, слот empty, прореживание и clientOnly`,render:()=>({components:{D1Chart:H},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bar + scale + maxPoints</div>
            <D1Chart
              data-testid="chart-options"
              text-chart="Metrics chart"
              type="bar"
              point-visibility="all"
              label-visibility="edge"
              :show-tooltip="true"
              :group-tooltip="true"
              :dense-threshold="10"
              :label-collision-gap="4"
              :max-points="4"
              :tick-count-x="4"
              :tick-count-y="4"
              :tick-rounding="0.5"
              :resolution="2"
              :width="380"
              :height="180"
              :data="[{ x: 1, y: 12 }, { x: 2, y: 28 }, { x: 3, y: 19 }, { x: 4, y: 42 }, { x: 5, y: 31 }, { x: 6, y: 55 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">auto (parent fill)</div>
            <div style="position: relative; width: 100%; height: 180px;">
              <D1Chart
                data-testid="chart-auto"
                aria-label="Auto-sized chart"
                auto
                :width="360"
                :height="160"
                :data="[{ x: 1, y: 15 }, { x: 2, y: 45 }, { x: 3, y: 35 }, { x: 4, y: 70 }]"
              />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled + custom #empty + clientOnly</div>
            <D1Chart
              data-testid="chart-disabled"
              aria-label="Disabled empty chart"
              disabled
              client-only
              :width="360"
              :height="150"
              :data="[]"
            >
              <template #empty>
                <span data-testid="chart-custom-empty">No chart data</span>
              </template>
            </D1Chart>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await rl(async()=>{let t=e.querySelector(`[data-testid="chart-options"]`),n=e.querySelector(`[data-testid="chart-auto"]`),r=e.querySelector(`[data-testid="chart-disabled"]`);await J(t).toHaveAttribute(`aria-label`,`Metrics chart`);let i=t?.querySelector(`.d1-chart__canvas`);await J(i).toHaveAttribute(`tabindex`,`0`),await J(n).toHaveClass(`d1-chart--auto`),await J(r).toHaveClass(`d1-chart--disabled`),await J(r).toHaveAttribute(`aria-disabled`,`true`),await J(r?.querySelector(`[data-testid="chart-custom-empty"]`)?.textContent).toBe(`No chart data`)})}},al=[`Chart`,`ChartSeriesTypes`,`ChartGridAndAxes`,`ChartEmptyAndSkeleton`,`ChartTestInteractiveAndOptions`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Chart },
    setup: () => ({ args }),
    template: \`
      <D1Chart
      v-bind="args"
      aria-label="Revenue trend"
      show-legend
      :width="520"
      :height="220"
      :data="args.data ?? [{ name: 'revenue', label: 'Revenue', type: 'line', data: [{ x: 1, y: 24 }, { x: 2, y: 52 }, { x: 3, y: 41 }, { x: 4, y: 78 }, { x: 5, y: 66 }] }]"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-chart')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'figure')
    await expect(component?.querySelector('.d1-chart__canvas')).toBeInTheDocument()
    await expect(component?.querySelector('.d1-chart__legend')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Композиция серий и легенда',
  render: () => ({
    components: { D1Chart },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bar + line + legend</div>
            <D1Chart
              data-testid="chart-combo"
              aria-label="Combined bar and line chart"
              show-legend
              :width="440"
              :height="200"
              :data="[
                { name: 'sales', label: 'Sales', type: 'bar', data: [{ x: 1, y: 35 }, { x: 2, y: 60 }, { x: 3, y: 48 }, { x: 4, y: 82 }] },
                { name: 'plan', label: 'Plan', type: 'line', data: [{ x: 1, y: 40 }, { x: 2, y: 55 }, { x: 3, y: 58 }, { x: 4, y: 75 }] }
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const comboElement = canvasElement.querySelector('[data-testid="chart-combo"]')
    await expect(comboElement).toBeInTheDocument()
    await expect(comboElement?.querySelector('.d1-chart__legend')).toBeInTheDocument()
    await expect(comboElement?.querySelectorAll('svg').length).toBeGreaterThanOrEqual(2)
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Сетка, оси и компактный режим',
  render: () => ({
    components: { D1Chart },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">dashed y-grid + axisVisibility: y</div>
            <D1Chart
              data-testid="chart-dashed"
              aria-label="Dashed horizontal grid chart"
              axis-visibility="y"
              grid-visibility="y"
              grid-line-style="dashed"
              :width="380"
              :height="180"
              :data="[{ x: 1, y: 20 }, { x: 2, y: 65 }, { x: 3, y: 45 }, { x: 4, y: 90 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compact + no axes</div>
            <D1Chart
              data-testid="chart-compact"
              aria-label="Compact chart"
              compact
              axis-visibility="none"
              grid-visibility="none"
              :show-baseline="false"
              :width="380"
              :height="140"
              :data="[{ x: 1, y: 30 }, { x: 2, y: 50 }, { x: 3, y: 40 }, { x: 4, y: 75 }]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const dashedElement = canvasElement.querySelector('[data-testid="chart-dashed"]')
    const compactElement = canvasElement.querySelector('[data-testid="chart-compact"]')
    await expect(dashedElement).toHaveClass('d1-chart--axisVisibility--y')
    await expect(dashedElement?.querySelector('.d1-chart__axisX')).toBeNull()
    await expect(dashedElement?.querySelector('.d1-chart__axisY')).toBeInTheDocument()
    await expect(compactElement).toHaveClass('d1-chart--compact')
    await expect(compactElement?.querySelector('.d1-chart__axisX')).toBeNull()
    await expect(compactElement?.querySelector('.d1-chart__axisY')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Пустое состояние и скелетон',
  render: () => ({
    components: { D1Chart, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX3">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Empty</div>
            <D1Chart
              data-testid="chart-empty"
              aria-label="Empty chart"
              text-no-data="No metrics available"
              :width="360"
              :height="160"
              :data="[]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton</div>
            <D1Skeleton :active="true">
              <D1Chart
                data-testid="chart-skeleton"
                aria-label="Loading chart"
                is-skeleton
                :width="360"
                :height="160"
                :data="[]"
              />
            </D1Skeleton>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const emptyElement = canvasElement.querySelector('[data-testid="chart-empty"]')
    const skeletonElement = canvasElement.querySelector('[data-testid="chart-skeleton"]')
    await expect(emptyElement).toHaveClass('d1-chart--empty')
    await expect(emptyElement?.querySelector('.d1-chart__emptyLabel')?.textContent).toBe('No metrics available')
    await expect(skeletonElement).toHaveClass('d1-chart--empty')
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Клавиатурная навигация, отключённое состояние, слот empty, прореживание и clientOnly',
  render: () => ({
    components: { D1Chart },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">bar + scale + maxPoints</div>
            <D1Chart
              data-testid="chart-options"
              text-chart="Metrics chart"
              type="bar"
              point-visibility="all"
              label-visibility="edge"
              :show-tooltip="true"
              :group-tooltip="true"
              :dense-threshold="10"
              :label-collision-gap="4"
              :max-points="4"
              :tick-count-x="4"
              :tick-count-y="4"
              :tick-rounding="0.5"
              :resolution="2"
              :width="380"
              :height="180"
              :data="[{ x: 1, y: 12 }, { x: 2, y: 28 }, { x: 3, y: 19 }, { x: 4, y: 42 }, { x: 5, y: 31 }, { x: 6, y: 55 }]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">auto (parent fill)</div>
            <div style="position: relative; width: 100%; height: 180px;">
              <D1Chart
                data-testid="chart-auto"
                aria-label="Auto-sized chart"
                auto
                :width="360"
                :height="160"
                :data="[{ x: 1, y: 15 }, { x: 2, y: 45 }, { x: 3, y: 35 }, { x: 4, y: 70 }]"
              />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled + custom #empty + clientOnly</div>
            <D1Chart
              data-testid="chart-disabled"
              aria-label="Disabled empty chart"
              disabled
              client-only
              :width="360"
              :height="150"
              :data="[]"
            >
              <template #empty>
                <span data-testid="chart-custom-empty">No chart data</span>
              </template>
            </D1Chart>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const optionsElement = canvasElement.querySelector('[data-testid="chart-options"]')
      const autoElement = canvasElement.querySelector('[data-testid="chart-auto"]')
      const disabledElement = canvasElement.querySelector('[data-testid="chart-disabled"]')
      await expect(optionsElement).toHaveAttribute('aria-label', 'Metrics chart')
      const canvasNode = optionsElement?.querySelector<HTMLElement>('.d1-chart__canvas')
      await expect(canvasNode).toHaveAttribute('tabindex', '0')
      await expect(autoElement).toHaveClass('d1-chart--auto')
      await expect(disabledElement).toHaveClass('d1-chart--disabled')
      await expect(disabledElement).toHaveAttribute('aria-disabled', 'true')
      await expect(disabledElement?.querySelector('[data-testid="chart-custom-empty"]')?.textContent).toBe('No chart data')
    })
  }
}`,...$.parameters?.docs?.source}}}})))()}export{t as a,K as c,X as i,Q as n,ol as o,Z as r,G as s,Y as t};