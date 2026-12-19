import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Bn as n,Ct as r,En as i,Ft as a,G as o,Nt as s,Qt as ee,Rn as c,Tn as te,bn as l,en as u,f as ne,ft as re,gn as ie,m as ae,mn as d,s as oe,u as se,vn as ce,vr as le,xt as ue,y as de,yr as et,yt as tt}from"./iframe-DVSrIVEG.js";import{t as nt}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as rt,f as it,n as at,o as ot,s as st,t as ct}from"./wiki-DjMatuzr.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,lt,A,j,M,N;function P(){return(P=e((()=>{ne(),tt(),d(),f=class e{element;naming;id=`draggable-wrapper--${o()}`;list;constructor(t,n){this.element=t,this.naming=n,this.list=e.getClassesList(n.getDesign())}isDrop(e){return e.classList.contains(this.list.drop)}isDropActive(e){return e.classList.contains(this.list.dropActive)}isPosition(e){return e.classList.contains(this.list.position)}isReturn(e){return e.classList.contains(this.list.return)}isSelected(e){return e.classList.contains(this.list.selected)}getControl(e){return{className:`${e||this.naming.getSubClass(`item`)} ${this.id}`,classClick:this.list.click,classDrop:this.list.drop,classPosition:this.list.position,classSelected:this.list.selected}}getElement(){return this.element.value}getId(){return this.id}getList(){return this.list}getName(){return this.naming.getName()}getRect(){return this.element.value?.getBoundingClientRect()}setBlockSelection(e=!1){r()&&(e?document.body.classList.add(this.list.blockSelection):document.body.classList.remove(this.list.blockSelection))}findClick(e){if(e instanceof Element)return e.closest(`.${this.id}.${this.list.click}, .${this.id} .${this.list.click}`)?.closest(`.${this.id}`)||void 0}findItemByPoints(e){let t=s(e);for(let e of t)if(e instanceof HTMLElement&&e.classList.contains(this.id)&&!e.classList.contains(this.list.active))return e}findItems(){return this.element.value?.querySelectorAll(`.${this.id}`)}findSelection(){return this.element.value?.querySelectorAll(`.${this.id}.${this.list.active}, .${this.id}.${this.list.selected}`)}static getClassesList(e){let t=`${e}-draggableWrapper`;return{blockSelection:`${t}__blockSelection`,squareShow:`${t}__square--show`,active:`${t}__item--active`,return:`${t}__item--return`,selected:`${t}__item--selected`,selection:`${t}__item--selection`,selectionMore:`${t}__item--selection-more`,click:`${t}__click`,drop:`${t}__drop`,dropActive:`${t}__drop--active`,position:`${t}__position`}}},p=class{naming;classes;clientX=-1;clientY=-1;x=-1;y=-1;drop=!1;property;constructor(e,t){this.naming=e,this.classes=t,this.property={x:this.naming.getStyle(`client`,`x`),y:this.naming.getStyle(`client`,`y`)}}hasDrop(){return this.drop}set(e,t){return this.x=e,this.y=t,this}setClient(e,t){return this.clientX=e,this.clientY=t,this}setDrop(e){return this.drop=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}update(e,t){let n=this.classes().getElement();n&&(n.style.setProperty(this.property.x,`${e-this.x}px`),n.style.setProperty(this.property.y,`${t-this.y}px`))}reset(){this.clientX=-1,this.clientY=-1,this.x=-1,this.y=-1,this.drop=!1,this.updateStyle()}move(e){return this.setClient(e.x,e.y).updateStyle(),this}prepare(e,t){let n=e.getBoundingClientRect();return this.set(t.x-n.left,t.y-n.top).setDrop(!1).move(t),this}updateStyle(){let e=this.classes(),t=e.getElement(),n=e.getRect();t&&n&&(this.x>=0||this.y>=0?(t.style.setProperty(this.property.x,`${this.clientX-n.left}px`),t.style.setProperty(this.property.y,`${this.clientY-n.top}px`)):(t.style.removeProperty(this.property.x),t.style.removeProperty(this.property.y)))}},m=640,h=class extends ae{props;constructor(e){super(),this.props=e}onUnmounted=()=>{this.stop()};get delay(){return ue(this.props.delay,m)}is(){return this.hasTimeout()}start(e){this.startTimeout(e,this.delay)}stop(){return this.hasTimeout()?(this.stopTimeout(),!0):!1}},g=240,_=class extends ae{client;item;square;emits;pendingCallback;constructor(e,t,n,r){super(),this.client=e,this.item=t,this.square=n,this.emits=r}flush(){let e=this.pendingCallback;e&&(this.stopTimeout(),e())}on(){let e=this.item(),t=e.getActive().get(),n=e.getGo().get();if(t&&n){let r=t.dataset?.value,i=n.dataset?.value,a=this.client().hasDrop(),o={active:t,selection:e.getSelection().get(),to:n,value:[r,i],valueActive:r,valueSelection:e.getValues(),valueTo:i,before:this.square().isBefore()},s=()=>{this.pendingCallback=void 0,a?this.emits?.(`drop`,o):this.emits?.(`position`,o)};this.pendingCallback=s,this.startTimeout(s,g)}}onUnmounted=()=>{this.stop()};stop(){this.pendingCallback=void 0,this.stopTimeout()}stopAll(){return this.pendingCallback=void 0,super.stopAll()}},v=4,y=350,b=new Set([`mouseup`,`contextmenu`,`blur`,`touchend`,`touchcancel`]),x=class extends se{props;classes;client;delay;item;position;selection;square;isListeners=!1;hasActiveDrag=!1;hasDragged=!1;startClient;pendingClickItem;returnFallbackTimer;returnCheckFrame;pendingClient;constructor(e,t,n,r,i,a,o,s){super(),this.props=e,this.classes=t,this.client=n,this.delay=r,this.item=i,this.position=a,this.selection=o,this.square=s}get binds(){return{onPointerdownCapture:this.resetPendingClick,onClickCapture:this.onClickCapture,onMousedown:this.onMousedown,onTouchstart:this.onMousedown,onTransitionend:this.onTransitionend}}isEnd(e){return b.has(e.type)}isNoButtons(e){return e instanceof MouseEvent&&e.buttons===0}onMousedown=e=>{if(this.resetPendingClick(),this.props.disabled||e instanceof MouseEvent&&e.button!==0)return;let t=this.classes().findClick(e.target);if(!t)return;e.stopPropagation(),e.cancelable&&e.preventDefault(),r()&&window.getSelection()?.removeAllRanges(),this.cancelMoveFrame(),this.clearReturnFallback(),this.position().finalize?.();let n=u(e);this.hasDragged=!1,this.startClient=n,this.hasActiveDrag=!0,this.item().getFocus().set(t),this.delay().start(()=>{this.client().prepare(t,n),this.item().getActive().prepare(t,n),this.square().prepare(t),this.selection().prepare()}),this.addListeners()};onTransitionend=e=>{(e.propertyName===`transform`||e.propertyName===`left`)&&(this.clearReturnFallback(),this.position().reset(),this.item().getActive().is()||(this.hasActiveDrag=!1))};onUnmounted=()=>{if(this.cancelMoveFrame(),this.resetPendingClick(),this.clearReturnFallback(),this.hasDragged=!1,this.startClient=void 0,this.isListeners||this.hasActiveDrag){this.delay()?.stop(),this.selection()?.stop();let e=this.position();if(e)e.abort();else{let e=this.item()?.getActive()?.get();if(e){let t=this.classes().getList();e.classList.remove(t.active,t.selection,t.selectionMore,t.return)}this.square()?.reset(),this.item()?.reset(),this.client()?.reset()}this.removeListeners(),this.hasActiveDrag=!1}};addListeners(){this.isListeners=!0,r()&&(window.addEventListener(`mousemove`,this.handleMove),window.addEventListener(`mouseup`,this.handleMove),window.addEventListener(`contextmenu`,this.handleMove),window.addEventListener(`blur`,this.handleMove),window.addEventListener(`touchmove`,this.handleMove,{passive:!1}),window.addEventListener(`touchend`,this.handleMove,{passive:!1}),window.addEventListener(`touchcancel`,this.handleMove,{passive:!1}))}removeListeners(){this.isListeners=!1,r()&&(window.removeEventListener(`mousemove`,this.handleMove),window.removeEventListener(`mouseup`,this.handleMove),window.removeEventListener(`contextmenu`,this.handleMove),window.removeEventListener(`blur`,this.handleMove),window.removeEventListener(`touchmove`,this.handleMove),window.removeEventListener(`touchend`,this.handleMove),window.removeEventListener(`touchcancel`,this.handleMove))}cancelMoveFrame(){this.stopAnimationFrame(),this.pendingClient=void 0}resetPendingClick=()=>{this.pendingClickItem=void 0};clearReturnFallback(){this.returnCheckFrame!==void 0&&(typeof cancelAnimationFrame==`function`&&cancelAnimationFrame(this.returnCheckFrame),this.returnCheckFrame=void 0),this.returnFallbackTimer!==void 0&&(clearTimeout(this.returnFallbackTimer),this.returnFallbackTimer=void 0)}flushMove=()=>{let e=this.pendingClient;this.pendingClient=void 0,e&&this.item().getActive().is()&&(this.client().move(e),this.position().update(e))};flushPendingMove(){this.animationFrameStops?.length&&(this.stopAnimationFrame(),this.flushMove())}handleMove=e=>{if(this.isEnd(e)||this.isNoButtons(e))this.stop(e.type===`mouseup`||e.type===`touchend`);else if(this.item().getActive().is()){e.stopPropagation();let t=u(e);!this.hasDragged&&(this.item().getGo?.().is()||this.startClient!==void 0&&Math.hypot(t.x-this.startClient.x,t.y-this.startClient.y)>=v)&&(this.hasDragged=!0),this.scheduleMove(t)}else{let t=this.classes().findClick(e.target);t&&t===this.item().getFocus().get()||this.stop()}};onClickCapture=e=>{let t=this.pendingClickItem,n=e.target;t&&e.detail>0&&n instanceof Node&&(t.contains(n)||n.contains(t))&&(this.resetPendingClick(),e.stopPropagation(),e.preventDefault())};scheduleMove(e){this.pendingClient=e,this.animationFrameStops?.length||(typeof requestAnimationFrame==`function`?this.startAnimationFrame(this.flushMove,!0):this.flushMove())}scheduleReturnFallback(){this.clearReturnFallback();let e=()=>{this.clearReturnFallback(),this.item().getActive().is()&&(this.position().reset(),this.item().getActive().is()||(this.hasActiveDrag=!1))};typeof requestAnimationFrame==`function`&&(this.returnCheckFrame=requestAnimationFrame(()=>{this.returnCheckFrame=void 0;let t=this.item().getActive().get?.();t&&!this.classes().isReturn?.(t)&&e()})),this.returnFallbackTimer=setTimeout(e,y)}stop(e=!1){this.flushPendingMove();let t=this.hasDragged||!!this.item().getGo?.().is();this.hasDragged=!1,this.startClient=void 0,this.delay().stop()?this.hasActiveDrag=!1:(e&&t&&(this.pendingClickItem=this.item().getFocus().get()),this.position().stop(),this.selection().stop(),this.item().getActive().is()?this.scheduleReturnFallback():this.hasActiveDrag=!1),this.removeListeners()}},S=class{active;focus;go;selection;constructor(e,t,n,r){this.active=e,this.focus=t,this.go=n,this.selection=r}get(){let e=this.selection()?.get();if(e)return e;let t=this.active()?.get();return t?[t]:[]}getActive(){return this.active()}getFocus(){return this.focus()}getGo(){return this.go()}getSelection(){return this.selection()}getValues(){return a(this.get(),e=>e?.dataset?.value)}reset(){return this.focus()?.reset(),this.active()?.reset(),this.selection()?.reset(),this.go()?.reset(),this}toNewPosition(e,t,n,r){if(e.length===0||!n||n.length===0)return[...e];let i=new Set(n),a=[],o=[];for(let t of e)t.value!==void 0&&i.has(String(t.value))?a.push(t):o.push(t);if(a.length===0)return o;if(t!==void 0){let e=o.findIndex(e=>e.value!==void 0&&String(e.value)===t);e===-1?o.unshift(...a):o.splice(e+ +!r,0,...a)}else o.unshift(...a);return o}},C=class{naming;classes;property;constructor(e,t){this.naming=e,this.classes=t,this.property={width:this.naming.getStyle(`item`,`width`),height:this.naming.getStyle(`item`,`height`),rotate:this.naming.getStyle(`item`,`rotate`),shiftX:this.naming.getStyle(`item`,`shift`,`x`),shiftY:this.naming.getStyle(`item`,`shift`,`y`)}}item=n();is(){return!!this.item.value}get(){return this.item.value}set(e){return this.item.value=e,this}reset(){return this.resetItemStyles().set(void 0)}resetItemStyles(){let e=this.get(),t=this.classes().getElement();return t&&(t.style.removeProperty(this.property.shiftX),t.style.removeProperty(this.property.shiftY)),e&&(e.style.removeProperty(this.property.width),e.style.removeProperty(this.property.height),e.style.removeProperty(this.property.rotate),e.style.removeProperty(this.property.shiftX),e.style.removeProperty(this.property.shiftY)),this}prepare(e,t){this.reset();let n=e.getBoundingClientRect(),r=t.x-n.left,i=t.y-n.top,a=this.classes(),o=a.getElement()??e;return e.style.setProperty(this.property.width,`${n.width}px`),e.style.setProperty(this.property.height,`${n.height}px`),o.style.setProperty(this.property.shiftX,`${r}px`),o.style.setProperty(this.property.shiftY,`${i}px`),e.classList.add(a.getList().active),this.set(e)}},w=class{item;get(){return this.item}set(e){return this.item=e,this}reset(){return this.item=void 0,this}},T=class{item=n();is(){return!!this.item.value}isByItem(e){return e!==this.get()}get(){return this.item.value}set(e){return this.item.value=e,this}reset(){return this.set(void 0)}},E=class{item=n();get(){return this.item.value}set(e){return this.item.value=e,this}reset(){return this.set(void 0)}},D=class{classes;client;emit;item;square;isReturning=!1;constructor(e,t,n,r,i){this.classes=e,this.client=t,this.emit=n,this.item=r,this.square=i}update(e){let t=this.classes(),n=t.findItemByPoints(e);if(n){this.updateDropTarget(n),this.updatePositionTarget(n);return}let r=s(e),i=t.getElement();this.resetDrop(),i&&r.indexOf(i)===-1&&this.resetPosition()}reset(e=!1){let t=this.item(),n=t.getActive().get(),r=this.classes();if(n&&(r.isReturn(n)||this.isReturning||e)){this.isReturning=!1,t.getGo().is()&&(this.emit().on(),!e&&!this.client().hasDrop()&&this.insert()),this.square().prepare();let n=r.getList();for(let e of t.get())e.classList.remove(n.active,n.selection,n.selectionMore,n.return);t.reset(),this.client().reset()}}abort(){this.isReturning=!1;let e=this.item(),t=this.classes();this.resetDrop(),this.square()?.reset();let n=t.getList();for(let t of e?.get()??[])t.classList.remove(n.active,n.selection,n.selectionMore,n.return);e?.reset(),this.client()?.reset()}finalize(){(this.isReturning||this.item().getActive().is())&&this.reset(),this.emit().flush?.()}stop(){let e=this.item();e.getActive().is()&&(e.getGo().is()&&this.client().hasDrop()?(this.emit().on(),this.resetDrop(),this.reset(!0)):this.returnActive())}updateDropTarget(e){let t=this.item();if(!t.getGo().isByItem(e))return;this.resetDrop();let n=this.classes();n.isDrop(e)&&(e.classList.add(n.getList().dropActive),this.square().prepare(),t.getGo().set(e),this.client().setDrop(!0))}updatePositionTarget(e){this.classes().isPosition(e)?(this.square().prepare(e),this.item().getGo().set(e)):this.resetPosition()}resetDrop(){let e=this.item(),t=e?.getGo()?.get(),n=this.classes();t&&n.isDrop(t)&&(t.classList.remove(n.getList().dropActive),e.getGo().reset(),this.client()?.setDrop(!1))}resetPosition(){let e=this.item(),t=e.getActive().get();this.square().prepare(t,!0),this.client().hasDrop()||e.getGo().reset()}insert(){let e=this.square().getElement(),t=e?.parentElement;if(e&&t)for(let n of this.item().get())t.insertBefore(n,e)}returnActive(){let e=this.classes(),t=e.getElement(),n=this.item().getActive().get(),r=this.square().getElement();if(t&&n&&r){let i=t.getBoundingClientRect(),a=r.getBoundingClientRect();this.client().set(0,0).update(a.left-i.left,a.top-i.top),this.isReturning=!0,n.classList.add(e.getList().return)}}},k=O=4,lt=class{naming;classes;item;property;constructor(e,t,n){this.naming=e,this.classes=t,this.item=n,this.property={width:this.naming.getStyle(`item`,`width`),height:this.naming.getStyle(`item`,`height`),rotate:this.naming.getStyle(`item`,`rotate`)}}prepare(){let e=this.item(),t=this.classes(),n=e.getActive().get(),r=t.findSelection();if(!r||!n||!t.isSelected(n))return;let i=1;e.getSelection().set([...r]),r.forEach(e=>{if(e!==n){let n=e.getBoundingClientRect(),r=16-i*O;this.updateItemStyles(e,n,r),i<k?i++:e.classList.add(t.getList().selectionMore)}})}stop(){let e=this.item(),t=e?.getActive()?.get(),n=e?.getSelection()?.get(),r=this.classes();if(n){let e=r.getList();n.forEach(n=>{n!==t&&(n.style.removeProperty(this.property.width),n.style.removeProperty(this.property.height),n.style.removeProperty(this.property.rotate),n.classList.remove(e.active,e.selection,e.selectionMore))})}}updateItemStyles(e,t,n){e.style.setProperty(this.property.width,`${t.width}px`),e.style.setProperty(this.property.height,`${t.height}px`),e.style.setProperty(this.property.rotate,`-${n}deg`);let r=this.classes();e.classList.add(r.getList().active,r.getList().selection)}},A=class{props;naming;classes;cached={};cachedClasses=[];property;constructor(e,t,n){this.props=e,this.naming=t,this.classes=n,this.property={width:this.naming.getStyle(`square`,`width`),height:this.naming.getStyle(`square`,`height`),marginTop:this.naming.getStyle(`square`,`margin`,`top`),marginRight:this.naming.getStyle(`square`,`margin`,`right`),marginBottom:this.naming.getStyle(`square`,`margin`,`bottom`),marginLeft:this.naming.getStyle(`square`,`margin`,`left`)}}squareElement=n();before=c();isBefore(){return this.before.value??!1}isShow(){return!!this.squareElement.value?.classList.contains(this.classes().getList().squareShow)}getElement(){return this.squareElement.value}reset(){this.classes().setBlockSelection(!1);let e=this.squareElement.value;if(e){e.classList.remove(this.classes().getList().squareShow),this.resetClasses(),this.resetStyles();let t=this.classes().getElement();t&&t.insertBefore(e,null)}}prepare(e,t=!1){let n=this.squareElement.value;if(!n)return;if(!e){this.reset();return}let r=t?this.cached:getComputedStyle(e);if(this.isShow()||this.updateCached(r),this.before.value=this.getBefore(e),this.updateClasses(e),this.updateStyles(r),e.parentElement){let t=this.before.value?e:e.nextSibling;e.parentElement.insertBefore(n,t)}n.classList.add(this.classes().getList().squareShow),this.classes().setBlockSelection(!0)}getBefore(e){let t=this.classes().findItems();if(t)for(let n of t){if(n===e)return!0;if(n===this.squareElement.value)break}return!1}getItemClasses(e){let t=this.props.classesSquare;if(t){if(ee(t)&&t.length>0)return t;if(re(t))return t.trim().split(/\s+/)}return[...e.classList]}updateCached(e){this.cached={width:e.width,height:e.height,marginTop:e.marginTop,marginRight:e.marginRight,marginBottom:e.marginBottom,marginLeft:e.marginLeft}}updateClasses(e){let t=this.squareElement.value;this.resetClasses(),t&&(this.cachedClasses=this.filterItemClasses(this.getItemClasses(e)),this.cachedClasses.length>0&&t.classList.add(...this.cachedClasses))}updateStyles(e){let t=this.squareElement.value;t&&(t.style.setProperty(this.property.width,e.width||`unset`),t.style.setProperty(this.property.height,e.height||`unset`),t.style.setProperty(this.property.marginTop,e.marginTop||`unset`),t.style.setProperty(this.property.marginRight,e.marginRight||`unset`),t.style.setProperty(this.property.marginBottom,e.marginBottom||`unset`),t.style.setProperty(this.property.marginLeft,e.marginLeft||`unset`))}resetClasses(){let e=this.squareElement.value;e&&this.cachedClasses.length>0&&(e.classList.remove(...this.cachedClasses),this.cachedClasses=[])}resetStyles(){let e=this.squareElement.value;e&&(e.style.removeProperty(this.property.width),e.style.removeProperty(this.property.height),e.style.removeProperty(this.property.marginTop),e.style.removeProperty(this.property.marginRight),e.style.removeProperty(this.property.marginBottom),e.style.removeProperty(this.property.marginLeft))}filterItemClasses(e){let t=this.classes().getName(),n=this.classes().getId();return e.map(e=>e.trim()).filter(e=>e.length>0&&!e.startsWith(t)&&!e.startsWith(n))}},j=class extends de{constructorItems={classesData:{item:f,parameters:()=>[this.element,this.naming]},client:{item:p,parameters:()=>[this.naming,()=>this.i(`classesData`)]},delay:{item:h,parameters:()=>[this.props]},emit:{item:_,parameters:()=>[()=>this.i(`client`),()=>this.i(`item`),()=>this.i(`square`),this.emits]},events:{item:x,parameters:()=>[this.props,()=>this.i(`classesData`),()=>this.i(`client`),()=>this.i(`delay`),()=>this.i(`item`),()=>this.i(`position`),()=>this.i(`selection`),()=>this.i(`square`)]},item:{item:S,parameters:()=>[()=>this.i(`itemActive`),()=>this.i(`itemFocus`),()=>this.i(`itemGo`),()=>this.i(`itemSelection`)]},itemActive:{item:C,parameters:()=>[this.naming,()=>this.i(`classesData`)]},itemFocus:{item:w},itemGo:{item:T},itemSelection:{item:E},position:{item:D,parameters:()=>[()=>this.i(`classesData`),()=>this.i(`client`),()=>this.i(`emit`),()=>this.i(`item`),()=>this.i(`square`)]},selection:{item:lt,parameters:()=>[this.naming,()=>this.i(`classesData`),()=>this.i(`item`)]},square:{item:A,parameters:()=>[this.props,this.naming,()=>this.i(`classesData`)]}};get binds(){return this.i(`events`).binds}get classes(){return{[this.naming.getStatusClass(`disabled`)]:this.props.disabled===!0}}get tag(){return this.props.tag??`div`}toNewPosition=(e,t)=>{let{valueTo:n,valueSelection:r,before:i}=t;return this.i(`item`).toNewPosition(e,n,r,i)}},M={tag:`div`},N=class extends oe{item;constructor(e,t,n,r=j){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderSquare=()=>l(`div`,{ref:this.item.i(`square`).squareElement,class:[this.classes?.value.square,this.item.i(`classesData`).getId()]});initExpose(){return{toNewPosition:(e,t)=>this.item.toNewPosition(e,t)}}initClasses(){return{main:this.item.classes,item:this.naming.getSubClass(`item`),square:this.naming.getSubClass(`square`)}}initStyles(){return{}}initRender(){return l(this.item.tag,i(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),[this.slots?.default?.(this.item.i(`classesData`).getControl(this.classes?.value.item)),this.renderSquare()])}}})))()}var F;function I(){return(I=e((()=>{P(),F={...M}})))()}var L;function R(){return(R=e((()=>{d(),P(),I(),L=ce({name:`D1DraggableWrapper`,inheritAttrs:!1,__name:`D1DraggableWrapper`,props:te({classesSquare:{},delay:{},disabled:{type:Boolean},tag:{}},F),emits:[`drop`,`position`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=ie(()=>({main:{"d1-draggableWrapper":!0}})),o=ie(()=>({})),s=new N(`d1.draggableWrapper`,i,{emits:r,classes:a,styles:o}),ee=s.render();return t(s.expose()),ee}})})))()}var z;function B(){return(B=e((()=>{R(),z=L})))()}var V,H,U,W;function ut(){return(ut=e((()=>{ct(),I(),V=[{name:`classesSquare`,type:`string | string[]`},{name:`delay`,type:`string | number`},{name:`disabled`,type:`boolean`},{name:`tag`,type:`string`}],H=[{name:`default`,description:`Default slot containing the draggable children / Дефолтный слот, содержащий перетаскиваемые дочерние элементы`,properties:[{name:`props`,type:`(DraggableWrapperControl) | undefined`}]}],U=[{name:`drop`,description:`Event triggered when dragging completes on a target drop element / Событие, вызываемое при завершении перетаскивания на целевой элемент сброса`,properties:[{name:`parameters`,type:`DraggableWrapperEventParameters`}]},{name:`position`,description:`Event triggered when dragging completes on a sorting position / Событие, вызываемое при завершении перетаскивания на позицию сортировки`,properties:[{name:`parameters`,type:`DraggableWrapperEventParameters`}]}],W={component:`DraggableWrapper`,props:V,slots:H,events:U,defaults:F,wikiDesign:at}})))()}var G;function K(){return(K=e((()=>{it(),ot(),ut(),G=new rt(W.component,W.props,W.defaults,W.wikiDesign,st,nt)})))()}var dt=t({DraggableWrapper:()=>X,DraggableWrapperHandle:()=>Z,DraggableWrapperTestPropsAndExpose:()=>Q,__namedExportsOrder:()=>rn,default:()=>nn}),q,en,tn,J,Y,nn,X,Z,Q,rn;function $(){return($=e((()=>{le(),B(),K(),d(),et(),{expect:q,within:en,userEvent:tn,waitFor:J,fireEvent:Y}=__STORYBOOK_MODULE_TEST__,nn={title:`Ui/DraggableWrapper`,component:z,parameters:{design:`d1`,docs:{description:{component:G.getDescription()}}},argTypes:G.getWiki(),args:G.getValues()},X={render:e=>({components:{D1DraggableWrapper:z},setup:()=>({args:e}),template:`
      <D1DraggableWrapper v-bind="args">
      <template #default="{ className, classClick, classDrop, classPosition }">
        <div class="wiki-storybook-group">
          <div
            :class="['wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--lg wiki-storybook-item--center', className, classDrop]"
            data-value="drop-target-1"
          >
            Drop Zone 1
          </div>
          <div
            :class="['wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--lg wiki-storybook-item--center', className, classDrop]"
            data-value="drop-target-2"
          >
            Drop Zone 2
          </div>

          <div
            v-for="item in 12"
            :key="item"
            :class="['wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center wiki-storybook-dummy--color--blue', className, classClick, classPosition]"
            :data-value="'item-' + item"
          >
            <span>Item {{ item }}</span>
          </div>
        </div>
      </template>
    </D1DraggableWrapper>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-draggableWrapper`);await q(t).toBeInTheDocument(),await q(t?.querySelectorAll(`[data-value^="item-"]`).length).toBe(12),await q(t?.querySelectorAll(`[data-value^="drop-target-"]`).length).toBe(2)}},Z={name:`Дочерняя ручка перетаскивания (classClick)`,render:()=>({components:{D1DraggableWrapper:z},template:`
        
        <D1DraggableWrapper :delay="0">
          <template #default="{ className, classClick, classPosition }">
            <div class="wiki-storybook-group">
              <div
                v-for="item in 4"
                :key="item"
                :class="['wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center', className, classPosition]"
                :data-value="'handle-' + item"
              >
                <span :class="classClick">☰</span>
                <span>Task {{ item }}</span>
              </div>
            </div>
          </template>
        </D1DraggableWrapper>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-draggableWrapper`);await q(t).toBeInTheDocument(),await q(t?.querySelectorAll(`[data-value^="handle-"]`).length).toBe(4),await q(t?.querySelectorAll(`.d1-draggableWrapper__click`).length).toBe(4)}},Q={name:`Тест: Тег, delay, classesSquare, классы слота и expose toNewPosition`,render:()=>({components:{D1DraggableWrapper:z},setup(){let e=c(null),t=c(``);return{wrapperRef:e,reordered:t,runReorder:()=>{if(!e.value)return;let n=e.value.toNewPosition([{value:`a`,label:`A`},{value:`b`,label:`B`},{value:`c`,label:`C`}],{active:document.createElement(`div`),value:[`a`,`c`],valueActive:`a`,valueSelection:[`a`],valueTo:`c`,before:!1});t.value=n.map(e=>e.label).join(`,`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="runReorder">Reorder</button>
            <span class="wiki-storybook-card" data-testid="reordered-output">{{ reordered }}</span>
          </div>
          <D1DraggableWrapper
            ref="wrapperRef"
            tag="section"
            :delay="0"
            :classes-square="['custom-square-class']"
          >
            <template #default="{ className, classClick, classDrop, classPosition, classSelected }">
              <div
                class="wiki-storybook-group"
                :data-classes="[className, classClick, classDrop, classPosition, classSelected].join('|')"
              >
                <div :class="[className, classClick, classPosition, classSelected]" data-value="a">A</div>
                <div :class="[className, classClick, classPosition]" data-value="b">B</div>
                <div :class="[className, classClick, classPosition]" data-value="c">C</div>
              </div>
            </template>
          </D1DraggableWrapper>
          <D1DraggableWrapper disabled data-testid="disabled-wrapper"/>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=en(e),r=e.querySelector(`section.d1-draggableWrapper`);await q(r).toBeInTheDocument(),await q(e.querySelector(`[data-testid="disabled-wrapper"]`)).toHaveClass(`d1-draggableWrapper--disabled`);let i=r?.querySelector(`.d1-draggableWrapper__square`);await q(i).toBeInTheDocument();let a=r?.querySelector(`[data-value="a"]`);await q(a).toBeInTheDocument(),await q(a).toHaveClass(`d1-draggableWrapper__item--selected`),await t(`Activate drag with delay=0 and verify classesSquare`,async()=>{await Y.mouseDown(a,{button:0,clientX:20,clientY:20}),await J(async()=>{await q(i).toHaveClass(`custom-square-class`)}),await Y.mouseUp(window)}),await t(`Invoke exposed toNewPosition helper`,async()=>{await tn.click(n.getByRole(`button`,{name:`Reorder`})),await q(n.getByTestId(`reordered-output`)).toHaveTextContent(`B,C,A`)})}},rn=[`DraggableWrapper`,`DraggableWrapperHandle`,`DraggableWrapperTestPropsAndExpose`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1DraggableWrapper },
    setup: () => ({ args }),
    template: \`
      <D1DraggableWrapper v-bind="args">
      <template #default="{ className, classClick, classDrop, classPosition }">
        <div class="wiki-storybook-group">
          <div
            :class="['wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--lg wiki-storybook-item--center', className, classDrop]"
            data-value="drop-target-1"
          >
            Drop Zone 1
          </div>
          <div
            :class="['wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--lg wiki-storybook-item--center', className, classDrop]"
            data-value="drop-target-2"
          >
            Drop Zone 2
          </div>

          <div
            v-for="item in 12"
            :key="item"
            :class="['wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center wiki-storybook-dummy--color--blue', className, classClick, classPosition]"
            :data-value="'item-' + item"
          >
            <span>Item {{ item }}</span>
          </div>
        </div>
      </template>
    </D1DraggableWrapper>
    \`
  }),
  play: async ({ canvasElement }) => {
    const wrapper = canvasElement.querySelector('.d1-draggableWrapper')
    await expect(wrapper).toBeInTheDocument()
    await expect(wrapper?.querySelectorAll('[data-value^="item-"]').length).toBe(12)
    await expect(wrapper?.querySelectorAll('[data-value^="drop-target-"]').length).toBe(2)
  }
  // :story-main [!] System label / Системная метка
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Дочерняя ручка перетаскивания (classClick)',
  render: () => ({
    components: { D1DraggableWrapper },
    template: \`
        
        <D1DraggableWrapper :delay="0">
          <template #default="{ className, classClick, classPosition }">
            <div class="wiki-storybook-group">
              <div
                v-for="item in 4"
                :key="item"
                :class="['wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center', className, classPosition]"
                :data-value="'handle-' + item"
              >
                <span :class="classClick">☰</span>
                <span>Task {{ item }}</span>
              </div>
            </div>
          </template>
        </D1DraggableWrapper>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const wrapper = canvasElement.querySelector('.d1-draggableWrapper')
    await expect(wrapper).toBeInTheDocument()
    await expect(wrapper?.querySelectorAll('[data-value^="handle-"]').length).toBe(4)
    await expect(wrapper?.querySelectorAll('.d1-draggableWrapper__click').length).toBe(4)
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Тег, delay, classesSquare, классы слота и expose toNewPosition',
  render: () => ({
    components: { D1DraggableWrapper },
    setup() {
      const wrapperRef = ref<DraggableWrapperExpose | null>(null)
      const reordered = ref<string>('')
      const runReorder = () => {
        if (!wrapperRef.value) return
        const result = wrapperRef.value.toNewPosition(
          [
            { value: 'a', label: 'A' },
            { value: 'b', label: 'B' },
            { value: 'c', label: 'C' }
          ],
          {
            active: document.createElement('div'),
            value: ['a', 'c'],
            valueActive: 'a',
            valueSelection: ['a'],
            valueTo: 'c',
            before: false
          }
        )
        reordered.value = result.map(entry => entry.label).join(',')
      }
      return { wrapperRef, reordered, runReorder }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="runReorder">Reorder</button>
            <span class="wiki-storybook-card" data-testid="reordered-output">{{ reordered }}</span>
          </div>
          <D1DraggableWrapper
            ref="wrapperRef"
            tag="section"
            :delay="0"
            :classes-square="['custom-square-class']"
          >
            <template #default="{ className, classClick, classDrop, classPosition, classSelected }">
              <div
                class="wiki-storybook-group"
                :data-classes="[className, classClick, classDrop, classPosition, classSelected].join('|')"
              >
                <div :class="[className, classClick, classPosition, classSelected]" data-value="a">A</div>
                <div :class="[className, classClick, classPosition]" data-value="b">B</div>
                <div :class="[className, classClick, classPosition]" data-value="c">C</div>
              </div>
            </template>
          </D1DraggableWrapper>
          <D1DraggableWrapper disabled data-testid="disabled-wrapper"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const wrapper = canvasElement.querySelector('section.d1-draggableWrapper')
    await expect(wrapper).toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-testid="disabled-wrapper"]')).toHaveClass('d1-draggableWrapper--disabled')
    const square = wrapper?.querySelector('.d1-draggableWrapper__square')
    await expect(square).toBeInTheDocument()
    const firstItem = wrapper?.querySelector('[data-value="a"]')
    await expect(firstItem).toBeInTheDocument()
    await expect(firstItem).toHaveClass('d1-draggableWrapper__item--selected')

    await step('Activate drag with delay=0 and verify classesSquare', async () => {
      await fireEvent.mouseDown(firstItem as HTMLElement, { button: 0, clientX: 20, clientY: 20 })
      await waitFor(async () => {
        await expect(square).toHaveClass('custom-square-class')
      })
      await fireEvent.mouseUp(window)
    })

    await step('Invoke exposed toNewPosition helper', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Reorder' }))
      await expect(canvas.getByTestId('reordered-output')).toHaveTextContent('B,C,A')
    })
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{G as a,$ as i,X as n,K as o,Z as r,dt as t};