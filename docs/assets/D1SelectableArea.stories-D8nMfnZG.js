import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{$ as n,Bn as r,Ct as i,En as a,G as o,P as s,Rn as c,Tn as ee,an as te,bn as l,en as u,f as ne,gn as d,jn as f,mn as p,s as m,u as h,vn as g,vr as re,y as ie,yr as ae}from"./iframe-DVSrIVEG.js";import{t as oe}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as se,t as ce}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as le,t as _}from"./ModelInclude-DKfzDxuS-DHVMNB59.js";import{d as ue,f as de,n as v,o as et,s as y,t as tt}from"./wiki-DjMatuzr.js";var b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{ne(),p(),_(),ce(),b=class e{element;naming;list;id=`selectable-area--${o()}`;constructor(t,n){this.element=t,this.naming=n,this.list=e.getClassesList(n.getDesign())}isMain(e){return e instanceof Element&&!this.findItem(e)&&e.closest(`.${this.naming.getName()}`)===this.getElement()}static getClassesList(e){let t=`${e}-selectableArea`;return{body:`${t}__blockSelection`,show:`${t}__square--show`,selected:`${t}__item--selected`,click:`${t}__click`}}getElement(){return this.element.value}getId(){return this.id}getName(){return this.naming.getName()}getRect(){return this.element.value?.getBoundingClientRect()}setBlockSelection(e=!1){i()&&(e?document.body.classList.add(this.list.body):document.body.classList.remove(this.list.body))}findByValue(e){let t=String(e);return this.findItems().find(e=>e.dataset.value===t)}findClick(e){if(e instanceof Element)return e.closest(`.${this.id}.${this.list.click}, .${this.id} .${this.list.click}`)||void 0}findItem(e){if(e instanceof Element)return e.closest(`.${this.id}`)||void 0}findItems(){let e=this.element.value?.querySelectorAll(`.${this.id}`);return e?Array.from(e):[]}findSelection(){let e=this.element.value?.querySelectorAll(`.${this.id}.${this.list.selected}`);return e?Array.from(e):[]}},x=class extends h{classes;item;emits;constructor(e,t,n){super(),this.classes=e,this.item=t,this.emits=n}static is(e){return te(e)}on=()=>{this.emits&&(this.stop(),typeof requestAnimationFrame==`function`?this.startAnimationFrame(()=>{this.emitSelected()},!0):this.emitSelected())};onMounted=()=>{this.stopWatch(),this.registerWatch(f(this.item().item,this.on))};onUnmounted=()=>{this.stopAll()};stop(){this.stopAnimationFrame()}emitSelected(){let e=this.item().getNewArray(),t=this.classes();this.emits?.(`selected`,{items:t.findItems(),itemsSelected:t.findSelection(),selected:e,focus:e.length>0?e[e.length-1]:void 0})}},S=new Set([`mouseup`,`contextmenu`,`blur`,`touchend`,`touchcancel`,`pointercancel`]),C=class extends h{props;classes;item;square;isListeners=!1;pendingClient;constructor(e,t,n,r){super(),this.props=e,this.classes=t,this.item=n,this.square=r}get binds(){return{onKeydown:this.onKeydown,onMousedown:this.onMousedown,onTouchstart:this.onMousedown}}isEnd(e){return S.has(e.type)}isNoButtons(e){return e instanceof MouseEvent&&e.buttons===0}onClick=e=>{if(this.props.disabled)return;let t=e.target,n=this.classes();if(n.findClick(t)){let r=n.findItem(t)?.dataset.value;if(r!==void 0){i()&&window.getSelection()?.removeAllRanges();let t=e;this.selectValue(r,!!t.shiftKey,!!(t.ctrlKey||t.metaKey))}}};onKeydown=e=>{if(e.isComposing||this.props.disabled)return;let t=n(e);if(t===`Escape`)this.item().get().length>0&&(e.preventDefault(),this.item().reset());else if(t===`Enter`||t===` `||t===`Space`){let n=e.target,r=this.classes().findItem(n)?.dataset.value;r!==void 0&&((t===` `||t===`Space`)&&e.preventDefault(),this.selectValue(r,e.shiftKey,e.ctrlKey||e.metaKey))}};onMousedown=e=>{if(this.isListeners||this.props.active||this.props.disabled||e instanceof MouseEvent&&e.button!==0||e.ctrlKey||e.shiftKey)return;let t=this.classes();if(!t.isMain(e.target))return;let n=t.getRect();if(!n)return;e instanceof MouseEvent&&e.cancelable&&e.preventDefault(),i()&&window.getSelection()?.removeAllRanges();let r=e.metaKey?[...this.item().get()]:[],a=u(e);this.square().start({x:a.x-n.left,y:a.y-n.top},r),this.addListeners(),t.setBlockSelection(!0)};onMousemove=e=>{if(this.isEnd(e)||this.isNoButtons(e)){e.cancelable&&e.preventDefault(),e.stopPropagation(),this.flushPendingMove();let t=this.square();t.selectionBySquare(),t.end(),this.classes().setBlockSelection(!1),this.removeListeners(),this.item().set(t.getSelectedCurrent())}else this.scheduleMove(u(e))};onUnmounted=()=>{this.cancelMoveFrame(),this.isListeners&&(this.square().reset(),this.classes().setBlockSelection(!1),this.removeListeners())};addListeners(){i()&&(this.isListeners=!0,window.addEventListener(`mousemove`,this.onMousemove),window.addEventListener(`mouseup`,this.onMousemove),window.addEventListener(`contextmenu`,this.onMousemove),window.addEventListener(`blur`,this.onMousemove),window.addEventListener(`touchmove`,this.onMousemove,{passive:!1}),window.addEventListener(`touchend`,this.onMousemove,{passive:!1}),window.addEventListener(`touchcancel`,this.onMousemove,{passive:!1}),window.addEventListener(`pointercancel`,this.onMousemove))}removeListeners(){this.isListeners=!1,i()&&(window.removeEventListener(`mousemove`,this.onMousemove),window.removeEventListener(`mouseup`,this.onMousemove),window.removeEventListener(`contextmenu`,this.onMousemove),window.removeEventListener(`blur`,this.onMousemove),window.removeEventListener(`touchmove`,this.onMousemove),window.removeEventListener(`touchend`,this.onMousemove),window.removeEventListener(`touchcancel`,this.onMousemove),window.removeEventListener(`pointercancel`,this.onMousemove))}cancelMoveFrame(){this.stopAnimationFrame(),this.pendingClient=void 0}flushMove=()=>{let e=this.pendingClient;if(this.pendingClient=void 0,!e)return;let t=this.classes().getRect();if(!t)return;let n=this.square();n.move({x:e.x-t.left,y:e.y-t.top}),this.item().set(n.getSelectedCurrent())};flushPendingMove(){this.animationFrameStops?.length&&(this.stopAnimationFrame(),this.flushMove())}scheduleMove(e){this.pendingClient=e,this.animationFrameStops?.length||(typeof requestAnimationFrame==`function`?this.startAnimationFrame(this.flushMove,!0):this.flushMove())}selectValue(e,t,n){t?this.item().selectionByShift(e):n||this.props.active?this.item().selectionByMeta(e):this.item().selectionByClick(e)}},w=class extends h{props;classes;lastSelection;constructor(e,t){super(),this.props=e,this.classes=t,this.updateItemByProps()}item=c([]);get(){return this.item.value}getNewArray(){return[...this.item.value]}set=e=>{let t=[...s(e)];this.isSameSelection(t)||(this.item.value=t)};reset=()=>{this.lastSelection=void 0,this.item.value.length>0&&(this.item.value=[])};onMounted=()=>{this.stopWatch(),this.updateSelection(),this.registerWatch(f(()=>[this.props.selected,this.props.modelSelected],()=>{this.updateItemByProps(),this.updateSelection()},{deep:!0}),f(this.item,()=>this.updateSelection(),{deep:!0}))};onUnmounted=()=>{this.stopWatch(),this.lastSelection=void 0};selectionByClick(e){return this.lastSelection=this.classes().findByValue(e),this.isSameSelection([e])||(this.item.value=[e]),this}selectionByMeta(e){let t=[...this.item.value],n=t.indexOf(e);return n===-1?t.push(e):t.splice(n,1),this.item.value=t,this}selectionByShift(e){let t=String(e);if(this.lastSelection&&this.lastSelection.dataset.value!==t){let e=this.classes().findItems();if(e.includes(this.lastSelection)){let n=[],r=!1,i=!1;for(let a of e){let e=a.dataset.value;if((a===this.lastSelection||e===t)&&(r?i=!0:r=!0),r&&e!==void 0&&n.push(e),i)break}return this.isSameSelection(n)||(this.item.value=n),this}}return this.selectionByClick(e),this}isSameSelection(e){let t=this.item.value,n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}updateItemByProps(){let e=this.props.selected??this.props.modelSelected,t=e===void 0?[]:[...s(e)];return this.isSameSelection(t)||(this.item.value=t),this}updateSelection(){let e=new Set(this.item.value),t=this.classes(),n=t.findItems(),r=t.list.selected;for(let t of n){let n=t.dataset.value;n!==void 0&&e.has(n)?t.classList.add(r):t.classList.remove(r)}return this}},T=class{naming;classes;selectedStart=[];selectedCurrent=[];client={x:0,y:0};property;constructor(e,t){this.naming=e,this.classes=t,this.property={x:this.naming.getStyle(`square`,`x`),y:this.naming.getStyle(`square`,`y`),width:this.naming.getStyle(`square`,`width`),height:this.naming.getStyle(`square`,`height`)}}squareElement=r();getSelectedCurrent(){return this.selectedCurrent}getSquare(){return this.squareElement}updateSquare(e){let t=e.x-this.client.x,n=e.y-this.client.y,r=this.squareElement.value;r&&(r.style.setProperty(this.property.x,`${t<0?e.x:this.client.x}px`),r.style.setProperty(this.property.y,`${n<0?e.y:this.client.y}px`),r.style.setProperty(this.property.width,`${Math.abs(t)}px`),r.style.setProperty(this.property.height,`${Math.abs(n)}px`))}reset(){this.end(),this.selectedCurrent=[],this.client={x:0,y:0};let e=this.squareElement.value;e&&(e.style.removeProperty(this.property.x),e.style.removeProperty(this.property.y),e.style.removeProperty(this.property.width),e.style.removeProperty(this.property.height))}end(){this.selectedStart=[];let e=this.squareElement.value;e&&e.classList.remove(this.classes().list.show)}move(e){this.updateSquare(e),this.selectionBySquare()}selectionBySquare(){let e=this.squareElement.value;if(!e)return;let t=e.getBoundingClientRect(),n=this.classes().findItems(),r=new Set(this.selectedStart);for(let e of n){let n=e.dataset.value;if(n===void 0)continue;let i=e.getBoundingClientRect();i.right<t.left||i.bottom<t.top||i.left>t.right||i.top>t.bottom||(r.has(n)?r.delete(n):r.add(n))}this.selectedCurrent=Array.from(r)}start(e,t){let n=this.squareElement.value;this.client={...e},this.selectedStart=[...t],this.selectedCurrent=[...t],this.updateSquare(e),n&&n.classList.add(this.classes().list.show)}},E=class extends ie{constructorItems={classesData:{item:b,parameters:()=>[this.element,this.naming]},emit:{item:x,conditions:()=>x.is(this.emits),canCreate:()=>x.is(this.emits),parameters:()=>[()=>this.i(`classesData`),()=>this.i(`item`),this.emits]},events:{item:C,parameters:()=>[this.props,()=>this.i(`classesData`),()=>this.i(`item`),()=>this.i(`square`)]},item:{item:w,parameters:()=>[this.props,()=>this.i(`classesData`)]},model:{item:le,parameters:()=>[`selected`,this.emits,this.i(`item`).item]},square:{item:T,parameters:()=>[this.naming,()=>this.i(`classesData`)]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.i(`model`)}get binds(){return this.i(`events`).binds}get slotData(){let e=this.i(`classesData`),t=this.i(`events`);return{className:`${this.naming.getSubClass(`item`)} ${e.getId()}`,classSelection:e.list.selected,classClick:e.list.click,selected:this.i(`item`).get(),onClick:t.onClick,onKeydown:t.onKeydown}}get tag(){return this.props.tag?.trim()||`div`}setSelected=e=>{this.i(`item`).set(e)};reset=()=>{this.i(`item`).reset()}},D=class extends m{item;constructor(e,t,n,r=E){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderSquare=()=>l(`div`,{ref:this.item.i(`square`).squareElement,class:this.classes?.value.square,...se.hidden()});initClasses(){return{main:{},item:this.naming.getSubClass(`item`),square:this.naming.getSubClass(`square`)}}initExpose(){return{reset:this.item.reset,setSelected:this.item.setSelected}}initRender(){let e=[];return this.initSlot(`default`,e,this.item.slotData),e.push(this.renderSquare()),l(this.item.tag,a(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),e)}initStyles(){return{}}},O={tag:`div`}})))()}var A;function j(){return(j=e((()=>{k(),A={...O}})))()}var M;function N(){return(N=e((()=>{p(),k(),j(),M=g({name:`D1SelectableArea`,inheritAttrs:!1,__name:`D1SelectableArea`,props:ee({modelSelected:{},"onUpdate:selected":{type:Function},"onUpdate:modelSelected":{type:Function},disabled:{type:Boolean},active:{type:Boolean},selected:{},tag:{}},A),emits:[`update:selected`,`update:modelSelected`,`selected`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=d(()=>({main:{"d1-selectableArea":!0}})),o=d(()=>({})),s=new D(`d1.selectableArea`,i,{emits:r,classes:a,styles:o}),c=s.render();return t(s.expose()),c}})})))()}var P;function F(){return(F=e((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=e((()=>{tt(),j(),I=[{name:`active`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`modelSelected`,type:`string | string[]`},{name:`onUpdate:modelSelected`,type:`((value: string | string[]) => void)`},{name:`onUpdate:selected`,type:`((value: string | string[]) => void)`},{name:`selected`,type:`string | string[]`},{name:`tag`,type:`string`}],L=[{name:`default`,description:`Default slot containing the selectable children / Дефолтный слот, содержащий выделяемые дочерние элементы`,properties:[{name:`props`,type:`((props: SelectableAreaControl) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],R=[{name:`selected`,description:`Event triggered when items are selected / Событие, вызываемое при выборе элементов`,properties:[{name:`parameters`,type:`SelectableAreaEventParameters`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string[]`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string[]`}]}],z={component:`SelectableArea`,props:I,slots:L,events:R,defaults:A,wikiDesign:v}})))()}var V;function H(){return(H=e((()=>{de(),et(),B(),V=new ue(z.component,z.props,z.defaults,z.wikiDesign,y,oe)})))()}var nt=t({SelectableArea:()=>J,SelectableAreaBasic:()=>Y,SelectableAreaTestModesAndExpose:()=>Z,SelectableAreaVModel:()=>X,__namedExportsOrder:()=>Q,default:()=>q}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{re(),F(),H(),p(),ae(),{expect:U,within:W,userEvent:G,waitFor:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/SelectableArea`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},J={render:e=>({components:{D1SelectableArea:P},setup:()=>({args:e}),template:`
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
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-selectableArea`);await U(t).toBeInTheDocument();let n=e.querySelectorAll(`[data-value]`);await U(n.length).toBe(12)}},Y={name:`Базовый`,render:()=>({components:{D1SelectableArea:P},template:`
        
        <D1SelectableArea>
          <template #default="{ className, classClick, onClick }">
            <div class="wiki-storybook-group wiki-storybook-group--gapX3 wiki-storybook-item--paddingX2">
              <div
                v-for="item in 6"
                :key="item"
                :class="['wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center', className, classClick]"
                :data-value="'item-' + item"
                @click="onClick"
              >
                Item {{ item }}
              </div>
            </div>
          </template>
        </D1SelectableArea>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-value]`);await U(t.length).toBe(6),await G.click(t[0]),await U(e.querySelector(`.d1-selectableArea__square`)).toHaveAttribute(`aria-hidden`,`true`)}},X={name:`v-model`,render:()=>({components:{D1SelectableArea:P},setup(){return{selected:c([`item-2`,`item-3`])}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=W(e);await U(n.getByTestId(`selectable-model`)).toHaveTextContent(`item-2`),await t(`Reset selection via button`,async()=>{await G.click(n.getByRole(`button`,{name:`Reset`})),await U(n.getByTestId(`selectable-model`)).toHaveTextContent(`[]`)}),await t(`Select items 1-3 via button`,async()=>{await G.click(n.getByRole(`button`,{name:`Select 1-3`})),await U(n.getByTestId(`selectable-model`)).toHaveTextContent(`item-1`)})}},Z={name:`Тест: Режимы active, disabled, tag, события и методы expose`,render:()=>({components:{D1SelectableArea:P},setup(){let e=c(null),t=c([]),n=c([`item-1`]),r=c(``);return{areaReference:e,activeSelected:t,disabledSelected:n,emittedSelection:r,onSelected:e=>{r.value=e.selected.join(`,`)},applyExpose:()=>{e.value?.setSelected([`item-1`,`item-3`])},resetExpose:()=>{e.value?.reset()}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=W(e),r=e.querySelectorAll(`.d1-selectableArea`);await U(r.length).toBe(2),await U(r[0].tagName).toBe(`SECTION`),await t(`Active mode click accumulation and keyboard Escape reset`,async()=>{await G.click(n.getByText(`Active 1`)),await G.click(n.getByText(`Active 2`)),await K(()=>{U(n.getByTestId(`selectable-emitted`)).toHaveTextContent(`item-1,item-2`)}),n.getByText(`Active 1`).focus(),await G.keyboard(`{Escape}`),await K(()=>{U(n.getByTestId(`selectable-emitted`)).toHaveTextContent(``)})}),await t(`Disabled area ignores clicks`,async()=>{await G.click(n.getByText(`Disabled 2`)),await U(n.getByTestId(`selectable-disabled-model`)).toHaveTextContent(`item-1`)}),await t(`Programmatic setSelected and reset via expose`,async()=>{await G.click(n.getByRole(`button`,{name:`Expose Select`})),await K(()=>{U(n.getByTestId(`selectable-emitted`)).toHaveTextContent(`item-1,item-3`)}),await G.click(n.getByRole(`button`,{name:`Expose Reset`})),await K(()=>{U(n.getByTestId(`selectable-emitted`)).toHaveTextContent(``)})})}},Q=[`SelectableArea`,`SelectableAreaBasic`,`SelectableAreaVModel`,`SelectableAreaTestModesAndExpose`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Базовый',
  render: () => ({
    components: { D1SelectableArea },
    template: \`
        
        <D1SelectableArea>
          <template #default="{ className, classClick, onClick }">
            <div class="wiki-storybook-group wiki-storybook-group--gapX3 wiki-storybook-item--paddingX2">
              <div
                v-for="item in 6"
                :key="item"
                :class="['wiki-storybook-item wiki-storybook-item--squared--xs wiki-storybook-item--center', className, classClick]"
                :data-value="'item-' + item"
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
    const items = canvasElement.querySelectorAll('[data-value]')
    await expect(items.length).toBe(6)
    await userEvent.click(items[0])
    await expect(canvasElement.querySelector('.d1-selectableArea__square')).toHaveAttribute('aria-hidden', 'true')
  }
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
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,X as i,J as n,V as o,Y as r,H as s,nt as t};