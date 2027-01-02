import{n as B,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ir as n,O as r,Pr as y,Tn as v,V,Vn as s,Yn as c,b,bi as u,dr as ee,fr as d,i as te,jn as f,or as p,qt as ne,rr as re,tt as m,yi as ie,yn as h}from"./iframe-DcaNqZNv.js";import{n as ae}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as g,t as oe}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as se,t as ce}from"./EnabledInclude-DhOm4h2O-CKGgPmp-.js";import{n as le,t as ue}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{o,s as de}from"./icon-B8WgTzK5.js";import{a,i}from"./image-AM05rasv.js";import{n as l,t as et}from"./ModelValueInclude-1tvOZe2t-DVauTJhJ.js";import{n as tt,t as nt}from"./Image-CFohzWCQ.js";import{d as rt,f as it,l as at,n as ot,o as st,t as ct}from"./wiki-_4Is9OVk.js";import{n as lt,t as ut}from"./Icon-nMBRmcMw.js";import{n as dt,t as en}from"./Badge-9gfSsnuI.js";import{n as tn,t as nn}from"./D1Skeleton-D8JGZ40E.js";var x,S,C,w;function T(){return(T=B((()=>{b(),s(),oe(),se(),et(),de(),i(),le(),x=class{props;enabled;model;modelSelected;emits;constructor(e,t,n,r,y){this.props=e,this.enabled=t,this.model=n,this.modelSelected=r,this.emits=y}isGroup(){return this.props.valueVariant!==void 0}isMultiple(){return!!this.props.multiple||!this.isGroup()}isSelected(){let e=this.props.valueVariant;if(this.isGroup()&&e!==void 0){let t=this.getSelectedValue();return this.props.multiple?f(t)&&t.includes(e):t===e}return!!(this.model().get()??this.props.modelValue??this.props.value)}getSelectedValue(){return this.modelSelected().get()??this.props.modelSelected??this.props.selected}toggle(){let e=this.isSelected();if(!this.enabled().isEnabled)return e;let t=this.props.valueVariant;if(this.isGroup()&&t!==void 0){if(this.props.multiple){let e=this.getSelectedValue(),n=f(e)?e:[],r=n.includes(t),y=r?n.filter(e=>e!==t):[...n,t],v=!r;return this.modelSelected().set(y),this.emitChange(v,y),v}return e||(this.modelSelected().set(t),this.emitChange(!0,t)),!0}let n=!e;return this.model().set(n),this.emitChange(n,n),n}emitChange(e,t){let n={selected:e,value:t,valueVariant:this.props.valueVariant};this.emits?.(`change`,e,n)}},S=class extends te{inputElement=n(void 0);constructorItems={enabled:{item:ce,parameters:()=>[this.props]},icon:{item:o,canCreate:()=>o.is(this.props),parameters:()=>[()=>({icon:this.props.icon,selected:this.i(`state`).isSelected(),iconTurn:this.props.iconTurn,iconHide:this.props.iconHide,iconDir:this.props.iconDir,iconPalette:this.props.iconPalette,iconAttrs:this.props.iconAttrs}),this.naming,this.components]},image:{item:a,canCreate:()=>a.is(this.props),parameters:()=>[this.props,this.naming,this.components]},model:{item:l,parameters:()=>[`value`,this.emits,void 0,c(()=>{let e=this.props.modelValue??this.props.value;return e===void 0?void 0:!!e}),()=>this.props.readonly]},modelSelected:{item:l,parameters:()=>[`selected`,this.emits,void 0,c(()=>this.props.modelSelected??this.props.selected),()=>this.props.readonly]},skeleton:ue.getConstrItem(this.props,this.naming),state:{item:x,parameters:()=>[this.props,()=>this.i(`enabled`),()=>this.i(`model`),()=>this.i(`modelSelected`),this.emits]}};get aria(){let e=this.props.ariaLabel?.trim(),t=!!this.slots?.label||h(this.props.label),n=!!this.slots?.description||h(this.props.description),r=!e&&t?this.props.labelId?.trim():void 0,y=n?this.props.descriptionId?.trim():void 0;return{...g.label(e),...g.labelledby(r),...g.describedby(y),...g.invalid(!!this.props.invalid),...this.i(`state`).isMultiple()?g.readonly(this.i(`enabled`).isReadonly):{}}}get classes(){let e=this.i(`state`);return{[this.naming.getStatusClass(`selected`)]:e.isSelected(),[this.naming.getStatusClass(`multiple`)]:e.isMultiple(),[this.naming.getStatusClass(`indicatorHide`)]:!!this.props.indicatorHide,...this.getSkeletonClass(`classBorder`)}}get slotData(){let e=this.i(`state`),t=this.i(`enabled`);return{selected:e.isSelected(),disabled:t.isDisabled,readonly:t.isReadonly,multiple:e.isMultiple(),toggle:()=>e.toggle()}}getInputBinds(){let e=this.i(`state`),t=this.i(`enabled`);return{ref:this.inputElement,type:e.isMultiple()?`checkbox`:`radio`,name:this.props.name,value:this.props.valueVariant===void 0?void 0:String(this.props.valueVariant),checked:e.isSelected(),disabled:t.isDisabled,...this.aria,onClick:this.onInputClick,onKeydown:this.onInputKeydown,onChange:this.onInputChange}}getSkeletonClass(e){return this.callInstance(`skeleton`,t=>this.props.isSkeleton?{[t.classesSkeleton[e]]:!0}:{},{})}focus(){v()&&this.inputElement.value?.focus()}onInputChange=e=>{let t=this.i(`state`),n=this.i(`enabled`),r=typeof HTMLInputElement<`u`&&e.target instanceof HTMLInputElement?e.target:void 0;n.isEnabled&&t.toggle(),r&&(r.checked=t.isSelected())};onInputClick=e=>{this.i(`enabled`).isEnabled||e.preventDefault()};onInputKeydown=e=>{this.i(`enabled`).isReadonly&&!this.i(`state`).isMultiple()&&ne(e)&&e.preventDefault()}},C=class extends r{item;constructor(e,t,n,r=S){super(e,t,n),this.item=this.createLogic(r)}renderBadge=()=>{if(this.slots?.badge)return[p(`span`,this.getKeyClass(`badge`),[this.slots.badge(this.item.slotData)])];let e=this.props.badge;if(!h(e))return[];if(this.components?.is(`badge`)){let t=m(e)?e:{label:e};return this.components.render(`badge`,d(this.props.isSkeleton===void 0?{}:{isSkeleton:this.props.isSkeleton},t,this.props.badgeAttrs??{},{class:this.classes?.value.badge}),void 0,`badge`)}let t=[this.classes?.value.badge,this.item.getSkeletonClass(`classBackground`)];if(m(e)){let n=e.label;return h(n)?[p(`span`,{key:`badge`,class:t},String(n))]:[]}return[p(`span`,{key:`badge`,class:t},String(e))]};renderContent=()=>{let e=this.item.slotData,t=[],n=this.item.getSkeletonClass(`classText`),r=this.item.getSkeletonClass(`classTextVariant`),y=this.props.labelId?.trim(),v={key:`label`,class:[this.classes?.value.label,n],...y?{id:y}:{}};this.slots?.label?t.push(p(`span`,v,[this.slots.label(e)])):h(this.props.label)&&t.push(p(`span`,v,String(this.props.label))),t.push(...this.renderBadge());let V={key:`meta`,class:[this.classes?.value.meta,n]};this.slots?.meta?t.push(p(`span`,V,[this.slots.meta(e)])):h(this.props.meta)&&t.push(p(`span`,V,String(this.props.meta)));let s=[];t.length>0&&s.push(p(`span`,this.getKeyClass(`header`),t));let c=this.props.descriptionId?.trim(),b={key:`description`,class:[this.classes?.value.description,r],...c?{id:c}:{}};this.slots?.description?s.push(p(`span`,b,[this.slots.description(e)])):h(this.props.description)&&s.push(p(`span`,b,String(this.props.description)));let u={key:`caption`,class:[this.classes?.value.caption,r]};return this.slots?.caption?s.push(p(`span`,u,[this.slots.caption(e)])):h(this.props.caption)&&s.push(p(`span`,u,String(this.props.caption))),this.slots?.footer&&s.push(p(`span`,this.getKeyClass(`footer`),[this.slots.footer(e)])),this.slots?.default&&s.push(this.slots.default(e)),s.length===0?[]:[p(`span`,this.getKeyClass(`content`),s)]};renderIndicator=()=>this.props.indicatorHide?[]:[p(`span`,{key:`indicator`,class:[this.classes?.value.indicator,this.item.getSkeletonClass(`classBackground`)],...g.hidden()})];renderLeading=()=>{if(this.slots?.leading)return[p(`span`,this.getKeyClass(`leading`),[this.slots.leading(this.item.slotData)])];let e=this.item.callInstanceArray(`image`,e=>e.render());if(e.length>0)return[p(`span`,this.getKeyClass(`leading`),[p(`span`,{key:`image`,class:[this.classes?.value.image,this.item.getSkeletonClass(`classBackground`)]},e)])];let t=this.item.callInstanceArray(`icon`,e=>e.renderIcon());return t.length>0?[p(`span`,this.getKeyClass(`leading`),[p(`span`,{key:`icon`,class:[this.classes?.value.icon,this.item.getSkeletonClass(`classBackground`)],...g.hidden()},t)])]:[]};initClasses(){return{main:this.item.classes,input:this.naming.getSubClass(`input`),indicator:this.naming.getSubClass(`indicator`),leading:this.naming.getSubClass(`leading`),image:this.naming.getSubClass(`image`),icon:this.naming.getSubClass(`icon`),content:this.naming.getSubClass(`content`),header:this.naming.getSubClass(`header`),label:this.naming.getSubClass(`label`),badge:this.naming.getSubClass(`badge`),meta:this.naming.getSubClass(`meta`),description:this.naming.getSubClass(`description`),caption:this.naming.getSubClass(`caption`),footer:this.naming.getSubClass(`footer`)}}initExpose(){return{isSelected:()=>this.item.i(`state`).isSelected(),toggle:()=>this.item.i(`state`).toggle(),focus:()=>this.item.focus()}}initRender(){let e=[p(`input`,d(this.getKeyClass(`input`),this.item.getInputBinds())),...this.renderIndicator(),...this.renderLeading(),...this.renderContent()];return p(`label`,d(this.getAttrs(),this.getRootBindings()),e)}},w={modelValue:void 0,value:void 0,indicatorPosition:`start`}})))()}var E,D;function O(){return(O=B((()=>{T(),E={indicatorPosition:[`start`,`end`],size:[`sm`,`md`,`lg`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},D={...w,indicatorPosition:`start`,size:`md`}})))()}var k;function A(){return(A=B((()=>{s(),b(),T(),dt(),lt(),tt(),O(),k=re({name:`D1SelectionCard`,inheritAttrs:!1,__name:`D1SelectionCard`,props:ee({ariaLabel:{},description:{},descriptionId:{},readonly:{type:Boolean},disabled:{type:Boolean},icon:{},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},image:{},imageAttrs:{},label:{},labelId:{},modelValue:{type:Boolean},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},modelSelected:{},"onUpdate:selected":{type:[Function,Array]},"onUpdate:modelSelected":{type:[Function,Array]},isSkeleton:{type:Boolean},value:{type:Boolean},selected:{},valueVariant:{},name:{},multiple:{type:Boolean},caption:{},meta:{},badge:{},badgeAttrs:{},indicatorHide:{type:Boolean},indicatorPosition:{},horizontal:{type:Boolean},compact:{type:Boolean},block:{type:Boolean},invalid:{type:Boolean},size:{},roundedFull:{type:Boolean},palette:{}},D),emits:[`update:value`,`update:modelValue`,`update:selected`,`update:modelSelected`,`change`],setup(e,{expose:t,emit:n}){let r=e,y=c(()=>({main:{"d1-selectionCard":!0,[`d1-selectionCard--indicatorPosition--${r.indicatorPosition}`]:V(E.indicatorPosition,r.indicatorPosition),"d1-selectionCard--horizontal":r.horizontal,"d1-selectionCard--compact":r.compact,"d1-selectionCard--block":r.block,"d1-selectionCard--disabled":r.disabled,"d1-selectionCard--readonly":r.readonly,"d1-selectionCard--invalid":r.invalid,[`d1-selectionCard--size--${r.size}`]:V(E.size,r.size),"d1-selectionCard--roundedFull":r.roundedFull,[`d1-palette d1-palette--${r.palette}`]:V(E.palette,r.palette)}})),v=c(()=>({})),s=new C(`d1.selectionCard`,r,{emits:n,classes:y,styles:v,components:{icon:ut,image:nt,badge:en},compMod:{badge:{overlap:`static`,size:`sm`}}}),b=s.render();return t(s.expose()),b}})})))()}var j;function M(){return(M=B((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=B((()=>{ct(),O(),N=[{name:`ariaLabel`,type:`string`},{name:`badge`,type:`string | number | ConstrBind<BadgeProps>`},{name:`badgeAttrs`,type:`ConstrBind<BadgeProps>`},{name:`block`,type:`boolean`},{name:`caption`,type:`string`},{name:`compact`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`disabled`,type:`boolean`},{name:`horizontal`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`indicatorHide`,type:`boolean`},{name:`indicatorPosition`,type:`string`,option:[`start`,`end`]},{name:`invalid`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`meta`,type:`string`},{name:`modelSelected`,type:`SelectionCardValue`},{name:`modelValue`,type:`boolean`},{name:`multiple`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<SelectionCardValue>`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<SelectionCardValue>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<boolean>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`roundedFull`,type:`boolean`},{name:`selected`,type:`SelectionCardValue`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`value`,type:`boolean`},{name:`valueVariant`,type:`string | number`}],P=[{name:`badge`,description:`Custom badge content / Пользовательский бейдж`,properties:[{name:`props`,type:`(SelectionCardSlotData) | undefined`}]},{name:`caption`,description:`Custom caption content / Пользовательская подпись`,properties:[{name:`props`,type:`(SelectionCardSlotData) | undefined`}]},{name:`default`,description:`Extra content appended to the card / Дополнительное содержимое карточки`,properties:[{name:`props`,type:`(SelectionCardSlotData) | undefined`}]},{name:`description`,description:`Custom description content / Пользовательское описание`,properties:[{name:`props`,type:`(SelectionCardSlotData) | undefined`}]},{name:`footer`,description:`Custom footer area / Пользовательский подвал карточки`,properties:[{name:`props`,type:`(SelectionCardSlotData) | undefined`}]},{name:`label`,description:`Custom label content / Пользовательский заголовок`,properties:[{name:`props`,type:`(SelectionCardSlotData) | undefined`}]},{name:`leading`,description:`Custom leading icon/image area / Пользовательская левая область`,properties:[{name:`props`,type:`(SelectionCardSlotData) | undefined`}]},{name:`meta`,description:`Custom header metadata (price, ETA) / Пользовательские метаданные (цена, срок)`,properties:[{name:`props`,type:`(SelectionCardSlotData) | undefined`}]}],F=[{name:`change`,description:`Emitted when the card selection state changes / Испускается при изменении состояния выбора`,properties:[{name:`selected`,type:`boolean`},{name:`data`,type:`SelectionCardEventData`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`SelectionCardValue`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`boolean`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`SelectionCardValue`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`boolean`}]}],I={component:`SelectionCard`,props:N,slots:P,events:F,defaults:D,wikiDesign:ot}})))()}var R;function z(){return(z=B((()=>{it(),st(),L(),R=new rt(I.component,I.props,I.defaults,I.wikiDesign,at,ae)})))()}var t=e({SelectionCard:()=>K,SelectionCardCheckboxGroup:()=>J,SelectionCardLayouts:()=>Y,SelectionCardRadioGroup:()=>q,SelectionCardTestSkeleton:()=>Z,SelectionCardTestStates:()=>X,__namedExportsOrder:()=>Q,default:()=>G}),_,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=B((()=>{ie(),M(),z(),tn(),s(),u(),{expect:_,within:H,userEvent:U,waitFor:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/SelectionCard`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},K={render:e=>({components:{D1SelectionCard:j},setup:()=>({args:e}),template:`
      <D1SelectionCard
      v-bind="args"
      label="Courier delivery"
      meta="$4.90"
      description="Delivered tomorrow between 10:00 and 14:00"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-selectionCard`),n=e.querySelector(`input`);await _(t).toBeInTheDocument(),await _(n).toBeInTheDocument(),await _(t?.tagName).toBe(`LABEL`)}},q={name:`Выбор в радио-группе`,render:()=>({components:{D1SelectionCard:j},setup(){let e=y(`courier`),t=y(`none`);return{deliveryMethod:e,lastEvent:t,onChange:(e,n)=>{t.value=String(n.valueVariant)+` (`+String(e)+`)`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard
            v-model:selected="deliveryMethod"
            name="delivery-demo"
            value-variant="courier"
            label="Courier delivery"
            meta="$4.90"
            badge="Fast"
            description="Delivered tomorrow between 10:00 and 14:00"
            data-testid="card-courier"
            @change="onChange"
          />
          <D1SelectionCard
            v-model:selected="deliveryMethod"
            name="delivery-demo"
            value-variant="pickup"
            label="Store pickup"
            meta="Free"
            description="Ready in 2 hours at Central Market"
            data-testid="card-pickup"
            @change="onChange"
          />
          <div class="wiki-storybook-card" data-testid="radio-output">{{ deliveryMethod }} | {{ lastEvent }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await _(t.getByTestId(`card-courier`)).toHaveClass(`d1-selectionCard--selected`),await U.click(t.getByTestId(`card-pickup`)),await W(async()=>{await _(t.getByTestId(`card-pickup`)).toHaveClass(`d1-selectionCard--selected`),await _(t.getByTestId(`radio-output`)).toHaveTextContent(`pickup`)})}},J={name:`Множественный выбор и автономный режим`,render:()=>({components:{D1SelectionCard:j},setup(){return{addons:y([`gift`]),expressFlag:y(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard
            v-model:selected="addons"
            multiple
            name="addons-demo"
            value-variant="gift"
            label="Gift wrapping"
            meta="+$3.00"
            data-testid="addon-gift"
          />
          <D1SelectionCard
            v-model:selected="addons"
            multiple
            name="addons-demo"
            value-variant="card"
            label="Greeting card"
            meta="+$1.50"
            data-testid="addon-card"
          />
          <D1SelectionCard
            v-model="expressFlag"
            label="Standalone priority flag"
            meta="Free"
            data-testid="standalone-card"
          />
          <div class="wiki-storybook-card" data-testid="checkbox-output">{{ addons.join(',') }} | {{ expressFlag }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await _(t.getByTestId(`addon-gift`)).toHaveClass(`d1-selectionCard--multiple`),await U.click(t.getByTestId(`addon-card`)),await U.click(t.getByTestId(`standalone-card`)),await W(async()=>{await _(t.getByTestId(`checkbox-output`)).toHaveTextContent(`gift,card | true`)})}},Y={name:`Раскладка, позиция индикатора и валидация`,render:()=>({components:{D1SelectionCard:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard
            indicator-position="end"
            horizontal
            compact
            block
            label="Indicator at end"
            meta="$0"
            data-testid="layout-end"
          />
          <D1SelectionCard
            indicator-hide
            invalid
            label="Selection required"
            caption="Please choose a shipping method"
            data-testid="layout-invalid"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e),n=t.getByTestId(`layout-end`),r=t.getByTestId(`layout-invalid`);await _(n).toHaveClass(`d1-selectionCard--indicatorPosition--end`),await _(n).toHaveClass(`d1-selectionCard--horizontal`),await _(n).toHaveClass(`d1-selectionCard--compact`),await _(n).toHaveClass(`d1-selectionCard--block`),await _(r).toHaveClass(`d1-selectionCard--invalid`),await _(r.querySelector(`.d1-selectionCard__indicator`)).toBeNull(),await _(r.querySelector(`input`)).toHaveAttribute(`aria-invalid`,`true`)}},X={name:`Тест: отключённое, только для чтения и методы expose`,render:()=>({components:{D1SelectionCard:j},setup(){let e=y(),t=y(`false`);return{cardReference:e,exposeStatus:t,toggleViaExpose:()=>{let n=e.value?.toggle();t.value=String(n)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard disabled label="Disabled option" data-testid="state-disabled" />
          <D1SelectionCard readonly label="Readonly option" data-testid="state-readonly" />
          <D1SelectionCard ref="cardReference" label="Exposed option" data-testid="state-exposed" />
          <button class="wiki-storybook-button" data-testid="expose-toggle" @click="toggleViaExpose">Toggle via expose</button>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ exposeStatus }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await _(t.getByTestId(`state-disabled`)).toHaveClass(`d1-selectionCard--disabled`),await _(t.getByTestId(`state-disabled`).querySelector(`input`)).toBeDisabled(),await _(t.getByTestId(`state-readonly`)).toHaveClass(`d1-selectionCard--readonly`),await U.click(t.getByTestId(`expose-toggle`)),await W(async()=>{await _(t.getByTestId(`expose-output`)).toHaveTextContent(`true`)})}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1SelectionCard:j,D1Skeleton:nn},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1SelectionCard is-skeleton label="Loading option" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1SelectionCard label="Ready option" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await _(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await _(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},Q=[`SelectionCard`,`SelectionCardRadioGroup`,`SelectionCardCheckboxGroup`,`SelectionCardLayouts`,`SelectionCardTestStates`,`SelectionCardTestSkeleton`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1SelectionCard },
    setup: () => ({ args }),
    template: \`
      <D1SelectionCard
      v-bind="args"
      label="Courier delivery"
      meta="$4.90"
      description="Delivered tomorrow between 10:00 and 14:00"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-selectionCard')
    const input = canvasElement.querySelector('input')
    await expect(root).toBeInTheDocument()
    await expect(input).toBeInTheDocument()
    await expect(root?.tagName).toBe('LABEL')
  }
  // :story-main [!] System label / Системная метка
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Выбор в радио-группе',
  render: () => ({
    components: { D1SelectionCard },
    setup() {
      const deliveryMethod = ref('courier')
      const lastEvent = ref('none')
      const onChange = (selected: boolean, data: SelectionCardEventData) => {
        lastEvent.value = String(data.valueVariant) + ' (' + String(selected) + ')'
      }
      return { deliveryMethod, lastEvent, onChange }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard
            v-model:selected="deliveryMethod"
            name="delivery-demo"
            value-variant="courier"
            label="Courier delivery"
            meta="$4.90"
            badge="Fast"
            description="Delivered tomorrow between 10:00 and 14:00"
            data-testid="card-courier"
            @change="onChange"
          />
          <D1SelectionCard
            v-model:selected="deliveryMethod"
            name="delivery-demo"
            value-variant="pickup"
            label="Store pickup"
            meta="Free"
            description="Ready in 2 hours at Central Market"
            data-testid="card-pickup"
            @change="onChange"
          />
          <div class="wiki-storybook-card" data-testid="radio-output">{{ deliveryMethod }} | {{ lastEvent }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('card-courier')).toHaveClass('d1-selectionCard--selected')
    await userEvent.click(canvas.getByTestId('card-pickup'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('card-pickup')).toHaveClass('d1-selectionCard--selected')
      await expect(canvas.getByTestId('radio-output')).toHaveTextContent('pickup')
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Множественный выбор и автономный режим',
  render: () => ({
    components: { D1SelectionCard },
    setup() {
      const addons = ref(['gift'])
      const expressFlag = ref(false)
      return { addons, expressFlag }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard
            v-model:selected="addons"
            multiple
            name="addons-demo"
            value-variant="gift"
            label="Gift wrapping"
            meta="+$3.00"
            data-testid="addon-gift"
          />
          <D1SelectionCard
            v-model:selected="addons"
            multiple
            name="addons-demo"
            value-variant="card"
            label="Greeting card"
            meta="+$1.50"
            data-testid="addon-card"
          />
          <D1SelectionCard
            v-model="expressFlag"
            label="Standalone priority flag"
            meta="Free"
            data-testid="standalone-card"
          />
          <div class="wiki-storybook-card" data-testid="checkbox-output">{{ addons.join(',') }} | {{ expressFlag }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('addon-gift')).toHaveClass('d1-selectionCard--multiple')
    await userEvent.click(canvas.getByTestId('addon-card'))
    await userEvent.click(canvas.getByTestId('standalone-card'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('checkbox-output')).toHaveTextContent('gift,card | true')
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Раскладка, позиция индикатора и валидация',
  render: () => ({
    components: { D1SelectionCard },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard
            indicator-position="end"
            horizontal
            compact
            block
            label="Indicator at end"
            meta="$0"
            data-testid="layout-end"
          />
          <D1SelectionCard
            indicator-hide
            invalid
            label="Selection required"
            caption="Please choose a shipping method"
            data-testid="layout-invalid"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const endCard = canvas.getByTestId('layout-end')
    const invalidCard = canvas.getByTestId('layout-invalid')
    await expect(endCard).toHaveClass('d1-selectionCard--indicatorPosition--end')
    await expect(endCard).toHaveClass('d1-selectionCard--horizontal')
    await expect(endCard).toHaveClass('d1-selectionCard--compact')
    await expect(endCard).toHaveClass('d1-selectionCard--block')
    await expect(invalidCard).toHaveClass('d1-selectionCard--invalid')
    await expect(invalidCard.querySelector('.d1-selectionCard__indicator')).toBeNull()
    await expect(invalidCard.querySelector('input')).toHaveAttribute('aria-invalid', 'true')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: отключённое, только для чтения и методы expose',
  render: () => ({
    components: { D1SelectionCard },
    setup() {
      const cardReference = ref<SelectionCardExposeType>()
      const exposeStatus = ref('false')
      const toggleViaExpose = () => {
        const result = cardReference.value?.toggle()
        exposeStatus.value = String(result)
      }
      return { cardReference, exposeStatus, toggleViaExpose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1SelectionCard disabled label="Disabled option" data-testid="state-disabled" />
          <D1SelectionCard readonly label="Readonly option" data-testid="state-readonly" />
          <D1SelectionCard ref="cardReference" label="Exposed option" data-testid="state-exposed" />
          <button class="wiki-storybook-button" data-testid="expose-toggle" @click="toggleViaExpose">Toggle via expose</button>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ exposeStatus }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('state-disabled')).toHaveClass('d1-selectionCard--disabled')
    await expect(canvas.getByTestId('state-disabled').querySelector('input')).toBeDisabled()
    await expect(canvas.getByTestId('state-readonly')).toHaveClass('d1-selectionCard--readonly')
    await userEvent.click(canvas.getByTestId('expose-toggle'))
    await waitFor(async () => {
      await expect(canvas.getByTestId('expose-output')).toHaveTextContent('true')
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1SelectionCard, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton">
              <D1SelectionCard is-skeleton label="Loading option" />
            </div>
          </D1Skeleton>
          <div data-testid="ready">
            <D1SelectionCard label="Ready option" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{q as a,z as c,Y as i,K as n,$ as o,J as r,R as s,t};