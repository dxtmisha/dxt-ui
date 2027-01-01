import{n as B,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{J as n,O as r,Pr as h,V as g,Vn as o,Yn as s,at as c,b,dr as ee,fr as u,i as te,jn as d,ln,or as f,rr,vi as ie,yi as ae,yn as p}from"./iframe-iCmjGDZ9.js";import{t as oe}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as m,t as se}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as ce,t as le}from"./TextInclude-BohJ98qL-BY9XCQfV.js";import{a as ue,i}from"./icon-BZJXVTLS.js";import{a as de,c as et,i as tt,l as nt,n as rt,o as it,r as at,s as ot,t as st,u as ct}from"./FieldElementInclude-CaOPoU2O-QHtbFEL_.js";import{a,i as lt}from"./fieldLabel-CJWhAwrg.js";import{a as _,i as ut}from"./fieldMessage-CEx6DptZ.js";import{d as dt,f as en,n as tn,o as nn,s as rn,t as an}from"./wiki-DYkaeY2K.js";import{n as on,t as sn}from"./Icon-0hP5yHgO.js";import{n as cn,t as ne}from"./D1Skeleton-Th4b0LdO.js";import{n as un,t as dn}from"./FieldMessage-D74L8bKL.js";import{n as er,t as tr}from"./FieldLabel-D9q-pRwA.js";import{a as nr,o as re}from"./D1Slider-CUKiSbxo.js";import{n as ir,t as ar}from"./Slider-DUMumOHo.js";var v,y,l,x,S,C,w;function T(){return(T=B((()=>{re(),b(),se(),nt(),st(),le(),lt(),ut(),ue(),o(),v={...nr,showValue:!0,labelSeparator:`: `},y=1e-10,l=class{props;event;valueItem;constructor(e,t,n){this.props=e,this.event=t,this.valueItem=n}get inputBinds(){return{type:`number`,min:this.props.min,max:this.props.max,step:this.props.step,disabled:this.props.disabled,readonly:this.props.readonly,onBlur:this.onBlur,onChange:this.onChange,onFocus:this.onFocus,onInput:this.onInput}}onBlur=e=>{let t=e.target;t&&!this.props.disabled&&!this.props.readonly&&this.normalizeValue(t),t&&(t.value=``),this.event().onBlur(e)};onChange=e=>{if(this.props.disabled||this.props.readonly)return;let t=e.target;this.normalizeValue(t),this.event().onChange(e)};onFocus=e=>{let t=e.target;if(t)switch(t.dataset?.type){case`min`:t.value=String(this.valueItem().min);break;case`max`:t.value=String(this.valueItem().max)}this.event().onFocus(e)};onInput=e=>{if(this.props.disabled||this.props.readonly)return;let t=e.target;if(!t)return;let n=Number.isFinite(t.valueAsNumber)?t.valueAsNumber:0,r=this.valueItem(),h=this.props.multiple?[t.dataset?.type===`min`?n:r.min,t.dataset?.type===`max`?n:r.max]:n;r.set(h),this.event().onInput(e,{value:h})};onSliderChange=()=>{this.event().onChange(new InputEvent(`change`))};onSliderInput=e=>{this.event().onInput(new InputEvent(`input`),{value:e})};normalizeValue(e){let t=n(this.props.min??0),r=n(this.props.max??100);if(r<t)return;let h=this.valueItem();if(this.props.multiple){let g=h.min,o=h.max,s=Math.min(Math.max(0,n(this.props.minimumDistance??1)),r-t),c=Math.min(r,Math.max(t,g)),b=Math.min(r,Math.max(t,o));if(b-c+y<s)switch(e?.dataset?.type){case`min`:c=Math.max(t,b-s);break;case`max`:b=Math.min(r,c+s);break;default:if(c>b){let e=b;b=c,c=e}b-c+y<s&&(b=Math.min(r,c+s),c=Math.max(t,b-s))}if(c!==g||b!==o){let t=[c,b];e&&(e.value=String(e.dataset?.type===`min`?c:b)),h.set(t),this.event().onInput(new InputEvent(`input`),{value:t})}return}let g=h.max,o=Math.min(r,Math.max(t,g));o!==g&&(e&&(e.value=String(o)),h.set(o),this.event().onInput(new InputEvent(`input`),{value:o}))}},x=class{props;valueItem;constructor(e,t){this.props=e,this.valueItem=t}get min(){return String(this.valueItem().min)}get max(){return String(this.valueItem().max)}get label(){return this.props.multiple?`${this.min} - ${this.max}`:this.max}get labelProps(){let e=this.props.labelSeparator??`: `,t=p(this.props.label);return{...this.props,label:this.props.showValueInLabel?`${t?`${this.props.label}${e}`:``}${this.label}`:this.props.label}}},S=class{props;value;constructor(e,t){this.props=e,this.value=t}get min(){let e=this.value().item.value;return d(e)&&this.isValidNumberValue(e[0])?n(e[0]):n(this.props.min??0)}get max(){let e=this.value().item.value;if(d(e)){if(this.isValidNumberValue(e[1]))return n(e[1]);if(this.isValidNumberValue(e[0]))return n(e[0])}else if(this.isValidNumberValue(e))return n(e);return this.props.multiple?n(this.props.max??100):n(this.props.min??0)}set(e){this.value().set(e)}isValidNumberValue(e){return typeof e==`number`?Number.isFinite(e):!ln(e)&&String(e).trim()!==``}},C=class extends te{constructorItems={attributes:{item:tt,parameters:()=>[this.props]},change:{item:de,parameters:()=>[this.props]},code:{item:it,parameters:()=>[this.props]},event:ot.getConstrItem(this.props,this.i.bind(this),this.emits,()=>this.callInstance(`form`,e=>e)),fieldLabel:{item:a,canCreate:()=>a.is(this.props,void 0,this.slots)||!!this.props.showValueInLabel,parameters:()=>[()=>this.i(`label`).labelProps,this.naming,this.components]},fieldMessage:{item:_,canCreate:()=>_.is(this.props,()=>this.i(`validation`).message),parameters:()=>[this.props,this.naming,this.components,void 0,void 0,()=>this.i(`validation`).message]},form:ct.getConstrItem(this.props,this.i.bind(this),()=>this.focus()),icon:{item:i,canCreate:()=>i.is(this.props),parameters:()=>[this.props,this.naming,this.components]},label:{item:x,parameters:()=>[this.props,()=>this.i(`valueItem`)]},sliderEvent:{item:l,parameters:()=>[this.props,()=>this.i(`event`),()=>this.i(`valueItem`)]},text:ce.getConstrItem(this.props),validation:at.getConstrItem(this.props,this.i.bind(this),this.isMounted),value:{item:et,parameters:()=>[this.props,void 0,void 0,!1,!1,!0]},valueItem:{item:S,parameters:()=>[this.props,()=>this.i(`value`)]}};constructor(e,t,n,r,h,g,o){super(e,t,n,r,h,g,o),this.i(`value`),this.i(`event`),this.i(`validation`),this.callInstance(`form`,e=>e)}get aria(){let e=a.is(this.props,void 0,this.slots)||!!this.props.showValueInLabel;return{...m.role(`group`),...m.labelledby(e?this.callInstance(`fieldLabel`,e=>e.labelId):void 0),...m.describedby(this.callInstance(`fieldMessage`,e=>e.id))}}get ariaInputMin(){return this.getInputAria(`min`)}get ariaInputMax(){return this.getInputAria(`max`)}getName(e){if(this.props.name)return e?`${this.props.name}-${e}`:this.props.name}focus(){rt.focusElement(this.element.value,`input:not([type="hidden"]), [role="slider"]`)}onSliderChange=()=>{this.i(`sliderEvent`).onSliderChange()};onSliderInput=e=>{this.i(`sliderEvent`).onSliderInput(e)};getInputAria(e){return{...m.label(this.getInputAriaLabel(e)),...m.invalid(!!this.i(`validation`).message),...m.describedby(this.callInstance(`fieldMessage`,e=>e.id))}}getInputAriaLabel(e){let t=p(this.props.label)?String(this.props.label):void 0;if(e===`max`&&!this.props.multiple&&t)return t;let n=e===`min`?this.i(`text`).min:this.i(`text`).max;return t&&n?`${t} (${n})`:n??t}},w=class extends r{item;constructor(e,t,n,r=C){super(e,t,n),this.item=this.createLogic(r)}renderBody=()=>[f(`div`,this.getKeyClass(`body`),[...this.item.callInstance(`icon`,e=>e.render(),[]),...this.renderLabelLeading(),...this.renderInputMin(),...this.renderValueMin(),...this.renderSlider(),...this.renderValueMax(),...this.renderInputMax(),...this.renderLabelTrailing()])];renderInputMin=()=>this.props.multiple&&this.props.showInput?[f(`input`,u(this.item.ariaInputMin,this.item.i(`sliderEvent`).inputBinds,{key:`inputMin`,placeholder:this.item.i(`label`).min,class:[this.classes?.value.input,this.classes?.value.inputMin],name:this.item.getName(`min`),"data-type":`min`}))]:[];renderInputMax=()=>this.props.showInput?[f(`input`,u(this.item.ariaInputMax,this.props.inputAttrs??{},this.item.i(`sliderEvent`).inputBinds,{key:`inputMax`,placeholder:this.item.i(`label`).max,class:[this.classes?.value.input,this.classes?.value.inputMax],name:this.item.getName(`max`),"data-type":`max`}))]:[];renderLabelLeading=()=>{let e=[];this.props.labelLeading&&e.push(f(`span`,{key:`labelLeading`,class:[this.classes?.value.labelSlider,this.classes?.value.labelLeading]},this.props.labelLeading));let t=[];return this.initSlot(`leading`,t),t.length>0&&e.push(f(`span`,{key:`labelLeadingSlot`,class:[this.classes?.value.labelSlider,this.classes?.value.labelLeading]},t)),e};renderLabelTrailing=()=>{let e=[];this.props.labelTrailing&&e.push(f(`span`,{key:`labelTrailing`,class:[this.classes?.value.labelSlider,this.classes?.value.labelTrailing]},this.props.labelTrailing));let t=[];return this.initSlot(`trailing`,t),t.length>0&&e.push(f(`span`,{key:`labelTrailingSlot`,class:[this.classes?.value.labelSlider,this.classes?.value.labelTrailing]},t)),e};renderSlider=()=>{let e=this.slots&&(this.slots.mark||this.slots.minLabel||this.slots.maxLabel)?c({mark:this.slots.mark,minLabel:this.slots.minLabel,maxLabel:this.slots.maxLabel}):void 0,t=this.components?.renderOne(`slider`,u({readonly:this.props.readonly,disabled:this.props.disabled,selected:this.props.selected,name:this.props.name,marks:this.props.marks,magnet:this.props.magnet,keyLabel:this.props.keyLabel,keyValue:this.props.keyValue,required:this.props.required,step:this.props.step,min:this.props.min,max:this.props.max,multiple:this.props.multiple,minimumDistance:this.props.minimumDistance,showThumbLabel:this.props.showThumbLabel,vertical:this.props.vertical,isSkeleton:this.props.isSkeleton,ariaLabel:this.props.ariaLabel??(p(this.props.label)?String(this.props.label):void 0),ariaLabelledby:this.props.ariaLabel||p(this.props.label)?void 0:this.item.callInstance(`fieldLabel`,e=>e.labelId),ariaDescribedby:this.item.callInstance(`fieldMessage`,e=>e.id),ariaInvalid:this.item.i(`validation`).isError()||void 0,textMin:this.props.textMin,textMax:this.props.textMax,inputAttrs:this.props.showInput?void 0:this.props.inputAttrs},this.props.sliderAttrs??{},{class:this.classes?.value.slider,value:this.item.i(`value`).item.value,onInputLite:this.item.onSliderInput,onChangeLite:this.item.onSliderChange}),e);return t?[t]:[]};renderValueMin=()=>this.props.multiple&&this.props.showValue&&!this.props.showInput?[f(`span`,{key:`valueMin`,class:[this.classes?.value.value,this.classes?.value.valueMin]},this.item.i(`label`).min)]:[];renderValueMax=()=>this.props.showValue&&!this.props.showInput?[f(`span`,{key:`valueMax`,class:[this.classes?.value.value,this.classes?.value.valueMax]},this.item.i(`label`).max)]:[];initClasses(){return{main:{},body:this.naming.getSubClass(`body`),hidden:this.naming.getSubClass(`hidden`),labelSlider:this.naming.getSubClass(`labelSlider`),labelLeading:this.naming.getSubClass(`labelLeading`),labelTrailing:this.naming.getSubClass(`labelTrailing`),input:this.naming.getSubClass(`input`),inputMin:this.naming.getSubClass(`inputMin`),inputMax:this.naming.getSubClass(`inputMax`),value:this.naming.getSubClass(`value`),valueMin:this.naming.getSubClass(`valueMin`),valueMax:this.naming.getSubClass(`valueMax`),slider:this.naming.getSubClass(`slider`)}}initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose(),toFocus:()=>this.item.focus()}}initRender(){return f(`div`,u(this.getAttrs(),this.item.aria,{ref:this.element,key:`main`,class:this.classes?.value.main,style:this.styles?.value}),[...this.item.callInstance(`fieldLabel`,e=>e.render(this.slots),[]),...this.renderBody(),...this.item.callInstance(`fieldMessage`,e=>e.render(),[])])}}})))()}var E,D;function O(){return(O=B((()=>{T(),E={palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},D={...v}})))()}var k;function A(){return(A=B((()=>{o(),b(),T(),on(),er(),un(),ir(),O(),k=rr({name:`D1SliderField`,inheritAttrs:!1,__name:`D1SliderField`,props:ee({icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},label:{},labelId:{},counter:{},counterShow:{type:Boolean},counterTemplate:{},counterId:{},maxlength:{},fieldCounterAttrs:{},required:{type:Boolean},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},disabled:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},placeholder:{},multiple:{type:Boolean},value:{},detail:{},step:{},min:{},max:{},readonly:{type:Boolean},isSkeleton:{type:Boolean},textMax:{type:[String,Function]},textMin:{type:[String,Function]},ariaLabel:{},ariaLabelledby:{},ariaDescribedby:{},ariaInvalid:{type:Boolean},name:{},marks:{},magnet:{type:Boolean},keyLabel:{},keyValue:{},minimumDistance:{},vertical:{type:Boolean},showThumbLabel:{type:Boolean},inputAttrs:{},sliderAttrs:{},showValueInLabel:{type:Boolean},showInput:{type:Boolean},showValue:{type:Boolean},labelLeading:{},labelTrailing:{},labelSeparator:{},palette:{}},D),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:t,emit:n}){let r=e,h=s(()=>({main:{"d1-sliderField":!0,"d1-sliderField--disabled":r.disabled,"d1-sliderField--vertical":r.vertical,[`d1-palette d1-palette--${r.palette}`]:g(E.palette,r.palette)}})),o=s(()=>({})),c=new w(`d1.sliderField`,r,{emits:n,classes:h,styles:o,components:{icon:sn,fieldLabel:tr,fieldMessage:dn,slider:ar}}),b=c.render();return t(c.expose()),b}})})))()}var j;function M(){return(M=B((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=B((()=>{an(),O(),N=[{name:`ariaDescribedby`,type:`string`},{name:`ariaInvalid`,type:`boolean`},{name:`ariaLabel`,type:`string`},{name:`ariaLabelledby`,type:`string`},{name:`counter`,type:`string | number`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`counterTemplate`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterPropsBasic>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`forceShowMessage`,type:`boolean`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`inputAttrs`,type:`ConstrBind<Partial<HTMLInputElement>>`},{name:`isSkeleton`,type:`boolean`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`labelLeading`,type:`string`},{name:`labelSeparator`,type:`string`},{name:`labelTrailing`,type:`string`},{name:`magnet`,type:`boolean`},{name:`marks`,type:`number[] | ListRecord<SliderMarkItem>`},{name:`max`,type:`NumberOrString`},{name:`maxlength`,type:`string | number`},{name:`min`,type:`NumberOrString`},{name:`minimumDistance`,type:`NumberOrString`},{name:`modelValue`,type:`(SliderValueType & SliderValueProp)`},{name:`multiple`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<SliderValueType>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<SliderValueType>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`placeholder`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`showInput`,type:`boolean`},{name:`showThumbLabel`,type:`boolean`},{name:`showValue`,type:`boolean`},{name:`showValueInLabel`,type:`boolean`},{name:`sliderAttrs`,type:`ConstrBind<SliderProps>`},{name:`step`,type:`NumberOrString`},{name:`textMax`,type:`TextValue`},{name:`textMin`,type:`TextValue`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`(SliderValueType & SliderValueProp)`},{name:`vertical`,type:`boolean`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],P=[{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for leading content / Слот для префиксного содержимого`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`mark`,description:`Slot for mark custom rendering / Слот для пользовательского рендеринга метки`,properties:[{name:`props`,type:`(SliderMarkSlot) | undefined`}]},{name:`maxLabel`,description:`Slot for max thumb label / Слот для метки максимального ползунка`,properties:[{name:`props`,type:`(SliderThumbSlot) | undefined`}]},{name:`minLabel`,description:`Slot for min thumb label / Слот для метки минимального ползунка`,properties:[{name:`props`,type:`(SliderThumbSlot) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для суффиксного содержимого`,properties:[{name:`props`,type:`(any) | undefined`}]}],F=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<SliderValueType>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<SliderValueType>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<SliderValueType>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<SliderValueType>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`SliderValueType`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`SliderValueType`}]}],I={component:`SliderField`,props:N,slots:P,events:F,defaults:D,wikiDesign:tn}})))()}var R;function z(){return(z=B((()=>{en(),nn(),L(),R=new dt(I.component,I.props,I.defaults,I.wikiDesign,rn,oe)})))()}var t=e({SliderField:()=>K,SliderFieldMarks:()=>Y,SliderFieldMultiple:()=>J,SliderFieldOrientation:()=>q,SliderFieldSkeleton:()=>Z,SliderFieldTestInputClampingAndA11y:()=>$,SliderFieldTestStatesSlotsExpose:()=>Q,SliderFieldVModel:()=>X,__namedExportsOrder:()=>or,default:()=>G}),V,H,U,W,G,K,q,J,Y,X,Z,Q,$,or;function sr(){return(sr=B((()=>{ie(),M(),z(),cn(),o(),ae(),{expect:V,within:H,userEvent:U,fireEvent:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/SliderField`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},K={args:{multiple:!0,selected:!1,icon:``,disabled:!1,labelLeading:``,labelSeparator:``,labelTrailing:``,placeholder:``,validationMessage:``,showValue:!0,showInput:!0}},q={name:`Ориентация`,render:()=>({components:{D1SliderField:j},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <D1SliderField label="Horizontal" :value="40"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <D1SliderField vertical label="Vertical" :value="60"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-sliderField`);await V(t.length).toBe(2),await V(t[0]).toHaveAttribute(`role`,`group`),await V(t[1]).toHaveClass(`d1-sliderField--vertical`)}},J={name:`Выбор диапазона`,render:()=>({components:{D1SliderField:j},template:`
        
        <D1SliderField
          label="Range selection"
          multiple
          showInput
          showValueInLabel
          :minimumDistance="10"
          :value="[20, 80]"
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[role="slider"]`);await V(t.length).toBe(2);let n=e.querySelectorAll(`input[type="number"]`);await V(n.length).toBe(2)}},Y={name:`Метки и деления`,render:()=>({components:{D1SliderField:j},setup(){return{customMarks:[{mark:0,value:0,label:`0%`},{mark:25,value:25,label:`25%`},{mark:50,value:50,label:`50%`},{mark:75,value:75,label:`75%`},{mark:100,value:100,label:`100%`}]}},template:`
        
        <D1SliderField
          label="Slider with marks"
          :marks="customMarks"
          magnet
          :step="5"
          showInput
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[role="slider"]`);await V(t).toBeInTheDocument()}},X={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1SliderField:j},setup(){return{singleValue:h(50),rangeValue:h([20,80])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="slider-field-single">Single value: <strong>{{ singleValue }}</strong></span>
            <button class="wiki-storybook-button" @click="singleValue = 25">25</button>
            <button class="wiki-storybook-button" @click="singleValue = 75">75</button>
          </div>
          <D1SliderField
            v-model="singleValue"
            label="Single slider"
            showInput
            :min="0"
            :max="100"
          />

          <div class="wiki-storybook-flex-align-center">
            <span data-testid="slider-field-range">Range value: <strong>{{ rangeValue }}</strong></span>
            <button class="wiki-storybook-button" @click="rangeValue = [10, 90]">10 - 90</button>
          </div>
          <D1SliderField
            v-model="rangeValue"
            label="Range slider"
            multiple
            showInput
            :min="0"
            :max="100"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e);await V(n.getByTestId(`slider-field-single`)).toHaveTextContent(`50`),await t(`Update single and range v-model values`,async()=>{await U.click(n.getByRole(`button`,{name:`75`})),await V(n.getByTestId(`slider-field-single`)).toHaveTextContent(`75`),await U.click(n.getByRole(`button`,{name:`10 - 90`})),await V(n.getByTestId(`slider-field-range`)).toHaveTextContent(`10`)})}},Z={name:`Скелетон`,render:()=>({components:{D1SliderField:j,D1Skeleton:ne},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1SliderField
              isSkeleton
              label="Loading slider"
              showInput
            />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-sliderField`);await V(t).toBeInTheDocument()}},Q={name:`Тест: Состояния, опции метки, слоты и методы expose`,render:()=>({components:{D1SliderField:j},setup(){let e=h(null),t=h(0),n=h(``);return{fieldReference:e,controlledValue:t,validResult:n,checkExpose:()=>{n.value=String(e.value?.checkValidity())},setExpose:()=>{e.value?.setValue(25)},clearExpose:()=>{e.value?.clear()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="checkExpose">Check Validity</button>
            <button class="wiki-storybook-button" @click="setExpose">Set 25</button>
            <button class="wiki-storybook-button" @click="clearExpose">Clear</button>
            <span data-testid="slider-field-valid">{{ validResult }}</span>
          </div>
          <D1SliderField
            ref="fieldReference"
            v-model="controlledValue"
            label="Gain"
            showValueInLabel
            labelSeparator=": "
            labelLeading="Min"
            labelTrailing="Max"
            helperMessage="Adjust level"
            :min="-50"
            :max="50"
          />
          <D1SliderField :value="40" label="Disabled" showInput disabled/>
          <D1SliderField :value="60" label="Readonly" showInput readonly/>
          <D1SliderField :value="20" label="Error" validationMessage="Out of bounds"/>
          <D1SliderField :value="50" :showValue="false">
            <template #label>
              <span data-testid="standalone-label-slot">Standalone Slot Label</span>
            </template>
            <template #leading>
              <span data-testid="leading-slot">Low</span>
            </template>
            <template #trailing>
              <span data-testid="trailing-slot">High</span>
            </template>
          </D1SliderField>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e),r=e.querySelectorAll(`.d1-sliderField`);await V(r.length).toBe(5),await V(r[0]).toHaveTextContent(`Gain: 0`),await V(r[0]).toHaveAttribute(`role`,`group`),await V(r[0]).toHaveAttribute(`aria-labelledby`),await V(r[0]).toHaveAttribute(`aria-describedby`),await V(r[1].querySelector(`input[type="number"]`)).toBeDisabled(),await V(r[2].querySelector(`input[type="number"]`)).toHaveAttribute(`readonly`),await V(r[3]).toHaveTextContent(`Out of bounds`),await V(n.getByTestId(`standalone-label-slot`)).toHaveTextContent(`Standalone Slot Label`),await V(n.getByTestId(`leading-slot`)).toHaveTextContent(`Low`),await V(n.getByTestId(`trailing-slot`)).toHaveTextContent(`High`),await t(`Call exposed checkValidity(), setValue(), and clear()`,async()=>{await U.click(n.getByRole(`button`,{name:`Check Validity`})),await V(n.getByTestId(`slider-field-valid`)).toHaveTextContent(`true`),await U.click(n.getByRole(`button`,{name:`Set 25`})),await V(r[0]).toHaveTextContent(`Gain: 25`),await U.click(n.getByRole(`button`,{name:`Clear`}))})}},$={name:`Тест: Нормализация числового ввода и уникальность inputAttrs ID`,render:()=>({components:{D1SliderField:j},setup(){return{singleClampedValue:h(50),rangeClampedValue:h([20,80])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="single-clamped-value">{{ singleClampedValue }}</span>
          <D1SliderField
            v-model="singleClampedValue"
            label="Single Clamped"
            showInput
            :min="0"
            :max="100"
            :inputAttrs="{ id: 'storybook-unique-input', 'data-testid': 'unique-numeric-input' }"
          />
          <span data-testid="range-clamped-value">{{ rangeClampedValue.join(',') }}</span>
          <D1SliderField
            v-model="rangeClampedValue"
            label="Range Clamped"
            multiple
            showInput
            textMin="Minimum"
            textMax="Maximum"
            :min="0"
            :max="100"
            :minimumDistance="10"
          />
          <D1SliderField
            :value="40"
            label="Hidden Input Attrs"
            :showInput="false"
            :inputAttrs="{ id: 'storybook-hidden-input' }"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e);await t(`Verify unique inputAttrs ID when showInput is true vs false`,async()=>{let t=e.querySelectorAll(`#storybook-unique-input`);await V(t.length).toBe(1),await V(t[0]).toHaveAttribute(`type`,`number`);let n=e.querySelectorAll(`#storybook-hidden-input`);await V(n.length).toBe(1),await V(n[0]).toHaveAttribute(`type`,`hidden`)}),await t(`Clamp out-of-range single numeric input on change and blur`,async()=>{let e=n.getByTestId(`unique-numeric-input`);await W.focus(e),await W.input(e,{target:{value:`500`}}),await W.change(e),await W.blur(e),await V(n.getByTestId(`single-clamped-value`)).toHaveTextContent(`100`)}),await t(`Clamp inverted range minimum input with minimumDistance on change`,async()=>{let e=n.getByLabelText(`Range Clamped (Minimum)`);await W.focus(e),await W.input(e,{target:{value:`95`}}),await W.change(e),await V(n.getByTestId(`range-clamped-value`)).toHaveTextContent(`70,80`)})}},or=[`SliderField`,`SliderFieldOrientation`,`SliderFieldMultiple`,`SliderFieldMarks`,`SliderFieldVModel`,`SliderFieldSkeleton`,`SliderFieldTestStatesSlotsExpose`,`SliderFieldTestInputClampingAndA11y`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true,
    selected: false,
    icon: '',
    disabled: false,
    labelLeading: '',
    labelSeparator: '',
    labelTrailing: '',
    placeholder: '',
    validationMessage: '',
    showValue: true,
    showInput: true
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Ориентация',
  render: () => ({
    components: { D1SliderField },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <D1SliderField label="Horizontal" :value="40"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <D1SliderField vertical label="Vertical" :value="60"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const fields = canvasElement.querySelectorAll('.d1-sliderField')
    await expect(fields.length).toBe(2)
    await expect(fields[0]).toHaveAttribute('role', 'group')
    await expect(fields[1]).toHaveClass('d1-sliderField--vertical')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Выбор диапазона',
  render: () => ({
    components: { D1SliderField },
    template: \`
        
        <D1SliderField
          label="Range selection"
          multiple
          showInput
          showValueInLabel
          :minimumDistance="10"
          :value="[20, 80]"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const thumbs = canvasElement.querySelectorAll('[role="slider"]')
    await expect(thumbs.length).toBe(2)
    const inputs = canvasElement.querySelectorAll('input[type="number"]')
    await expect(inputs.length).toBe(2)
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Метки и деления',
  render: () => ({
    components: { D1SliderField },
    setup() {
      return {
        customMarks: [
          { mark: 0, value: 0, label: '0%' },
          { mark: 25, value: 25, label: '25%' },
          { mark: 50, value: 50, label: '50%' },
          { mark: 75, value: 75, label: '75%' },
          { mark: 100, value: 100, label: '100%' }
        ]
      }
    },
    template: \`
        
        <D1SliderField
          label="Slider with marks"
          :marks="customMarks"
          magnet
          :step="5"
          showInput
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const thumb = canvasElement.querySelector('[role="slider"]')
    await expect(thumb).toBeInTheDocument()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1SliderField },
    setup() {
      const singleValue = ref(50)
      const rangeValue = ref([20, 80])

      return { singleValue, rangeValue }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="slider-field-single">Single value: <strong>{{ singleValue }}</strong></span>
            <button class="wiki-storybook-button" @click="singleValue = 25">25</button>
            <button class="wiki-storybook-button" @click="singleValue = 75">75</button>
          </div>
          <D1SliderField
            v-model="singleValue"
            label="Single slider"
            showInput
            :min="0"
            :max="100"
          />

          <div class="wiki-storybook-flex-align-center">
            <span data-testid="slider-field-range">Range value: <strong>{{ rangeValue }}</strong></span>
            <button class="wiki-storybook-button" @click="rangeValue = [10, 90]">10 - 90</button>
          </div>
          <D1SliderField
            v-model="rangeValue"
            label="Range slider"
            multiple
            showInput
            :min="0"
            :max="100"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('slider-field-single')).toHaveTextContent('50')
    await step('Update single and range v-model values', async () => {
      await userEvent.click(canvas.getByRole('button', { name: '75' }))
      await expect(canvas.getByTestId('slider-field-single')).toHaveTextContent('75')
      await userEvent.click(canvas.getByRole('button', { name: '10 - 90' }))
      await expect(canvas.getByTestId('slider-field-range')).toHaveTextContent('10')
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1SliderField, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1SliderField
              isSkeleton
              label="Loading slider"
              showInput
            />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const field = canvasElement.querySelector('.d1-sliderField')
    await expect(field).toBeInTheDocument()
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, опции метки, слоты и методы expose',
  render: () => ({
    components: { D1SliderField },
    setup() {
      const fieldReference = ref<SliderFieldExpose | null>(null)
      const controlledValue = ref<number>(0)
      const validResult = ref<string>('')
      const checkExpose = () => {
        validResult.value = String(fieldReference.value?.checkValidity())
      }
      const setExpose = () => {
        fieldReference.value?.setValue(25)
      }
      const clearExpose = () => {
        fieldReference.value?.clear()
      }
      return { fieldReference, controlledValue, validResult, checkExpose, setExpose, clearExpose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="checkExpose">Check Validity</button>
            <button class="wiki-storybook-button" @click="setExpose">Set 25</button>
            <button class="wiki-storybook-button" @click="clearExpose">Clear</button>
            <span data-testid="slider-field-valid">{{ validResult }}</span>
          </div>
          <D1SliderField
            ref="fieldReference"
            v-model="controlledValue"
            label="Gain"
            showValueInLabel
            labelSeparator=": "
            labelLeading="Min"
            labelTrailing="Max"
            helperMessage="Adjust level"
            :min="-50"
            :max="50"
          />
          <D1SliderField :value="40" label="Disabled" showInput disabled/>
          <D1SliderField :value="60" label="Readonly" showInput readonly/>
          <D1SliderField :value="20" label="Error" validationMessage="Out of bounds"/>
          <D1SliderField :value="50" :showValue="false">
            <template #label>
              <span data-testid="standalone-label-slot">Standalone Slot Label</span>
            </template>
            <template #leading>
              <span data-testid="leading-slot">Low</span>
            </template>
            <template #trailing>
              <span data-testid="trailing-slot">High</span>
            </template>
          </D1SliderField>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const fields = canvasElement.querySelectorAll('.d1-sliderField')
    await expect(fields.length).toBe(5)
    await expect(fields[0]).toHaveTextContent('Gain: 0')
    await expect(fields[0]).toHaveAttribute('role', 'group')
    await expect(fields[0]).toHaveAttribute('aria-labelledby')
    await expect(fields[0]).toHaveAttribute('aria-describedby')
    await expect(fields[1].querySelector('input[type="number"]')).toBeDisabled()
    await expect(fields[2].querySelector('input[type="number"]')).toHaveAttribute('readonly')
    await expect(fields[3]).toHaveTextContent('Out of bounds')
    await expect(canvas.getByTestId('standalone-label-slot')).toHaveTextContent('Standalone Slot Label')
    await expect(canvas.getByTestId('leading-slot')).toHaveTextContent('Low')
    await expect(canvas.getByTestId('trailing-slot')).toHaveTextContent('High')

    await step('Call exposed checkValidity(), setValue(), and clear()', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Check Validity' }))
      await expect(canvas.getByTestId('slider-field-valid')).toHaveTextContent('true')
      await userEvent.click(canvas.getByRole('button', { name: 'Set 25' }))
      await expect(fields[0]).toHaveTextContent('Gain: 25')
      await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
    })
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Нормализация числового ввода и уникальность inputAttrs ID',
  render: () => ({
    components: { D1SliderField },
    setup() {
      const singleClampedValue = ref<number>(50)
      const rangeClampedValue = ref<[number, number]>([20, 80])

      return { singleClampedValue, rangeClampedValue }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="single-clamped-value">{{ singleClampedValue }}</span>
          <D1SliderField
            v-model="singleClampedValue"
            label="Single Clamped"
            showInput
            :min="0"
            :max="100"
            :inputAttrs="{ id: 'storybook-unique-input', 'data-testid': 'unique-numeric-input' }"
          />
          <span data-testid="range-clamped-value">{{ rangeClampedValue.join(',') }}</span>
          <D1SliderField
            v-model="rangeClampedValue"
            label="Range Clamped"
            multiple
            showInput
            textMin="Minimum"
            textMax="Maximum"
            :min="0"
            :max="100"
            :minimumDistance="10"
          />
          <D1SliderField
            :value="40"
            label="Hidden Input Attrs"
            :showInput="false"
            :inputAttrs="{ id: 'storybook-hidden-input' }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Verify unique inputAttrs ID when showInput is true vs false', async () => {
      const numericMatches = canvasElement.querySelectorAll('#storybook-unique-input')
      await expect(numericMatches.length).toBe(1)
      await expect(numericMatches[0]).toHaveAttribute('type', 'number')

      const hiddenMatches = canvasElement.querySelectorAll('#storybook-hidden-input')
      await expect(hiddenMatches.length).toBe(1)
      await expect(hiddenMatches[0]).toHaveAttribute('type', 'hidden')
    })

    await step('Clamp out-of-range single numeric input on change and blur', async () => {
      const numericInput = canvas.getByTestId('unique-numeric-input')
      await fireEvent.focus(numericInput)
      await fireEvent.input(numericInput, { target: { value: '500' } })
      await fireEvent.change(numericInput)
      await fireEvent.blur(numericInput)
      await expect(canvas.getByTestId('single-clamped-value')).toHaveTextContent('100')
    })

    await step('Clamp inverted range minimum input with minimumDistance on change', async () => {
      const minimumInput = canvas.getByLabelText('Range Clamped (Minimum)')
      await fireEvent.focus(minimumInput)
      await fireEvent.input(minimumInput, { target: { value: '95' } })
      await fireEvent.change(minimumInput)
      await expect(canvas.getByTestId('range-clamped-value')).toHaveTextContent('70,80')
    })
  }
}`,...$.parameters?.docs?.source}}}})))()}export{q as a,sr as c,J as i,R as l,K as n,Z as o,Y as r,X as s,t,z as u};