import{n as B,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as n,Ir as r,O,Pr as a,Tr as o,Vn as s,Yn as c,Yt as l,at,b as te,dr as ne,fr as u,i as re,mt as d,or as f,rr as ie,vi as ae,w,yi as oe,yn as m}from"./iframe-BzIxgMt0.js";import{n as se}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as h,t as ce}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{n as le,t as ue}from"./EventClickInclude-CZDKsV-9-Camu6pnA.js";import{n as de,t as et}from"./ModelInclude-DKfzDxuS-DD94kcyO.js";import{a as tt,i as nt}from"./motionTransform-YNZy89k7.js";import{n as rt,t as g}from"./SchemaStaticInclude-D-PV5YoS-CjF9aPJ6.js";import{n as it,t as ee}from"./Cell-Cuyf7DN9.js";import{n as ot,t as st}from"./MotionTransform-DFl3fjFd.js";import{d as ct,f as lt,n as ut,o as dt,s as en,t as tn}from"./wiki-B-HQl-Q9.js";function _(){return n.get(`dxt:accordion-groups`,()=>new Map)}var v,y,b,x,S,C,p,T;function E(){return(E=B((()=>{s(),te(),ce(),rt(),le(),et(),nt(),v=class extends w{props;open;registeredGroup;constructor(e,t){super(),this.props=e,this.open=t}static is(e){return!!e.group?.trim()}onMounted=()=>{this.stopWatch(),this.registerWatch(o(()=>this.props.group,e=>this.setGroup(e)),o(this.open().open,e=>{e&&this.closeOthers()})),this.setGroup(this.props.group)};onUnmounted=()=>{this.unregister(),this.stopAll()};closeOthers(){if(!this.registeredGroup)return;let e=_().get(this.registeredGroup);if(e)for(let t of e)t!==this&&t.open().open.value&&t.open().sync(!1)}setGroup(e){let t=e?.trim()||void 0;if(this.registeredGroup!==t&&(this.unregister(),t)){let e=_(),n=e.get(t);n||(n=new Set,e.set(t,n)),n.add(this),this.registeredGroup=t,this.open().open.value&&this.closeOthers()}}unregister(){if(!this.registeredGroup)return;let e=_(),t=e.get(this.registeredGroup);t&&(t.delete(this),t.size===0&&e.delete(this.registeredGroup)),this.registeredGroup=void 0}},y=class{props;slots;element=r();labelId=l();descriptionId=l();constructor(e,t){this.props=e,this.slots=t}get binds(){return u(this.props.cellAttrs??{},at({description:this.props.description,label:this.props.label,icon:this.props.icon,iconTrailing:this.props.iconArrowDown}),{ref:this.element,dynamic:!1,descriptionId:this.getDescriptionId(),labelId:this.getLabelId()},this.getBindsDisabled())}getBindsDisabled(){if(!this.props.cellAttrs?.disabled)return{};let e=this.getBindsSection();return{...h.role(`button`),...h.disabled(!0),...h.labelledby(e[`aria-labelledby`]),...h.describedby(e[`aria-describedby`])}}getBindsSection(e){let t=m(this.props.label)||m(this.props.cellAttrs?.label)||d(this.slots?.label),n=m(this.props.description)||m(this.props.cellAttrs?.description)||d(this.slots?.description);return{adaptive:`planeAlways`,inDom:!0,open:e,section:!0,...h.labelledby(t?this.getLabelId():void 0),...h.describedby(n?this.getDescriptionId():void 0),"data-divider":this.props.divider?`divider`:void 0}}getDescriptionId(){return this.props.descriptionId||this.descriptionId}getLabelId(){return this.props.labelId||this.labelId}},b=class extends w{props;open;constructor(e){super(),this.props=e,this.open=a(!!this.getProp())}onMounted=()=>{this.stopWatch(),this.registerWatch(o(()=>this.getProp(),this.update)),this.update()};onUnmounted=()=>{this.stopAll()};getProp(){if(this.props.open!==void 0||this.props.modelOpen!==void 0)return!!(this.props.open||this.props.modelOpen)}sync(e){typeof e==`boolean`&&(this.open.value=e)}update=()=>{this.open.value=!!this.getProp()}},x=class e{props;slots;static is(e,t){return!!(e.schema&&!e.cellAttrs?.isSkeleton&&d(t?.default)&&(m(e.label)||m(e.cellAttrs?.label)||d(t?.label)))}constructor(e,t){this.props=e,this.slots=t}get answerBinds(){return this.is()?g.item(`acceptedAnswer`,`Answer`):{}}get answerTextBinds(){return this.is()?g.property(`text`):{}}get binds(){return this.is()?g.item(`mainEntity`,`Question`):{}}get nameBinds(){return this.is()&&d(this.slots?.label)?g.property(`name`):{}}is(){return e.is(this.props,this.slots)}render(){return!this.is()||d(this.slots?.label)?[]:g.renderMeta(`name`,this.getLabel())}getLabel(){let e=this.props.label??this.props.cellAttrs?.label;return m(e)?e:void 0}},S=class extends re{constructorItems={event:{item:ue,parameters:()=>[void 0,void 0,this.emits]},group:{item:v,conditions:()=>v.is(this.props),canCreate:()=>v.is(this.props),parameters:()=>[this.props,()=>this.i(`open`)]},head:{item:y,parameters:()=>[this.props,this.slots]},model:{item:de,parameters:()=>[`open`,this.emits,this.i(`open`).open]},motionTransform:{item:tt,parameters:()=>[()=>({open:this.i(`open`).getProp()??(v.is(this.props)?this.i(`open`).open.value:void 0),clickOpen:!this.props.cellAttrs?.disabled&&this.props.clickOpen,autoClose:this.props.autoClose,motionTransformAttrs:this.props.motionTransformAttrs}),this.naming,this.components,void 0,()=>({...this.i(`head`).getBindsSection(this.i(`open`).getProp()),headingLevel:this.props.headingLevel,onTransform:this.onTransform})]},open:{item:b,parameters:()=>[this.props]},schema:{item:x,canCreate:()=>x.is(this.props,this.slots),parameters:()=>[this.props,this.slots]}};constructor(e,t,n,r,O,a,o){super(e,t,n,r,O,a,o),this.i(`model`)}get binds(){return{...this.i(`model`).getBinds(),...this.callInstance(`schema`,e=>e.binds,{})}}get bindsCell(){return this.i(`head`).binds}onTransform=(e,t)=>{this.i(`open`).sync(t?.open),e&&t?.type===`head`&&this.i(`event`).onClick(e),this.emits?.(`transform`,e,t),this.emits?.(`transformLite`,t)}},C=[`body`,`caption`,`description`,`label`,`trailing`],p=class extends O{item;constructor(e,t,n,r=S){super(e,t,n),this.item=this.createLogic(r)}initExpose(){return{...this.item.i(`motionTransform`).expose}}initClasses(){return{main:{},head:this.naming.getSubClass(`head`),body:this.naming.getSubClass(`body`)}}initRender(){return this.item.i(`motionTransform`).render({head:this.renderHead,body:this.renderBody},u(this.getAttrs(),this.item.binds,this.getRootBindings(!1)))}renderHead=({isOpen:e})=>{let t=this.components?.renderOne(`cell`,u(this.item.bindsCell,{iconTurn:e,class:this.classes?.value.head}),this.renderHeadSlots()),n=this.item.callInstanceArray(`schema`,e=>e.render());return n.length>0?t?[t,...n]:n:t};renderHeadSlots=()=>{let e={};if(this.slots){for(let t of C)if(d(this.slots[t])){let n=t===`label`?`default`:t;e[n]=e=>{let n=this.initSlot(t,void 0,e);if(t===`label`){let e=this.item.callInstance(`schema`,e=>e.nameBinds);if(e?.itemprop)return f(`span`,e,n)}return n}}}return e};renderBody=e=>{let t=this.item.callInstance(`schema`,e=>e),n=this.initSlot(`default`,void 0,e);return t?.is()?f(`div`,u(this.getKeyClass(`body`),t.answerBinds),[f(`div`,t.answerTextBinds,n)]):f(`div`,this.getKeyClass(`body`),n)}},T={clickOpen:!0,autoClose:!0,divider:!0}})))()}var D;function i(){return(i=B((()=>{E(),D={...T,iconArrowDown:`keyboard_arrow_down`,divider:!0}})))()}var k;function A(){return(A=B((()=>{s(),E(),it(),ot(),i(),k=ie({name:`D1Accordion`,inheritAttrs:!1,__name:`D1Accordion`,props:ne({label:{},labelId:{},description:{},descriptionId:{},icon:{},open:{type:Boolean},clickOpen:{type:Boolean},autoClose:{type:Boolean},motionTransformAttrs:{},modelOpen:{type:Boolean},"onUpdate:open":{type:[Function,Array]},"onUpdate:modelOpen":{type:[Function,Array]},schema:{type:Boolean},iconArrowDown:{},cellAttrs:{},headingLevel:{},group:{},divider:{type:Boolean}},D),emits:[`click`,`clickLite`,`clickTo`,`transform`,`transformLite`,`update:open`,`update:modelOpen`],setup(e,{expose:t,emit:n}){let r=e,O=c(()=>({main:{"d1-accordion":!0,"d1-accordion--divider":r.divider}})),a=c(()=>({})),o=new p(`d1.accordion`,r,{emits:n,classes:O,styles:a,components:{cell:ee,motionTransform:st}}),s=o.render();return t(o.expose()),s}})})))()}var j;function M(){return(M=B((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=B((()=>{tn(),i(),N=[{name:`autoClose`,type:`boolean`},{name:`cellAttrs`,type:`ConstrBind<CellProps>`},{name:`clickOpen`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`divider`,type:`boolean`},{name:`group`,type:`string`},{name:`headingLevel`,type:`string`,option:[`1`,`2`,`3`,`4`,`5`,`6`]},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`modelOpen`,type:`boolean`},{name:`motionTransformAttrs`,type:`ConstrBind<MotionTransformProps>`},{name:`onUpdate:modelOpen`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:open`,type:`ModelUpdateHandler<boolean>`},{name:`open`,type:`boolean`},{name:`schema`,type:`boolean`}],P=[{name:`body`,description:`Slot for the main body content / Слот для основного контента тела`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]},{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Main expandable content of the accordion / Основное раскрывающееся содержимое аккордеона`,properties:[{name:`props`,type:`(MotionTransformControlItem) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for elements on the left / Слот для элементов слева`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]},{name:`trailing`,description:`Slot for elements on the right / Слот для элементов справа`,properties:[{name:`props`,type:`(CellClassesSub) | undefined`}]}],F=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`transform`,description:`Transform event with native event and options / Событие трансформации с нативным событием и опциями`,properties:[{name:`event`,type:`Event | undefined`},{name:`options`,type:`MotionTransformEmitOptions`}]},{name:`transformLite`,description:`Lightweight transform event with options only / Облегчённое событие трансформации только с опциями`,properties:[{name:`options`,type:`MotionTransformEmitOptions`}]},{name:`update:modelOpen`,description:`Update model open event/ Событие обновления открытия модели`,properties:[{name:`value`,type:`boolean`}]},{name:`update:open`,description:`Update open event/ Событие обновления открытия`,properties:[{name:`value`,type:`boolean`}]}],I={component:`Accordion`,props:N,slots:P,events:F,defaults:D,wikiDesign:ut}})))()}var R;function z(){return(z=B((()=>{lt(),dt(),L(),R=new ct(I.component,I.props,I.defaults,I.wikiDesign,en,se)})))()}var t=e({Accordion:()=>G,AccordionExpose:()=>J,AccordionSlots:()=>q,AccordionTestDataAndDivider:()=>Y,AccordionTestEventsAndKeyboard:()=>Q,AccordionTestIconsAndCellAttrs:()=>X,AccordionTestStateAndMotion:()=>Z,AccordionVModel:()=>K,__namedExportsOrder:()=>$,default:()=>W}),V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function nn(){return(nn=B((()=>{ae(),M(),z(),s(),oe(),{expect:V,userEvent:H,waitFor:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/Accordion`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},G={render:e=>({components:{D1Accordion:j},setup:()=>({args:e}),template:`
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
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-accordion`),n=e.querySelector(`.d1-accordion__head`);await V(t).toBeInTheDocument(),await V(n).toBeInTheDocument(),await V(n).toHaveAttribute(`aria-expanded`,`false`),await V(t).toHaveAttribute(`data-open`,`none`),await H.click(n),await U(async()=>{await V(t).toHaveAttribute(`data-open`,`open`),await V(n).toHaveAttribute(`aria-expanded`,`true`);let r=e.querySelector(`.d1-accordion__body`);await V(r).toBeInTheDocument()}),await H.click(n),await U(async()=>{await V(t).toHaveAttribute(`data-open`,`none`),await V(n).toHaveAttribute(`aria-expanded`,`false`)})}},K={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Accordion:j},setup(){return{open:a(!1)}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-button-toggle`),n=e.querySelector(`.d1-accordion`),r=e.querySelector(`.d1-accordion__head`);await V(n).toHaveAttribute(`data-open`,`none`),await V(t).toHaveTextContent(`Toggle (false)`),await H.click(t),await U(async()=>{await V(n).toHaveAttribute(`data-open`,`open`),await V(t).toHaveTextContent(`Toggle (true)`)}),await H.click(r),await U(async()=>{await V(n).toHaveAttribute(`data-open`,`none`),await V(t).toHaveTextContent(`Toggle (false)`)})}},q={name:`Использование слотов`,render:()=>({components:{D1Accordion:j},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-accordion`),n=e.querySelector(`.d1-accordion__head`);await V(e.querySelector(`.test-slot-label`)).toHaveTextContent(`Custom label slot`),await V(e.querySelector(`.test-slot-description`)).toHaveTextContent(`Custom description slot`),await V(e.querySelector(`.test-slot-caption`)).toHaveTextContent(`Custom caption slot`),await V(e.querySelector(`.test-slot-trailing`)).toHaveTextContent(`Trailing slot`),await V(e.querySelector(`.test-slot-body`)).toHaveTextContent(`Header body slot`),await H.click(n),await U(async()=>{await V(t).toHaveAttribute(`data-open`,`open`);let n=e.querySelector(`.test-slot-default`);await V(n).toBeInTheDocument(),await V(n).toHaveTextContent(`isOpen: true`)})}},J={name:`Программное управление (expose)`,render:()=>({components:{D1Accordion:j},setup(){let e=a(),t=a(`initial`);return{accordionElement:e,currentStatus:t,syncStatus:()=>{e.value&&(t.value=`open:`+String(e.value.getOpen())+`,show:`+String(e.value.isShow()))},handleOpen:()=>{e.value?.toOpen()},handleClose:()=>{e.value?.toClose()},handleToggle:()=>{e.value?.toggle()},handleSetTrue:()=>{e.value?.setOpen(!0)}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-accordion`),n=e.querySelector(`.test-expose-status`),r=e.querySelector(`.test-expose-open`),O=e.querySelector(`.test-expose-close`),a=e.querySelector(`.test-expose-toggle`),o=e.querySelector(`.test-expose-set`),s=e.querySelector(`.test-expose-refresh`);await H.click(r),await U(async()=>{await V(t).toHaveAttribute(`data-open`,`open`)}),await H.click(s),await V(n).toHaveTextContent(`open:true`),await H.click(O),await U(async()=>{await V(t).toHaveAttribute(`data-open`,`none`)}),await H.click(s),await V(n).toHaveTextContent(`open:false`),await H.click(a),await U(async()=>{await V(t).toHaveAttribute(`data-open`,`open`)}),await H.click(a),await U(async()=>{await V(t).toHaveAttribute(`data-open`,`none`)}),await H.click(o),await U(async()=>{await V(t).toHaveAttribute(`data-open`,`open`)})}},Y={name:`Тест: Данные заголовка, ID и разделитель`,render:()=>({components:{D1Accordion:j},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-acc-string`),n=e.querySelector(`.test-acc-number`),r=e.querySelector(`.test-acc-no-desc`);await V(t).toHaveAttribute(`data-divider`,`divider`),await V(t).toHaveClass(`d1-accordion--divider`),await V(e.querySelector(`#test-custom-label-id`)).toHaveTextContent(`Account details`),await V(e.querySelector(`#test-custom-description-id`)).toHaveTextContent(`Manage profile settings`);let O=(t?.querySelector(`.d1-accordion__head`))?.getAttribute(`aria-controls`)||``,a=t?.querySelector(`#`+O);await V(a).toHaveAttribute(`aria-labelledby`,`test-custom-label-id`),await V(a).toHaveAttribute(`aria-describedby`,`test-custom-description-id`),await V(n).not.toHaveAttribute(`data-divider`),await V(n).not.toHaveClass(`d1-accordion--divider`),await V(n?.querySelector(`.d1-accordion__head`)).toHaveTextContent(`42`),await V(n?.querySelector(`.d1-accordion__head`)).toHaveTextContent(`100`);let o=(r?.querySelector(`.d1-accordion__head`))?.getAttribute(`aria-controls`)||``,s=r?.querySelector(`#`+o);await V(s).toBeInTheDocument(),await V(s).not.toHaveAttribute(`aria-describedby`)}},X={name:`Тест: Иконки и cellAttrs`,render:()=>({components:{D1Accordion:j},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-acc-icons`),n=e.querySelector(`.test-acc-null-icons`),r=e.querySelector(`.test-acc-disabled`),O=e.querySelector(`.test-acc-loading`);await V(t?.querySelector(`.d1-accordion__head`)).toHaveTextContent(`Updated today`),await V(t?.querySelector(`.d1-accordion__head`)).toHaveTextContent(`star`),await V(t?.querySelector(`.d1-accordion__head`)).toHaveTextContent(`expand_more`),await V(n?.querySelector(`.d1-accordion__head`)).not.toHaveTextContent(`keyboard_arrow_down`);let a=r?.querySelector(`.d1-accordion__head`);await V(r).toHaveAttribute(`data-open`,`none`),await H.click(a),await V(r).toHaveAttribute(`data-open`,`none`),await V(O?.querySelector(`.d1-accordion__head`)).toBeInTheDocument()}},Z={name:`Тест: open, modelOpen, autoClose, clickOpen и motionTransformAttrs`,render:()=>({components:{D1Accordion:j},setup(){return{modelOpen:a(!1)}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-outside-button`),n=e.querySelector(`.test-toggle-model`),r=e.querySelector(`.test-acc-model`),O=e.querySelector(`.test-acc-auto-close`),a=e.querySelector(`.test-acc-no-click`),o=e.querySelector(`.test-acc-motion-attrs`);await U(async()=>{await V(O).toHaveAttribute(`data-open`,`open`)}),await V(r).toHaveAttribute(`data-open`,`none`),await H.click(n),await U(async()=>{await V(r).toHaveAttribute(`data-open`,`open`),await V(n).toHaveTextContent(`modelOpen: true`)}),await H.click(t),await U(async()=>{await V(O).toHaveAttribute(`data-open`,`none`),await V(r).toHaveAttribute(`data-open`,`open`)});let s=a?.querySelector(`.d1-accordion__head`);await H.click(s),await V(a).toHaveAttribute(`data-open`,`none`);let c=(o?.querySelector(`.d1-accordion__head`))?.getAttribute(`aria-controls`)||``,l=o?.querySelector(`#`+c);await V(l).toBeInTheDocument(),await V(l?.tagName).toBe(`DIV`),await V(l).toHaveAttribute(`role`,`region`)}},Q={name:`Тест: События и клавиатурная доступность`,render:()=>({components:{D1Accordion:j},setup(){let e=a([]),t=a(!1);return{eventLog:e,openState:t,onClick:(t,n)=>{e.value.push(`click:`+t.type+`:`+n.type)},onTransform:(t,n)=>{e.value.push(`transform:`+(t?t.type:`none`)+`:`+n.type+`:`+String(n.open))},onTransformLite:t=>{e.value.push(`transformLite:`+t.type+`:`+String(t.open))},onUpdateOpen:n=>{t.value=n,e.value.push(`update:open:`+String(n))},onUpdateModelOpen:t=>{e.value.push(`update:modelOpen:`+String(t))}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.test-acc-events`),n=t?.querySelector(`.d1-accordion__head`),r=e.querySelector(`.test-events-log`);await V(n).toHaveAttribute(`tabindex`,`0`),await V(n).toHaveAttribute(`role`,`button`),await V(n).toHaveAttribute(`aria-expanded`,`false`),n?.focus(),await H.keyboard(`{Enter}`),await U(async()=>{await V(t).toHaveAttribute(`data-open`,`open`),await V(n).toHaveAttribute(`aria-expanded`,`true`);let e=n?.getAttribute(`aria-controls`)||``,r=t?.querySelector(`#`+e);await V(r).toBeInTheDocument(),await V(r).toHaveAttribute(`role`,`region`)}),await V(r).toHaveTextContent(`transform:`),await V(r).toHaveTextContent(`transformLite:`),await V(r).toHaveTextContent(`update:open:true`),await V(r).toHaveTextContent(`update:modelOpen:true`),await H.click(n),await U(async()=>{await V(t).toHaveAttribute(`data-open`,`none`),await V(n).toHaveAttribute(`aria-expanded`,`false`)}),await V(r).toHaveTextContent(`click:`),await V(r).toHaveTextContent(`update:open:false`),await V(r).toHaveTextContent(`update:modelOpen:false`)}},$=[`Accordion`,`AccordionVModel`,`AccordionSlots`,`AccordionExpose`,`AccordionTestDataAndDivider`,`AccordionTestIconsAndCellAttrs`,`AccordionTestStateAndMotion`,`AccordionTestEventsAndKeyboard`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}}})))()}export{t as a,z as c,K as i,J as n,nn as o,q as r,R as s,G as t};