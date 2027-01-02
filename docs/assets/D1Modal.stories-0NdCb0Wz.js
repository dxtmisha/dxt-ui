import{n as L,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,V as p,Vn as i,Yn as a,b,bi as s,dr as c,rr as l,yi as u}from"./iframe-DcaNqZNv.js";import{n as ee}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{a as te,d as ne,f as re,l as ie,n as d,o,r,t as m}from"./wiki-_4Is9OVk.js";import{n as ae,r as h,t as oe}from"./ModalDesignAbstract-CC395XmF-DWtlCftj.js";import{n as se,t as ce}from"./Window-BzcuHEmU.js";import{n as le,t as g}from"./Bars-I9O7Rr42.js";import{n as _,t as v}from"./Actions-DjYgcVtT.js";var y,f,x;function S(){return(S=L((()=>{h(),y=class extends oe{constructor(e,t,n,p,i,a,b){super(e,t,n,p,i,a,b,()=>({adaptive:`modal`,...this.props.image===void 0?{}:{image:this.props.image},...this.props.imageAttrs===void 0?{}:{imageAttrs:this.props.imageAttrs},...this.props.imagePosition===void 0?{}:{imagePosition:this.props.imagePosition},...this.props.barsBackHide===void 0?{}:{closeButton:this.props.barsBackHide}}))}},f=class extends ae{initClasses(){return{main:{},title:this.naming.getSubClass(`title`),header:this.naming.getSubClass(`header`),body:this.naming.getSubClass(`body`),footer:this.naming.getSubClass(`footer`)}}initItem(e=y){return this.createLogic(e)}},x={barsBackHide:!0,imagePosition:`top`}})))()}var C,w;function T(){return(T=L((()=>{S(),C={imagePosition:[`top`,`left`,`adaptiveSm`,`adaptiveMd`,`adaptiveLg`,`adaptiveXl`,`adaptive2xl`],width:[`sm`,`md`,`lg`,`xl`,`auto`]},w={...x,imagePosition:`top`,width:`md`}})))()}var E;function D(){return(D=L((()=>{i(),b(),S(),se(),le(),_(),T(),E=l({name:`D1Modal`,inheritAttrs:!1,__name:`D1Modal`,props:c({disabled:{type:Boolean},autoClose:{type:Boolean},disableFocusReturn:{type:Boolean},windowAttrs:{},barsLabel:{},barsDescription:{},barsBackHide:{type:Boolean},barsHide:{type:Boolean},barsList:{},barsAttrs:{},actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},image:{},imageAttrs:{},modelOpen:{type:Boolean},"onUpdate:open":{type:[Function,Array]},"onUpdate:modelOpen":{type:[Function,Array]},open:{type:Boolean},imagePosition:{},width:{}},w),emits:[`window`,`bars`,`barsLite`,`barsTo`,`barsBack`,`actions`,`actionsLite`,`actionsTo`,`update:open`,`update:modelOpen`],setup(e,{expose:t,emit:n}){let i=e,b=a(()=>({main:{"d1-modal":!0,[`d1-modal--imagePosition--${i.imagePosition}`]:p(C.imagePosition,i.imagePosition),[`d1-modal--width--${i.width}`]:p(C.width,i.width)}})),s=a(()=>({})),c=new f(`d1.modal`,i,{emits:n,classes:b,styles:s,components:{window:ce,bars:g,actions:v}}),l=c.render();return t(c.expose()),l}})})))()}var O;function k(){return(k=L((()=>{D(),O=E})))()}var A,j,M,N;function P(){return(P=L((()=>{m(),T(),A=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`autoClose`,type:`boolean`},{name:`barsAttrs`,type:`ConstrBind<BarsProps>`},{name:`barsBackHide`,type:`boolean`},{name:`barsDescription`,type:`string`},{name:`barsHide`,type:`boolean`},{name:`barsLabel`,type:`string | number`},{name:`barsList`,type:`ConstrBind<ButtonProps>[]`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`imagePosition`,type:`string`,option:[`top`,`left`,`adaptiveSm`,`adaptiveMd`,`adaptiveLg`,`adaptiveXl`,`adaptive2xl`]},{name:`modelOpen`,type:`boolean`},{name:`onUpdate:modelOpen`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:open`,type:`ModelUpdateHandler<boolean>`},{name:`open`,type:`boolean`},{name:`width`,type:`string`,option:[`sm`,`md`,`lg`,`xl`,`auto`]},{name:`windowAttrs`,type:`ConstrBind<WindowProps>`}],j=[{name:`control`,description:`Control slot for window management/
Слот управления для управления окном`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`default`,description:`Default slot for main content/
Основной слот для главного содержимого`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`footer`,description:`Footer slot for window bottom/
Слот подвала для низа окна`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`header`,description:`Slot for the modal header / Слот для заголовка модального окна`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`title`,description:`Title slot for window header/
Слот заголовка для шапки окна`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]}],M=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`bars`,description:`Click event for bars/ Событие клика для панелей`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`barsBack`,description:`Back button click event for bars/ Событие клика кнопки назад для панелей`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`barsLite`,description:`Simple click event for bars/ Простое событие клика для панелей`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`barsTo`,description:`Route navigation of a bar button/ Переход по маршруту из кнопки панели`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelOpen`,description:`Update model open event/ Событие обновления открытия модели`,properties:[{name:`value`,type:`boolean`}]},{name:`update:open`,description:`Update open event/ Событие обновления открытия`,properties:[{name:`value`,type:`boolean`}]},{name:`window`,description:`Window event triggered on state change/ Событие окна при изменении состояния`,properties:[{name:`options`,type:`WindowEmitOptions`}]}],N={component:`Modal`,props:A,slots:j,events:M,defaults:w,wikiDesign:d}})))()}var F;function I(){return(I=L((()=>{re(),o(),P(),F=new ne(N.component,N.props,N.defaults,N.wikiDesign,ie,ee)})))()}var t=e({Modal:()=>W,ModalAllSlots:()=>K,ModalExpose:()=>q,ModalTestBarsAndActionsStates:()=>Y,ModalTestEvents:()=>Z,ModalTestImagePositions:()=>X,ModalTestWindowOptions:()=>J,ModalVModel:()=>G,__namedExportsOrder:()=>Q,default:()=>U}),R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=L((()=>{u(),k(),I(),i(),o(),s(),{expect:R,within:z,userEvent:B,waitFor:V,fireEvent:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/Modal`,component:O,parameters:{design:`d1`,docs:{description:{component:F.getDescription()}}},argTypes:F.getWiki(),args:F.getValues()},W={render:e=>({components:{D1Modal:O},setup:()=>({args:e}),template:`
      <D1Modal v-bind="args">
        <template #control="{ binds }">
          <button class="wiki-storybook-button" v-bind="binds">Open Modal</button>
        </template>

        <template #default>
          <h4>Modal Component Overview</h4>
          <p>Modal is a specialized wrapper around the Window component with preset adaptive mode set to modal. It provides a simplified API for creating centered modal dialogs with integrated Bars and Actions.</p>

          <p>The component automatically handles common modal dialog scenarios including confirmations, forms, alerts, and content previews. It manages focus, scroll behavior, and keyboard navigation across devices.</p>

          <h4>Relationship with Window</h4>
          <p>Modal is built on Window with <code>adaptive="modal"</code> preset, simplifying usage for standard dialog scenarios while allowing full customization via <code>windowAttrs</code>.</p>
        </template>
      </D1Modal>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.wiki-storybook-button`);await R(t).toBeInTheDocument(),await B.click(t),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeInTheDocument(),await R(e).toHaveTextContent(`Modal Component Overview`)}),await B.keyboard(`{Escape}`),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeNull()})}},G={name:`Двусторонняя привязка (v-model:open и v-model:modelOpen)`,render:()=>({components:{D1Modal:O},setup(){return{openState:n(!1),modelOpenState:n(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button class="wiki-storybook-button" data-testid="open-vmodel" @click="openState = true">
              Open via v-model:open ({{ openState }})
            </button>
            <button class="wiki-storybook-button" data-testid="open-model-open" @click="modelOpenState = true">
              Open via v-model:modelOpen ({{ modelOpenState }})
            </button>
          </div>

          <D1Modal v-model:open="openState">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Controlled Modal (open)</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>This modal is controlled via <code>v-model:open</code> binding.</p>
            </div>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-flex wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="close-vmodel">Close open</button>
              </div>
            </template>
          </D1Modal>

          <D1Modal v-model:modelOpen="modelOpenState">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Controlled Modal (modelOpen)</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>This modal is controlled via <code>v-model:modelOpen</code> binding.</p>
            </div>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-flex wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="close-model-open">Close modelOpen</button>
              </div>
            </template>
          </D1Modal>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=z(e),p=n.getByTestId(`open-vmodel`),i=n.getByTestId(`open-model-open`);await t(`Open and close via v-model:open`,async()=>{await R(p).toHaveTextContent(`false`),await B.click(p),await V(async()=>{await R(p).toHaveTextContent(`true`);let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeInTheDocument(),await R(document.querySelector(`[data-testid="close-vmodel"]`)).toBeInTheDocument()}),await new Promise(e=>requestAnimationFrame(()=>e(void 0)));let e=document.querySelector(`[data-testid="close-vmodel"]`);await B.click(e),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="hide"]`);e&&await H.transitionEnd(e),await R(p).toHaveTextContent(`false`)})}),await t(`Open and close via v-model:modelOpen`,async()=>{await R(i).toHaveTextContent(`false`),await B.click(i),await V(async()=>{await R(i).toHaveTextContent(`true`);let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeInTheDocument(),await R(document.querySelector(`[data-testid="close-model-open"]`)).toBeInTheDocument()}),await new Promise(e=>requestAnimationFrame(()=>e(void 0)));let e=document.querySelector(`[data-testid="close-model-open"]`);await B.click(e),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="hide"]`);e&&await H.transitionEnd(e),await R(i).toHaveTextContent(`false`)})})}},K={name:`Демонстрация всех слотов`,render:()=>({components:{D1Modal:O},template:`
        
        <D1Modal>
          <template #control="{ binds }">
            <button class="wiki-storybook-button" data-testid="slots-trigger" v-bind="binds">Open Modal with All Slots</button>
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
              <p>Default body slot content describing the purpose of the dialog.</p>
            </div>
          </template>

          <template #footer="{ classesWindow }">
            <div class="wiki-storybook-flex wiki-storybook-gap wiki-storybook-item--padding">
              <button :class="classesWindow.close" class="wiki-storybook-button wiki-storybook-button--text" data-testid="slots-close">Cancel</button>
              <button class="wiki-storybook-button">Confirm</button>
            </div>
          </template>
        </D1Modal>
      
    `}),play:async({canvasElement:e})=>{let t=z(e).getByTestId(`slots-trigger`);await R(t).toBeInTheDocument(),await B.click(t),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeInTheDocument(),await R(e?.querySelector(`.d1-modal__title`)).toHaveTextContent(`Title slot content`),await R(e?.querySelector(`.d1-modal__header`)).toHaveTextContent(`Header slot content`),await R(e?.querySelector(`.d1-modal__body`)).toHaveTextContent(`Default body slot content`),await R(e?.querySelector(`.d1-modal__footer`)).toHaveTextContent(`Confirm`)}),await new Promise(e=>requestAnimationFrame(()=>e(void 0)));let n=document.querySelector(`[data-testid="slots-close"]`);await B.click(n),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeNull()})}},q={name:`Программное управление через expose`,render:()=>({components:{D1Modal:O},setup(){let e=n(null),t=n(`closed`),p=()=>{t.value=e.value?.getOpen()?`open`:`closed`};return{modalRef:e,statusText:t,onOpen:async()=>{await e.value?.toOpen(),p()},onClose:async()=>{await e.value?.toClose(),p()},onToggle:async()=>{await e.value?.toggle(),p()},onSetOpen:async()=>{await e.value?.setOpen(!0),p()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button class="wiki-storybook-button" data-testid="expose-open" @click="onOpen">toOpen()</button>
            <button class="wiki-storybook-button" data-testid="expose-close" @click="onClose">toClose()</button>
            <button class="wiki-storybook-button" data-testid="expose-toggle" @click="onToggle">toggle()</button>
            <button class="wiki-storybook-button" data-testid="expose-set-open" @click="onSetOpen">setOpen(true)</button>
          </div>
          <div class="wiki-storybook-card" data-testid="expose-status">Status: {{ statusText }}</div>

          <D1Modal ref="modalRef">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Expose Controlled Modal</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>This modal is opened and closed using exposed methods on its template reference.</p>
            </div>
            <template #footer>
              <div class="wiki-storybook-flex wiki-storybook-gap wiki-storybook-item--padding">
                <button class="wiki-storybook-button" data-testid="expose-close-inside" @click="onClose">Close via toClose()</button>
                <button class="wiki-storybook-button" data-testid="expose-toggle-inside" @click="onToggle">Toggle via toggle()</button>
              </div>
            </template>
          </D1Modal>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=z(e);await t(`Open via toOpen() and close via toClose()`,async()=>{await B.click(n.getByTestId(`expose-open`)),await V(async()=>{await R(n.getByTestId(`expose-status`)).toHaveTextContent(`Status: open`),await R(document.querySelector(`[data-testid="expose-close-inside"]`)).toBeInTheDocument()});let e=document.querySelector(`[data-testid="expose-close-inside"]`);await B.click(e),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="hide"]`);e&&await H.transitionEnd(e);let t=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(t).toBeNull()})}),await t(`Toggle open and closed via toggle()`,async()=>{await B.click(n.getByTestId(`expose-toggle`)),await V(async()=>{await R(n.getByTestId(`expose-status`)).toHaveTextContent(`Status: open`),await R(document.querySelector(`[data-testid="expose-toggle-inside"]`)).toBeInTheDocument()});let e=document.querySelector(`[data-testid="expose-toggle-inside"]`);await B.click(e),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="hide"]`);e&&await H.transitionEnd(e);let t=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(t).toBeNull()})})}},J={name:`Тест: Опции окна (disabled, autoClose, disableFocusReturn, windowAttrs)`,render:()=>({components:{D1Modal:O},template:`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Modal :windowAttrs="{ persistent: true }">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-persistent" v-bind="binds">Persistent</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Persistent modal content</div>
            </template>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="test-persistent-close">Explicit Close</button>
              </div>
            </template>
          </D1Modal>

          <D1Modal disabled>
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-disabled" disabled v-bind="binds">Disabled</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Disabled modal content</div>
            </template>
          </D1Modal>

          <D1Modal autoClose disableFocusReturn :barsBackHide="true">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-autoclose" v-bind="binds">Auto Close</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding" data-testid="test-autoclose-body">Click body to auto-close</div>
            </template>
          </D1Modal>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=z(e);await t(`Verify disabled trigger is disabled`,async()=>{await R(n.getByTestId(`test-disabled`)).toBeDisabled()}),await t(`Verify persistent modal ignores Escape and closes explicitly`,async()=>{await B.click(n.getByTestId(`test-persistent`)),await V(async()=>{await R(document.querySelector(`[data-testid="test-persistent-close"]`)).toBeInTheDocument()}),await B.keyboard(`{Escape}`),await R(document.querySelector(`[data-testid="test-persistent-close"]`)).toBeInTheDocument();let e=document.querySelector(`[data-testid="test-persistent-close"]`);await B.click(e),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeNull()})}),await t(`Verify autoClose modal closes on body click`,async()=>{await B.click(n.getByTestId(`test-autoclose`)),await V(async()=>{await R(document.querySelector(`[data-testid="test-autoclose-body"]`)).toBeInTheDocument()});let e=document.querySelector(`[data-testid="test-autoclose-body"]`);await B.click(e),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeNull()})})}},Y={name:`Тест: Скрытие Bars/Actions, attrs и граничный числовой 0`,render:()=>({components:{D1Modal:O},setup(){return{zeroActions:[{label:0,value:0},{label:`OK`,value:`ok`}]}},template:`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Modal
            :barsLabel="0"
            :actionsList="zeroActions"
            :barsAttrs="{ 'data-testid': 'custom-bars-attr' }"
            :actionsAttrs="{ 'data-testid': 'custom-actions-attr' }"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-zero-trigger" v-bind="binds">Numeric 0 & Attrs</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Numeric 0 label and actions test</div>
            </template>
          </D1Modal>

          <D1Modal
            barsLabel="Hidden Header"
            :barsHide="true"
            :actionsList="zeroActions"
            :actionsHide="true"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-hidden-trigger" v-bind="binds">Hidden Bars & Actions</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Bars and actions hidden</div>
            </template>
          </D1Modal>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=z(e);await t(`Verify numeric 0 and barsAttrs/actionsAttrs`,async()=>{await B.click(n.getByTestId(`test-zero-trigger`)),await V(async()=>{let e=document.querySelector(`[data-testid="custom-bars-attr"]`),t=document.querySelector(`[data-testid="custom-actions-attr"]`);await R(e).toBeInTheDocument(),await R(e).toHaveTextContent(`0`),await R(t).toBeInTheDocument(),await R(t).toHaveTextContent(`0`),await R(t).toHaveTextContent(`OK`)}),await B.keyboard(`{Escape}`),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeNull()})}),await t(`Verify barsHide and actionsHide omit Bars and Actions`,async()=>{await B.click(n.getByTestId(`test-hidden-trigger`)),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeInTheDocument(),await R(e).not.toHaveTextContent(`Hidden Header`),await R(e).not.toHaveTextContent(`OK`)}),await B.keyboard(`{Escape}`),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeNull()})})}},X={name:`Тест: Варианты позиции изображения и imageAttrs`,render:()=>({components:{D1Modal:O},setup(){return{image1:te,image2:r}},template:`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Modal
            :image="image1"
            imagePosition="top"
            :imageAttrs="{ alt: 'Top banner image' }"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-img-top" v-bind="binds">Image Top</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Top image content</div>
            </template>
          </D1Modal>

          <D1Modal
            :image="image2"
            imagePosition="left"
            :imageAttrs="{ alt: 'Left banner image' }"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-img-left" v-bind="binds">Image Left</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Left image content</div>
            </template>
          </D1Modal>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=z(e);await B.click(t.getByTestId(`test-img-top`)),await V(async()=>{let e=document.querySelector(`.d1-modal--imagePosition--top[data-status="open"], .d1-modal--imagePosition--top[data-status="flash"]`);await R(e).toBeInTheDocument()}),await B.keyboard(`{Escape}`),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeNull()}),await B.click(t.getByTestId(`test-img-left`)),await V(async()=>{let e=document.querySelector(`.d1-modal--imagePosition--left[data-status="open"], .d1-modal--imagePosition--left[data-status="flash"]`);await R(e).toBeInTheDocument()}),await B.keyboard(`{Escape}`),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeNull()})}},Z={name:`Тест: События окна, Bars, Actions и моделей`,render:()=>({components:{D1Modal:O},setup(){let e=n([]);return{eventLog:e,isOpen:n(!1),barsList:[{label:`Help`,value:`help`}],actionsList:[{label:`Submit`,value:`submit`}],onWindowEvent:t=>{e.value.push(`window:`+String(t.open))},onActionsEvent:(t,n)=>{e.value.push(`actions:`+String(n.value))},onActionsLiteEvent:t=>{e.value.push(`actionsLite:`+String(t.value))},onBarsEvent:(t,n)=>{e.value.push(`bars:`+String(n.value))},onBarsLiteEvent:t=>{e.value.push(`barsLite:`+String(t.value))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Modal
            v-model:open="isOpen"
            barsLabel="Events Modal"
            :barsList="barsList"
            :actionsList="actionsList"
            @window="onWindowEvent"
            @actions="onActionsEvent"
            @actionsLite="onActionsLiteEvent"
            @bars="onBarsEvent"
            @barsLite="onBarsLiteEvent"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-events-trigger" v-bind="binds">Trigger Events</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Event Tracker Modal</div>
            </template>
          </D1Modal>
          <span class="wiki-event-indicator" data-testid="test-events-log">open:{{ isOpen }}|{{ eventLog.join(',') }}</span>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=z(e);await B.click(t.getByTestId(`test-events-trigger`)),await V(async()=>{await R(t.getByTestId(`test-events-log`)).toHaveTextContent(`open:true`),await R(t.getByTestId(`test-events-log`)).toHaveTextContent(`window:true`)});let n=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`),p=Array.from(n?.querySelectorAll(`button`)??[]),i=p.find(e=>e.textContent?.trim()===`Submit`),a=p.find(e=>e.textContent?.trim()===`Help`);await B.click(i),await B.click(a),await V(async()=>{let e=t.getByTestId(`test-events-log`);await R(e).toHaveTextContent(`actions:submit`),await R(e).toHaveTextContent(`actionsLite:submit`),await R(e).toHaveTextContent(`bars:help`),await R(e).toHaveTextContent(`barsLite:help`)}),await B.keyboard(`{Escape}`),await V(async()=>{let e=document.querySelector(`.d1-modal[data-status="open"], .d1-modal[data-status="flash"]`);await R(e).toBeNull()})}},Q=[`Modal`,`ModalVModel`,`ModalAllSlots`,`ModalExpose`,`ModalTestWindowOptions`,`ModalTestBarsAndActionsStates`,`ModalTestImagePositions`,`ModalTestEvents`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Modal },
    setup: () => ({ args }),
    template: \`
      <D1Modal v-bind="args">
        <template #control="{ binds }">
          <button class="wiki-storybook-button" v-bind="binds">Open Modal</button>
        </template>

        <template #default>
          <h4>Modal Component Overview</h4>
          <p>Modal is a specialized wrapper around the Window component with preset adaptive mode set to modal. It provides a simplified API for creating centered modal dialogs with integrated Bars and Actions.</p>

          <p>The component automatically handles common modal dialog scenarios including confirmations, forms, alerts, and content previews. It manages focus, scroll behavior, and keyboard navigation across devices.</p>

          <h4>Relationship with Window</h4>
          <p>Modal is built on Window with <code>adaptive="modal"</code> preset, simplifying usage for standard dialog scenarios while allowing full customization via <code>windowAttrs</code>.</p>
        </template>
      </D1Modal>
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('.wiki-storybook-button')
    await expect(triggerButton).toBeInTheDocument()

    await userEvent.click(triggerButton!)
    await waitFor(async () => {
      const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
      await expect(modalElement).toBeInTheDocument()
      await expect(modalElement).toHaveTextContent('Modal Component Overview')
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
      await expect(modalElement).toBeNull()
    })
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model:open и v-model:modelOpen)',
  render: () => ({
    components: { D1Modal },
    setup() {
      const openState = ref(false)
      const modelOpenState = ref(false)
      return { openState, modelOpenState }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button class="wiki-storybook-button" data-testid="open-vmodel" @click="openState = true">
              Open via v-model:open ({{ openState }})
            </button>
            <button class="wiki-storybook-button" data-testid="open-model-open" @click="modelOpenState = true">
              Open via v-model:modelOpen ({{ modelOpenState }})
            </button>
          </div>

          <D1Modal v-model:open="openState">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Controlled Modal (open)</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>This modal is controlled via <code>v-model:open</code> binding.</p>
            </div>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-flex wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="close-vmodel">Close open</button>
              </div>
            </template>
          </D1Modal>

          <D1Modal v-model:modelOpen="modelOpenState">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Controlled Modal (modelOpen)</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>This modal is controlled via <code>v-model:modelOpen</code> binding.</p>
            </div>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-flex wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="close-model-open">Close modelOpen</button>
              </div>
            </template>
          </D1Modal>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const openButton = canvas.getByTestId('open-vmodel')
    const modelOpenButton = canvas.getByTestId('open-model-open')

    await step('Open and close via v-model:open', async () => {
      await expect(openButton).toHaveTextContent('false')
      await userEvent.click(openButton)
      await waitFor(async () => {
        await expect(openButton).toHaveTextContent('true')
        const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
        await expect(modalElement).toBeInTheDocument()
        await expect(document.querySelector('[data-testid="close-vmodel"]')).toBeInTheDocument()
      })
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))

      const closeButton = document.querySelector<HTMLButtonElement>('[data-testid="close-vmodel"]')
      await userEvent.click(closeButton!)
      await waitFor(async () => {
        const hidingElement = document.querySelector<HTMLElement>('.d1-modal[data-status="hide"]')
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
        const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
        await expect(modalElement).toBeInTheDocument()
        await expect(document.querySelector('[data-testid="close-model-open"]')).toBeInTheDocument()
      })
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))

      const closeButton = document.querySelector<HTMLButtonElement>('[data-testid="close-model-open"]')
      await userEvent.click(closeButton!)
      await waitFor(async () => {
        const hidingElement = document.querySelector<HTMLElement>('.d1-modal[data-status="hide"]')
        if (hidingElement) {
          await fireEvent.transitionEnd(hidingElement)
        }
        await expect(modelOpenButton).toHaveTextContent('false')
      })
    })
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Демонстрация всех слотов',
  render: () => ({
    components: { D1Modal },
    template: \`
        
        <D1Modal>
          <template #control="{ binds }">
            <button class="wiki-storybook-button" data-testid="slots-trigger" v-bind="binds">Open Modal with All Slots</button>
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
              <p>Default body slot content describing the purpose of the dialog.</p>
            </div>
          </template>

          <template #footer="{ classesWindow }">
            <div class="wiki-storybook-flex wiki-storybook-gap wiki-storybook-item--padding">
              <button :class="classesWindow.close" class="wiki-storybook-button wiki-storybook-button--text" data-testid="slots-close">Cancel</button>
              <button class="wiki-storybook-button">Confirm</button>
            </div>
          </template>
        </D1Modal>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const triggerButton = canvas.getByTestId('slots-trigger')
    await expect(triggerButton).toBeInTheDocument()

    await userEvent.click(triggerButton)
    await waitFor(async () => {
      const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
      await expect(modalElement).toBeInTheDocument()
      await expect(modalElement?.querySelector('.d1-modal__title')).toHaveTextContent('Title slot content')
      await expect(modalElement?.querySelector('.d1-modal__header')).toHaveTextContent('Header slot content')
      await expect(modalElement?.querySelector('.d1-modal__body')).toHaveTextContent('Default body slot content')
      await expect(modalElement?.querySelector('.d1-modal__footer')).toHaveTextContent('Confirm')
    })
    await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))

    const closeButton = document.querySelector<HTMLButtonElement>('[data-testid="slots-close"]')
    await userEvent.click(closeButton!)
    await waitFor(async () => {
      const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
      await expect(modalElement).toBeNull()
    })
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Программное управление через expose',
  render: () => ({
    components: { D1Modal },
    setup() {
      const modalRef = ref<ModalExposeType | null>(null)
      const statusText = ref('closed')
      const syncStatus = () => {
        statusText.value = modalRef.value?.getOpen() ? 'open' : 'closed'
      }
      const onOpen = async () => {
        await modalRef.value?.toOpen()
        syncStatus()
      }
      const onClose = async () => {
        await modalRef.value?.toClose()
        syncStatus()
      }
      const onToggle = async () => {
        await modalRef.value?.toggle()
        syncStatus()
      }
      const onSetOpen = async () => {
        await modalRef.value?.setOpen(true)
        syncStatus()
      }
      return { modalRef, statusText, onOpen, onClose, onToggle, onSetOpen }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-gap">
            <button class="wiki-storybook-button" data-testid="expose-open" @click="onOpen">toOpen()</button>
            <button class="wiki-storybook-button" data-testid="expose-close" @click="onClose">toClose()</button>
            <button class="wiki-storybook-button" data-testid="expose-toggle" @click="onToggle">toggle()</button>
            <button class="wiki-storybook-button" data-testid="expose-set-open" @click="onSetOpen">setOpen(true)</button>
          </div>
          <div class="wiki-storybook-card" data-testid="expose-status">Status: {{ statusText }}</div>

          <D1Modal ref="modalRef">
            <template #title>
              <div class="wiki-storybook-item--padding">
                <h3>Expose Controlled Modal</h3>
              </div>
            </template>
            <div class="wiki-storybook-item--padding">
              <p>This modal is opened and closed using exposed methods on its template reference.</p>
            </div>
            <template #footer>
              <div class="wiki-storybook-flex wiki-storybook-gap wiki-storybook-item--padding">
                <button class="wiki-storybook-button" data-testid="expose-close-inside" @click="onClose">Close via toClose()</button>
                <button class="wiki-storybook-button" data-testid="expose-toggle-inside" @click="onToggle">Toggle via toggle()</button>
              </div>
            </template>
          </D1Modal>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Open via toOpen() and close via toClose()', async () => {
      await userEvent.click(canvas.getByTestId('expose-open'))
      await waitFor(async () => {
        await expect(canvas.getByTestId('expose-status')).toHaveTextContent('Status: open')
        await expect(document.querySelector('[data-testid="expose-close-inside"]')).toBeInTheDocument()
      })

      const insideCloseButton = document.querySelector<HTMLButtonElement>('[data-testid="expose-close-inside"]')
      await userEvent.click(insideCloseButton!)
      await waitFor(async () => {
        const hidingElement = document.querySelector<HTMLElement>('.d1-modal[data-status="hide"]')
        if (hidingElement) {
          await fireEvent.transitionEnd(hidingElement)
        }
        const openModalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
        await expect(openModalElement).toBeNull()
      })
    })

    await step('Toggle open and closed via toggle()', async () => {
      await userEvent.click(canvas.getByTestId('expose-toggle'))
      await waitFor(async () => {
        await expect(canvas.getByTestId('expose-status')).toHaveTextContent('Status: open')
        await expect(document.querySelector('[data-testid="expose-toggle-inside"]')).toBeInTheDocument()
      })

      const insideToggleButton = document.querySelector<HTMLButtonElement>('[data-testid="expose-toggle-inside"]')
      await userEvent.click(insideToggleButton!)
      await waitFor(async () => {
        const hidingElement = document.querySelector<HTMLElement>('.d1-modal[data-status="hide"]')
        if (hidingElement) {
          await fireEvent.transitionEnd(hidingElement)
        }
        const openModalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
        await expect(openModalElement).toBeNull()
      })
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Опции окна (disabled, autoClose, disableFocusReturn, windowAttrs)',
  render: () => ({
    components: { D1Modal },
    template: \`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Modal :windowAttrs="{ persistent: true }">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-persistent" v-bind="binds">Persistent</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Persistent modal content</div>
            </template>
            <template #footer="{ classesWindow }">
              <div class="wiki-storybook-item--padding">
                <button :class="classesWindow.close" class="wiki-storybook-button" data-testid="test-persistent-close">Explicit Close</button>
              </div>
            </template>
          </D1Modal>

          <D1Modal disabled>
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-disabled" disabled v-bind="binds">Disabled</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Disabled modal content</div>
            </template>
          </D1Modal>

          <D1Modal autoClose disableFocusReturn :barsBackHide="true">
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-autoclose" v-bind="binds">Auto Close</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding" data-testid="test-autoclose-body">Click body to auto-close</div>
            </template>
          </D1Modal>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Verify disabled trigger is disabled', async () => {
      await expect(canvas.getByTestId('test-disabled')).toBeDisabled()
    })

    await step('Verify persistent modal ignores Escape and closes explicitly', async () => {
      await userEvent.click(canvas.getByTestId('test-persistent'))
      await waitFor(async () => {
        await expect(document.querySelector('[data-testid="test-persistent-close"]')).toBeInTheDocument()
      })

      await userEvent.keyboard('{Escape}')
      await expect(document.querySelector('[data-testid="test-persistent-close"]')).toBeInTheDocument()

      const closeButton = document.querySelector<HTMLButtonElement>('[data-testid="test-persistent-close"]')
      await userEvent.click(closeButton!)
      await waitFor(async () => {
        const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
        await expect(modalElement).toBeNull()
      })
    })

    await step('Verify autoClose modal closes on body click', async () => {
      await userEvent.click(canvas.getByTestId('test-autoclose'))
      await waitFor(async () => {
        await expect(document.querySelector('[data-testid="test-autoclose-body"]')).toBeInTheDocument()
      })

      const bodyElement = document.querySelector<HTMLElement>('[data-testid="test-autoclose-body"]')
      await userEvent.click(bodyElement!)
      await waitFor(async () => {
        const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
        await expect(modalElement).toBeNull()
      })
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Скрытие Bars/Actions, attrs и граничный числовой 0',
  render: () => ({
    components: { D1Modal },
    setup() {
      const zeroActions = [
        { label: 0, value: 0 },
        { label: 'OK', value: 'ok' }
      ]
      return { zeroActions }
    },
    template: \`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Modal
            :barsLabel="0"
            :actionsList="zeroActions"
            :barsAttrs="{ 'data-testid': 'custom-bars-attr' }"
            :actionsAttrs="{ 'data-testid': 'custom-actions-attr' }"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-zero-trigger" v-bind="binds">Numeric 0 & Attrs</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Numeric 0 label and actions test</div>
            </template>
          </D1Modal>

          <D1Modal
            barsLabel="Hidden Header"
            :barsHide="true"
            :actionsList="zeroActions"
            :actionsHide="true"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-hidden-trigger" v-bind="binds">Hidden Bars & Actions</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Bars and actions hidden</div>
            </template>
          </D1Modal>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Verify numeric 0 and barsAttrs/actionsAttrs', async () => {
      await userEvent.click(canvas.getByTestId('test-zero-trigger'))
      await waitFor(async () => {
        const barsElement = document.querySelector<HTMLElement>('[data-testid="custom-bars-attr"]')
        const actionsElement = document.querySelector<HTMLElement>('[data-testid="custom-actions-attr"]')
        await expect(barsElement).toBeInTheDocument()
        await expect(barsElement).toHaveTextContent('0')
        await expect(actionsElement).toBeInTheDocument()
        await expect(actionsElement).toHaveTextContent('0')
        await expect(actionsElement).toHaveTextContent('OK')
      })

      await userEvent.keyboard('{Escape}')
      await waitFor(async () => {
        const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
        await expect(modalElement).toBeNull()
      })
    })

    await step('Verify barsHide and actionsHide omit Bars and Actions', async () => {
      await userEvent.click(canvas.getByTestId('test-hidden-trigger'))
      await waitFor(async () => {
        const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
        await expect(modalElement).toBeInTheDocument()
        await expect(modalElement).not.toHaveTextContent('Hidden Header')
        await expect(modalElement).not.toHaveTextContent('OK')
      })

      await userEvent.keyboard('{Escape}')
      await waitFor(async () => {
        const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
        await expect(modalElement).toBeNull()
      })
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Варианты позиции изображения и imageAttrs',
  render: () => ({
    components: { D1Modal },
    setup() {
      return { image1, image2 }
    },
    template: \`
        
        <div class="wiki-storybook-flex wiki-storybook-gap">
          <D1Modal
            :image="image1"
            imagePosition="top"
            :imageAttrs="{ alt: 'Top banner image' }"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-img-top" v-bind="binds">Image Top</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Top image content</div>
            </template>
          </D1Modal>

          <D1Modal
            :image="image2"
            imagePosition="left"
            :imageAttrs="{ alt: 'Left banner image' }"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-img-left" v-bind="binds">Image Left</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Left image content</div>
            </template>
          </D1Modal>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByTestId('test-img-top'))
    await waitFor(async () => {
      const modalElement = document.querySelector<HTMLElement>('.d1-modal--imagePosition--top[data-status="open"], .d1-modal--imagePosition--top[data-status="flash"]')
      await expect(modalElement).toBeInTheDocument()
    })
    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
      await expect(modalElement).toBeNull()
    })

    await userEvent.click(canvas.getByTestId('test-img-left'))
    await waitFor(async () => {
      const modalElement = document.querySelector<HTMLElement>('.d1-modal--imagePosition--left[data-status="open"], .d1-modal--imagePosition--left[data-status="flash"]')
      await expect(modalElement).toBeInTheDocument()
    })
    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
      await expect(modalElement).toBeNull()
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События окна, Bars, Actions и моделей',
  render: () => ({
    components: { D1Modal },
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
          <D1Modal
            v-model:open="isOpen"
            barsLabel="Events Modal"
            :barsList="barsList"
            :actionsList="actionsList"
            @window="onWindowEvent"
            @actions="onActionsEvent"
            @actionsLite="onActionsLiteEvent"
            @bars="onBarsEvent"
            @barsLite="onBarsLiteEvent"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" data-testid="test-events-trigger" v-bind="binds">Trigger Events</button>
            </template>
            <template #default>
              <div class="wiki-storybook-item--padding">Event Tracker Modal</div>
            </template>
          </D1Modal>
          <span class="wiki-event-indicator" data-testid="test-events-log">open:{{ isOpen }}|{{ eventLog.join(',') }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await userEvent.click(canvas.getByTestId('test-events-trigger'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('test-events-log')).toHaveTextContent('open:true')
      await expect(canvas.getByTestId('test-events-log')).toHaveTextContent('window:true')
    })

    const modalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
    const buttons = Array.from(modalElement?.querySelectorAll('button') ?? [])
    const submitButton = buttons.find(button => button.textContent?.trim() === 'Submit')
    const helpButton = buttons.find(button => button.textContent?.trim() === 'Help')

    await userEvent.click(submitButton!)
    await userEvent.click(helpButton!)

    await waitFor(async () => {
      const logElement = canvas.getByTestId('test-events-log')
      await expect(logElement).toHaveTextContent('actions:submit')
      await expect(logElement).toHaveTextContent('actionsLite:submit')
      await expect(logElement).toHaveTextContent('bars:help')
      await expect(logElement).toHaveTextContent('barsLite:help')
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      const openModalElement = document.querySelector<HTMLElement>('.d1-modal[data-status="open"], .d1-modal[data-status="flash"]')
      await expect(openModalElement).toBeNull()
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{G as a,I as c,q as i,W as n,$ as o,K as r,F as s,t};