import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as n,Dn as r,En as i,Rn as a,Tn as o,Xt as s,bn as c,f as ee,gn as l,jn as te,m as u,mn as d,s as ne,u as f,vn as re,vr as ie,y as p,yr as ae}from"./iframe-DVSrIVEG.js";import{t as oe}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as se,f as ce,n as le,o as ue,s as de,t as et}from"./wiki-DjMatuzr.js";var m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{ee(),d(),m=1024,h=class extends u{props;elementManager;items;isAnimating=!1;isTransitioning=!1;updateCount=0;constructor(e,t,n){super(),this.props=e,this.elementManager=t,this.items=n}isActive(){return this.isAnimating}isEnable(){return!this.props.disabled&&this.elementManager().isEnable()}isUpdate(){return this.updateCount>0}update=async e=>{if(this.isEnable()){this.isAnimating&&this.stop(),this.isAnimating=!0,this.updateCount++,this.items().init();try{await e()}catch(e){throw this.updateCount=Math.max(0,this.updateCount-1),this.updateCount===0&&!this.isAnimationScheduled()&&(this.isAnimating=!1,this.props.auto||this.items().clear()),e}this.updateCount=Math.max(0,this.updateCount-1),this.isEnable()?this.go():this.updateCount===0&&(this.isAnimationScheduled()?this.stop():this.isAnimating=!1,this.props.auto||this.items().clear())}else await e()};reset=()=>{n()?this.isTransitioning||(this.isTransitioning=!0,this.startAnimationFrame(()=>{this.stop(),this.props.auto&&this.isEnable()?this.items().init():this.items().clear()})):(this.stop(),this.props.auto||this.items().clear())};go=()=>{this.stop(),!n()||!this.isEnable()?this.props.auto||this.items().clear():(this.isAnimating=!0,this.startAnimationFrame(()=>{this.isEnable()&&this.items().update()?(this.elementManager().addClassFreeze(),this.startAnimationFrame(()=>{this.isEnable()?(this.elementManager().addClassGo(),this.startTimeout(()=>this.reset(),m)):(this.stop(),this.props.auto||this.items().clear())})):(this.isAnimating=!1,this.props.auto&&this.isEnable()?this.items().init():this.items().clear())}))};onTransition=e=>{this.items().resetItem(e)&&this.reset()};onUnmounted=()=>{this.stop(),this.items().clear()};stop=()=>{this.stopAnimationFrame(),this.stopTimeout(),this.isAnimating=!1,this.isTransitioning=!1,this.elementManager().resetStatus(),this.items().reset()};isAnimationScheduled(){return!!this.animationFrameStops?.length||this.hasTimeout()}},g=.5,_=class{element;naming;classEnter;classFreeze;classGo;classItem;lastSize;styleProperties;constructor(e,t){this.element=e,this.naming=t}isEnable(){return!!this.element.value}hasSizeChanged(){let e=this.element.value;if(!e)return!1;let t=e.getBoundingClientRect(),n=this.lastSize;return this.lastSize={width:t.width,height:t.height},!n||n.width===0&&n.height===0||Math.abs(t.width-n.width)>=g||Math.abs(t.height-n.height)>=g}getClassEnter(){return this.classEnter||=this.naming.getStatusClass(`enter`),this.classEnter}getClassItem(){return this.classItem||=this.naming.getSubClass(`item`),this.classItem}getClassName(){return this.naming.getName()}getElement(){return this.element.value??void 0}getOrigin(){let e=this.element.value;if(e){let t=e.getBoundingClientRect();return this.lastSize={width:t.width,height:t.height},{top:t.top-e.scrollTop,left:t.left-e.scrollLeft}}}getStyleProperties(){return this.styleProperties||={top:this.naming.getStyle(`top`),left:this.naming.getStyle(`left`),width:this.naming.getStyle(`width`),widthTo:this.naming.getStyle(`width`,`to`),height:this.naming.getStyle(`height`),heightTo:this.naming.getStyle(`height`,`to`)},this.styleProperties}addClassFreeze(){let e=this.element.value;e&&e.classList.add(this.getClassFreeze())}addClassGo(){let e=this.element.value;e&&e.classList.add(this.getClassGo())}resetStatus(){let e=this.element.value;e&&e.classList.remove(this.getClassFreeze(),this.getClassGo())}getClassFreeze(){return this.classFreeze||=this.naming.getStatusClass(`freeze`),this.classFreeze}getClassGo(){return this.classGo||=this.naming.getStatusClass(`go`),this.classGo}},v=.5,y=class{element;elementManager;isUpdated=!1;original;constructor(e,t){this.element=e,this.elementManager=t}isActive(){return this.isUpdated}isAttached(e){return!!(e&&this.element.parentElement===e)}isElement(e){return this.element===e}getRectangle(){return this.element.getBoundingClientRect()}getRelativeRectangle(e=this.elementManager().getOrigin()){let t=this.getRectangle();return{top:t.top-(e?.top??0),left:t.left-(e?.left??0),width:t.width,height:t.height}}update(e){if(this.original){let t=e??this.getRelativeRectangle(),n=this.original.top-t.top,r=this.original.left-t.left,i=this.original.width-t.width,a=this.original.height-t.height;if((this.original.width>0||this.original.height>0||t.width>0||t.height>0)&&Math.abs(n)<v&&Math.abs(r)<v&&Math.abs(i)<v&&Math.abs(a)<v)return this.isUpdated&&this.reset(),this;let o=this.elementManager(),s=o.getStyleProperties(),c=this.element.style;c.setProperty(s.top,`${n}px`),c.setProperty(s.left,`${r}px`),c.setProperty(s.width,`${t.width}px`),c.setProperty(s.widthTo,`${this.original.width}px`),c.setProperty(s.height,`${t.height}px`),c.setProperty(s.heightTo,`${this.original.height}px`),this.element.classList.add(o.getClassItem()),this.isUpdated=!0}return this}reset(){if(!this.isUpdated)return this;let e=this.elementManager();return this.isUpdated=!1,this.resetStyle(e.getStyleProperties()),this.element.classList.remove(e.getClassItem()),this}initOriginalSize(e){return this.original=this.getRelativeRectangle(e),this}resetStyle(e){let t=this.element.style;t.removeProperty(e.top),t.removeProperty(e.left),t.removeProperty(e.width),t.removeProperty(e.widthTo),t.removeProperty(e.height),t.removeProperty(e.heightTo)}},b=class{elementManager;enterElements=new Set;items=new Map;constructor(e){this.elementManager=e}update(){let e=this.elementManager(),t=e.getElement();if(!t)return!1;let n=[],r=[];this.items.forEach((e,r)=>{e.isAttached(t)?n.push(e):(e.reset(),this.items.delete(r))});let i=t.children,a=i.length;for(let e=0;e<a;e++){let t=i[e];this.items.has(t)||r.push(t)}let o=!1;if(n.length>0){let t=e.getOrigin(),r=n.map(e=>e.getRelativeRectangle(t));n.forEach((e,t)=>{e.update(r[t]),e.isActive()&&(o=!0)})}if(r.length>0){let t=e.getClassEnter();r.forEach(e=>{e.classList.add(t),this.enterElements.add(e)}),o=!0}return o}reset(){if(this.items.forEach(e=>e.reset()),this.enterElements.size>0){let e=this.elementManager().getClassEnter();this.enterElements.forEach(t=>{t.classList.remove(e)}),this.enterElements.clear()}}resetItem(e){let t=e.propertyName,n=e.target;if(t===`transform`||t===`width`||t===`height`){if(n&&`parentElement`in n){let e=this.find(n.parentElement);if(e?.isActive())return e.reset(),!0}return!1}return t===`opacity`&&n instanceof HTMLElement&&this.enterElements.has(n)?(n.classList.remove(this.elementManager().getClassEnter()),this.enterElements.delete(n),!0):!1}clear(){this.reset(),this.items.clear()}init(){this.clear();let e=this.elementManager(),t=e.getElement();if(t){let n=t.children,r=n.length;if(r>0){let t=e.getOrigin();for(let e=0;e<r;e++){let r=n[e];this.items.set(r,new y(r,this.elementManager).initOriginalSize(t))}}}}initOriginalSize(){if(this.items.size===0)return;let e=this.elementManager(),t=e.getElement();if(!t)return;let n=e.getOrigin();this.items.forEach((e,r)=>{e.isAttached(t)?e.initOriginalSize(n):this.items.delete(r)})}find(e){if(e instanceof HTMLElement)return this.items.get(e)}},x=class e extends f{props;action;elementManager;items;isActive;isResizeInitialized=!1;observer;constructor(e,t,n,r,i){super(),this.props=e,this.action=t,this.elementManager=n,this.items=r,this.isActive=i}static is(e){return!(!e?.auto||e?.disabled)}onMounted=()=>{this.update(),this.stopWatch(),this.registerWatch(te([()=>this.props.auto,()=>this.props.disabled,()=>this.elementManager().getElement()],this.update))};onUnmounted=()=>{this.stopWatch(),this.stop()};update=()=>{e.is(this.props)?this.start():this.stop()};onElementResize=()=>{!this.isResizeInitialized&&(this.isResizeInitialized=!0,!this.elementManager().hasSizeChanged())||this.onResize()};onMutation=()=>{let e=this.action();e.isUpdate()?this.takeRecords():e.isEnable()&&(e.go(),this.takeRecords())};onResize=()=>{this.isActive?.()||this.startAnimationFrame(()=>{this.isActive?.()||this.items().initOriginalSize()})};start(){this.stop();let e=this.elementManager().getElement();e&&typeof MutationObserver<`u`&&(this.items().init(),this.observer=new MutationObserver(this.onMutation),this.observer.observe(e,{childList:!0}),this.startResize(e))}startResize(e){this.isResizeInitialized=!1,this.registerEventItem(`elementResize`,()=>new s(e,`resize`,this.onElementResize),!0),n()&&this.registerEventItem(`windowResize`,()=>new s(window,`resize`,this.onResize,{passive:!0}).setElementControl(e),!0)}stop(){this.stopAnimationFrame(),this.removeEventItem(`elementResize`,`windowResize`),this.isResizeInitialized=!1,this.observer&&=(this.observer.disconnect(),void 0)}takeRecords(){this.observer?.takeRecords()}},S=class extends p{constructorItems={action:{item:h,canCreate:()=>!this.props.disabled&&!!this.element.value,parameters:()=>[this.props,()=>this.i(`elementManager`),()=>this.i(`items`)]},elementManager:{item:_,parameters:()=>[this.element,this.naming]},items:{item:b,parameters:()=>[()=>this.i(`elementManager`)]},observer:{item:x,conditions:()=>x.is(this.props),parameters:()=>[this.props,()=>this.i(`action`),()=>this.i(`elementManager`),()=>this.i(`items`),()=>this.isActive()]}};get binds(){return{onTransitionend:this.onTransition}}isActive(){return this.hasInstance(`action`)&&this.i(`action`).isActive()}update=async e=>{await this.callInstance(`action`,t=>t.update(e),()=>e())};onTransition=e=>{this.hasInstance(`action`)&&this.i(`action`).onTransition(e)};stop=()=>{this.hasInstance(`action`)&&this.i(`action`).stop()}},C=class extends ne{item;constructor(e,t,n,r=S){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initClasses(){return{main:{},item:this.naming.getSubClass(`item`)}}initExpose(){return{stop:this.item.stop,update:this.item.update}}initRender(){return c(`div`,i(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.initSlot(`default`))}initStyles(){return{}}},w={auto:!0}})))()}var E;function D(){return(D=e((()=>{T(),E={...w}})))()}var O;function k(){return(k=e((()=>{d(),T(),D(),O=re({name:`D1MotionFlip`,inheritAttrs:!1,__name:`D1MotionFlip`,props:o({auto:{type:Boolean},disabled:{type:Boolean}},E),setup(e,{expose:t,emit:n}){let r=n,i=e,a=l(()=>({main:{"d1-motionFlip":!0}})),o=l(()=>({})),s=new C(`d1.motionFlip`,i,{emits:r,classes:a,styles:o}),c=s.render();return t(s.expose()),c}})})))()}var A;function j(){return(j=e((()=>{k(),A=O})))()}var M,N,P,F;function I(){return(I=e((()=>{et(),D(),M=[{name:`auto`,type:`boolean`},{name:`disabled`,type:`boolean`}],N=[{name:`default`,description:`Default slot for content elements / Слот по умолчанию для элементов контента`,properties:[{name:`props`,type:`(any) | undefined`}]}],P=[],F={component:`MotionFlip`,props:M,slots:N,events:P,defaults:E,wikiDesign:le}})))()}var L;function R(){return(R=e((()=>{ce(),ue(),I(),L=new se(F.component,F.props,F.defaults,F.wikiDesign,de,oe)})))()}var z=t({MotionFlip:()=>G,MotionFlipAuto:()=>q,MotionFlipBasic:()=>K,MotionFlipExpose:()=>J,MotionFlipTestAutoAndDisabled:()=>X,MotionFlipTestSlots:()=>Y,MotionFlipTestUpdateStopAndSlot:()=>Z,__namedExportsOrder:()=>Q,default:()=>W}),B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ie(),j(),R(),d(),ae(),{expect:B,within:V,userEvent:H,waitFor:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/MotionFlip`,component:A,parameters:{design:`d1`,docs:{description:{component:L.getDescription()}}},argTypes:L.getWiki(),args:L.getValues()},G={render:e=>({components:{D1MotionFlip:A},setup:()=>({args:e}),template:`
      <D1MotionFlip v-bind="args" class="wiki-storybook-group">
      <div
        v-for="item in 5"
        :key="item"
        class="wiki-storybook-item--squared--xs"
        style="cursor: pointer;"
        @click="$event.currentTarget?.parentElement?.appendChild($event.currentTarget)"
      >
        <div class="wiki-storybook-item wiki-storybook-item--padding" style="pointer-events: none;">
          <span class="wiki-storybook-item__label">Item {{ item }}</span>
        </div>
      </div>
    </D1MotionFlip>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-motionFlip`);await B(t).toBeInTheDocument();let n=e.querySelectorAll(`.d1-motionFlip > div`);await B(n.length).toBe(5)}},K={name:`Базовое использование`,render:()=>({components:{D1MotionFlip:A},setup(){let e=a(),t=a([1,2,3,4,5]),n=6;return{motionFlipElement:e,items:t,addItem:async()=>{e.value&&await e.value.update(async()=>{let e=Math.floor(t.value.length/2);t.value.splice(e,0,n++),await r()})},removeItem:async()=>{e.value&&t.value.length>0&&await e.value.update(async()=>{t.value.splice(0,1),await r()})},reorderItems:async()=>{e.value&&await e.value.update(async()=>{t.value=[...t.value].reverse(),await r()})}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="addItem">Add</button>
            <button class="wiki-storybook-button" @click="removeItem">Remove</button>
            <button class="wiki-storybook-button" @click="reorderItems">Reorder</button>
          </div>

          <D1MotionFlip ref="motionFlipElement" :auto="false" class="wiki-storybook-group">
            <div v-for="item in items" :key="item" class="wiki-storybook-item--squared--xs">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">Item {{ item }}</span>
              </div>
            </div>
          </D1MotionFlip>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e),r=e.querySelector(`.d1-motionFlip`);await B(r).toBeInTheDocument(),await B(e.querySelectorAll(`.d1-motionFlip > div`).length).toBe(5),await t(`Add item using update()`,async()=>{let t=n.getByRole(`button`,{name:`Add`});await H.click(t),await U(()=>{B(e.querySelectorAll(`.d1-motionFlip > div`).length).toBe(6)})}),await t(`Remove item using update()`,async()=>{let t=n.getByRole(`button`,{name:`Remove`});await H.click(t),await U(()=>{B(e.querySelectorAll(`.d1-motionFlip > div`).length).toBe(5)})}),await t(`Reorder items using update()`,async()=>{let t=n.getByRole(`button`,{name:`Reorder`}),r=e.querySelector(`.d1-motionFlip > div .wiki-storybook-item__label`)?.textContent?.trim();await H.click(t),await U(()=>{let t=e.querySelector(`.d1-motionFlip > div .wiki-storybook-item__label`)?.textContent?.trim();B(t).not.toBe(r)})})}},q={name:`Режим автоматического отслеживания`,render:()=>({components:{D1MotionFlip:A},setup(){let e=a([1,2,3,4]),t=5;return{items:e,addItem:()=>{e.value.unshift(t++)},reverseItems:()=>{e.value=[...e.value].reverse()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="addItem">Prepend Item</button>
            <button class="wiki-storybook-button" @click="reverseItems">Reverse Order</button>
          </div>

          <D1MotionFlip class="wiki-storybook-group">
            <div v-for="item in items" :key="item" class="wiki-storybook-item--squared--xs">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">Auto {{ item }}</span>
              </div>
            </div>
          </D1MotionFlip>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e),r=e.querySelector(`.d1-motionFlip`);await B(r).toBeInTheDocument(),await B(e.querySelectorAll(`.d1-motionFlip > div`).length).toBe(4),await t(`Prepend item in default auto mode`,async()=>{let t=n.getByRole(`button`,{name:`Prepend Item`});await H.click(t),await U(()=>{let t=e.querySelectorAll(`.d1-motionFlip > div`);B(t.length).toBe(5),B(t[0]?.textContent?.trim()).toBe(`Auto 5`)})}),await t(`Reverse items in default auto mode`,async()=>{let t=n.getByRole(`button`,{name:`Reverse Order`});await H.click(t),await U(()=>{let t=e.querySelectorAll(`.d1-motionFlip > div`);B(t[0]?.textContent?.trim()).toBe(`Auto 4`)})})}},J={name:`Публичные методы (update и stop)`,render:()=>({components:{D1MotionFlip:A},setup(){let e=a(),t=a([`Alpha`,`Beta`,`Gamma`,`Delta`]),n=a(`Idle`);return{motionFlipElement:e,items:t,statusMessage:n,runUpdate:async()=>{e.value&&(n.value=`Animating`,await e.value.update(async()=>{t.value=[...t.value].reverse(),await r()}),n.value=`Updated`)},stopAnimation:()=>{e.value?.stop(),n.value=`Stopped`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="runUpdate">Run update()</button>
            <button class="wiki-storybook-button" @click="stopAnimation">Call stop()</button>
            <span class="expose-status">Status: {{ statusMessage }}</span>
          </div>

          <D1MotionFlip ref="motionFlipElement" :auto="false" class="wiki-storybook-group">
            <div v-for="item in items" :key="item" class="wiki-storybook-item--squared--xs">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">{{ item }}</span>
              </div>
            </div>
          </D1MotionFlip>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e),r=e.querySelector(`.d1-motionFlip`),i=e.querySelector(`.expose-status`);await B(r).toBeInTheDocument(),await B(i).toHaveTextContent(`Status: Idle`),await t(`Run exposed update() method`,async()=>{let t=n.getByRole(`button`,{name:`Run update()`});await H.click(t),await U(()=>{B(i).toHaveTextContent(`Status: Updated`);let t=e.querySelector(`.d1-motionFlip > div`);B(t?.textContent?.trim()).toBe(`Delta`)})}),await t(`Call exposed stop() method`,async()=>{let e=n.getByRole(`button`,{name:`Call stop()`});await H.click(e),await U(()=>{B(i).toHaveTextContent(`Status: Stopped`),B(r).not.toHaveClass(`d1-motionFlip--freeze`),B(r).not.toHaveClass(`d1-motionFlip--go`)})})}},Y={name:`Тест: Слот по умолчанию`,render:()=>({components:{D1MotionFlip:A},setup(){let e=a([`Card A`,`Card B`,`Card C`]);return{cards:e,swapCards:()=>{e.value=[...e.value].reverse()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="swapCards">Swap Cards</button>
          </div>

          <D1MotionFlip class="wiki-storybook-group">
            <div v-for="card in cards" :key="card" class="wiki-storybook-item--squared--sm">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">{{ card }}</span>
              </div>
            </div>
          </D1MotionFlip>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=V(e),n=e.querySelector(`.d1-motionFlip`);await B(n).toBeInTheDocument(),await B(e.querySelectorAll(`.d1-motionFlip > div`).length).toBe(3);let r=t.getByRole(`button`,{name:`Swap Cards`});await H.click(r),await U(()=>{let t=e.querySelector(`.d1-motionFlip > div`);B(t?.textContent?.trim()).toBe(`Card C`)})}},X={name:`Тест: Автоматический режим, отключение и комбинации`,render:()=>({components:{D1MotionFlip:A},setup(){let e=a([`A1`,`A2`,`A3`]),t=a([`M1`,`M2`,`M3`]),n=a([`D1`,`D2`,`D3`]),i=a([`X1`,`X2`,`X3`]),o=a(!0),s=a();return{autoItems:e,manualNoUpdateItems:t,disabledAutoItems:n,dynamicItems:i,isDisabled:o,dynamicFlipElement:s,mutateAuto:()=>{e.value=[...e.value].reverse()},mutateManualWithoutUpdate:()=>{t.value=[...t.value].reverse()},mutateDisabledAuto:()=>{n.value=[...n.value].reverse()},updateDynamic:async()=>{s.value&&await s.value.update(async()=>{i.value=[...i.value].reverse(),await r()})},toggleDisabled:()=>{o.value=!o.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="mutateAuto">Mutate Auto</button>
            <button class="wiki-storybook-button" @click="mutateManualWithoutUpdate">Mutate Manual Direct</button>
            <button class="wiki-storybook-button" @click="mutateDisabledAuto">Mutate Disabled Auto</button>
            <button class="wiki-storybook-button" @click="updateDynamic">Update Dynamic</button>
            <button class="wiki-storybook-button" @click="toggleDisabled">Toggle Disabled ({{ isDisabled }})</button>
          </div>

          <div class="wiki-storybook-flex-column">
            <div>
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">auto (default true)</div>
              <D1MotionFlip class="wiki-storybook-group test-auto-default">
                <div v-for="item in autoItems" :key="item" class="wiki-storybook-item--squared--xs">
                  <div class="wiki-storybook-item wiki-storybook-item--padding">{{ item }}</div>
                </div>
              </D1MotionFlip>
            </div>

            <div>
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">auto=false (direct mutation without update)</div>
              <D1MotionFlip :auto="false" class="wiki-storybook-group test-auto-false">
                <div v-for="item in manualNoUpdateItems" :key="item" class="wiki-storybook-item--squared--xs">
                  <div class="wiki-storybook-item wiki-storybook-item--padding">{{ item }}</div>
                </div>
              </D1MotionFlip>
            </div>

            <div>
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled + auto (default)</div>
              <D1MotionFlip disabled class="wiki-storybook-group test-disabled-auto">
                <div v-for="item in disabledAutoItems" :key="item" class="wiki-storybook-item--squared--xs">
                  <div class="wiki-storybook-item wiki-storybook-item--padding">{{ item }}</div>
                </div>
              </D1MotionFlip>
            </div>

            <div>
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">auto=false + dynamic disabled ({{ isDisabled }})</div>
              <D1MotionFlip ref="dynamicFlipElement" :auto="false" :disabled="isDisabled" class="wiki-storybook-group test-dynamic-disabled">
                <div v-for="item in dynamicItems" :key="item" class="wiki-storybook-item--squared--xs">
                  <div class="wiki-storybook-item wiki-storybook-item--padding">{{ item }}</div>
                </div>
              </D1MotionFlip>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e),r=e.querySelector(`.test-auto-default`),i=e.querySelector(`.test-auto-false`),a=e.querySelector(`.test-disabled-auto`),o=e.querySelector(`.test-dynamic-disabled`);await B(r).toBeInTheDocument(),await B(i).toBeInTheDocument(),await B(a).toBeInTheDocument(),await B(o).toBeInTheDocument(),await t(`Default auto=true triggers FLIP on direct mutation`,async()=>{await H.click(n.getByRole(`button`,{name:`Mutate Auto`})),await U(()=>{B(r?.querySelector(`div`)?.textContent?.trim()).toBe(`A3`),B(r).toHaveClass(`d1-motionFlip--freeze`)})}),await t(`auto=false skips FLIP on direct mutation without update()`,async()=>{await H.click(n.getByRole(`button`,{name:`Mutate Manual Direct`})),await U(()=>{B(i?.querySelector(`div`)?.textContent?.trim()).toBe(`M3`)}),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),B(i).not.toHaveClass(`d1-motionFlip--freeze`),B(i).not.toHaveClass(`d1-motionFlip--go`),B(i?.querySelector(`.d1-motionFlip__item`)).toBeNull()}),await t(`disabled skips FLIP in default auto mode`,async()=>{await H.click(n.getByRole(`button`,{name:`Mutate Disabled Auto`})),await U(()=>{B(a?.querySelector(`div`)?.textContent?.trim()).toBe(`D3`)}),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),B(a).not.toHaveClass(`d1-motionFlip--freeze`),B(a).not.toHaveClass(`d1-motionFlip--go`),B(a?.querySelector(`.d1-motionFlip__item`)).toBeNull()}),await t(`disabled + auto=false runs update() callback without FLIP classes, then re-enables when toggled`,async()=>{await H.click(n.getByRole(`button`,{name:`Update Dynamic`})),await U(()=>{B(o?.querySelector(`div`)?.textContent?.trim()).toBe(`X3`)}),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),B(o).not.toHaveClass(`d1-motionFlip--freeze`),B(o?.querySelector(`.d1-motionFlip__item`)).toBeNull(),await H.click(n.getByRole(`button`,{name:/Toggle Disabled/})),await U(()=>{B(n.getByRole(`button`,{name:`Toggle Disabled (false)`})).toBeInTheDocument()}),await H.click(n.getByRole(`button`,{name:`Update Dynamic`})),await U(()=>{B(o?.querySelector(`div`)?.textContent?.trim()).toBe(`X1`),B(o).toHaveClass(`d1-motionFlip--freeze`)})})}},Z={name:`Тест: Методы update(callback), stop() и слот по умолчанию`,render:()=>({components:{D1MotionFlip:A},setup(){let e=a(),t=a(),n=a([`One`,`Two`,`Three`,`Four`]),i=a([`First`,`Second`]),o=a(0),s=async t=>{e.value&&await e.value.update(t)};return{motionFlipElement:e,disabledFlipElement:t,items:n,disabledItems:i,callbackExecutedCount:o,triggerUpdate:async()=>{await s(async()=>{n.value=[...n.value].reverse(),o.value++,await r()})},triggerUpdateAndStop:async()=>{await s(async()=>{n.value=[...n.value].reverse(),o.value++,await r()}),e.value?.stop()},triggerStop:()=>{e.value?.stop()},triggerDisabledUpdate:async()=>{t.value&&await t.value.update(async()=>{i.value=[...i.value].reverse(),await r()})}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="triggerUpdate">Trigger Update</button>
            <button class="wiki-storybook-button" @click="triggerStop">Trigger Stop</button>
            <button class="wiki-storybook-button" @click="triggerUpdateAndStop">Update And Stop</button>
            <button class="wiki-storybook-button" @click="triggerDisabledUpdate">Disabled Update</button>
            <span class="test-callback-count">Callbacks: {{ callbackExecutedCount }}</span>
          </div>

          <D1MotionFlip ref="motionFlipElement" :auto="false" class="wiki-storybook-group test-expose-root">
            <div v-for="item in items" :key="item" class="wiki-storybook-item--squared--xs">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">{{ item }}</span>
              </div>
            </div>
          </D1MotionFlip>

          <D1MotionFlip ref="disabledFlipElement" :auto="false" disabled class="wiki-storybook-group test-disabled-update-root">
            <div v-for="item in disabledItems" :key="item" class="wiki-storybook-item--squared--xs">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">{{ item }}</span>
              </div>
            </div>
          </D1MotionFlip>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=V(e),r=e.querySelector(`.test-expose-root`),i=e.querySelector(`.test-disabled-update-root`),a=e.querySelector(`.test-callback-count`);await B(r).toBeInTheDocument(),await B(r?.querySelectorAll(`:scope > div`).length).toBe(4),await t(`update(callback) adds freeze class, item subclass, and system CSS variables`,async()=>{await H.click(n.getByRole(`button`,{name:`Trigger Update`})),await U(()=>{B(a).toHaveTextContent(`Callbacks: 1`),B(r).toHaveClass(`d1-motionFlip--freeze`);let e=r?.querySelector(`:scope > div`);B(e).toHaveClass(`d1-motionFlip__item`),B(e?.style.getPropertyValue(`--d1-motionFlip-sys-top`)).not.toBe(``),B(e?.style.getPropertyValue(`--d1-motionFlip-sys-left`)).not.toBe(``),B(e?.style.getPropertyValue(`--d1-motionFlip-sys-width`)).not.toBe(``),B(e?.style.getPropertyValue(`--d1-motionFlip-sys-height`)).not.toBe(``)})}),await t(`stop() clears freeze/go classes, item subclass, and system CSS variables`,async()=>{await H.click(n.getByRole(`button`,{name:`Trigger Stop`})),await U(()=>{B(r).not.toHaveClass(`d1-motionFlip--freeze`),B(r).not.toHaveClass(`d1-motionFlip--go`),(r?.querySelectorAll(`:scope > div`)??[]).forEach(e=>{B(e).not.toHaveClass(`d1-motionFlip__item`),B(e.style.getPropertyValue(`--d1-motionFlip-sys-top`)).toBe(``)})})}),await t(`stop() immediately after update() prevents pending animation frames`,async()=>{await H.click(n.getByRole(`button`,{name:`Update And Stop`})),await U(()=>{B(a).toHaveTextContent(`Callbacks: 2`)}),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),B(r).not.toHaveClass(`d1-motionFlip--freeze`),B(r).not.toHaveClass(`d1-motionFlip--go`),B(r?.querySelector(`.d1-motionFlip__item`)).toBeNull()}),await t(`update(callback) executes callback when disabled=true without adding FLIP classes`,async()=>{await H.click(n.getByRole(`button`,{name:`Disabled Update`})),await U(()=>{B(i?.querySelector(`:scope > div`)?.textContent?.trim()).toBe(`Second`)}),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),B(i).not.toHaveClass(`d1-motionFlip--freeze`),B(i).not.toHaveClass(`d1-motionFlip--go`),B(i?.querySelector(`.d1-motionFlip__item`)).toBeNull()})}},Q=[`MotionFlip`,`MotionFlipBasic`,`MotionFlipAuto`,`MotionFlipExpose`,`MotionFlipTestSlots`,`MotionFlipTestAutoAndDisabled`,`MotionFlipTestUpdateStopAndSlot`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MotionFlip },
    setup: () => ({ args }),
    template: \`
      <D1MotionFlip v-bind="args" class="wiki-storybook-group">
      <div
        v-for="item in 5"
        :key="item"
        class="wiki-storybook-item--squared--xs"
        style="cursor: pointer;"
        @click="$event.currentTarget?.parentElement?.appendChild($event.currentTarget)"
      >
        <div class="wiki-storybook-item wiki-storybook-item--padding" style="pointer-events: none;">
          <span class="wiki-storybook-item__label">Item {{ item }}</span>
        </div>
      </div>
    </D1MotionFlip>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFlip')
    await expect(component).toBeInTheDocument()

    const childItems = canvasElement.querySelectorAll<HTMLElement>('.d1-motionFlip > div')
    await expect(childItems.length).toBe(5)
  }
  // :story-main [!] System label / Системная метка
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование',
  render: () => ({
    components: { D1MotionFlip },
    setup() {
      const motionFlipElement = ref<MotionFlipExposeType | undefined>()
      const items = ref<number[]>([1, 2, 3, 4, 5])
      let nextIdentifier = 6

      const addItem = async (): Promise<void> => {
        if (motionFlipElement.value) {
          await motionFlipElement.value.update(async () => {
            const middleIndex = Math.floor(items.value.length / 2)
            items.value.splice(middleIndex, 0, nextIdentifier++)
            await nextTick()
          })
        }
      }

      const removeItem = async (): Promise<void> => {
        if (motionFlipElement.value && items.value.length > 0) {
          await motionFlipElement.value.update(async () => {
            items.value.splice(0, 1)
            await nextTick()
          })
        }
      }

      const reorderItems = async (): Promise<void> => {
        if (motionFlipElement.value) {
          await motionFlipElement.value.update(async () => {
            items.value = [...items.value].reverse()
            await nextTick()
          })
        }
      }

      return {
        motionFlipElement,
        items,
        addItem,
        removeItem,
        reorderItems
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="addItem">Add</button>
            <button class="wiki-storybook-button" @click="removeItem">Remove</button>
            <button class="wiki-storybook-button" @click="reorderItems">Reorder</button>
          </div>

          <D1MotionFlip ref="motionFlipElement" :auto="false" class="wiki-storybook-group">
            <div v-for="item in items" :key="item" class="wiki-storybook-item--squared--xs">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">Item {{ item }}</span>
              </div>
            </div>
          </D1MotionFlip>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFlip')
    await expect(component).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('.d1-motionFlip > div').length).toBe(5)

    await step('Add item using update()', async () => {
      const addButton = canvas.getByRole('button', { name: 'Add' })
      await userEvent.click(addButton)
      await waitFor(() => {
        expect(canvasElement.querySelectorAll('.d1-motionFlip > div').length).toBe(6)
      })
    })

    await step('Remove item using update()', async () => {
      const removeButton = canvas.getByRole('button', { name: 'Remove' })
      await userEvent.click(removeButton)
      await waitFor(() => {
        expect(canvasElement.querySelectorAll('.d1-motionFlip > div').length).toBe(5)
      })
    })

    await step('Reorder items using update()', async () => {
      const reorderButton = canvas.getByRole('button', { name: 'Reorder' })
      const firstLabelBefore = canvasElement.querySelector('.d1-motionFlip > div .wiki-storybook-item__label')?.textContent?.trim()
      await userEvent.click(reorderButton)
      await waitFor(() => {
        const firstLabelAfter = canvasElement.querySelector('.d1-motionFlip > div .wiki-storybook-item__label')?.textContent?.trim()
        expect(firstLabelAfter).not.toBe(firstLabelBefore)
      })
    })
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Режим автоматического отслеживания',
  render: () => ({
    components: { D1MotionFlip },
    setup() {
      const items = ref<number[]>([1, 2, 3, 4])
      let nextIdentifier = 5

      const addItem = (): void => {
        items.value.unshift(nextIdentifier++)
      }

      const reverseItems = (): void => {
        items.value = [...items.value].reverse()
      }

      return {
        items,
        addItem,
        reverseItems
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="addItem">Prepend Item</button>
            <button class="wiki-storybook-button" @click="reverseItems">Reverse Order</button>
          </div>

          <D1MotionFlip class="wiki-storybook-group">
            <div v-for="item in items" :key="item" class="wiki-storybook-item--squared--xs">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">Auto {{ item }}</span>
              </div>
            </div>
          </D1MotionFlip>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFlip')
    await expect(component).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('.d1-motionFlip > div').length).toBe(4)

    await step('Prepend item in default auto mode', async () => {
      const prependButton = canvas.getByRole('button', { name: 'Prepend Item' })
      await userEvent.click(prependButton)
      await waitFor(() => {
        const childItems = canvasElement.querySelectorAll('.d1-motionFlip > div')
        expect(childItems.length).toBe(5)
        expect(childItems[0]?.textContent?.trim()).toBe('Auto 5')
      })
    })

    await step('Reverse items in default auto mode', async () => {
      const reverseButton = canvas.getByRole('button', { name: 'Reverse Order' })
      await userEvent.click(reverseButton)
      await waitFor(() => {
        const childItems = canvasElement.querySelectorAll('.d1-motionFlip > div')
        expect(childItems[0]?.textContent?.trim()).toBe('Auto 4')
      })
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Публичные методы (update и stop)',
  render: () => ({
    components: { D1MotionFlip },
    setup() {
      const motionFlipElement = ref<MotionFlipExposeType | undefined>()
      const items = ref<string[]>(['Alpha', 'Beta', 'Gamma', 'Delta'])
      const statusMessage = ref<string>('Idle')

      const runUpdate = async (): Promise<void> => {
        if (motionFlipElement.value) {
          statusMessage.value = 'Animating'
          await motionFlipElement.value.update(async () => {
            items.value = [...items.value].reverse()
            await nextTick()
          })
          statusMessage.value = 'Updated'
        }
      }

      const stopAnimation = (): void => {
        motionFlipElement.value?.stop()
        statusMessage.value = 'Stopped'
      }

      return {
        motionFlipElement,
        items,
        statusMessage,
        runUpdate,
        stopAnimation
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="runUpdate">Run update()</button>
            <button class="wiki-storybook-button" @click="stopAnimation">Call stop()</button>
            <span class="expose-status">Status: {{ statusMessage }}</span>
          </div>

          <D1MotionFlip ref="motionFlipElement" :auto="false" class="wiki-storybook-group">
            <div v-for="item in items" :key="item" class="wiki-storybook-item--squared--xs">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">{{ item }}</span>
              </div>
            </div>
          </D1MotionFlip>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFlip')
    const statusElement = canvasElement.querySelector<HTMLElement>('.expose-status')
    await expect(component).toBeInTheDocument()
    await expect(statusElement).toHaveTextContent('Status: Idle')

    await step('Run exposed update() method', async () => {
      const updateButton = canvas.getByRole('button', { name: 'Run update()' })
      await userEvent.click(updateButton)
      await waitFor(() => {
        expect(statusElement).toHaveTextContent('Status: Updated')
        const firstItem = canvasElement.querySelector('.d1-motionFlip > div')
        expect(firstItem?.textContent?.trim()).toBe('Delta')
      })
    })

    await step('Call exposed stop() method', async () => {
      const stopButton = canvas.getByRole('button', { name: 'Call stop()' })
      await userEvent.click(stopButton)
      await waitFor(() => {
        expect(statusElement).toHaveTextContent('Status: Stopped')
        expect(component).not.toHaveClass('d1-motionFlip--freeze')
        expect(component).not.toHaveClass('d1-motionFlip--go')
      })
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слот по умолчанию',
  render: () => ({
    components: { D1MotionFlip },
    setup() {
      const cards = ref<string[]>(['Card A', 'Card B', 'Card C'])

      const swapCards = (): void => {
        cards.value = [...cards.value].reverse()
      }

      return {
        cards,
        swapCards
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="swapCards">Swap Cards</button>
          </div>

          <D1MotionFlip class="wiki-storybook-group">
            <div v-for="card in cards" :key="card" class="wiki-storybook-item--squared--sm">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">{{ card }}</span>
              </div>
            </div>
          </D1MotionFlip>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const component = canvasElement.querySelector<HTMLElement>('.d1-motionFlip')
    await expect(component).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('.d1-motionFlip > div').length).toBe(3)

    const swapButton = canvas.getByRole('button', { name: 'Swap Cards' })
    await userEvent.click(swapButton)
    await waitFor(() => {
      const firstCard = canvasElement.querySelector('.d1-motionFlip > div')
      expect(firstCard?.textContent?.trim()).toBe('Card C')
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Автоматический режим, отключение и комбинации',
  render: () => ({
    components: { D1MotionFlip },
    setup() {
      const autoItems = ref<string[]>(['A1', 'A2', 'A3'])
      const manualNoUpdateItems = ref<string[]>(['M1', 'M2', 'M3'])
      const disabledAutoItems = ref<string[]>(['D1', 'D2', 'D3'])
      const dynamicItems = ref<string[]>(['X1', 'X2', 'X3'])
      const isDisabled = ref<boolean>(true)
      const dynamicFlipElement = ref<MotionFlipExposeType | undefined>()

      const mutateAuto = (): void => {
        autoItems.value = [...autoItems.value].reverse()
      }

      const mutateManualWithoutUpdate = (): void => {
        manualNoUpdateItems.value = [...manualNoUpdateItems.value].reverse()
      }

      const mutateDisabledAuto = (): void => {
        disabledAutoItems.value = [...disabledAutoItems.value].reverse()
      }

      const updateDynamic = async (): Promise<void> => {
        if (dynamicFlipElement.value) {
          await dynamicFlipElement.value.update(async () => {
            dynamicItems.value = [...dynamicItems.value].reverse()
            await nextTick()
          })
        }
      }

      const toggleDisabled = (): void => {
        isDisabled.value = !isDisabled.value
      }

      return {
        autoItems,
        manualNoUpdateItems,
        disabledAutoItems,
        dynamicItems,
        isDisabled,
        dynamicFlipElement,
        mutateAuto,
        mutateManualWithoutUpdate,
        mutateDisabledAuto,
        updateDynamic,
        toggleDisabled
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="mutateAuto">Mutate Auto</button>
            <button class="wiki-storybook-button" @click="mutateManualWithoutUpdate">Mutate Manual Direct</button>
            <button class="wiki-storybook-button" @click="mutateDisabledAuto">Mutate Disabled Auto</button>
            <button class="wiki-storybook-button" @click="updateDynamic">Update Dynamic</button>
            <button class="wiki-storybook-button" @click="toggleDisabled">Toggle Disabled ({{ isDisabled }})</button>
          </div>

          <div class="wiki-storybook-flex-column">
            <div>
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">auto (default true)</div>
              <D1MotionFlip class="wiki-storybook-group test-auto-default">
                <div v-for="item in autoItems" :key="item" class="wiki-storybook-item--squared--xs">
                  <div class="wiki-storybook-item wiki-storybook-item--padding">{{ item }}</div>
                </div>
              </D1MotionFlip>
            </div>

            <div>
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">auto=false (direct mutation without update)</div>
              <D1MotionFlip :auto="false" class="wiki-storybook-group test-auto-false">
                <div v-for="item in manualNoUpdateItems" :key="item" class="wiki-storybook-item--squared--xs">
                  <div class="wiki-storybook-item wiki-storybook-item--padding">{{ item }}</div>
                </div>
              </D1MotionFlip>
            </div>

            <div>
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled + auto (default)</div>
              <D1MotionFlip disabled class="wiki-storybook-group test-disabled-auto">
                <div v-for="item in disabledAutoItems" :key="item" class="wiki-storybook-item--squared--xs">
                  <div class="wiki-storybook-item wiki-storybook-item--padding">{{ item }}</div>
                </div>
              </D1MotionFlip>
            </div>

            <div>
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">auto=false + dynamic disabled ({{ isDisabled }})</div>
              <D1MotionFlip ref="dynamicFlipElement" :auto="false" :disabled="isDisabled" class="wiki-storybook-group test-dynamic-disabled">
                <div v-for="item in dynamicItems" :key="item" class="wiki-storybook-item--squared--xs">
                  <div class="wiki-storybook-item wiki-storybook-item--padding">{{ item }}</div>
                </div>
              </D1MotionFlip>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const autoRoot = canvasElement.querySelector<HTMLElement>('.test-auto-default')
    const manualRoot = canvasElement.querySelector<HTMLElement>('.test-auto-false')
    const disabledRoot = canvasElement.querySelector<HTMLElement>('.test-disabled-auto')
    const dynamicRoot = canvasElement.querySelector<HTMLElement>('.test-dynamic-disabled')

    await expect(autoRoot).toBeInTheDocument()
    await expect(manualRoot).toBeInTheDocument()
    await expect(disabledRoot).toBeInTheDocument()
    await expect(dynamicRoot).toBeInTheDocument()

    await step('Default auto=true triggers FLIP on direct mutation', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Mutate Auto' }))
      await waitFor(() => {
        expect(autoRoot?.querySelector('div')?.textContent?.trim()).toBe('A3')
        expect(autoRoot).toHaveClass('d1-motionFlip--freeze')
      })
    })

    await step('auto=false skips FLIP on direct mutation without update()', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Mutate Manual Direct' }))
      await waitFor(() => {
        expect(manualRoot?.querySelector('div')?.textContent?.trim()).toBe('M3')
      })
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      expect(manualRoot).not.toHaveClass('d1-motionFlip--freeze')
      expect(manualRoot).not.toHaveClass('d1-motionFlip--go')
      expect(manualRoot?.querySelector('.d1-motionFlip__item')).toBeNull()
    })

    await step('disabled skips FLIP in default auto mode', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Mutate Disabled Auto' }))
      await waitFor(() => {
        expect(disabledRoot?.querySelector('div')?.textContent?.trim()).toBe('D3')
      })
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      expect(disabledRoot).not.toHaveClass('d1-motionFlip--freeze')
      expect(disabledRoot).not.toHaveClass('d1-motionFlip--go')
      expect(disabledRoot?.querySelector('.d1-motionFlip__item')).toBeNull()
    })

    await step('disabled + auto=false runs update() callback without FLIP classes, then re-enables when toggled', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Update Dynamic' }))
      await waitFor(() => {
        expect(dynamicRoot?.querySelector('div')?.textContent?.trim()).toBe('X3')
      })
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      expect(dynamicRoot).not.toHaveClass('d1-motionFlip--freeze')
      expect(dynamicRoot?.querySelector('.d1-motionFlip__item')).toBeNull()

      await userEvent.click(canvas.getByRole('button', { name: /Toggle Disabled/ }))
      await waitFor(() => {
        expect(canvas.getByRole('button', { name: 'Toggle Disabled (false)' })).toBeInTheDocument()
      })

      await userEvent.click(canvas.getByRole('button', { name: 'Update Dynamic' }))
      await waitFor(() => {
        expect(dynamicRoot?.querySelector('div')?.textContent?.trim()).toBe('X1')
        expect(dynamicRoot).toHaveClass('d1-motionFlip--freeze')
      })
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Методы update(callback), stop() и слот по умолчанию',
  render: () => ({
    components: { D1MotionFlip },
    setup() {
      const motionFlipElement = ref<MotionFlipExposeType | undefined>()
      const disabledFlipElement = ref<MotionFlipExposeType | undefined>()
      const items = ref<string[]>(['One', 'Two', 'Three', 'Four'])
      const disabledItems = ref<string[]>(['First', 'Second'])
      const callbackExecutedCount = ref<number>(0)

      const executeWithCallback = async (callback: MotionFlipCallback): Promise<void> => {
        if (motionFlipElement.value) {
          await motionFlipElement.value.update(callback)
        }
      }

      const triggerUpdate = async (): Promise<void> => {
        await executeWithCallback(async () => {
          items.value = [...items.value].reverse()
          callbackExecutedCount.value++
          await nextTick()
        })
      }

      const triggerUpdateAndStop = async (): Promise<void> => {
        await executeWithCallback(async () => {
          items.value = [...items.value].reverse()
          callbackExecutedCount.value++
          await nextTick()
        })
        motionFlipElement.value?.stop()
      }

      const triggerStop = (): void => {
        motionFlipElement.value?.stop()
      }

      const triggerDisabledUpdate = async (): Promise<void> => {
        if (disabledFlipElement.value) {
          await disabledFlipElement.value.update(async () => {
            disabledItems.value = [...disabledItems.value].reverse()
            await nextTick()
          })
        }
      }

      return {
        motionFlipElement,
        disabledFlipElement,
        items,
        disabledItems,
        callbackExecutedCount,
        triggerUpdate,
        triggerUpdateAndStop,
        triggerStop,
        triggerDisabledUpdate
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="triggerUpdate">Trigger Update</button>
            <button class="wiki-storybook-button" @click="triggerStop">Trigger Stop</button>
            <button class="wiki-storybook-button" @click="triggerUpdateAndStop">Update And Stop</button>
            <button class="wiki-storybook-button" @click="triggerDisabledUpdate">Disabled Update</button>
            <span class="test-callback-count">Callbacks: {{ callbackExecutedCount }}</span>
          </div>

          <D1MotionFlip ref="motionFlipElement" :auto="false" class="wiki-storybook-group test-expose-root">
            <div v-for="item in items" :key="item" class="wiki-storybook-item--squared--xs">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">{{ item }}</span>
              </div>
            </div>
          </D1MotionFlip>

          <D1MotionFlip ref="disabledFlipElement" :auto="false" disabled class="wiki-storybook-group test-disabled-update-root">
            <div v-for="item in disabledItems" :key="item" class="wiki-storybook-item--squared--xs">
              <div class="wiki-storybook-item wiki-storybook-item--padding">
                <span class="wiki-storybook-item__label">{{ item }}</span>
              </div>
            </div>
          </D1MotionFlip>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const exposeRoot = canvasElement.querySelector<HTMLElement>('.test-expose-root')
    const disabledRoot = canvasElement.querySelector<HTMLElement>('.test-disabled-update-root')
    const callbackCountElement = canvasElement.querySelector<HTMLElement>('.test-callback-count')

    await expect(exposeRoot).toBeInTheDocument()
    await expect(exposeRoot?.querySelectorAll(':scope > div').length).toBe(4)

    await step('update(callback) adds freeze class, item subclass, and system CSS variables', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Trigger Update' }))
      await waitFor(() => {
        expect(callbackCountElement).toHaveTextContent('Callbacks: 1')
        expect(exposeRoot).toHaveClass('d1-motionFlip--freeze')
        const firstChild = exposeRoot?.querySelector<HTMLElement>(':scope > div')
        expect(firstChild).toHaveClass('d1-motionFlip__item')
        expect(firstChild?.style.getPropertyValue('--d1-motionFlip-sys-top')).not.toBe('')
        expect(firstChild?.style.getPropertyValue('--d1-motionFlip-sys-left')).not.toBe('')
        expect(firstChild?.style.getPropertyValue('--d1-motionFlip-sys-width')).not.toBe('')
        expect(firstChild?.style.getPropertyValue('--d1-motionFlip-sys-height')).not.toBe('')
      })
    })

    await step('stop() clears freeze/go classes, item subclass, and system CSS variables', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Trigger Stop' }))
      await waitFor(() => {
        expect(exposeRoot).not.toHaveClass('d1-motionFlip--freeze')
        expect(exposeRoot).not.toHaveClass('d1-motionFlip--go')
        const childItems = exposeRoot?.querySelectorAll<HTMLElement>(':scope > div') ?? []
        childItems.forEach((childItem) => {
          expect(childItem).not.toHaveClass('d1-motionFlip__item')
          expect(childItem.style.getPropertyValue('--d1-motionFlip-sys-top')).toBe('')
        })
      })
    })

    await step('stop() immediately after update() prevents pending animation frames', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Update And Stop' }))
      await waitFor(() => {
        expect(callbackCountElement).toHaveTextContent('Callbacks: 2')
      })
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      expect(exposeRoot).not.toHaveClass('d1-motionFlip--freeze')
      expect(exposeRoot).not.toHaveClass('d1-motionFlip--go')
      expect(exposeRoot?.querySelector('.d1-motionFlip__item')).toBeNull()
    })

    await step('update(callback) executes callback when disabled=true without adding FLIP classes', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Disabled Update' }))
      await waitFor(() => {
        expect(disabledRoot?.querySelector(':scope > div')?.textContent?.trim()).toBe('Second')
      })
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      expect(disabledRoot).not.toHaveClass('d1-motionFlip--freeze')
      expect(disabledRoot).not.toHaveClass('d1-motionFlip--go')
      expect(disabledRoot?.querySelector('.d1-motionFlip__item')).toBeNull()
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{J as a,R as c,K as i,G as n,$ as o,q as r,L as s,z as t};