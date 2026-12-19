import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Bn as n,En as r,G as i,Pt as a,Rn as o,Tn as s,an as c,bn as l,f as ee,gn as u,jn as te,mn as d,s as f,vn as ne,vr as re,y as ie,yr as p}from"./iframe-DVSrIVEG.js";import{t as ae}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as m,t as oe}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as se,t as ce}from"./DescriptionInclude-QkwIdXye-C_bXA2Pl.js";import{n as le,t as ue}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{n as de,t as et}from"./ModelInclude-DKfzDxuS-DHVMNB59.js";import{a as h,o as g}from"./D1MotionTransform-CJ_0Ktyz.js";import{n as _,t as v}from"./Cell-WeBCFQIw.js";import{n as y,t as b}from"./MotionTransform-B5kHBv7E.js";import{d as tt,f as nt,n as rt,o as it,s as at,t as ot}from"./wiki-DjMatuzr.js";var x,S,C,w,T;function E(){return(E=e((()=>{d(),ee(),oe(),ce(),le(),et(),h(),x=class{props;event;element=n();labelId=i();descriptionId=i();constructor(e,t){this.props=e,this.event=t}get binds(){let e=this.event();return r(this.props.cellAttrs??{},a({description:this.props.description,label:this.props.label,icon:this.props.icon,iconTrailing:this.props.iconArrowDown}),{ref:this.element,dynamic:!0,descriptionId:this.getDescriptionId(),labelId:this.getLabelId(),onClick:e.onClick,onKeydown:e.onKeydown})}getDescriptionId(){return this.props.descriptionId||this.descriptionId}getLabelId(){return this.props.labelId||this.labelId}},S=class extends ie{open=o(!!this.getOpenProp());watchStop;constructorItems={event:{item:ue,parameters:()=>[void 0,void 0,this.emits]},head:{item:x,parameters:()=>[this.props,()=>this.i(`event`)]},model:{item:de,parameters:()=>[`open`,this.emits,this.open]},motionTransform:{item:g,parameters:()=>[()=>({open:this.getOpenProp(),clickOpen:!this.props.cellAttrs?.disabled&&this.props.clickOpen,autoClose:this.props.autoClose,motionTransformAttrs:this.props.motionTransformAttrs}),this.naming,this.components,this.onEmitsTransform,()=>{let e=this.i(`head`),t=se.is(this.props,this.slots)||!!this.props.cellAttrs?.description;return{adaptive:`planeAlways`,inDom:!0,open:this.getOpenProp(),section:!0,...m.labelledby(e.getLabelId()),...m.describedby(t?e.getDescriptionId():void 0),"data-divider":this.props.divider?`divider`:void 0}}]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.i(`model`)}get binds(){return this.i(`model`).getBinds()}get bindsCell(){return this.i(`head`).binds}update=()=>{this.open.value=!!this.getOpenProp()};onEmitsTransform=(e,...t)=>{if(e===`transform`){let[e,n]=t;typeof n?.open==`boolean`&&(this.open.value=n.open),this.emits?.(`transform`,e,n)}else if(e===`transformLite`){let[e]=t;typeof e?.open==`boolean`&&(this.open.value=e.open),this.emits?.(`transformLite`,e)}else if(e===`update:open`){let[e]=t;this.emits?.(`update:open`,e)}else if(e===`update:modelOpen`){let[e]=t;this.emits?.(`update:modelOpen`,e)}};onMounted=()=>{this.resetWatch(),this.watchStop=te(()=>this.getOpenProp(),this.update),this.update()};onUnmounted=()=>{this.resetWatch()};getOpenProp(){if(this.props.open!==void 0||this.props.modelOpen!==void 0)return!!(this.props.open||this.props.modelOpen)}resetWatch(){this.watchStop?.(),this.watchStop=void 0}},C=[`body`,`caption`,`description`,`label`,`trailing`],w=class extends f{item;constructor(e,t,n,r=S){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{...this.item.i(`motionTransform`).expose}}initClasses(){return{main:{},head:this.naming.getSubClass(`head`),body:this.naming.getSubClass(`body`)}}initStyles(){return{}}initRender(){return this.item.i(`motionTransform`).render({head:this.renderHead,body:this.renderBody},r(this.getAttrs(),this.item.binds,{class:this.classes?.value.main,style:this.styles?.value}))}renderHead=({isOpen:e,binds:t})=>this.components?.renderOne(`cell`,r(this.item.bindsCell,t,{iconTurn:e,class:this.classes?.value.head}),this.renderHeadSlots());renderHeadSlots=()=>{let e={};if(this.slots){for(let t of C)if(c(this.slots[t])){let n=t===`label`?`default`:t;e[n]=e=>this.initSlot(t,void 0,e)}}return e};renderBody=e=>l(`div`,this.getKeyClass(`body`),this.initSlot(`default`,void 0,e))},T={clickOpen:!0,autoClose:!0,divider:!0}})))()}var D;function O(){return(O=e((()=>{E(),D={...T,iconArrowDown:`keyboard_arrow_down`,divider:!0}})))()}var k;function A(){return(A=e((()=>{d(),E(),_(),y(),O(),k=ne({name:`D1Accordion`,inheritAttrs:!1,__name:`D1Accordion`,props:s({label:{},labelId:{},description:{},descriptionId:{},icon:{},open:{type:Boolean},clickOpen:{type:Boolean},autoClose:{type:Boolean},motionTransformAttrs:{},modelOpen:{type:Boolean},"onUpdate:open":{type:Function},"onUpdate:modelOpen":{type:Function},iconArrowDown:{},cellAttrs:{},divider:{type:Boolean}},D),emits:[`click`,`clickLite`,`transform`,`transformLite`,`update:open`,`update:modelOpen`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=u(()=>({main:{"d1-accordion":!0,"d1-accordion--divider":i.divider}})),o=u(()=>({})),s=new w(`d1.accordion`,i,{emits:r,classes:a,styles:o,components:{cell:v,motionTransform:b}}),c=s.render();return t(s.expose()),c}})})))()}var j;function M(){return(M=e((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=e((()=>{ot(),O(),N=[{name:`autoClose`,type:`boolean`},{name:`cellAttrs`,type:`ConstrBind<CellProps>`},{name:`clickOpen`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`divider`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`modelOpen`,type:`boolean`},{name:`motionTransformAttrs`,type:`ConstrBind<MotionTransformProps>`},{name:`onUpdate:modelOpen`,type:`((value: boolean) => void)`},{name:`onUpdate:open`,type:`((value: boolean) => void)`},{name:`open`,type:`boolean`}],P=[{name:`body`,description:`Slot for the main body content / Слот для основного контента тела`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]},{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Main expandable content of the accordion / Основное раскрывающееся содержимое аккордеона`,properties:[{name:`props`,type:`(MotionTransformControlItem) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for elements on the right / Слот для элементов справа`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]}],F=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`transform`,description:`Transform event with native event and options / Событие трансформации с нативным событием и опциями`,properties:[{name:`event`,type:`Event | undefined`},{name:`options`,type:`MotionTransformEmitOptions`}]},{name:`transformLite`,description:`Lightweight transform event with options only / Облегчённое событие трансформации только с опциями`,properties:[{name:`options`,type:`MotionTransformEmitOptions`}]},{name:`update:modelOpen`,description:`Update model open event/ Событие обновления открытия модели`,properties:[{name:`value`,type:`boolean`}]},{name:`update:open`,description:`Update open event/ Событие обновления открытия`,properties:[{name:`value`,type:`boolean`}]}],I={component:`Accordion`,props:N,slots:P,events:F,defaults:D,wikiDesign:rt}})))()}var R;function z(){return(z=e((()=>{nt(),it(),L(),R=new tt(I.component,I.props,I.defaults,I.wikiDesign,at,ae)})))()}var st=t({Accordion:()=>W,AccordionExpose:()=>q,AccordionSlots:()=>K,AccordionTestDataAndDivider:()=>J,AccordionTestEventsAndKeyboard:()=>Z,AccordionTestIconsAndCellAttrs:()=>Y,AccordionTestStateAndMotion:()=>X,AccordionVModel:()=>G,__namedExportsOrder:()=>Q,default:()=>U}),B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{re(),M(),z(),d(),p(),{expect:B,userEvent:V,waitFor:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/Accordion`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},W={render:e=>({components:{D1Accordion:j},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-flex-column">
      <D1Accordion v-bind="args">
        <template #default>
          <div class="wiki-storybook-item--padding">
            <p>Accordion content goes here. This section can contain paragraphs, lists, headings, or custom components.</p>
            <ul>
              <li>First example item with structured details</li>
              <li>Second example demonstrating list formatting</li>
              <li>Third item showing expandable content height transitions</li>
            </ul>
          </div>
        </template>
      </D1Accordion>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-accordion`),n=e.querySelector(`.d1-accordion__head`);await B(t).toBeInTheDocument(),await B(n).toBeInTheDocument(),await B(n).toHaveAttribute(`aria-expanded`,`false`),await B(t).toHaveAttribute(`data-open`,`none`),await V.click(n),await H(async()=>{await B(t).toHaveAttribute(`data-open`,`open`),await B(n).toHaveAttribute(`aria-expanded`,`true`);let r=e.querySelector(`.d1-accordion__body`);await B(r).toBeInTheDocument()}),await V.click(n),await H(async()=>{await B(t).toHaveAttribute(`data-open`,`none`),await B(n).toHaveAttribute(`aria-expanded`,`false`)})}},G={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Accordion:j},setup(){return{open:o(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-button-toggle" @click="open = !open">
              Toggle ({{ open }})
            </button>
          </div>
          <D1Accordion
            v-model:open="open"
            label="Settings"
            description="Click to expand"
            icon="settings"
            :autoClose="false"
          >
            <template #default>
              <div class="wiki-storybook-item--padding">
                <p>Content is {{ open ? 'visible' : 'hidden' }}</p>
                <p>Using <code>v-model:open</code> provides declarative two-way synchronization between parent state and the accordion.</p>
              </div>
            </template>
          </D1Accordion>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-button-toggle`),n=e.querySelector(`.d1-accordion`),r=e.querySelector(`.d1-accordion__head`);await B(n).toHaveAttribute(`data-open`,`none`),await B(t).toHaveTextContent(`Toggle (false)`),await V.click(t),await H(async()=>{await B(n).toHaveAttribute(`data-open`,`open`),await B(t).toHaveTextContent(`Toggle (true)`)}),await V.click(r),await H(async()=>{await B(n).toHaveAttribute(`data-open`,`none`),await B(t).toHaveTextContent(`Toggle (false)`)})}},K={name:`Использование слотов`,render:()=>({components:{D1Accordion:j},template:`
        
        <D1Accordion label="Default label" description="Default description" icon="settings">
          <template #label>
            <span class="test-slot-label">Custom label slot</span>
          </template>
          <template #description>
            <span class="test-slot-description">Custom description slot</span>
          </template>
          <template #caption>
            <span class="test-slot-caption">Custom caption slot</span>
          </template>
          <template #trailing>
            <span class="test-slot-trailing">Trailing slot</span>
          </template>
          <template #body>
            <span class="test-slot-body">Header body slot</span>
          </template>
          <template #default="{ isOpen, idControl, idBody }">
            <div class="wiki-storybook-item--padding test-slot-default">
              <p>Custom default slot content (isOpen: {{ isOpen }}, control: {{ idControl }}, body: {{ idBody }})</p>
            </div>
          </template>
        </D1Accordion>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-accordion`),n=e.querySelector(`.d1-accordion__head`);await B(e.querySelector(`.test-slot-label`)).toHaveTextContent(`Custom label slot`),await B(e.querySelector(`.test-slot-description`)).toHaveTextContent(`Custom description slot`),await B(e.querySelector(`.test-slot-caption`)).toHaveTextContent(`Custom caption slot`),await B(e.querySelector(`.test-slot-trailing`)).toHaveTextContent(`Trailing slot`),await B(e.querySelector(`.test-slot-body`)).toHaveTextContent(`Header body slot`),await V.click(n),await H(async()=>{await B(t).toHaveAttribute(`data-open`,`open`);let n=e.querySelector(`.test-slot-default`);await B(n).toBeInTheDocument(),await B(n).toHaveTextContent(`isOpen: true`)})}},q={name:`Программное управление (expose)`,render:()=>({components:{D1Accordion:j},setup(){let e=o(),t=o(`initial`);return{accordionElement:e,currentStatus:t,syncStatus:()=>{e.value&&(t.value=`open:`+String(e.value.getOpen())+`,show:`+String(e.value.isShow()))},handleOpen:()=>{e.value?.toOpen()},handleClose:()=>{e.value?.toClose()},handleToggle:()=>{e.value?.toggle()},handleSetTrue:()=>{e.value?.setOpen(!0)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-expose-open" @click="handleOpen">toOpen</button>
            <button class="wiki-storybook-button test-expose-close" @click="handleClose">toClose</button>
            <button class="wiki-storybook-button test-expose-toggle" @click="handleToggle">toggle</button>
            <button class="wiki-storybook-button test-expose-set" @click="handleSetTrue">setOpen(true)</button>
            <button class="wiki-storybook-button test-expose-refresh" @click="syncStatus">sync</button>
          </div>
          <div class="test-expose-status">{{ currentStatus }}</div>
          <D1Accordion
            ref="accordionElement"
            label="Programmatic accordion"
            description="Controlled via ref expose methods"
            :autoClose="false"
            @transform-lite="syncStatus"
          >
            <template #default>
              <div class="wiki-storybook-item--padding">
                Controlled body content.
              </div>
            </template>
          </D1Accordion>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-accordion`),n=e.querySelector(`.test-expose-status`),r=e.querySelector(`.test-expose-open`),i=e.querySelector(`.test-expose-close`),a=e.querySelector(`.test-expose-toggle`),o=e.querySelector(`.test-expose-set`),s=e.querySelector(`.test-expose-refresh`);await V.click(r),await H(async()=>{await B(t).toHaveAttribute(`data-open`,`open`)}),await V.click(s),await B(n).toHaveTextContent(`open:true`),await V.click(i),await H(async()=>{await B(t).toHaveAttribute(`data-open`,`none`)}),await V.click(s),await B(n).toHaveTextContent(`open:false`),await V.click(a),await H(async()=>{await B(t).toHaveAttribute(`data-open`,`open`)}),await V.click(a),await H(async()=>{await B(t).toHaveAttribute(`data-open`,`none`)}),await V.click(o),await H(async()=>{await B(t).toHaveAttribute(`data-open`,`open`)})}},J={name:`Тест: Данные заголовка, ID и разделитель`,render:()=>({components:{D1Accordion:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Accordion
            class="test-acc-string"
            label="Account details"
            description="Manage profile settings"
            labelId="test-custom-label-id"
            descriptionId="test-custom-description-id"
            :divider="true"
            :open="true"
          >
            <div class="wiki-storybook-item--padding">String label and custom IDs</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-number"
            :label="42"
            :description="100"
            :divider="false"
            :open="true"
          >
            <div class="wiki-storybook-item--padding">Numeric label/description without divider</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-no-desc"
            label="Only label without description"
            :motionTransformAttrs="{ inDom: true }"
          >
            <div class="wiki-storybook-item--padding">No description means no aria-describedby</div>
          </D1Accordion>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-acc-string`),n=e.querySelector(`.test-acc-number`),r=e.querySelector(`.test-acc-no-desc`);await B(t).toHaveAttribute(`data-divider`,`divider`),await B(t).toHaveClass(`d1-accordion--divider`),await B(e.querySelector(`#test-custom-label-id`)).toHaveTextContent(`Account details`),await B(e.querySelector(`#test-custom-description-id`)).toHaveTextContent(`Manage profile settings`);let i=(t?.querySelector(`.d1-accordion__head`))?.getAttribute(`aria-controls`)||``,a=t?.querySelector(`#`+i);await B(a).toHaveAttribute(`aria-labelledby`,`test-custom-label-id`),await B(a).toHaveAttribute(`aria-describedby`,`test-custom-description-id`),await B(n).not.toHaveAttribute(`data-divider`),await B(n).not.toHaveClass(`d1-accordion--divider`),await B(n?.querySelector(`.d1-accordion__head`)).toHaveTextContent(`42`),await B(n?.querySelector(`.d1-accordion__head`)).toHaveTextContent(`100`);let o=(r?.querySelector(`.d1-accordion__head`))?.getAttribute(`aria-controls`)||``,s=r?.querySelector(`#`+o);await B(s).toBeInTheDocument(),await B(s).not.toHaveAttribute(`aria-describedby`)}},Y={name:`Тест: Иконки и cellAttrs`,render:()=>({components:{D1Accordion:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Accordion
            class="test-acc-icons"
            label="Custom icons"
            :icon="{ icon: 'star', turn: true }"
            :iconArrowDown="{ icon: 'expand_more' }"
            :cellAttrs="{ caption: 'Updated today' }"
          >
            <div class="wiki-storybook-item--padding">Custom icon and caption content</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-null-icons"
            label="Hidden icons"
            :icon="null"
            :iconArrowDown="null"
          >
            <div class="wiki-storybook-item--padding">No leading icon and no arrow icon</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-disabled"
            label="Disabled header"
            description="Cannot be opened by clicking"
            :cellAttrs="{ disabled: true }"
          >
            <div class="wiki-storybook-item--padding">Should remain closed</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-loading"
            label="Loading header"
            :cellAttrs="{ loading: true, isSkeleton: true }"
          >
            <div class="wiki-storybook-item--padding">Loading state</div>
          </D1Accordion>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-acc-icons`),n=e.querySelector(`.test-acc-null-icons`),r=e.querySelector(`.test-acc-disabled`),i=e.querySelector(`.test-acc-loading`);await B(t?.querySelector(`.d1-accordion__head`)).toHaveTextContent(`Updated today`),await B(t?.querySelector(`.d1-accordion__head`)).toHaveTextContent(`star`),await B(t?.querySelector(`.d1-accordion__head`)).toHaveTextContent(`expand_more`),await B(n?.querySelector(`.d1-accordion__head`)).not.toHaveTextContent(`keyboard_arrow_down`);let a=r?.querySelector(`.d1-accordion__head`);await B(r).toHaveAttribute(`data-open`,`none`),await V.click(a),await B(r).toHaveAttribute(`data-open`,`none`),await B(i?.querySelector(`.d1-accordion__head`)).toBeInTheDocument()}},X={name:`Тест: open, modelOpen, autoClose, clickOpen и motionTransformAttrs`,render:()=>({components:{D1Accordion:j},setup(){return{modelOpen:o(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-outside-button">Outside focus target</button>
            <button class="wiki-storybook-button test-toggle-model" @click="modelOpen = !modelOpen">
              modelOpen: {{ modelOpen }}
            </button>
          </div>

          <D1Accordion
            class="test-acc-model"
            v-model:modelOpen="modelOpen"
            label="Controlled via modelOpen"
            :autoClose="false"
          >
            <div class="wiki-storybook-item--padding">modelOpen body</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-auto-close"
            label="Auto-close enabled"
            :open="true"
            :autoClose="true"
          >
            <div class="wiki-storybook-item--padding">Closes when clicking outside</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-no-click"
            label="Click open disabled"
            :clickOpen="false"
          >
            <div class="wiki-storybook-item--padding">Should not open on click</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-motion-attrs"
            label="Custom MotionTransform attributes"
            :motionTransformAttrs="{ inDom: true, tagBody: 'div', animationShow: false, section: true }"
          >
            <div class="wiki-storybook-item--padding">DIV body kept in DOM</div>
          </D1Accordion>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-outside-button`),n=e.querySelector(`.test-toggle-model`),r=e.querySelector(`.test-acc-model`),i=e.querySelector(`.test-acc-auto-close`),a=e.querySelector(`.test-acc-no-click`),o=e.querySelector(`.test-acc-motion-attrs`);await H(async()=>{await B(i).toHaveAttribute(`data-open`,`open`)}),await B(r).toHaveAttribute(`data-open`,`none`),await V.click(n),await H(async()=>{await B(r).toHaveAttribute(`data-open`,`open`),await B(n).toHaveTextContent(`modelOpen: true`)}),await V.click(t),await H(async()=>{await B(i).toHaveAttribute(`data-open`,`none`),await B(r).toHaveAttribute(`data-open`,`open`)});let s=a?.querySelector(`.d1-accordion__head`);await V.click(s),await B(a).toHaveAttribute(`data-open`,`none`);let c=(o?.querySelector(`.d1-accordion__head`))?.getAttribute(`aria-controls`)||``,l=o?.querySelector(`#`+c);await B(l).toBeInTheDocument(),await B(l?.tagName).toBe(`DIV`),await B(l).toHaveAttribute(`role`,`region`)}},Z={name:`Тест: События и клавиатурная доступность`,render:()=>({components:{D1Accordion:j},setup(){let e=o([]),t=o(!1);return{eventLog:e,openState:t,onClick:(t,n)=>{e.value.push(`click:`+t.type+`:`+n.type)},onTransform:(t,n)=>{e.value.push(`transform:`+(t?t.type:`none`)+`:`+n.type+`:`+String(n.open))},onTransformLite:t=>{e.value.push(`transformLite:`+t.type+`:`+String(t.open))},onUpdateOpen:n=>{t.value=n,e.value.push(`update:open:`+String(n))},onUpdateModelOpen:t=>{e.value.push(`update:modelOpen:`+String(t))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="test-events-log">{{ eventLog.join('|') }}</div>
          <D1Accordion
            class="test-acc-events"
            :open="openState"
            label="Events and keyboard target"
            description="Press Enter or Space when focused"
            @click="onClick"
            @transform="onTransform"
            @transform-lite="onTransformLite"
            @update:open="onUpdateOpen"
            @update:model-open="onUpdateModelOpen"
          >
            <div class="wiki-storybook-item--padding">Accessible expandable region</div>
          </D1Accordion>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-acc-events`),n=t?.querySelector(`.d1-accordion__head`),r=e.querySelector(`.test-events-log`);await B(n).toHaveAttribute(`tabindex`,`0`),await B(n).toHaveAttribute(`role`,`button`),await B(n).toHaveAttribute(`aria-expanded`,`false`),n?.focus(),await V.keyboard(`{Enter}`),await H(async()=>{await B(t).toHaveAttribute(`data-open`,`open`),await B(n).toHaveAttribute(`aria-expanded`,`true`);let e=n?.getAttribute(`aria-controls`)||``,r=t?.querySelector(`#`+e);await B(r).toBeInTheDocument(),await B(r).toHaveAttribute(`role`,`region`)}),await B(r).toHaveTextContent(`transform:`),await B(r).toHaveTextContent(`transformLite:`),await B(r).toHaveTextContent(`update:open:true`),await B(r).toHaveTextContent(`update:modelOpen:true`),await V.click(n),await H(async()=>{await B(t).toHaveAttribute(`data-open`,`none`),await B(n).toHaveAttribute(`aria-expanded`,`false`)}),await B(r).toHaveTextContent(`click:`),await B(r).toHaveTextContent(`update:open:false`),await B(r).toHaveTextContent(`update:modelOpen:false`)}},Q=[`Accordion`,`AccordionVModel`,`AccordionSlots`,`AccordionExpose`,`AccordionTestDataAndDivider`,`AccordionTestIconsAndCellAttrs`,`AccordionTestStateAndMotion`,`AccordionTestEventsAndKeyboard`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Accordion },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-flex-column">
      <D1Accordion v-bind="args">
        <template #default>
          <div class="wiki-storybook-item--padding">
            <p>Accordion content goes here. This section can contain paragraphs, lists, headings, or custom components.</p>
            <ul>
              <li>First example item with structured details</li>
              <li>Second example demonstrating list formatting</li>
              <li>Third item showing expandable content height transitions</li>
            </ul>
          </div>
        </template>
      </D1Accordion>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.d1-accordion')
    const head = canvasElement.querySelector<HTMLElement>('.d1-accordion__head')

    await expect(root).toBeInTheDocument()
    await expect(head).toBeInTheDocument()
    await expect(head).toHaveAttribute('aria-expanded', 'false')
    await expect(root).toHaveAttribute('data-open', 'none')

    await userEvent.click(head!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
      await expect(head).toHaveAttribute('aria-expanded', 'true')
      const body = canvasElement.querySelector<HTMLElement>('.d1-accordion__body')
      await expect(body).toBeInTheDocument()
    })

    await userEvent.click(head!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
      await expect(head).toHaveAttribute('aria-expanded', 'false')
    })
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Accordion },
    setup() {
      const open: Ref<boolean> = ref(false)

      return {
        open
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-button-toggle" @click="open = !open">
              Toggle ({{ open }})
            </button>
          </div>
          <D1Accordion
            v-model:open="open"
            label="Settings"
            description="Click to expand"
            icon="settings"
            :autoClose="false"
          >
            <template #default>
              <div class="wiki-storybook-item--padding">
                <p>Content is {{ open ? 'visible' : 'hidden' }}</p>
                <p>Using <code>v-model:open</code> provides declarative two-way synchronization between parent state and the accordion.</p>
              </div>
            </template>
          </D1Accordion>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const toggleButton = canvasElement.querySelector<HTMLButtonElement>('.test-button-toggle')
    const root = canvasElement.querySelector<HTMLElement>('.d1-accordion')
    const head = canvasElement.querySelector<HTMLElement>('.d1-accordion__head')

    await expect(root).toHaveAttribute('data-open', 'none')
    await expect(toggleButton).toHaveTextContent('Toggle (false)')

    await userEvent.click(toggleButton!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
      await expect(toggleButton).toHaveTextContent('Toggle (true)')
    })

    await userEvent.click(head!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
      await expect(toggleButton).toHaveTextContent('Toggle (false)')
    })
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Accordion },
    template: \`
        
        <D1Accordion label="Default label" description="Default description" icon="settings">
          <template #label>
            <span class="test-slot-label">Custom label slot</span>
          </template>
          <template #description>
            <span class="test-slot-description">Custom description slot</span>
          </template>
          <template #caption>
            <span class="test-slot-caption">Custom caption slot</span>
          </template>
          <template #trailing>
            <span class="test-slot-trailing">Trailing slot</span>
          </template>
          <template #body>
            <span class="test-slot-body">Header body slot</span>
          </template>
          <template #default="{ isOpen, idControl, idBody }">
            <div class="wiki-storybook-item--padding test-slot-default">
              <p>Custom default slot content (isOpen: {{ isOpen }}, control: {{ idControl }}, body: {{ idBody }})</p>
            </div>
          </template>
        </D1Accordion>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.d1-accordion')
    const head = canvasElement.querySelector<HTMLElement>('.d1-accordion__head')

    await expect(canvasElement.querySelector('.test-slot-label')).toHaveTextContent('Custom label slot')
    await expect(canvasElement.querySelector('.test-slot-description')).toHaveTextContent('Custom description slot')
    await expect(canvasElement.querySelector('.test-slot-caption')).toHaveTextContent('Custom caption slot')
    await expect(canvasElement.querySelector('.test-slot-trailing')).toHaveTextContent('Trailing slot')
    await expect(canvasElement.querySelector('.test-slot-body')).toHaveTextContent('Header body slot')

    await userEvent.click(head!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
      const defaultSlot = canvasElement.querySelector<HTMLElement>('.test-slot-default')
      await expect(defaultSlot).toBeInTheDocument()
      await expect(defaultSlot).toHaveTextContent('isOpen: true')
    })
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Программное управление (expose)',
  render: () => ({
    components: { D1Accordion },
    setup() {
      const accordionElement: Ref<AccordionExposeType | undefined> = ref()
      const currentStatus: Ref<string> = ref('initial')

      const syncStatus = (): void => {
        if (accordionElement.value) {
          currentStatus.value = 'open:' + String(accordionElement.value.getOpen()) + ',show:' + String(accordionElement.value.isShow())
        }
      }

      const handleOpen = (): void => {
        accordionElement.value?.toOpen()
      }

      const handleClose = (): void => {
        accordionElement.value?.toClose()
      }

      const handleToggle = (): void => {
        accordionElement.value?.toggle()
      }

      const handleSetTrue = (): void => {
        accordionElement.value?.setOpen(true)
      }

      return {
        accordionElement,
        currentStatus,
        syncStatus,
        handleOpen,
        handleClose,
        handleToggle,
        handleSetTrue
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-expose-open" @click="handleOpen">toOpen</button>
            <button class="wiki-storybook-button test-expose-close" @click="handleClose">toClose</button>
            <button class="wiki-storybook-button test-expose-toggle" @click="handleToggle">toggle</button>
            <button class="wiki-storybook-button test-expose-set" @click="handleSetTrue">setOpen(true)</button>
            <button class="wiki-storybook-button test-expose-refresh" @click="syncStatus">sync</button>
          </div>
          <div class="test-expose-status">{{ currentStatus }}</div>
          <D1Accordion
            ref="accordionElement"
            label="Programmatic accordion"
            description="Controlled via ref expose methods"
            :autoClose="false"
            @transform-lite="syncStatus"
          >
            <template #default>
              <div class="wiki-storybook-item--padding">
                Controlled body content.
              </div>
            </template>
          </D1Accordion>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.d1-accordion')
    const status = canvasElement.querySelector<HTMLElement>('.test-expose-status')
    const openButton = canvasElement.querySelector<HTMLButtonElement>('.test-expose-open')
    const closeButton = canvasElement.querySelector<HTMLButtonElement>('.test-expose-close')
    const toggleButton = canvasElement.querySelector<HTMLButtonElement>('.test-expose-toggle')
    const setButton = canvasElement.querySelector<HTMLButtonElement>('.test-expose-set')
    const refreshButton = canvasElement.querySelector<HTMLButtonElement>('.test-expose-refresh')

    await userEvent.click(openButton!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
    })
    await userEvent.click(refreshButton!)
    await expect(status).toHaveTextContent('open:true')

    await userEvent.click(closeButton!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
    })
    await userEvent.click(refreshButton!)
    await expect(status).toHaveTextContent('open:false')

    await userEvent.click(toggleButton!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
    })

    await userEvent.click(toggleButton!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
    })

    await userEvent.click(setButton!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Данные заголовка, ID и разделитель',
  render: () => ({
    components: { D1Accordion },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Accordion
            class="test-acc-string"
            label="Account details"
            description="Manage profile settings"
            labelId="test-custom-label-id"
            descriptionId="test-custom-description-id"
            :divider="true"
            :open="true"
          >
            <div class="wiki-storybook-item--padding">String label and custom IDs</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-number"
            :label="42"
            :description="100"
            :divider="false"
            :open="true"
          >
            <div class="wiki-storybook-item--padding">Numeric label/description without divider</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-no-desc"
            label="Only label without description"
            :motionTransformAttrs="{ inDom: true }"
          >
            <div class="wiki-storybook-item--padding">No description means no aria-describedby</div>
          </D1Accordion>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const stringAccordion = canvasElement.querySelector<HTMLElement>('.test-acc-string')
    const numberAccordion = canvasElement.querySelector<HTMLElement>('.test-acc-number')
    const noDescAccordion = canvasElement.querySelector<HTMLElement>('.test-acc-no-desc')

    await expect(stringAccordion).toHaveAttribute('data-divider', 'divider')
    await expect(stringAccordion).toHaveClass('d1-accordion--divider')
    await expect(canvasElement.querySelector('#test-custom-label-id')).toHaveTextContent('Account details')
    await expect(canvasElement.querySelector('#test-custom-description-id')).toHaveTextContent('Manage profile settings')

    const stringHead = stringAccordion?.querySelector<HTMLElement>('.d1-accordion__head')
    const stringControlId = stringHead?.getAttribute('aria-controls') || ''
    const stringRegion = stringAccordion?.querySelector<HTMLElement>('#' + stringControlId)
    await expect(stringRegion).toHaveAttribute('aria-labelledby', 'test-custom-label-id')
    await expect(stringRegion).toHaveAttribute('aria-describedby', 'test-custom-description-id')

    await expect(numberAccordion).not.toHaveAttribute('data-divider')
    await expect(numberAccordion).not.toHaveClass('d1-accordion--divider')
    await expect(numberAccordion?.querySelector('.d1-accordion__head')).toHaveTextContent('42')
    await expect(numberAccordion?.querySelector('.d1-accordion__head')).toHaveTextContent('100')

    const noDescHead = noDescAccordion?.querySelector<HTMLElement>('.d1-accordion__head')
    const noDescControlId = noDescHead?.getAttribute('aria-controls') || ''
    const noDescRegion = noDescAccordion?.querySelector<HTMLElement>('#' + noDescControlId)
    await expect(noDescRegion).toBeInTheDocument()
    await expect(noDescRegion).not.toHaveAttribute('aria-describedby')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Иконки и cellAttrs',
  render: () => ({
    components: { D1Accordion },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Accordion
            class="test-acc-icons"
            label="Custom icons"
            :icon="{ icon: 'star', turn: true }"
            :iconArrowDown="{ icon: 'expand_more' }"
            :cellAttrs="{ caption: 'Updated today' }"
          >
            <div class="wiki-storybook-item--padding">Custom icon and caption content</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-null-icons"
            label="Hidden icons"
            :icon="null"
            :iconArrowDown="null"
          >
            <div class="wiki-storybook-item--padding">No leading icon and no arrow icon</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-disabled"
            label="Disabled header"
            description="Cannot be opened by clicking"
            :cellAttrs="{ disabled: true }"
          >
            <div class="wiki-storybook-item--padding">Should remain closed</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-loading"
            label="Loading header"
            :cellAttrs="{ loading: true, isSkeleton: true }"
          >
            <div class="wiki-storybook-item--padding">Loading state</div>
          </D1Accordion>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const iconsAccordion = canvasElement.querySelector<HTMLElement>('.test-acc-icons')
    const nullIconsAccordion = canvasElement.querySelector<HTMLElement>('.test-acc-null-icons')
    const disabledAccordion = canvasElement.querySelector<HTMLElement>('.test-acc-disabled')
    const loadingAccordion = canvasElement.querySelector<HTMLElement>('.test-acc-loading')

    await expect(iconsAccordion?.querySelector('.d1-accordion__head')).toHaveTextContent('Updated today')
    await expect(iconsAccordion?.querySelector('.d1-accordion__head')).toHaveTextContent('star')
    await expect(iconsAccordion?.querySelector('.d1-accordion__head')).toHaveTextContent('expand_more')

    await expect(nullIconsAccordion?.querySelector('.d1-accordion__head')).not.toHaveTextContent('keyboard_arrow_down')

    const disabledHead = disabledAccordion?.querySelector<HTMLElement>('.d1-accordion__head')
    await expect(disabledAccordion).toHaveAttribute('data-open', 'none')
    await userEvent.click(disabledHead!)
    await expect(disabledAccordion).toHaveAttribute('data-open', 'none')

    await expect(loadingAccordion?.querySelector('.d1-accordion__head')).toBeInTheDocument()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: open, modelOpen, autoClose, clickOpen и motionTransformAttrs',
  render: () => ({
    components: { D1Accordion },
    setup() {
      const modelOpen: Ref<boolean> = ref(false)

      return {
        modelOpen
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button test-outside-button">Outside focus target</button>
            <button class="wiki-storybook-button test-toggle-model" @click="modelOpen = !modelOpen">
              modelOpen: {{ modelOpen }}
            </button>
          </div>

          <D1Accordion
            class="test-acc-model"
            v-model:modelOpen="modelOpen"
            label="Controlled via modelOpen"
            :autoClose="false"
          >
            <div class="wiki-storybook-item--padding">modelOpen body</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-auto-close"
            label="Auto-close enabled"
            :open="true"
            :autoClose="true"
          >
            <div class="wiki-storybook-item--padding">Closes when clicking outside</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-no-click"
            label="Click open disabled"
            :clickOpen="false"
          >
            <div class="wiki-storybook-item--padding">Should not open on click</div>
          </D1Accordion>

          <D1Accordion
            class="test-acc-motion-attrs"
            label="Custom MotionTransform attributes"
            :motionTransformAttrs="{ inDom: true, tagBody: 'div', animationShow: false, section: true }"
          >
            <div class="wiki-storybook-item--padding">DIV body kept in DOM</div>
          </D1Accordion>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const outsideButton = canvasElement.querySelector<HTMLButtonElement>('.test-outside-button')
    const toggleModelButton = canvasElement.querySelector<HTMLButtonElement>('.test-toggle-model')
    const modelAccordion = canvasElement.querySelector<HTMLElement>('.test-acc-model')
    const autoCloseAccordion = canvasElement.querySelector<HTMLElement>('.test-acc-auto-close')
    const noClickAccordion = canvasElement.querySelector<HTMLElement>('.test-acc-no-click')
    const motionAttrsAccordion = canvasElement.querySelector<HTMLElement>('.test-acc-motion-attrs')

    await waitFor(async () => {
      await expect(autoCloseAccordion).toHaveAttribute('data-open', 'open')
    })
    await expect(modelAccordion).toHaveAttribute('data-open', 'none')

    await userEvent.click(toggleModelButton!)
    await waitFor(async () => {
      await expect(modelAccordion).toHaveAttribute('data-open', 'open')
      await expect(toggleModelButton).toHaveTextContent('modelOpen: true')
    })

    await userEvent.click(outsideButton!)
    await waitFor(async () => {
      await expect(autoCloseAccordion).toHaveAttribute('data-open', 'none')
      await expect(modelAccordion).toHaveAttribute('data-open', 'open')
    })

    const noClickHead = noClickAccordion?.querySelector<HTMLElement>('.d1-accordion__head')
    await userEvent.click(noClickHead!)
    await expect(noClickAccordion).toHaveAttribute('data-open', 'none')

    const motionHead = motionAttrsAccordion?.querySelector<HTMLElement>('.d1-accordion__head')
    const motionControlId = motionHead?.getAttribute('aria-controls') || ''
    const motionRegion = motionAttrsAccordion?.querySelector<HTMLElement>('#' + motionControlId)
    await expect(motionRegion).toBeInTheDocument()
    await expect(motionRegion?.tagName).toBe('DIV')
    await expect(motionRegion).toHaveAttribute('role', 'region')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События и клавиатурная доступность',
  render: () => ({
    components: { D1Accordion },
    setup() {
      const eventLog: Ref<string[]> = ref([])
      const openState: Ref<boolean> = ref(false)

      const onClick = (event: MouseEvent, value: EventClickValue): void => {
        eventLog.value.push('click:' + event.type + ':' + value.type)
      }

      const onTransform = (event: Event | undefined, options: MotionTransformEmitOptions): void => {
        eventLog.value.push('transform:' + (event ? event.type : 'none') + ':' + options.type + ':' + String(options.open))
      }

      const onTransformLite = (options: MotionTransformEmitOptions): void => {
        eventLog.value.push('transformLite:' + options.type + ':' + String(options.open))
      }

      const onUpdateOpen = (value: boolean): void => {
        openState.value = value
        eventLog.value.push('update:open:' + String(value))
      }

      const onUpdateModelOpen = (value: boolean): void => {
        eventLog.value.push('update:modelOpen:' + String(value))
      }

      return {
        eventLog,
        openState,
        onClick,
        onTransform,
        onTransformLite,
        onUpdateOpen,
        onUpdateModelOpen
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="test-events-log">{{ eventLog.join('|') }}</div>
          <D1Accordion
            class="test-acc-events"
            :open="openState"
            label="Events and keyboard target"
            description="Press Enter or Space when focused"
            @click="onClick"
            @transform="onTransform"
            @transform-lite="onTransformLite"
            @update:open="onUpdateOpen"
            @update:model-open="onUpdateModelOpen"
          >
            <div class="wiki-storybook-item--padding">Accessible expandable region</div>
          </D1Accordion>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.test-acc-events')
    const head = root?.querySelector<HTMLElement>('.d1-accordion__head')
    const log = canvasElement.querySelector<HTMLElement>('.test-events-log')

    await expect(head).toHaveAttribute('tabindex', '0')
    await expect(head).toHaveAttribute('role', 'button')
    await expect(head).toHaveAttribute('aria-expanded', 'false')

    head?.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'open')
      await expect(head).toHaveAttribute('aria-expanded', 'true')
      const controlId = head?.getAttribute('aria-controls') || ''
      const bodyRegion = root?.querySelector<HTMLElement>('#' + controlId)
      await expect(bodyRegion).toBeInTheDocument()
      await expect(bodyRegion).toHaveAttribute('role', 'region')
    })

    await expect(log).toHaveTextContent('transform:')
    await expect(log).toHaveTextContent('transformLite:')
    await expect(log).toHaveTextContent('update:open:true')
    await expect(log).toHaveTextContent('update:modelOpen:true')

    await userEvent.click(head!)
    await waitFor(async () => {
      await expect(root).toHaveAttribute('data-open', 'none')
      await expect(head).toHaveAttribute('aria-expanded', 'false')
    })

    await expect(log).toHaveTextContent('click:')
    await expect(log).toHaveTextContent('update:open:false')
    await expect(log).toHaveTextContent('update:modelOpen:false')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{st as a,z as c,G as i,q as n,$ as o,K as r,R as s,W as t};