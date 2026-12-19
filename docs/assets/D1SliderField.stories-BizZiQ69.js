import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{E as n,En as r,Pt as i,Qt as a,Rn as o,Tn as s,at as c,bn as l,f as ee,gn as u,mn as d,s as te,vn as ne,vr as re,y as ie,yr as ae}from"./iframe-DVSrIVEG.js";import{t as oe}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as f,t as se}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{a as p,o as ce}from"./D1Icon-C25Ab_cT.js";import{n as le,t as ue}from"./TextInclude-HgYkUT2Z-CbQvfI5b.js";import{d as de,f as et,n as tt,o as nt,s as rt,t as it}from"./wiki-DjMatuzr.js";import{n as at,t as ot}from"./Icon-CXIToPBF.js";import{a as st,c as m,i as ct,n as lt,o as ut,r as dt,s as en,t as tn}from"./FieldValueInclude-S8eTHCVt-BOQ75YtJ.js";import{n as nn,t as rn}from"./D1Skeleton-F1XB6x8C.js";import{a as an,o as h}from"./D1FieldMessage-Ciq21YUq.js";import{n as on,t as sn}from"./FieldMessage-DS--Z2fC.js";import{a as cn,o as g}from"./D1FieldLabel-DmLhBA8N.js";import{n as ln,t as un}from"./FieldLabel-D-blRTIS.js";import{a as dn,n as er,o as tr,t as nr}from"./D1Slider-Cuto6cve.js";var _,v,y,b,x,S;function C(){return(C=e((()=>{tr(),ee(),se(),en(),le(),cn(),an(),ce(),d(),_={...dn,showValue:!0,labelSeparator:`: `},v=class{props;event;valueItem;constructor(e,t,n){this.props=e,this.event=t,this.valueItem=n}get inputBinds(){return{type:`number`,min:this.props.min,max:this.props.max,step:this.props.step,disabled:this.props.disabled,readonly:this.props.readonly,onBlur:this.onBlur,onChange:this.onChange,onFocus:this.onFocus,onInput:this.onInput}}onBlur=e=>{let t=e.target;t&&!this.props.disabled&&!this.props.readonly&&this.normalizeValue(t),t&&(t.value=``),this.event().onBlur(e)};onChange=e=>{if(this.props.disabled||this.props.readonly)return;let t=e.target;this.normalizeValue(t),this.event().onChange(e)};onFocus=e=>{let t=e.target;if(t)switch(t.dataset?.type){case`min`:t.value=String(this.valueItem().min);break;case`max`:t.value=String(this.valueItem().max)}this.event().onFocus(e)};onInput=e=>{if(this.props.disabled||this.props.readonly)return;let t=e.target;if(!t)return;let n=Number.isFinite(t.valueAsNumber)?t.valueAsNumber:0,r=this.valueItem(),i=this.props.multiple?[t.dataset?.type===`min`?n:r.min,t.dataset?.type===`max`?n:r.max]:n;r.set(i),this.event().onInput(e,{value:i})};onSliderChange=()=>{this.event().onChange(new InputEvent(`change`))};onSliderInput=e=>{this.event().onInput(new InputEvent(`input`),{value:e})};normalizeValue(e){let t=n(this.props.min??0),r=n(this.props.max??100);if(r<t)return;let i=this.valueItem();if(this.props.multiple){let a=i.min,o=i.max,s=Math.min(Math.max(0,n(this.props.minimumDistance??1)),r-t),c=Math.min(r,Math.max(t,a)),l=Math.min(r,Math.max(t,o));if(c>l-s)switch(e?.dataset?.type){case`min`:c=Math.max(t,l-s);break;case`max`:l=Math.min(r,c+s);break;default:if(c>l){let e=l;l=c,c=e}c>l-s&&(l=Math.min(r,c+s),c=Math.max(t,l-s))}if(c!==a||l!==o){let t=[c,l];e&&(e.value=String(e.dataset?.type===`min`?c:l)),i.set(t),this.event().onInput(new InputEvent(`input`),{value:t})}return}let a=i.max,o=Math.min(r,Math.max(t,a));o!==a&&(e&&(e.value=String(o)),i.set(o),this.event().onInput(new InputEvent(`input`),{value:o}))}},y=class{props;valueItem;constructor(e,t){this.props=e,this.valueItem=t}get min(){return String(this.valueItem().min)}get max(){return String(this.valueItem().max)}get label(){return this.props.multiple?`${this.min} - ${this.max}`:this.max}get labelProps(){let e=this.props.labelSeparator??`: `,t=!c(this.props.label)&&this.props.label!==``;return{...this.props,label:this.props.showValueInLabel?`${t?`${this.props.label}${e}`:``}${this.label}`:this.props.label}}},b=class{props;value;constructor(e,t){this.props=e,this.value=t}get min(){let e=this.value().item.value;return a(e)&&!c(e[0])?n(e[0]):n(this.props.min??0)}get max(){let e=this.value().item.value;if(a(e)){if(!c(e[1]))return n(e[1]);if(!c(e[0]))return n(e[0])}else if(!c(e)&&String(e)!==``)return n(e);return this.props.multiple?n(this.props.max??100):n(this.props.min??0)}set(e){this.value().set(e)}},x=class extends ie{constructorItems={attributes:{item:lt,parameters:()=>[this.props]},change:{item:dt,parameters:()=>[this.props]},code:{item:ct,parameters:()=>[this.props]},event:{item:st,parameters:()=>[this.props,()=>this.i(`change`),()=>this.i(`value`),()=>this.i(`validation`),this.emits,()=>this.callInstance(`form`,e=>e)]},fieldLabel:{item:g,canCreate:()=>g.is(this.props,void 0,this.slots)||!!this.props.showValueInLabel,parameters:()=>[()=>this.i(`label`).labelProps,this.naming,this.components]},fieldMessage:{item:h,canCreate:()=>h.is(this.props,()=>this.i(`validation`).message),parameters:()=>[this.props,this.naming,this.components,void 0,void 0,()=>this.i(`validation`).message]},form:{item:m,canCreate:()=>m.is(this.props),parameters:()=>[this.props,()=>this.i(`value`),()=>this.i(`validation`)]},icon:{item:p,canCreate:()=>p.is(this.props),parameters:()=>[this.props,this.naming,this.components]},label:{item:y,parameters:()=>[this.props,()=>this.i(`valueItem`)]},sliderEvent:{item:v,parameters:()=>[this.props,()=>this.i(`event`),()=>this.i(`valueItem`)]},text:{item:ue,parameters:()=>[this.props]},validation:{item:tn,parameters:()=>[this.props,()=>this.i(`attributes`),()=>this.i(`value`),()=>this.i(`change`),()=>this.i(`code`),void 0,this.isMounted]},value:{item:ut,parameters:()=>[this.props,void 0,void 0,!1,!1,!0]},valueItem:{item:b,parameters:()=>[this.props,()=>this.i(`value`)]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.i(`value`),this.i(`event`),this.i(`validation`),this.callInstance(`form`,e=>e)}get aria(){let e=g.is(this.props,void 0,this.slots)||!!this.props.showValueInLabel;return{...f.role(`group`),...f.labelledby(e?this.callInstance(`fieldLabel`,e=>e.labelId):void 0),...f.describedby(this.callInstance(`fieldMessage`,e=>e.id))}}get ariaInputMax(){return f.label(this.getInputAriaLabel(`max`))}get ariaInputMin(){return f.label(this.getInputAriaLabel(`min`))}getName(e){if(this.props.name)return e?`${this.props.name}-${e}`:this.props.name}onSliderChange=()=>{this.i(`sliderEvent`).onSliderChange()};onSliderInput=e=>{this.i(`sliderEvent`).onSliderInput(e)};getInputAriaLabel(e){let t=!c(this.props.label)&&String(this.props.label)!==``?String(this.props.label):void 0;if(e===`max`&&!this.props.multiple&&t)return t;let n=e===`min`?this.i(`text`).min:this.i(`text`).max;return t&&n?`${t} (${n})`:n??t}},S=class extends te{item;constructor(e,t,n,r=x){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderBody=()=>[l(`div`,this.getKeyClass(`body`),[...this.item.callInstance(`icon`,e=>e.render(),[]),...this.renderLabelLeading(),...this.renderInputMin(),...this.renderValueMin(),...this.renderSlider(),...this.renderValueMax(),...this.renderInputMax(),...this.renderLabelTrailing()])];renderInputMin=()=>this.props.multiple&&this.props.showInput?[l(`input`,r(this.item.ariaInputMin,this.item.i(`sliderEvent`).inputBinds,{key:`inputMin`,placeholder:this.item.i(`label`).min,class:[this.classes?.value.input,this.classes?.value.inputMin],name:this.item.getName(`min`),"data-type":`min`}))]:[];renderInputMax=()=>this.props.showInput?[l(`input`,r(this.item.ariaInputMax,this.props.inputAttrs??{},this.item.i(`sliderEvent`).inputBinds,{key:`inputMax`,placeholder:this.item.i(`label`).max,class:[this.classes?.value.input,this.classes?.value.inputMax],name:this.item.getName(`max`),"data-type":`max`}))]:[];renderLabelLeading=()=>{let e=[];return this.props.labelLeading&&e.push(l(`span`,{key:`labelLeading`,class:[this.classes?.value.labelSlider,this.classes?.value.labelLeading]},this.props.labelLeading)),this.initSlot(`leading`,e),e};renderLabelTrailing=()=>{let e=[];return this.props.labelTrailing&&e.push(l(`span`,{key:`labelTrailing`,class:[this.classes?.value.labelSlider,this.classes?.value.labelTrailing]},this.props.labelTrailing)),this.initSlot(`trailing`,e),e};renderSlider=()=>{let e=this.slots&&(this.slots.mark||this.slots.minLabel||this.slots.maxLabel)?i({mark:this.slots.mark,minLabel:this.slots.minLabel,maxLabel:this.slots.maxLabel}):void 0,t=this.components?.renderOne(`slider`,r({readonly:this.props.readonly,disabled:this.props.disabled,selected:this.props.selected,name:this.props.name,marks:this.props.marks,magnet:this.props.magnet,keyLabel:this.props.keyLabel,keyValue:this.props.keyValue,required:this.props.required,step:this.props.step,min:this.props.min,max:this.props.max,multiple:this.props.multiple,minimumDistance:this.props.minimumDistance,showThumbLabel:this.props.showThumbLabel,vertical:this.props.vertical,isSkeleton:this.props.isSkeleton,inputAttrs:this.props.showInput?void 0:this.props.inputAttrs},this.props.sliderAttrs??{},{class:this.classes?.value.slider,value:this.item.i(`value`).item.value,onInputLite:this.item.onSliderInput,onChangeLite:this.item.onSliderChange}),e);return t?[t]:[]};renderValueMin=()=>this.props.multiple&&this.props.showValue&&!this.props.showInput?[l(`span`,{key:`valueMin`,class:[this.classes?.value.value,this.classes?.value.valueMin]},this.item.i(`label`).min)]:[];renderValueMax=()=>this.props.showValue&&!this.props.showInput?[l(`span`,{key:`valueMax`,class:[this.classes?.value.value,this.classes?.value.valueMax]},this.item.i(`label`).max)]:[];initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose()}}initClasses(){return{main:{},body:this.naming.getSubClass(`body`),hidden:this.naming.getSubClass(`hidden`),labelSlider:this.naming.getSubClass(`labelSlider`),labelLeading:this.naming.getSubClass(`labelLeading`),labelTrailing:this.naming.getSubClass(`labelTrailing`),input:this.naming.getSubClass(`input`),inputMin:this.naming.getSubClass(`inputMin`),inputMax:this.naming.getSubClass(`inputMax`),value:this.naming.getSubClass(`value`),valueMin:this.naming.getSubClass(`valueMin`),valueMax:this.naming.getSubClass(`valueMax`),slider:this.naming.getSubClass(`slider`)}}initStyles(){return{}}initRender(){return l(`div`,r(this.getAttrs(),this.item.aria,{ref:this.element,key:`main`,class:this.classes?.value.main,style:this.styles?.value}),[...this.item.callInstance(`fieldLabel`,e=>e.render(this.slots),[]),...this.renderBody(),...this.item.callInstance(`fieldMessage`,e=>e.render(),[])])}}})))()}var w;function T(){return(T=e((()=>{er(),w=nr})))()}var E;function D(){return(D=e((()=>{C(),E={..._}})))()}var O;function k(){return(k=e((()=>{d(),C(),at(),ln(),on(),T(),D(),O=ne({name:`D1SliderField`,inheritAttrs:!1,__name:`D1SliderField`,props:s({icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},label:{},labelId:{},counter:{},counterShow:{type:Boolean},counterTemplate:{},counterId:{},maxlength:{},fieldCounterAttrs:{},required:{type:Boolean},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},disabled:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},placeholder:{},multiple:{type:Boolean},value:{},detail:{},step:{},min:{},max:{},readonly:{type:Boolean},isSkeleton:{type:Boolean},name:{},marks:{},magnet:{type:Boolean},keyLabel:{},keyValue:{},minimumDistance:{},vertical:{type:Boolean},showThumbLabel:{type:Boolean},inputAttrs:{},sliderAttrs:{},textMax:{type:[String,Function]},textMin:{type:[String,Function]},showValueInLabel:{type:Boolean},showInput:{type:Boolean},showValue:{type:Boolean},labelLeading:{},labelTrailing:{},labelSeparator:{}},E),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=u(()=>({main:{"d1-sliderField":!0,"d1-sliderField--disabled":i.disabled,"d1-sliderField--vertical":i.vertical}})),o=u(()=>({})),s=new S(`d1.sliderField`,i,{emits:r,classes:a,styles:o,components:{icon:ot,fieldLabel:un,fieldMessage:sn,slider:w}}),c=s.render();return t(s.expose()),c}})})))()}var A;function j(){return(j=e((()=>{k(),A=O})))()}var M,N,P,F;function I(){return(I=e((()=>{it(),D(),M=[{name:`counter`,type:`string | number`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`counterTemplate`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterPropsBasic>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`forceShowMessage`,type:`boolean`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`inputAttrs`,type:`ConstrBind<Partial<HTMLInputElement>>`},{name:`isSkeleton`,type:`boolean`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`labelLeading`,type:`string`},{name:`labelSeparator`,type:`string`},{name:`labelTrailing`,type:`string`},{name:`magnet`,type:`boolean`},{name:`marks`,type:`number[] | ListRecord<SliderMarkItem>`},{name:`max`,type:`NumberOrString`},{name:`maxlength`,type:`string | number`},{name:`min`,type:`NumberOrString`},{name:`minimumDistance`,type:`NumberOrString`},{name:`modelValue`,type:`(SliderValueType & SliderValueProp)`},{name:`multiple`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`((value: SliderValueType) => void)`},{name:`onUpdate:value`,type:`((value: SliderValueType) => void)`},{name:`placeholder`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`showInput`,type:`boolean`},{name:`showThumbLabel`,type:`boolean`},{name:`showValue`,type:`boolean`},{name:`showValueInLabel`,type:`boolean`},{name:`sliderAttrs`,type:`ConstrBind<SliderProps>`},{name:`step`,type:`NumberOrString`},{name:`textMax`,type:`TextValue`},{name:`textMin`,type:`TextValue`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`(SliderValueType & SliderValueProp)`},{name:`vertical`,type:`boolean`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],N=[{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for leading content / Слот для префиксного содержимого`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`mark`,description:`Slot for mark custom rendering / Слот для пользовательского рендеринга метки`,properties:[{name:`props`,type:`(SliderMarkSlot) | undefined`}]},{name:`maxLabel`,description:`Slot for max thumb label / Слот для метки максимального ползунка`,properties:[{name:`props`,type:`(SliderThumbSlot) | undefined`}]},{name:`minLabel`,description:`Slot for min thumb label / Слот для метки минимального ползунка`,properties:[{name:`props`,type:`(SliderThumbSlot) | undefined`}]},{name:`trailing`,description:`Slot for trailing content / Слот для суффиксного содержимого`,properties:[{name:`props`,type:`(any) | undefined`}]}],P=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<SliderValueType>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<SliderValueType>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<SliderValueType>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<SliderValueType>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`SliderValueType`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`SliderValueType`}]}],F={component:`SliderField`,props:M,slots:N,events:P,defaults:E,wikiDesign:tt}})))()}var L;function R(){return(R=e((()=>{et(),nt(),I(),L=new de(F.component,F.props,F.defaults,F.wikiDesign,rt,oe)})))()}var rr=t({SliderField:()=>W,SliderFieldMarks:()=>q,SliderFieldMultiple:()=>K,SliderFieldOrientation:()=>G,SliderFieldSkeleton:()=>Y,SliderFieldTestInputClampingAndA11y:()=>Z,SliderFieldTestStatesSlotsExpose:()=>X,SliderFieldVModel:()=>J,__namedExportsOrder:()=>Q,default:()=>U}),z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{re(),j(),R(),nn(),d(),ae(),{expect:z,within:B,userEvent:V,fireEvent:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/SliderField`,component:A,parameters:{design:`d1`,docs:{description:{component:L.getDescription()}}},argTypes:L.getWiki(),args:L.getValues()},W={args:{multiple:!0,selected:!1,icon:``,disabled:!1,labelLeading:``,labelSeparator:``,labelTrailing:``,placeholder:``,validationMessage:``,showValue:!0,showInput:!0}},G={name:`Ориентация`,render:()=>({components:{D1SliderField:A},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <D1SliderField label="Horizontal" :value="40"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--padding wiki-storybook-item--center">
            <D1SliderField vertical label="Vertical" :value="60"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-sliderField`);await z(t.length).toBe(2),await z(t[0]).toHaveAttribute(`role`,`group`),await z(t[1]).toHaveClass(`d1-sliderField--vertical`)}},K={name:`Выбор диапазона`,render:()=>({components:{D1SliderField:A},template:`
        
        <D1SliderField
          label="Range selection"
          multiple
          showInput
          showValueInLabel
          :minimumDistance="10"
          :value="[20, 80]"
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[role="slider"]`);await z(t.length).toBe(2);let n=e.querySelectorAll(`input[type="number"]`);await z(n.length).toBe(2)}},q={name:`Метки и деления`,render:()=>({components:{D1SliderField:A},setup(){return{customMarks:[{mark:0,value:0,label:`0%`},{mark:25,value:25,label:`25%`},{mark:50,value:50,label:`50%`},{mark:75,value:75,label:`75%`},{mark:100,value:100,label:`100%`}]}},template:`
        
        <D1SliderField
          label="Slider with marks"
          :marks="customMarks"
          magnet
          :step="5"
          showInput
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[role="slider"]`);await z(t).toBeInTheDocument()}},J={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1SliderField:A},setup(){return{singleValue:o(50),rangeValue:o([20,80])}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e);await z(n.getByTestId(`slider-field-single`)).toHaveTextContent(`50`),await t(`Update single and range v-model values`,async()=>{await V.click(n.getByRole(`button`,{name:`75`})),await z(n.getByTestId(`slider-field-single`)).toHaveTextContent(`75`),await V.click(n.getByRole(`button`,{name:`10 - 90`})),await z(n.getByTestId(`slider-field-range`)).toHaveTextContent(`10`)})}},Y={name:`Скелетон`,render:()=>({components:{D1SliderField:A,D1Skeleton:rn},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1SliderField
              isSkeleton
              label="Loading slider"
              showInput
            />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-sliderField`);await z(t).toBeInTheDocument()}},X={name:`Тест: Состояния, опции метки, слоты и методы expose`,render:()=>({components:{D1SliderField:A},setup(){let e=o(null),t=o(0),n=o(``);return{fieldReference:e,controlledValue:t,validResult:n,checkExpose:()=>{n.value=String(e.value?.checkValidity())},setExpose:()=>{e.value?.setValue(25)},clearExpose:()=>{e.value?.clear()}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e),r=e.querySelectorAll(`.d1-sliderField`);await z(r.length).toBe(5),await z(r[0]).toHaveTextContent(`Gain: 0`),await z(r[0]).toHaveAttribute(`role`,`group`),await z(r[0]).toHaveAttribute(`aria-labelledby`),await z(r[0]).toHaveAttribute(`aria-describedby`),await z(r[1].querySelector(`input[type="number"]`)).toBeDisabled(),await z(r[2].querySelector(`input[type="number"]`)).toHaveAttribute(`readonly`),await z(r[3]).toHaveTextContent(`Out of bounds`),await z(n.getByTestId(`standalone-label-slot`)).toHaveTextContent(`Standalone Slot Label`),await z(n.getByTestId(`leading-slot`)).toHaveTextContent(`Low`),await z(n.getByTestId(`trailing-slot`)).toHaveTextContent(`High`),await t(`Call exposed checkValidity(), setValue(), and clear()`,async()=>{await V.click(n.getByRole(`button`,{name:`Check Validity`})),await z(n.getByTestId(`slider-field-valid`)).toHaveTextContent(`true`),await V.click(n.getByRole(`button`,{name:`Set 25`})),await z(r[0]).toHaveTextContent(`Gain: 25`),await V.click(n.getByRole(`button`,{name:`Clear`}))})}},Z={name:`Тест: Нормализация числового ввода и уникальность inputAttrs ID`,render:()=>({components:{D1SliderField:A},setup(){return{singleClampedValue:o(50),rangeClampedValue:o([20,80])}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=B(e);await t(`Verify unique inputAttrs ID when showInput is true vs false`,async()=>{let t=e.querySelectorAll(`#storybook-unique-input`);await z(t.length).toBe(1),await z(t[0]).toHaveAttribute(`type`,`number`);let n=e.querySelectorAll(`#storybook-hidden-input`);await z(n.length).toBe(1),await z(n[0]).toHaveAttribute(`type`,`hidden`)}),await t(`Clamp out-of-range single numeric input on change and blur`,async()=>{let e=n.getByTestId(`unique-numeric-input`);await H.focus(e),await H.input(e,{target:{value:`500`}}),await H.change(e),await H.blur(e),await z(n.getByTestId(`single-clamped-value`)).toHaveTextContent(`100`)}),await t(`Clamp inverted range minimum input with minimumDistance on change`,async()=>{let e=n.getByLabelText(`Range Clamped (Minimum)`);await H.focus(e),await H.input(e,{target:{value:`95`}}),await H.change(e),await z(n.getByTestId(`range-clamped-value`)).toHaveTextContent(`70,80`)})}},Q=[`SliderField`,`SliderFieldOrientation`,`SliderFieldMultiple`,`SliderFieldMarks`,`SliderFieldVModel`,`SliderFieldSkeleton`,`SliderFieldTestStatesSlotsExpose`,`SliderFieldTestInputClampingAndA11y`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{G as a,$ as c,K as i,L as l,W as n,Y as o,q as r,J as s,rr as t,R as u};