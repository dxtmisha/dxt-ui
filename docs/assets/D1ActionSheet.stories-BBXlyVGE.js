import{n as L,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Mr as n,Pr as r,Tn as i,V as a,Vn as o,Yn as s,b,dr as l,fr as ee,or as u,rr as te,vi as ne,yi as d,z}from"./iframe-BzIxgMt0.js";import{n as re}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as p,t as ie}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{d as ae,f as oe,n as se,o as ce,s as le,t as ue}from"./wiki-B-HQl-Q9.js";import{n as de,r as et,t as tt}from"./ModalDesignAbstract-BlTf8kZo-Cg69_vs1.js";import{n as nt,t as rt}from"./Window-CDO_kuMB.js";import{n as it,t as m}from"./Bars-DMmFc-m6.js";import{n as at,t as ot}from"./Actions-D8v0WrvJ.js";var h,g,_;function v(){return(v=L((()=>{o(),b(),h=80,g=400,_=class{start;move;end;element;active=!1;resetTimer;activeElement;gestureSequence=0;constructor(e,t,n,r){this.start=e,this.move=t,this.end=n,this.element=r}touche=r();toucheMove=r();mouse=r();mouseMove=r();onTouch={onTouchstart:e=>{this.touche.value=e.targetTouches?.[0],this.mouse.value={x:this.touche.value?.clientX??0,y:this.touche.value?.clientY??0},this.update(e.target)},onTouchend:e=>this.reset(e.target),onTouchcancel:e=>this.reset(e.target),onTouchmove:e=>{let t=e.targetTouches?.[0];this.active&&this.mouse.value&&t&&(this.toucheMove.value=t,this.mouseMove.value={x:t.clientX,y:t.clientY},this.updateMove(e.target))}};onMouse={onMousedown:e=>{this.mouse.value={x:e.clientX,y:e.clientY},this.update(e.target)},onMouseup:e=>this.reset(e.target),onMousemove:e=>{this.active&&this.mouse.value&&(this.mouseMove.value={x:e.clientX,y:e.clientY},this.updateMove(e.target))}};destroy(){return this.resetData(this.activeElement??this.element?.value??null),this}getElement(e){return this.element?.value?this.element.value:i()&&e instanceof Element?e.closest(`[data-touch]`):null}getTypeX(e){return e>=h?`right`:e<=-80?`left`:`none`}getTypeY(e){return e>=h?`bottom`:e<=-80?`top`:`none`}update(e){let t=this.getElement(e);this.activeElement&&this.activeElement!==t&&(this.clearElementStyles(this.activeElement),this.clearResetTimer(),this.activeElement=void 0),this.gestureSequence++,this.toucheMove.value=void 0,this.mouseMove.value=void 0;let n=this.mouse.value;t&&n?(this.clearResetTimer(),this.active=!0,this.activeElement=t,t.style.setProperty(`--sys-touch-start-x`,`${n.x}px`),t.style.setProperty(`--sys-touch-start-y`,`${n.y}px`),t.style.removeProperty(`--sys-touch-move-x`),t.style.removeProperty(`--sys-touch-move-y`),z(this.start?.(n,this.touche.value)).catch(()=>{})):(this.active=!1,this.touche.value=void 0,this.mouse.value=void 0)}updateMove(e){let t=this.getElement(e)??this.activeElement??null,n=this.gestureSequence;this.callback(this.move).then(e=>{n===this.gestureSequence&&this.active&&t&&e&&(t.style.setProperty(`--sys-touch-move-x`,`${e.x}px`),t.style.setProperty(`--sys-touch-move-y`,`${e.y}px`))}).catch(()=>{})}reset(e){if(!this.active)return;this.active=!1;let t=this.getElement(e)??this.activeElement??null,n=this.gestureSequence,r=this.mouseMove.value!==void 0;this.callback(this.end).then(e=>{n===this.gestureSequence&&(this.clearResetTimer(),e||!r?this.resetData(t):this.resetTimer=setTimeout(()=>{this.resetTimer=void 0,n===this.gestureSequence&&this.resetData(t)},g))}).catch(()=>{n===this.gestureSequence&&this.resetData(t)})}resetData(e){this.gestureSequence++,this.active=!1,this.clearResetTimer(),this.activeElement=void 0,this.touche.value=void 0,this.toucheMove.value=void 0,this.mouse.value=void 0,this.mouseMove.value=void 0,this.clearElementStyles(e)}async callback(e){let t=this.mouse.value,n=this.mouseMove.value;if(t&&n){let r=n.x-t.x,i=n.y-t.y;if(!e||await z(e(this.getTypeX(r),this.getTypeY(i),r,i,t,n,this.touche.value,this.toucheMove.value)))return{x:r,y:i}}}clearElementStyles(e){e&&(e.style.removeProperty(`--sys-touch-start-x`),e.style.removeProperty(`--sys-touch-start-y`),e.style.removeProperty(`--sys-touch-move-x`),e.style.removeProperty(`--sys-touch-move-y`))}clearResetTimer(){this.resetTimer!==void 0&&(clearTimeout(this.resetTimer),this.resetTimer=void 0)}}})))()}var y,c,x;function S(){return(S=L((()=>{o(),v(),et(),ie(),y=class extends tt{props;touchEventConstructor;touchEventInstance;constructor(e,t,r,i,a,o,s){let{touchEvent:b=_,...l}=s??{};super(e,t,r,i,a,o,l,()=>({adaptive:`actionSheetRight`,...this.props.barsBackHide===void 0?{}:{closeButton:this.props.barsBackHide},...this.props.touchClose===void 0?{}:{closeMobileHide:this.props.touchClose}}),void 0,()=>({align:`auto`})),this.props=e,this.touchEventConstructor=b,this.scope?.active&&this.scope.run(()=>{n(()=>{this.destroyTouchEvent()})})}get touchBinds(){return this.props.touchClose?(this.touchEventInstance||=new this.touchEventConstructor(void 0,(e,t,n,r)=>r>=0,(e,t)=>t!==`bottom`||(this.i(`window`).expose.setOpen(!1).catch(()=>{}),!1)),this.touchEventInstance.onTouch):(this.destroyTouchEvent(),{})}destroyTouchEvent(){this.touchEventInstance?.destroy(),this.touchEventInstance=void 0}},c=class extends de{initItem(e=y){return this.createLogic(e)}initClasses(){return{main:{},title:this.naming.getSubClass(`title`),header:this.naming.getSubClass(`header`),body:this.naming.getSubClass(`body`),footer:this.naming.getSubClass(`footer`),touch:this.naming.getSubClass(`touch`),tab:this.naming.getSubClass(`tab`)}}initRender(){return this.item.i(`window`).render({control:this.renderControl,title:this.renderTitleTouch,default:this.renderDefault,footer:this.renderFooter},ee(this.getAttrs(),{class:this.classes?.value.main,style:this.styles?.value,...this.props.touchClose?{"data-touch":`touch`}:{}}))}renderTitleTouch=e=>{let t=this.renderTitle(e),n=this.item.touchBinds;return this.props.touchClose?[u(`div`,{key:`touch`,class:this.classes?.value.touch,...n},[u(`div`,{key:`tab`,class:this.classes?.value.tab,...p.hidden()}),...t])]:t}},x={barsBackHide:!0,touchClose:!0}})))()}var C,w;function T(){return(T=L((()=>{S(),C={width:[`sm`,`md`,`lg`,`auto`]},w={...x,windowAttrs:{adaptive:`actionSheet`},width:`md`}})))()}var E;function D(){return(D=L((()=>{o(),b(),S(),nt(),it(),at(),T(),E=te({name:`D1ActionSheet`,inheritAttrs:!1,__name:`D1ActionSheet`,props:l({disabled:{type:Boolean},autoClose:{type:Boolean},disableFocusReturn:{type:Boolean},windowAttrs:{},barsLabel:{},barsDescription:{},barsBackHide:{type:Boolean},barsHide:{type:Boolean},barsList:{},barsAttrs:{},actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},modelOpen:{type:Boolean},"onUpdate:open":{type:[Function,Array]},"onUpdate:modelOpen":{type:[Function,Array]},open:{type:Boolean},touchClose:{type:Boolean},width:{}},w),emits:[`window`,`bars`,`barsLite`,`barsTo`,`barsBack`,`actions`,`actionsLite`,`actionsTo`,`update:open`,`update:modelOpen`],setup(e,{expose:t,emit:n}){let r=e,i=s(()=>({main:{"d1-actionSheet":!0,[`d1-actionSheet--width--${r.width}`]:a(C.width,r.width)}})),o=s(()=>({})),b=new c(`d1.actionSheet`,r,{emits:n,classes:i,styles:o,components:{window:rt,bars:m,actions:ot},compMod:{window:{divider:!0}}}),l=b.render();return t(b.expose()),l}})})))()}var O;function k(){return(k=L((()=>{D(),O=E})))()}var A,j,M,N;function P(){return(P=L((()=>{ue(),T(),A=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`autoClose`,type:`boolean`},{name:`barsAttrs`,type:`ConstrBind<BarsProps>`},{name:`barsBackHide`,type:`boolean`},{name:`barsDescription`,type:`string`},{name:`barsHide`,type:`boolean`},{name:`barsLabel`,type:`string | number`},{name:`barsList`,type:`ConstrBind<ButtonProps>[]`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`modelOpen`,type:`boolean`},{name:`onUpdate:modelOpen`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:open`,type:`ModelUpdateHandler<boolean>`},{name:`open`,type:`boolean`},{name:`touchClose`,type:`boolean`},{name:`width`,type:`string`,option:[`sm`,`md`,`lg`,`auto`]},{name:`windowAttrs`,type:`ConstrBind<WindowProps>`}],j=[{name:`control`,description:`Control slot for window management/
Слот управления для управления окном`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`default`,description:`Default slot for main content/
Основной слот для главного содержимого`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`footer`,description:`Footer slot for window bottom/
Слот подвала для низа окна`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`header`,description:`Slot for the modal header / Слот для заголовка модального окна`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`title`,description:`Title slot for window header/
Слот заголовка для шапки окна`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]}],M=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`bars`,description:`Click event for bars/ Событие клика для панелей`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`barsBack`,description:`Back button click event for bars/ Событие клика кнопки назад для панелей`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`barsLite`,description:`Simple click event for bars/ Простое событие клика для панелей`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`barsTo`,description:`Route navigation of a bar button/ Переход по маршруту из кнопки панели`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelOpen`,description:`Update model open event/ Событие обновления открытия модели`,properties:[{name:`value`,type:`boolean`}]},{name:`update:open`,description:`Update open event/ Событие обновления открытия`,properties:[{name:`value`,type:`boolean`}]},{name:`window`,description:`Window event triggered on state change/ Событие окна при изменении состояния`,properties:[{name:`options`,type:`WindowEmitOptions`}]}],N={component:`ActionSheet`,props:A,slots:j,events:M,defaults:w,wikiDesign:se}})))()}var F;function I(){return(I=L((()=>{oe(),ce(),P(),F=new ae(N.component,N.props,N.defaults,N.wikiDesign,le,re)})))()}var t=e({ActionSheet:()=>W,ActionSheetAllSlots:()=>q,ActionSheetExpose:()=>J,ActionSheetTestBarsAndActionsStates:()=>X,ActionSheetTestEvents:()=>Z,ActionSheetTestWindowOptions:()=>Y,ActionSheetTouchClose:()=>K,ActionSheetVModel:()=>G,__namedExportsOrder:()=>Q,default:()=>U}),R,f,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=L((()=>{ne(),k(),I(),o(),d(),{expect:R,within:f,userEvent:B,waitFor:V,fireEvent:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/ActionSheet`,component:O,parameters:{design:`d1`,docs:{description:{component:F.getDescription()}}},argTypes:F.getWiki(),args:F.getValues()},W={render:e=>({components:{D1ActionSheet:O},setup:()=>({args:e}),template:`
      <D1ActionSheet v-bind="args">
        <template #control="{ binds }">
          <button class="wiki-storybook-button" v-bind="binds">Open Action Sheet</button>
        </template>

        <template #title>
          <div class="wiki-storybook-item--padding">
            <h3>Action Sheet Menu</h3>
          </div>
        </template>

        <template #default>
          <div class="wiki-storybook-item--padding">
            <h4>Mobile Action Sheet Component</h4>
            <p>The Action Sheet component provides a mobile-optimized interface for presenting users with contextual actions or choices. It supports swipe-down dismissal via <code>touchClose</code> and integrates seamlessly with Bars and Actions.</p>
          </div>
        </template>
      </D1ActionSheet>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.wiki-storybook-button`);await R(t).toBeInTheDocument(),await B.click(t),await V(async()=>{let e=document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`);await R(e).toBeInTheDocument(),await R(e).toHaveTextContent(`Action Sheet Menu`),await R(e?.querySelector(`.d1-actionSheet__touch`)).toBeInTheDocument(),await R(e?.querySelector(`.d1-actionSheet__tab`)).toHaveAttribute(`aria-hidden`,`true`)}),await B.keyboard(`{Escape}`),await V(async()=>{let e=document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`);await R(e).toBeNull()})}},G={name:`Двусторонняя привязка (v-model:open и v-model:modelOpen)`,render:()=>({components:{D1ActionSheet:O},setup(){return{openState:r(!1),modelOpenState:r(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button class="wiki-storybook-button" data-testid="sheet-open-vmodel" @click="openState = true">
              Open via v-model:open ({{ openState }})
            </button>
            <button class="wiki-storybook-button" data-testid="sheet-open-model" @click="modelOpenState = true">
              Open via v-model:modelOpen ({{ modelOpenState }})
            </button>
          </div>

          <D1ActionSheet v-model:open="openState">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Controlled Sheet (open)</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>Driven by external <code>v-model:open</code> binding.</p>
            </div>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-flex wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="sheet-close-vmodel">Close open</button>
              </div>
            </template>
          </D1ActionSheet>

          <D1ActionSheet v-model:modelOpen="modelOpenState">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Controlled Sheet (modelOpen)</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>Driven by external <code>v-model:modelOpen</code> binding.</p>
            </div>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-flex wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="sheet-close-model">Close modelOpen</button>
              </div>
            </template>
          </D1ActionSheet>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=f(e),r=n.getByTestId(`sheet-open-vmodel`),i=n.getByTestId(`sheet-open-model`);await t(`Open and close via v-model:open`,async()=>{await R(r).toHaveTextContent(`false`),await B.click(r),await V(async()=>{await R(r).toHaveTextContent(`true`),await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeInTheDocument(),await R(document.querySelector(`[data-testid="sheet-close-vmodel"]`)).toBeInTheDocument()}),await new Promise(e=>requestAnimationFrame(()=>e(void 0)));let e=document.querySelector(`[data-testid="sheet-close-vmodel"]`);await B.click(e),await V(async()=>{let e=document.querySelector(`.d1-actionSheet[data-status="hide"]`);e&&await H.transitionEnd(e),await R(r).toHaveTextContent(`false`)})}),await t(`Open and close via v-model:modelOpen`,async()=>{await R(i).toHaveTextContent(`false`),await B.click(i),await V(async()=>{await R(i).toHaveTextContent(`true`),await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeInTheDocument(),await R(document.querySelector(`[data-testid="sheet-close-model"]`)).toBeInTheDocument()}),await new Promise(e=>requestAnimationFrame(()=>e(void 0)));let e=document.querySelector(`[data-testid="sheet-close-model"]`);await B.click(e),await V(async()=>{let e=document.querySelector(`.d1-actionSheet[data-status="hide"]`);e&&await H.transitionEnd(e),await R(i).toHaveTextContent(`false`)})})}},K={name:`Закрытие жестом свайпа (touchClose)`,render:()=>({components:{D1ActionSheet:O},template:`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1ActionSheet :touchClose="true">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-touch-enabled" v-bind="binds">With touchClose (true)</button>
            </template>
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Swipe-to-Close Enabled</h3>
              </div>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Includes drag handle and downward swipe gesture.</div>
            </template>
          </D1ActionSheet>

          <D1ActionSheet :touchClose="false">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-touch-disabled" v-bind="binds">Without touchClose (false)</button>
            </template>
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Swipe-to-Close Disabled</h3>
              </div>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Omits the touch swipe wrapper and drag handle.</div>
            </template>
          </D1ActionSheet>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=f(e);await t(`Verify touchClose=true renders touch wrapper and decorative tab`,async()=>{await B.click(n.getByTestId(`sheet-touch-enabled`)),await V(async()=>{let e=document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`);await R(e).toBeInTheDocument(),await R(e?.querySelector(`.d1-actionSheet__touch`)).toBeInTheDocument(),await R(e?.querySelector(`.d1-actionSheet__tab`)).toHaveAttribute(`aria-hidden`,`true`)}),await B.keyboard(`{Escape}`),await V(async()=>{await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeNull()})}),await t(`Verify touchClose=false omits touch wrapper and drag handle`,async()=>{await B.click(n.getByTestId(`sheet-touch-disabled`)),await V(async()=>{let e=document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`);await R(e).toBeInTheDocument(),await R(e?.querySelector(`.d1-actionSheet__touch`)).toBeNull(),await R(e?.querySelector(`.d1-actionSheet__tab`)).toBeNull()}),await B.keyboard(`{Escape}`),await V(async()=>{await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeNull()})})}},q={name:`Демонстрация всех слотов`,render:()=>({components:{D1ActionSheet:O},template:`
        
        <D1ActionSheet>
          <template #control="{ binds }">
            <button class="wiki-storybook-button" data-testid="sheet-slots-trigger" v-bind="binds">Open Action Sheet with All Slots</button>
          </template>

          <template #title>
            <div class="wiki-storybook-item--padding">
              <h3>Title slot content</h3>
            </div>
          </template>

          <template #header>
            <div class="wiki-storybook-item--padding">
              <em>Header slot content</em>
            </div>
          </template>

          <template #default>
            <div class="wiki-storybook-item--padding">
              <p>Default body slot content.</p>
            </div>
          </template>

          <template #footer="{ classesWindow }">
            <div class="wiki-storybook-flex wiki-storybook-gap wiki-storybook-item--padding">
              <button :class="classesWindow.close" class="wiki-storybook-button wiki-storybook-button--text" data-testid="sheet-slots-close">Cancel</button>
              <button class="wiki-storybook-button">Confirm</button>
            </div>
          </template>
        </D1ActionSheet>
      
    `}),play:async({canvasElement:e})=>{let t=f(e);await B.click(t.getByTestId(`sheet-slots-trigger`)),await V(async()=>{let e=document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`);await R(e).toBeInTheDocument(),await R(e?.querySelector(`.d1-actionSheet__title`)).toHaveTextContent(`Title slot content`),await R(e?.querySelector(`.d1-actionSheet__header`)).toHaveTextContent(`Header slot content`),await R(e?.querySelector(`.d1-actionSheet__body`)).toHaveTextContent(`Default body slot content.`),await R(e?.querySelector(`.d1-actionSheet__footer`)).toHaveTextContent(`Confirm`)}),await new Promise(e=>requestAnimationFrame(()=>e(void 0)));let n=document.querySelector(`[data-testid="sheet-slots-close"]`);await B.click(n),await V(async()=>{await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeNull()})}},J={name:`Программное управление через expose`,render:()=>({components:{D1ActionSheet:O},setup(){let e=r(null),t=r(`closed`),n=()=>{t.value=e.value?.getOpen()?`open`:`closed`};return{sheetRef:e,statusText:t,onOpen:async()=>{await e.value?.toOpen(),n()},onClose:async()=>{await e.value?.toClose(),n()},onToggle:async()=>{await e.value?.toggle(),n()},onSetOpen:async()=>{await e.value?.setOpen(!0),n()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button class="wiki-storybook-button" data-testid="sheet-expose-open" @click="onOpen">toOpen()</button>
            <button class="wiki-storybook-button" data-testid="sheet-expose-close" @click="onClose">toClose()</button>
            <button class="wiki-storybook-button" data-testid="sheet-expose-toggle" @click="onToggle">toggle()</button>
            <button class="wiki-storybook-button" data-testid="sheet-expose-set-open" @click="onSetOpen">setOpen(true)</button>
          </div>
          <div class="wiki-storybook-card" data-testid="sheet-expose-status">Status: {{ statusText }}</div>

          <D1ActionSheet ref="sheetRef">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Expose Controlled Sheet</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>Controlled via exposed methods on template reference.</p>
            </div>
            <template #footer>
              <div class="wiki-storybook-flex wiki-storybook-gap wiki-storybook-item--padding">
                <button class="wiki-storybook-button" data-testid="sheet-expose-close-inside" @click="onClose">Close via toClose()</button>
                <button class="wiki-storybook-button" data-testid="sheet-expose-toggle-inside" @click="onToggle">Toggle via toggle()</button>
              </div>
            </template>
          </D1ActionSheet>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=f(e);await t(`Open via toOpen() and close via toClose()`,async()=>{await B.click(n.getByTestId(`sheet-expose-open`)),await V(async()=>{await R(n.getByTestId(`sheet-expose-status`)).toHaveTextContent(`Status: open`),await R(document.querySelector(`[data-testid="sheet-expose-close-inside"]`)).toBeInTheDocument()});let e=document.querySelector(`[data-testid="sheet-expose-close-inside"]`);await B.click(e),await V(async()=>{let e=document.querySelector(`.d1-actionSheet[data-status="hide"]`);e&&await H.transitionEnd(e),await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeNull()})}),await t(`Toggle open and closed via toggle()`,async()=>{await B.click(n.getByTestId(`sheet-expose-toggle`)),await V(async()=>{await R(n.getByTestId(`sheet-expose-status`)).toHaveTextContent(`Status: open`),await R(document.querySelector(`[data-testid="sheet-expose-toggle-inside"]`)).toBeInTheDocument()});let e=document.querySelector(`[data-testid="sheet-expose-toggle-inside"]`);await B.click(e),await V(async()=>{let e=document.querySelector(`.d1-actionSheet[data-status="hide"]`);e&&await H.transitionEnd(e),await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeNull()})})}},Y={name:`Тест: Опции окна (disabled, autoClose, disableFocusReturn, windowAttrs)`,render:()=>({components:{D1ActionSheet:O},template:`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1ActionSheet :windowAttrs="{ persistent: true }">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-test-persistent" v-bind="binds">Persistent</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Persistent sheet content</div>
            </template>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="sheet-test-persistent-close">Explicit Close</button>
              </div>
            </template>
          </D1ActionSheet>

          <D1ActionSheet disabled>
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-test-disabled" disabled v-bind="binds">Disabled</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Disabled sheet content</div>
            </template>
          </D1ActionSheet>

          <D1ActionSheet autoClose disableFocusReturn :barsBackHide="true">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-test-autoclose" v-bind="binds">Auto Close</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding" data-testid="sheet-test-autoclose-body">Click body to auto-close</div>
            </template>
          </D1ActionSheet>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=f(e);await t(`Verify disabled trigger is disabled`,async()=>{await R(n.getByTestId(`sheet-test-disabled`)).toBeDisabled()}),await t(`Verify persistent sheet ignores Escape and closes explicitly`,async()=>{await B.click(n.getByTestId(`sheet-test-persistent`)),await V(async()=>{await R(document.querySelector(`[data-testid="sheet-test-persistent-close"]`)).toBeInTheDocument()}),await B.keyboard(`{Escape}`),await R(document.querySelector(`[data-testid="sheet-test-persistent-close"]`)).toBeInTheDocument();let e=document.querySelector(`[data-testid="sheet-test-persistent-close"]`);await B.click(e),await V(async()=>{await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeNull()})}),await t(`Verify autoClose closes sheet on body click`,async()=>{await B.click(n.getByTestId(`sheet-test-autoclose`)),await V(async()=>{await R(document.querySelector(`[data-testid="sheet-test-autoclose-body"]`)).toBeInTheDocument()});let e=document.querySelector(`[data-testid="sheet-test-autoclose-body"]`);await B.click(e),await V(async()=>{await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeNull()})})}},X={name:`Тест: Скрытие Bars/Actions, attrs и граничный числовой 0`,render:()=>({components:{D1ActionSheet:O},setup(){return{zeroActions:[{label:0,value:0},{label:`OK`,value:`ok`}]}},template:`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1ActionSheet
            :barsLabel="0"
            :actionsList="zeroActions"
            :barsAttrs="{ 'data-testid': 'sheet-custom-bars' }"
            :actionsAttrs="{ 'data-testid': 'sheet-custom-actions' }"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-zero-trigger" v-bind="binds">Numeric 0 & Attrs</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Numeric 0 label and actions test</div>
            </template>
          </D1ActionSheet>

          <D1ActionSheet
            barsLabel="Hidden Header"
            :barsHide="true"
            :actionsList="zeroActions"
            :actionsHide="true"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-hidden-trigger" v-bind="binds">Hidden Bars & Actions</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Bars and actions hidden</div>
            </template>
          </D1ActionSheet>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=f(e);await t(`Verify numeric 0 and barsAttrs/actionsAttrs`,async()=>{await B.click(n.getByTestId(`sheet-zero-trigger`)),await V(async()=>{let e=document.querySelector(`[data-testid="sheet-custom-bars"]`),t=document.querySelector(`[data-testid="sheet-custom-actions"]`);await R(e).toBeInTheDocument(),await R(e).toHaveTextContent(`0`),await R(t).toBeInTheDocument(),await R(t).toHaveTextContent(`0`),await R(t).toHaveTextContent(`OK`)}),await B.keyboard(`{Escape}`),await V(async()=>{await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeNull()})}),await t(`Verify barsHide and actionsHide omit Bars and Actions`,async()=>{await B.click(n.getByTestId(`sheet-hidden-trigger`)),await V(async()=>{let e=document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`);await R(e).toBeInTheDocument(),await R(e).not.toHaveTextContent(`Hidden Header`),await R(e).not.toHaveTextContent(`OK`)}),await B.keyboard(`{Escape}`),await V(async()=>{await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeNull()})})}},Z={name:`Тест: События окна, Bars, Actions и моделей`,render:()=>({components:{D1ActionSheet:O},setup(){let e=r([]);return{eventLog:e,isOpen:r(!1),barsList:[{label:`Help`,value:`help`}],actionsList:[{label:`Submit`,value:`submit`}],onWindowEvent:t=>{e.value.push(`window:`+String(t.open))},onActionsEvent:(t,n)=>{e.value.push(`actions:`+String(n.value))},onActionsLiteEvent:t=>{e.value.push(`actionsLite:`+String(t.value))},onBarsEvent:(t,n)=>{e.value.push(`bars:`+String(n.value))},onBarsLiteEvent:t=>{e.value.push(`barsLite:`+String(t.value))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ActionSheet
            v-model:open="isOpen"
            barsLabel="Events Sheet"
            :barsList="barsList"
            :actionsList="actionsList"
            @window="onWindowEvent"
            @actions="onActionsEvent"
            @actionsLite="onActionsLiteEvent"
            @bars="onBarsEvent"
            @barsLite="onBarsLiteEvent"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-events-trigger" v-bind="binds">Trigger Events</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Event Tracker Action Sheet</div>
            </template>
          </D1ActionSheet>
          <span class="wiki-event-indicator" data-testid="sheet-events-log">open:{{ isOpen }}|{{ eventLog.join(',') }}</span>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=f(e);await B.click(t.getByTestId(`sheet-events-trigger`)),await V(async()=>{await R(t.getByTestId(`sheet-events-log`)).toHaveTextContent(`open:true`),await R(t.getByTestId(`sheet-events-log`)).toHaveTextContent(`window:true`)});let n=document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`),r=Array.from(n?.querySelectorAll(`button`)??[]),i=r.find(e=>e.textContent?.trim()===`Submit`),a=r.find(e=>e.textContent?.trim()===`Help`);await B.click(i),await B.click(a),await V(async()=>{let e=t.getByTestId(`sheet-events-log`);await R(e).toHaveTextContent(`actions:submit`),await R(e).toHaveTextContent(`actionsLite:submit`),await R(e).toHaveTextContent(`bars:help`),await R(e).toHaveTextContent(`barsLite:help`)}),await B.keyboard(`{Escape}`),await V(async()=>{await R(document.querySelector(`.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]`)).toBeNull()})}},Q=[`ActionSheet`,`ActionSheetVModel`,`ActionSheetTouchClose`,`ActionSheetAllSlots`,`ActionSheetExpose`,`ActionSheetTestWindowOptions`,`ActionSheetTestBarsAndActionsStates`,`ActionSheetTestEvents`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ActionSheet },
    setup: () => ({ args }),
    template: \`
      <D1ActionSheet v-bind="args">
        <template #control="{ binds }">
          <button class="wiki-storybook-button" v-bind="binds">Open Action Sheet</button>
        </template>

        <template #title>
          <div class="wiki-storybook-item--padding">
            <h3>Action Sheet Menu</h3>
          </div>
        </template>

        <template #default>
          <div class="wiki-storybook-item--padding">
            <h4>Mobile Action Sheet Component</h4>
            <p>The Action Sheet component provides a mobile-optimized interface for presenting users with contextual actions or choices. It supports swipe-down dismissal via <code>touchClose</code> and integrates seamlessly with Bars and Actions.</p>
          </div>
        </template>
      </D1ActionSheet>
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('.wiki-storybook-button')
    await expect(triggerButton).toBeInTheDocument()

    await userEvent.click(triggerButton!)
    await waitFor(async () => {
      const sheetElement = document.querySelector<HTMLElement>('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')
      await expect(sheetElement).toBeInTheDocument()
      await expect(sheetElement).toHaveTextContent('Action Sheet Menu')
      await expect(sheetElement?.querySelector('.d1-actionSheet__touch')).toBeInTheDocument()
      await expect(sheetElement?.querySelector('.d1-actionSheet__tab')).toHaveAttribute('aria-hidden', 'true')
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      const sheetElement = document.querySelector<HTMLElement>('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')
      await expect(sheetElement).toBeNull()
    })
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model:open и v-model:modelOpen)',
  render: () => ({
    components: { D1ActionSheet },
    setup() {
      const openState = ref(false)
      const modelOpenState = ref(false)
      return { openState, modelOpenState }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button class="wiki-storybook-button" data-testid="sheet-open-vmodel" @click="openState = true">
              Open via v-model:open ({{ openState }})
            </button>
            <button class="wiki-storybook-button" data-testid="sheet-open-model" @click="modelOpenState = true">
              Open via v-model:modelOpen ({{ modelOpenState }})
            </button>
          </div>

          <D1ActionSheet v-model:open="openState">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Controlled Sheet (open)</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>Driven by external <code>v-model:open</code> binding.</p>
            </div>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-flex wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="sheet-close-vmodel">Close open</button>
              </div>
            </template>
          </D1ActionSheet>

          <D1ActionSheet v-model:modelOpen="modelOpenState">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Controlled Sheet (modelOpen)</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>Driven by external <code>v-model:modelOpen</code> binding.</p>
            </div>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-flex wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="sheet-close-model">Close modelOpen</button>
              </div>
            </template>
          </D1ActionSheet>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const openButton = canvas.getByTestId('sheet-open-vmodel')
    const modelOpenButton = canvas.getByTestId('sheet-open-model')

    await step('Open and close via v-model:open', async () => {
      await expect(openButton).toHaveTextContent('false')
      await userEvent.click(openButton)
      await waitFor(async () => {
        await expect(openButton).toHaveTextContent('true')
        await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeInTheDocument()
        await expect(document.querySelector('[data-testid="sheet-close-vmodel"]')).toBeInTheDocument()
      })
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))

      const closeButton = document.querySelector<HTMLButtonElement>('[data-testid="sheet-close-vmodel"]')
      await userEvent.click(closeButton!)
      await waitFor(async () => {
        const hidingElement = document.querySelector<HTMLElement>('.d1-actionSheet[data-status="hide"]')
        if (hidingElement) {
          await fireEvent.transitionEnd(hidingElement)
        }
        await expect(openButton).toHaveTextContent('false')
      })
    })

    await step('Open and close via v-model:modelOpen', async () => {
      await expect(modelOpenButton).toHaveTextContent('false')
      await userEvent.click(modelOpenButton)
      await waitFor(async () => {
        await expect(modelOpenButton).toHaveTextContent('true')
        await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeInTheDocument()
        await expect(document.querySelector('[data-testid="sheet-close-model"]')).toBeInTheDocument()
      })
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))

      const closeButton = document.querySelector<HTMLButtonElement>('[data-testid="sheet-close-model"]')
      await userEvent.click(closeButton!)
      await waitFor(async () => {
        const hidingElement = document.querySelector<HTMLElement>('.d1-actionSheet[data-status="hide"]')
        if (hidingElement) {
          await fireEvent.transitionEnd(hidingElement)
        }
        await expect(modelOpenButton).toHaveTextContent('false')
      })
    })
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Закрытие жестом свайпа (touchClose)',
  render: () => ({
    components: { D1ActionSheet },
    template: \`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1ActionSheet :touchClose="true">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-touch-enabled" v-bind="binds">With touchClose (true)</button>
            </template>
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Swipe-to-Close Enabled</h3>
              </div>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Includes drag handle and downward swipe gesture.</div>
            </template>
          </D1ActionSheet>

          <D1ActionSheet :touchClose="false">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-touch-disabled" v-bind="binds">Without touchClose (false)</button>
            </template>
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Swipe-to-Close Disabled</h3>
              </div>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Omits the touch swipe wrapper and drag handle.</div>
            </template>
          </D1ActionSheet>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Verify touchClose=true renders touch wrapper and decorative tab', async () => {
      await userEvent.click(canvas.getByTestId('sheet-touch-enabled'))
      await waitFor(async () => {
        const sheetElement = document.querySelector<HTMLElement>('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')
        await expect(sheetElement).toBeInTheDocument()
        await expect(sheetElement?.querySelector('.d1-actionSheet__touch')).toBeInTheDocument()
        await expect(sheetElement?.querySelector('.d1-actionSheet__tab')).toHaveAttribute('aria-hidden', 'true')
      })
      await userEvent.keyboard('{Escape}')
      await waitFor(async () => {
        await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeNull()
      })
    })

    await step('Verify touchClose=false omits touch wrapper and drag handle', async () => {
      await userEvent.click(canvas.getByTestId('sheet-touch-disabled'))
      await waitFor(async () => {
        const sheetElement = document.querySelector<HTMLElement>('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')
        await expect(sheetElement).toBeInTheDocument()
        await expect(sheetElement?.querySelector('.d1-actionSheet__touch')).toBeNull()
        await expect(sheetElement?.querySelector('.d1-actionSheet__tab')).toBeNull()
      })
      await userEvent.keyboard('{Escape}')
      await waitFor(async () => {
        await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeNull()
      })
    })
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Демонстрация всех слотов',
  render: () => ({
    components: { D1ActionSheet },
    template: \`
        
        <D1ActionSheet>
          <template #control="{ binds }">
            <button class="wiki-storybook-button" data-testid="sheet-slots-trigger" v-bind="binds">Open Action Sheet with All Slots</button>
          </template>

          <template #title>
            <div class="wiki-storybook-item--padding">
              <h3>Title slot content</h3>
            </div>
          </template>

          <template #header>
            <div class="wiki-storybook-item--padding">
              <em>Header slot content</em>
            </div>
          </template>

          <template #default>
            <div class="wiki-storybook-item--padding">
              <p>Default body slot content.</p>
            </div>
          </template>

          <template #footer="{ classesWindow }">
            <div class="wiki-storybook-flex wiki-storybook-gap wiki-storybook-item--padding">
              <button :class="classesWindow.close" class="wiki-storybook-button wiki-storybook-button--text" data-testid="sheet-slots-close">Cancel</button>
              <button class="wiki-storybook-button">Confirm</button>
            </div>
          </template>
        </D1ActionSheet>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('sheet-slots-trigger'))

    await waitFor(async () => {
      const sheetElement = document.querySelector<HTMLElement>('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')
      await expect(sheetElement).toBeInTheDocument()
      await expect(sheetElement?.querySelector('.d1-actionSheet__title')).toHaveTextContent('Title slot content')
      await expect(sheetElement?.querySelector('.d1-actionSheet__header')).toHaveTextContent('Header slot content')
      await expect(sheetElement?.querySelector('.d1-actionSheet__body')).toHaveTextContent('Default body slot content.')
      await expect(sheetElement?.querySelector('.d1-actionSheet__footer')).toHaveTextContent('Confirm')
    })
    await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))

    const closeButton = document.querySelector<HTMLButtonElement>('[data-testid="sheet-slots-close"]')
    await userEvent.click(closeButton!)
    await waitFor(async () => {
      await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeNull()
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Программное управление через expose',
  render: () => ({
    components: { D1ActionSheet },
    setup() {
      const sheetRef = ref<ActionSheetExposeType | null>(null)
      const statusText = ref('closed')
      const syncStatus = () => {
        statusText.value = sheetRef.value?.getOpen() ? 'open' : 'closed'
      }
      const onOpen = async () => {
        await sheetRef.value?.toOpen()
        syncStatus()
      }
      const onClose = async () => {
        await sheetRef.value?.toClose()
        syncStatus()
      }
      const onToggle = async () => {
        await sheetRef.value?.toggle()
        syncStatus()
      }
      const onSetOpen = async () => {
        await sheetRef.value?.setOpen(true)
        syncStatus()
      }
      return { sheetRef, statusText, onOpen, onClose, onToggle, onSetOpen }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button class="wiki-storybook-button" data-testid="sheet-expose-open" @click="onOpen">toOpen()</button>
            <button class="wiki-storybook-button" data-testid="sheet-expose-close" @click="onClose">toClose()</button>
            <button class="wiki-storybook-button" data-testid="sheet-expose-toggle" @click="onToggle">toggle()</button>
            <button class="wiki-storybook-button" data-testid="sheet-expose-set-open" @click="onSetOpen">setOpen(true)</button>
          </div>
          <div class="wiki-storybook-card" data-testid="sheet-expose-status">Status: {{ statusText }}</div>

          <D1ActionSheet ref="sheetRef">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Expose Controlled Sheet</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>Controlled via exposed methods on template reference.</p>
            </div>
            <template #footer>
              <div class="wiki-storybook-flex wiki-storybook-gap wiki-storybook-item--padding">
                <button class="wiki-storybook-button" data-testid="sheet-expose-close-inside" @click="onClose">Close via toClose()</button>
                <button class="wiki-storybook-button" data-testid="sheet-expose-toggle-inside" @click="onToggle">Toggle via toggle()</button>
              </div>
            </template>
          </D1ActionSheet>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Open via toOpen() and close via toClose()', async () => {
      await userEvent.click(canvas.getByTestId('sheet-expose-open'))
      await waitFor(async () => {
        await expect(canvas.getByTestId('sheet-expose-status')).toHaveTextContent('Status: open')
        await expect(document.querySelector('[data-testid="sheet-expose-close-inside"]')).toBeInTheDocument()
      })

      const insideCloseButton = document.querySelector<HTMLButtonElement>('[data-testid="sheet-expose-close-inside"]')
      await userEvent.click(insideCloseButton!)
      await waitFor(async () => {
        const hidingElement = document.querySelector<HTMLElement>('.d1-actionSheet[data-status="hide"]')
        if (hidingElement) {
          await fireEvent.transitionEnd(hidingElement)
        }
        await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeNull()
      })
    })

    await step('Toggle open and closed via toggle()', async () => {
      await userEvent.click(canvas.getByTestId('sheet-expose-toggle'))
      await waitFor(async () => {
        await expect(canvas.getByTestId('sheet-expose-status')).toHaveTextContent('Status: open')
        await expect(document.querySelector('[data-testid="sheet-expose-toggle-inside"]')).toBeInTheDocument()
      })

      const insideToggleButton = document.querySelector<HTMLButtonElement>('[data-testid="sheet-expose-toggle-inside"]')
      await userEvent.click(insideToggleButton!)
      await waitFor(async () => {
        const hidingElement = document.querySelector<HTMLElement>('.d1-actionSheet[data-status="hide"]')
        if (hidingElement) {
          await fireEvent.transitionEnd(hidingElement)
        }
        await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeNull()
      })
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Опции окна (disabled, autoClose, disableFocusReturn, windowAttrs)',
  render: () => ({
    components: { D1ActionSheet },
    template: \`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1ActionSheet :windowAttrs="{ persistent: true }">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-test-persistent" v-bind="binds">Persistent</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Persistent sheet content</div>
            </template>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="sheet-test-persistent-close">Explicit Close</button>
              </div>
            </template>
          </D1ActionSheet>

          <D1ActionSheet disabled>
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-test-disabled" disabled v-bind="binds">Disabled</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Disabled sheet content</div>
            </template>
          </D1ActionSheet>

          <D1ActionSheet autoClose disableFocusReturn :barsBackHide="true">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-test-autoclose" v-bind="binds">Auto Close</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding" data-testid="sheet-test-autoclose-body">Click body to auto-close</div>
            </template>
          </D1ActionSheet>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Verify disabled trigger is disabled', async () => {
      await expect(canvas.getByTestId('sheet-test-disabled')).toBeDisabled()
    })

    await step('Verify persistent sheet ignores Escape and closes explicitly', async () => {
      await userEvent.click(canvas.getByTestId('sheet-test-persistent'))
      await waitFor(async () => {
        await expect(document.querySelector('[data-testid="sheet-test-persistent-close"]')).toBeInTheDocument()
      })

      await userEvent.keyboard('{Escape}')
      await expect(document.querySelector('[data-testid="sheet-test-persistent-close"]')).toBeInTheDocument()

      const closeButton = document.querySelector<HTMLButtonElement>('[data-testid="sheet-test-persistent-close"]')
      await userEvent.click(closeButton!)
      await waitFor(async () => {
        await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeNull()
      })
    })

    await step('Verify autoClose closes sheet on body click', async () => {
      await userEvent.click(canvas.getByTestId('sheet-test-autoclose'))
      await waitFor(async () => {
        await expect(document.querySelector('[data-testid="sheet-test-autoclose-body"]')).toBeInTheDocument()
      })

      const bodyElement = document.querySelector<HTMLElement>('[data-testid="sheet-test-autoclose-body"]')
      await userEvent.click(bodyElement!)
      await waitFor(async () => {
        await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeNull()
      })
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Скрытие Bars/Actions, attrs и граничный числовой 0',
  render: () => ({
    components: { D1ActionSheet },
    setup() {
      const zeroActions = [
        { label: 0, value: 0 },
        { label: 'OK', value: 'ok' }
      ]
      return { zeroActions }
    },
    template: \`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1ActionSheet
            :barsLabel="0"
            :actionsList="zeroActions"
            :barsAttrs="{ 'data-testid': 'sheet-custom-bars' }"
            :actionsAttrs="{ 'data-testid': 'sheet-custom-actions' }"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-zero-trigger" v-bind="binds">Numeric 0 & Attrs</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Numeric 0 label and actions test</div>
            </template>
          </D1ActionSheet>

          <D1ActionSheet
            barsLabel="Hidden Header"
            :barsHide="true"
            :actionsList="zeroActions"
            :actionsHide="true"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-hidden-trigger" v-bind="binds">Hidden Bars & Actions</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Bars and actions hidden</div>
            </template>
          </D1ActionSheet>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Verify numeric 0 and barsAttrs/actionsAttrs', async () => {
      await userEvent.click(canvas.getByTestId('sheet-zero-trigger'))
      await waitFor(async () => {
        const barsElement = document.querySelector<HTMLElement>('[data-testid="sheet-custom-bars"]')
        const actionsElement = document.querySelector<HTMLElement>('[data-testid="sheet-custom-actions"]')
        await expect(barsElement).toBeInTheDocument()
        await expect(barsElement).toHaveTextContent('0')
        await expect(actionsElement).toBeInTheDocument()
        await expect(actionsElement).toHaveTextContent('0')
        await expect(actionsElement).toHaveTextContent('OK')
      })

      await userEvent.keyboard('{Escape}')
      await waitFor(async () => {
        await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeNull()
      })
    })

    await step('Verify barsHide and actionsHide omit Bars and Actions', async () => {
      await userEvent.click(canvas.getByTestId('sheet-hidden-trigger'))
      await waitFor(async () => {
        const sheetElement = document.querySelector<HTMLElement>('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')
        await expect(sheetElement).toBeInTheDocument()
        await expect(sheetElement).not.toHaveTextContent('Hidden Header')
        await expect(sheetElement).not.toHaveTextContent('OK')
      })

      await userEvent.keyboard('{Escape}')
      await waitFor(async () => {
        await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeNull()
      })
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События окна, Bars, Actions и моделей',
  render: () => ({
    components: { D1ActionSheet },
    setup() {
      const eventLog = ref<string[]>([])
      const isOpen = ref(false)
      const barsList = [
        { label: 'Help', value: 'help' }
      ]
      const actionsList = [
        { label: 'Submit', value: 'submit' }
      ]
      const onWindowEvent = (options: WindowEmitOptions) => {
        eventLog.value.push('window:' + String(options.open))
      }
      const onActionsEvent = (_event: MouseEvent, value: EventClickValue) => {
        eventLog.value.push('actions:' + String(value.value))
      }
      const onActionsLiteEvent = (value: EventClickValue) => {
        eventLog.value.push('actionsLite:' + String(value.value))
      }
      const onBarsEvent = (_event: MouseEvent, value: EventClickValue) => {
        eventLog.value.push('bars:' + String(value.value))
      }
      const onBarsLiteEvent = (value: EventClickValue) => {
        eventLog.value.push('barsLite:' + String(value.value))
      }
      return {
        eventLog,
        isOpen,
        barsList,
        actionsList,
        onWindowEvent,
        onActionsEvent,
        onActionsLiteEvent,
        onBarsEvent,
        onBarsLiteEvent
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ActionSheet
            v-model:open="isOpen"
            barsLabel="Events Sheet"
            :barsList="barsList"
            :actionsList="actionsList"
            @window="onWindowEvent"
            @actions="onActionsEvent"
            @actionsLite="onActionsLiteEvent"
            @bars="onBarsEvent"
            @barsLite="onBarsLiteEvent"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="sheet-events-trigger" v-bind="binds">Trigger Events</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Event Tracker Action Sheet</div>
            </template>
          </D1ActionSheet>
          <span class="wiki-event-indicator" data-testid="sheet-events-log">open:{{ isOpen }}|{{ eventLog.join(',') }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByTestId('sheet-events-trigger'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('sheet-events-log')).toHaveTextContent('open:true')
      await expect(canvas.getByTestId('sheet-events-log')).toHaveTextContent('window:true')
    })

    const sheetElement = document.querySelector<HTMLElement>('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')
    const buttons = Array.from(sheetElement?.querySelectorAll('button') ?? [])
    const submitButton = buttons.find(button => button.textContent?.trim() === 'Submit')
    const helpButton = buttons.find(button => button.textContent?.trim() === 'Help')

    await userEvent.click(submitButton!)
    await userEvent.click(helpButton!)

    await waitFor(async () => {
      const logElement = canvas.getByTestId('sheet-events-log')
      await expect(logElement).toHaveTextContent('actions:submit')
      await expect(logElement).toHaveTextContent('actionsLite:submit')
      await expect(logElement).toHaveTextContent('bars:help')
      await expect(logElement).toHaveTextContent('barsLite:help')
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(document.querySelector('.d1-actionSheet[data-status="open"], .d1-actionSheet[data-status="flash"]')).toBeNull()
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{G as a,F as c,K as i,I as l,q as n,t as o,J as r,$ as s,W as t};