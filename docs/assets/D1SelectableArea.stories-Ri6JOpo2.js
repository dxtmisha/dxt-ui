import{n as c,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,Ir as r,O,Pr as a,Tn as o,Tr as s,U,V as ee,Vn as l,Yn as u,Yt as te,b,bi as ne,dr as re,fr as ie,i as ae,mt as oe,nn as f,or as p,rr as se,v as ce,w,yi as le}from"./iframe-DcaNqZNv.js";import{n as ue}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as de,t as h}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as et,t as tt}from"./ModelInclude-DKfzDxuS-BxqRTkHg.js";import{d as nt,f as rt,l as it,n as at,o as ot,t as st}from"./wiki-_4Is9OVk.js";var g,_,v,y,d,x,S,C,m,T,E,D;function i(){return(i=c((()=>{b(),l(),tt(),h(),g=class e{element;naming;list;id=`selectable-area--${te()}`;constructor(t,n){this.element=t,this.naming=n,this.list=e.getClassesList(n.getDesign())}isMain(e){return e instanceof Element&&!this.findItem(e)&&e.closest(`.${this.naming.getName()}`)===this.getElement()}static getClassesList(e){let t=`${e}-selectableArea`;return{body:`${t}__blockSelection`,show:`${t}__square--show`,selected:`${t}__item--selected`,click:`${t}__click`}}getElement(){return this.element.value}getId(){return this.id}getName(){return this.naming.getName()}getPoint(e){let t=this.getElement(),n=this.getRect();if(t&&n)return{x:e.x-n.left-t.clientLeft+t.scrollLeft,y:e.y-n.top-t.clientTop+t.scrollTop}}getRect(){return this.element.value?.getBoundingClientRect()}setBlockSelection(e=!1){o()&&(e?document.body.classList.add(this.list.body):document.body.classList.remove(this.list.body))}findByValue(e){let t=String(e);return this.findItems().find(e=>e.dataset.value===t)}findClick(e){if(e instanceof Element)return e.closest(`.${this.id}.${this.list.click}, .${this.id} .${this.list.click}`)||void 0}findItem(e){if(e instanceof Element)return e.closest(`.${this.id}`)||void 0}findItems(){let e=this.element.value?.querySelectorAll(`.${this.id}`);return e?Array.from(e):[]}findSelection(){let e=this.element.value?.querySelectorAll(`.${this.id}.${this.list.selected}`);return e?Array.from(e):[]}},_=class extends w{classes;item;emits;constructor(e,t,n){super(),this.classes=e,this.item=t,this.emits=n}static is(e){return oe(e)}on=()=>{this.emits&&(this.stop(),typeof requestAnimationFrame==`function`?this.startAnimationFrame(()=>{this.emitSelected()},!0):this.emitSelected())};onMounted=()=>{this.stopWatch(),this.registerWatch(s(this.item().item,this.on))};onUnmounted=()=>{this.stopAll()};stop(){this.stopAnimationFrame()}emitSelected(){let e=this.item().getNewArray(),t=this.classes();this.emits?.(`selected`,{items:t.findItems(),itemsSelected:t.findSelection(),selected:e,focus:e.length>0?e[e.length-1]:void 0})}},v=new Set([`mouseup`,`contextmenu`,`blur`,`touchend`,`touchcancel`,`pointercancel`]),y=new Set([`touchcancel`,`pointercancel`]),d=400,x=10,S=class extends ce{props;classes;item;square;isListeners=!1;handledKeyboardEvents=new WeakSet;isTouchDrag=!1;holdClient;selectedBeforeDrag=[];pendingClient;constructor(e,t,n,r){super(),this.props=e,this.classes=t,this.item=n,this.square=r}get binds(){return{onKeydown:this.onKeydown,onMousedown:this.onMousedown,onTouchstart:this.onTouchstart}}isEditable(e){return e instanceof Element&&e.closest(`input, select, textarea, [contenteditable]:not([contenteditable="false"])`)!==null}isCancel(e){return y.has(e.type)}isEnd(e){return v.has(e.type)}isNoButtons(e){return e instanceof MouseEvent&&e.buttons===0}onClick=e=>{if(this.props.disabled)return;let t=e.target,n=this.classes();if(n.findClick(t)){let r=n.findItem(t)?.dataset.value;r!==void 0&&(o()&&window.getSelection()?.removeAllRanges(),this.selectValue(r,!!e.shiftKey,!!(e.ctrlKey||e.metaKey)))}};onKeydown=e=>{if(e.isComposing||this.props.disabled||this.handledKeyboardEvents.has(e))return;this.handledKeyboardEvents.add(e);let t=f(e);if(t===`Escape`)this.item().get().length>0&&(e.preventDefault(),e.stopPropagation(),this.item().reset());else if(t===`Enter`||t===` `||t===`Space`){let n=e.target;if(this.isEditable(n))return;let r=this.classes().findItem(n)?.dataset.value;r!==void 0&&((t===` `||t===`Space`)&&e.preventDefault(),this.selectValue(r,e.shiftKey,e.ctrlKey||e.metaKey))}};onMousedown=e=>{!this.isStartAllowed(e)||e instanceof MouseEvent&&e.button!==0||!this.classes().isMain(e.target)||this.startDrag(n(e),!!e.metaKey)&&e instanceof MouseEvent&&e.cancelable&&e.preventDefault()};onTouchstart=e=>{this.holdClient?this.cancelHold():!this.isStartAllowed(e)||(e.touches?.length??0)>1||!this.classes().isMain(e.target)||!o()||(this.holdClient=n(e),window.addEventListener(`touchmove`,this.onHoldMove,{passive:!1}),window.addEventListener(`touchend`,this.cancelHold),window.addEventListener(`touchcancel`,this.cancelHold),window.addEventListener(`pointercancel`,this.cancelHold),this.startTimeout(this.startHoldDrag,d))};onHoldMove=e=>{let t=this.holdClient;if(!t)return;let r=n(e);Math.hypot(r.x-t.x,r.y-t.y)>x&&this.cancelHold()};cancelHold=()=>{this.stopTimeout(),this.holdClient&&(this.holdClient=void 0,o()&&(window.removeEventListener(`touchmove`,this.onHoldMove),window.removeEventListener(`touchend`,this.cancelHold),window.removeEventListener(`touchcancel`,this.cancelHold),window.removeEventListener(`pointercancel`,this.cancelHold)))};onMousemove=e=>{if(this.isTouchDrag){if(e.type===`contextmenu`){e.preventDefault();return}if(e.type.startsWith(`mouse`))return}if(this.isCancel(e))this.cancelDrag();else if(this.isEnd(e)||this.isNoButtons(e)){e.cancelable&&e.preventDefault(),e.stopPropagation(),this.flushPendingMove();let t=this.square();t.selectionBySquare(),t.end(),this.classes().setBlockSelection(!1),this.removeListeners(),this.item().set(t.getSelectedCurrent())}else this.isTouchDrag&&e.cancelable&&e.preventDefault(),this.scheduleMove(n(e))};onDragKeydown=e=>{e.isComposing||f(e)!==`Escape`||(e.preventDefault(),e.stopPropagation(),this.cancelDrag())};onUnmounted=()=>{this.cancelHold(),this.cancelMoveFrame(),this.isListeners&&(this.square().reset(),this.classes().setBlockSelection(!1),this.removeListeners())};isStartAllowed(e){return!this.isListeners&&!this.props.active&&!this.props.disabled&&!e.ctrlKey&&!e.shiftKey}startDrag(e,t){let n=this.classes(),r=n.getPoint(e);return r?(o()&&window.getSelection()?.removeAllRanges(),this.selectedBeforeDrag=[...this.item().get()],this.square().start(r,t?this.selectedBeforeDrag:[]),this.addListeners(),n.setBlockSelection(!0),!0):!1}startHoldDrag=()=>{let e=this.holdClient;this.cancelHold(),!e||this.isListeners||this.props.active||this.props.disabled||this.startDrag(e,!1)&&(this.isTouchDrag=!0)};cancelDrag(){this.cancelMoveFrame(),this.square().reset(),this.classes().setBlockSelection(!1),this.removeListeners(),this.item().set(this.selectedBeforeDrag)}addListeners(){o()&&(this.isListeners=!0,window.addEventListener(`mousemove`,this.onMousemove),window.addEventListener(`mouseup`,this.onMousemove),window.addEventListener(`contextmenu`,this.onMousemove),window.addEventListener(`blur`,this.onMousemove),window.addEventListener(`touchmove`,this.onMousemove,{passive:!1}),window.addEventListener(`touchend`,this.onMousemove,{passive:!1}),window.addEventListener(`touchcancel`,this.onMousemove,{passive:!1}),window.addEventListener(`pointercancel`,this.onMousemove),window.addEventListener(`keydown`,this.onDragKeydown,{capture:!0}))}removeListeners(){this.isListeners=!1,this.isTouchDrag=!1,o()&&(window.removeEventListener(`mousemove`,this.onMousemove),window.removeEventListener(`mouseup`,this.onMousemove),window.removeEventListener(`contextmenu`,this.onMousemove),window.removeEventListener(`blur`,this.onMousemove),window.removeEventListener(`touchmove`,this.onMousemove),window.removeEventListener(`touchend`,this.onMousemove),window.removeEventListener(`touchcancel`,this.onMousemove),window.removeEventListener(`pointercancel`,this.onMousemove),window.removeEventListener(`keydown`,this.onDragKeydown,{capture:!0}))}cancelMoveFrame(){this.stopAnimationFrame(),this.pendingClient=void 0}flushMove=()=>{let e=this.pendingClient;if(this.pendingClient=void 0,!e)return;let t=this.classes().getPoint(e);if(!t)return;let n=this.square();n.move(t),this.item().set(n.getSelectedCurrent())};flushPendingMove(){this.animationFrameStops?.length&&(this.stopAnimationFrame(),this.flushMove())}scheduleMove(e){this.pendingClient=e,this.animationFrameStops?.length||(typeof requestAnimationFrame==`function`?this.startAnimationFrame(this.flushMove,!0):this.flushMove())}selectValue(e,t,n){t?this.item().selectionByShift(e):n||this.props.active?this.item().selectionByMeta(e):this.item().selectionByClick(e)}},C=class extends w{props;classes;lastSelection;constructor(e,t){super(),this.props=e,this.classes=t,this.updateItemByProps()}item=a([]);get(){return this.item.value}getNewArray(){return[...this.item.value]}set=e=>{let t=[...U(e)];this.isSameSelection(t)||(this.item.value=t)};reset=()=>{this.lastSelection=void 0,this.item.value.length>0&&(this.item.value=[])};onMounted=()=>{this.stopWatch(),this.updateSelection(),this.registerWatch(s(()=>[this.props.selected,this.props.modelSelected],()=>{this.updateItemByProps(),this.updateSelection()},{deep:!0}),s(this.item,()=>this.updateSelection(),{deep:!0}))};onUnmounted=()=>{this.stopWatch(),this.lastSelection=void 0};selectionByClick(e){return this.lastSelection=this.classes().findByValue(e),this.isSameSelection([e])||(this.item.value=[e]),this}selectionByMeta(e){let t=[...this.item.value],n=t.indexOf(e);return n===-1?t.push(e):t.splice(n,1),this.item.value=t,this}selectionByShift(e){let t=String(e);if(this.lastSelection&&this.lastSelection.dataset.value!==t){let e=this.classes().findItems();if(e.includes(this.lastSelection)){let n=[],r=!1,O=!1;for(let a of e){let e=a.dataset.value;if((a===this.lastSelection||e===t)&&(r?O=!0:r=!0),r&&e!==void 0&&n.push(e),O)break}return this.isSameSelection(n)||(this.item.value=n),this}}return this.selectionByClick(e),this}isSameSelection(e){let t=this.item.value,n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}updateItemByProps(){let e=this.props.selected??this.props.modelSelected,t=e===void 0?[]:[...U(e)];return this.isSameSelection(t)||(this.item.value=t),this}updateSelection(){let e=new Set(this.item.value),t=this.classes(),n=t.findItems(),r=t.list.selected;for(let t of n){let n=t.dataset.value;n!==void 0&&e.has(n)?t.classList.add(r):t.classList.remove(r)}return this}},m=class{naming;classes;selectedStart=[];selectedCurrent=[];client={x:0,y:0};property;constructor(e,t){this.naming=e,this.classes=t,this.property={x:this.naming.getStyle(`square`,`x`),y:this.naming.getStyle(`square`,`y`),width:this.naming.getStyle(`square`,`width`),height:this.naming.getStyle(`square`,`height`)}}squareElement=r();getSelectedCurrent(){return this.selectedCurrent}getSquare(){return this.squareElement}updateSquare(e){let t=e.x-this.client.x,n=e.y-this.client.y,r=this.squareElement.value;r&&(r.style.setProperty(this.property.x,`${t<0?e.x:this.client.x}px`),r.style.setProperty(this.property.y,`${n<0?e.y:this.client.y}px`),r.style.setProperty(this.property.width,`${Math.abs(t)}px`),r.style.setProperty(this.property.height,`${Math.abs(n)}px`))}reset(){this.end(),this.selectedCurrent=[],this.client={x:0,y:0};let e=this.squareElement.value;e&&(e.style.removeProperty(this.property.x),e.style.removeProperty(this.property.y),e.style.removeProperty(this.property.width),e.style.removeProperty(this.property.height))}end(){this.selectedStart=[];let e=this.squareElement.value;e&&e.classList.remove(this.classes().list.show)}move(e){this.updateSquare(e),this.selectionBySquare()}selectionBySquare(){let e=this.squareElement.value;if(!e)return;let t=e.getBoundingClientRect(),n=this.classes().findItems(),r=new Set(this.selectedStart);for(let e of n){let n=e.dataset.value;if(n===void 0)continue;let O=e.getBoundingClientRect();O.right<t.left||O.bottom<t.top||O.left>t.right||O.top>t.bottom||(r.has(n)?r.delete(n):r.add(n))}this.selectedCurrent=Array.from(r)}start(e,t){let n=this.squareElement.value;this.client={...e},this.selectedStart=[...t],this.selectedCurrent=[...t],this.updateSquare(e),n&&n.classList.add(this.classes().list.show)}},T=class extends ae{constructorItems={classesData:{item:g,parameters:()=>[this.element,this.naming]},emit:{item:_,conditions:()=>_.is(this.emits),canCreate:()=>_.is(this.emits),parameters:()=>[()=>this.i(`classesData`),()=>this.i(`item`),this.emits]},events:{item:S,parameters:()=>[this.props,()=>this.i(`classesData`),()=>this.i(`item`),()=>this.i(`square`)]},item:{item:C,parameters:()=>[this.props,()=>this.i(`classesData`)]},model:{item:et,parameters:()=>[`selected`,this.emits,this.i(`item`).item]},square:{item:m,parameters:()=>[this.naming,()=>this.i(`classesData`)]}};constructor(e,t,n,r,O,a,o){super(e,t,n,r,O,a,o),this.i(`model`)}get binds(){return this.i(`events`).binds}get slotData(){let e=this.i(`classesData`),t=this.i(`events`);return{className:`${this.naming.getSubClass(`item`)} ${e.getId()}`,classSelection:e.list.selected,classClick:e.list.click,selected:this.i(`item`).get(),onClick:t.onClick,onKeydown:t.onKeydown}}get tag(){return this.props.tag?.trim()||`div`}setSelected=e=>{this.i(`item`).set(e)}},E=class extends O{item;constructor(e,t,n,r=T){super(e,t,n),this.item=this.createLogic(r)}renderSquare=()=>p(`div`,{ref:this.item.i(`square`).squareElement,class:this.classes?.value.square,...de.hidden()});initClasses(){return{main:{},item:this.naming.getSubClass(`item`),square:this.naming.getSubClass(`square`)}}initExpose(){return{reset:()=>this.item.i(`item`).reset(),setSelected:this.item.setSelected}}initRender(){let e=[];return this.initSlot(`default`,e,this.item.slotData),e.push(this.renderSquare()),p(this.item.tag,ie(this.getAttrs(),this.item.binds,this.getRootBindings()),e)}},D={tag:`div`}})))()}var k,A;function j(){return(j=c((()=>{i(),k={palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},A={...D}})))()}var M;function N(){return(N=c((()=>{l(),b(),i(),j(),M=se({name:`D1SelectableArea`,inheritAttrs:!1,__name:`D1SelectableArea`,props:re({modelSelected:{},"onUpdate:selected":{type:[Function,Array]},"onUpdate:modelSelected":{type:[Function,Array]},disabled:{type:Boolean},active:{type:Boolean},selected:{},tag:{},palette:{}},A),emits:[`update:selected`,`update:modelSelected`,`selected`],setup(e,{expose:t,emit:n}){let r=e,O=u(()=>({main:{"d1-selectableArea":!0,[`d1-palette d1-palette--${r.palette}`]:ee(k.palette,r.palette)}})),a=u(()=>({})),o=new E(`d1.selectableArea`,r,{emits:n,classes:O,styles:a}),s=o.render();return t(o.expose()),s}})})))()}var P;function F(){return(F=c((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=c((()=>{st(),j(),I=[{name:`active`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`modelSelected`,type:`string | string[]`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<string | string[]>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<string | string[]>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`selected`,type:`string | string[]`},{name:`tag`,type:`string`}],L=[{name:`default`,description:`Default slot containing the selectable children / Дефолтный слот, содержащий выделяемые дочерние элементы`,properties:[{name:`props`,type:`(SelectableAreaControl) | undefined`}]}],R=[{name:`selected`,description:`Event triggered when items are selected / Событие, вызываемое при выборе элементов`,properties:[{name:`parameters`,type:`SelectableAreaEventParameters`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string[]`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string[]`}]}],z={component:`SelectableArea`,props:I,slots:L,events:R,defaults:A,wikiDesign:at}})))()}var V;function H(){return(H=c((()=>{rt(),ot(),B(),V=new nt(z.component,z.props,z.defaults,z.wikiDesign,it,ue)})))()}var t=e({SelectableArea:()=>Y,SelectableAreaTestModesAndExpose:()=>Z,SelectableAreaVModel:()=>X,__namedExportsOrder:()=>Q,default:()=>J}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=c((()=>{le(),F(),H(),l(),ne(),{expect:W,within:G,userEvent:K,waitFor:q}=__STORYBOOK_MODULE_TEST__,J={title:`Ui/SelectableArea`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},Y={render:e=>({components:{D1SelectableArea:P},setup:()=>({args:e}),template:`
      <D1SelectableArea v-bind="args">
      <template #default="{ className, classClick, onClick }">
        <div
          class="wiki-storybook-group wiki-storybook-group--gapX3 wiki-storybook-item--paddingX2">
          <div
            v-for="item in 12"
            :key="item"
            :class="['wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center', className, classClick]"
            :data-value="'item-' + item"
            style="overflow: visible;"
            @click="onClick"
          >
            Item {{ item }}
          </div>
        </div>
      </template>
    </D1SelectableArea>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-selectableArea`);await W(t).toBeInTheDocument();let n=e.querySelectorAll(`[data-value]`);await W(n.length).toBe(12)}},X={name:`v-model`,render:()=>({components:{D1SelectableArea:P},setup(){return{selected:a([`item-2`,`item-3`])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="selectable-model">Selected items: {{ selected }}</span>
            <button class="wiki-storybook-button" @click="selected = []">Reset</button>
            <button class="wiki-storybook-button" @click="selected = ['item-1', 'item-2', 'item-3']">Select 1-3</button>
          </div>

          <D1SelectableArea
            v-model:selected="selected"
          >
            <template #default="{ className, classSelection, classClick, onClick }">
              <div class="wiki-storybook-group wiki-storybook-group--gapX3 wiki-storybook-item--paddingX2">
                <div
                  v-for="item in 6"
                  :key="item"
                  :class="[
                    'wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center',
                    className,
                    classClick,
                    selected.includes('item-' + item) && classSelection
                  ]"
                  :data-value="'item-' + item"
                  @click="onClick"
                >
                  Item {{ item }}
                </div>
              </div>
            </template>
          </D1SelectableArea>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=G(e);await W(n.getByTestId(`selectable-model`)).toHaveTextContent(`item-2`),await t(`Reset selection via button`,async()=>{await K.click(n.getByRole(`button`,{name:`Reset`})),await W(n.getByTestId(`selectable-model`)).toHaveTextContent(`[]`)}),await t(`Select items 1-3 via button`,async()=>{await K.click(n.getByRole(`button`,{name:`Select 1-3`})),await W(n.getByTestId(`selectable-model`)).toHaveTextContent(`item-1`)})}},Z={name:`Тест: Режимы active, disabled, tag, события и методы expose`,render:()=>({components:{D1SelectableArea:P},setup(){let e=a(null),t=a([]),n=a([`item-1`]),r=a(``);return{areaReference:e,activeSelected:t,disabledSelected:n,emittedSelection:r,onSelected:e=>{r.value=e.selected.join(`,`)},applyExpose:()=>{e.value?.setSelected([`item-1`,`item-3`])},resetExpose:()=>{e.value?.reset()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="applyExpose">Expose Select</button>
            <button class="wiki-storybook-button" @click="resetExpose">Expose Reset</button>
            <span data-testid="selectable-emitted">{{ emittedSelection }}</span>
          </div>
          <D1SelectableArea
            ref="areaReference"
            v-model:selected="activeSelected"
            active
            tag="section"
            @selected="onSelected"
          >
            <template #default="{ className, classClick, onClick, onKeydown }">
              <div class="wiki-storybook-flex">
                <div
                  v-for="item in 4"
                  :key="item"
                  tabindex="0"
                  :class="['wiki-storybook-item wiki-storybook-item--auto', className, classClick]"
                  :data-value="'item-' + item"
                  @click="onClick"
                  @keydown="onKeydown"
                >
                  Active {{ item }}
                </div>
              </div>
            </template>
          </D1SelectableArea>
          <span data-testid="selectable-disabled-model">{{ disabledSelected.join(',') }}</span>
          <D1SelectableArea
            v-model:selected="disabledSelected"
            disabled
          >
            <template #default="{ className, classClick, onClick }">
              <div class="wiki-storybook-flex">
                <div
                  v-for="item in 2"
                  :key="item"
                  :class="['wiki-storybook-item wiki-storybook-item--auto', className, classClick]"
                  :data-value="'item-' + item"
                  @click="onClick"
                >
                  Disabled {{ item }}
                </div>
              </div>
            </template>
          </D1SelectableArea>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=G(e),r=e.querySelectorAll(`.d1-selectableArea`);await W(r.length).toBe(2),await W(r[0].tagName).toBe(`SECTION`),await t(`Active mode click accumulation and keyboard Escape reset`,async()=>{await K.click(n.getByText(`Active 1`)),await K.click(n.getByText(`Active 2`)),await q(()=>{W(n.getByTestId(`selectable-emitted`)).toHaveTextContent(`item-1,item-2`)}),n.getByText(`Active 1`).focus(),await K.keyboard(`{Escape}`),await q(()=>{W(n.getByTestId(`selectable-emitted`)).toHaveTextContent(``)})}),await t(`Disabled area ignores clicks`,async()=>{await K.click(n.getByText(`Disabled 2`)),await W(n.getByTestId(`selectable-disabled-model`)).toHaveTextContent(`item-1`)}),await t(`Programmatic setSelected and reset via expose`,async()=>{await K.click(n.getByRole(`button`,{name:`Expose Select`})),await q(()=>{W(n.getByTestId(`selectable-emitted`)).toHaveTextContent(`item-1,item-3`)}),await K.click(n.getByRole(`button`,{name:`Expose Reset`})),await q(()=>{W(n.getByTestId(`selectable-emitted`)).toHaveTextContent(``)})})}},Q=[`SelectableArea`,`SelectableAreaVModel`,`SelectableAreaTestModesAndExpose`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1SelectableArea },
    setup: () => ({ args }),
    template: \`
      <D1SelectableArea v-bind="args">
      <template #default="{ className, classClick, onClick }">
        <div
          class="wiki-storybook-group wiki-storybook-group--gapX3 wiki-storybook-item--paddingX2">
          <div
            v-for="item in 12"
            :key="item"
            :class="['wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center', className, classClick]"
            :data-value="'item-' + item"
            style="overflow: visible;"
            @click="onClick"
          >
            Item {{ item }}
          </div>
        </div>
      </template>
    </D1SelectableArea>
    \`
  }),
  play: async ({ canvasElement }) => {
    const area = canvasElement.querySelector('.d1-selectableArea')
    await expect(area).toBeInTheDocument()
    const items = canvasElement.querySelectorAll('[data-value]')
    await expect(items.length).toBe(12)
  }
  // :story-main [!] System label / Системная метка
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'v-model',
  render: () => ({
    components: { D1SelectableArea },
    setup() {
      return {
        selected: ref(['item-2', 'item-3'])
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="selectable-model">Selected items: {{ selected }}</span>
            <button class="wiki-storybook-button" @click="selected = []">Reset</button>
            <button class="wiki-storybook-button" @click="selected = ['item-1', 'item-2', 'item-3']">Select 1-3</button>
          </div>

          <D1SelectableArea
            v-model:selected="selected"
          >
            <template #default="{ className, classSelection, classClick, onClick }">
              <div class="wiki-storybook-group wiki-storybook-group--gapX3 wiki-storybook-item--paddingX2">
                <div
                  v-for="item in 6"
                  :key="item"
                  :class="[
                    'wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center',
                    className,
                    classClick,
                    selected.includes('item-' + item) && classSelection
                  ]"
                  :data-value="'item-' + item"
                  @click="onClick"
                >
                  Item {{ item }}
                </div>
              </div>
            </template>
          </D1SelectableArea>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('selectable-model')).toHaveTextContent('item-2')
    await step('Reset selection via button', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Reset' }))
      await expect(canvas.getByTestId('selectable-model')).toHaveTextContent('[]')
    })
    await step('Select items 1-3 via button', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Select 1-3' }))
      await expect(canvas.getByTestId('selectable-model')).toHaveTextContent('item-1')
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режимы active, disabled, tag, события и методы expose',
  render: () => ({
    components: { D1SelectableArea },
    setup() {
      const areaReference = ref<SelectableAreaExpose | null>(null)
      const activeSelected = ref<string[]>([])
      const disabledSelected = ref<string[]>(['item-1'])
      const emittedSelection = ref<string>('')
      const onSelected = (parameters: SelectableAreaEventParameters) => {
        emittedSelection.value = parameters.selected.join(',')
      }
      const applyExpose = () => {
        areaReference.value?.setSelected(['item-1', 'item-3'])
      }
      const resetExpose = () => {
        areaReference.value?.reset()
      }
      return { areaReference, activeSelected, disabledSelected, emittedSelection, onSelected, applyExpose, resetExpose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="applyExpose">Expose Select</button>
            <button class="wiki-storybook-button" @click="resetExpose">Expose Reset</button>
            <span data-testid="selectable-emitted">{{ emittedSelection }}</span>
          </div>
          <D1SelectableArea
            ref="areaReference"
            v-model:selected="activeSelected"
            active
            tag="section"
            @selected="onSelected"
          >
            <template #default="{ className, classClick, onClick, onKeydown }">
              <div class="wiki-storybook-flex">
                <div
                  v-for="item in 4"
                  :key="item"
                  tabindex="0"
                  :class="['wiki-storybook-item wiki-storybook-item--auto', className, classClick]"
                  :data-value="'item-' + item"
                  @click="onClick"
                  @keydown="onKeydown"
                >
                  Active {{ item }}
                </div>
              </div>
            </template>
          </D1SelectableArea>
          <span data-testid="selectable-disabled-model">{{ disabledSelected.join(',') }}</span>
          <D1SelectableArea
            v-model:selected="disabledSelected"
            disabled
          >
            <template #default="{ className, classClick, onClick }">
              <div class="wiki-storybook-flex">
                <div
                  v-for="item in 2"
                  :key="item"
                  :class="['wiki-storybook-item wiki-storybook-item--auto', className, classClick]"
                  :data-value="'item-' + item"
                  @click="onClick"
                >
                  Disabled {{ item }}
                </div>
              </div>
            </template>
          </D1SelectableArea>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const areas = canvasElement.querySelectorAll('.d1-selectableArea')
    await expect(areas.length).toBe(2)
    await expect(areas[0].tagName).toBe('SECTION')

    await step('Active mode click accumulation and keyboard Escape reset', async () => {
      await userEvent.click(canvas.getByText('Active 1'))
      await userEvent.click(canvas.getByText('Active 2'))
      await waitFor(() => {
        expect(canvas.getByTestId('selectable-emitted')).toHaveTextContent('item-1,item-2')
      })
      const activeItem = canvas.getByText('Active 1')
      activeItem.focus()
      await userEvent.keyboard('{Escape}')
      await waitFor(() => {
        expect(canvas.getByTestId('selectable-emitted')).toHaveTextContent('')
      })
    })

    await step('Disabled area ignores clicks', async () => {
      await userEvent.click(canvas.getByText('Disabled 2'))
      await expect(canvas.getByTestId('selectable-disabled-model')).toHaveTextContent('item-1')
    })

    await step('Programmatic setSelected and reset via expose', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Expose Select' }))
      await waitFor(() => {
        expect(canvas.getByTestId('selectable-emitted')).toHaveTextContent('item-1,item-3')
      })
      await userEvent.click(canvas.getByRole('button', { name: 'Expose Reset' }))
      await waitFor(() => {
        expect(canvas.getByTestId('selectable-emitted')).toHaveTextContent('')
      })
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{V as a,$ as i,Y as n,H as o,X as r,t};