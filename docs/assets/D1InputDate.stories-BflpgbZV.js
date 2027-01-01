import{n as H,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as h,V,Vn as a,Yn as m,b,dr as c,fn as l,fr as u,i as ee,jn as d,mt as te,n as ne,or as f,rr as p,vi as re,yi as ie}from"./iframe-BzIxgMt0.js";import{n as ae}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as oe,t as se}from"./AriaStaticInclude-BETaxNx0-CjxR1IYm.js";import{a as ce,c as le,i as ue,l as de,n as et,o,r,s,t as tt,u as nt}from"./FieldElementInclude-CaOPoU2O-DGg0pRxv.js";import{a as rt,i as it}from"./field-ClDgg-19.js";import{a as at,i as ot}from"./window-kYNhKjyJ.js";import{d as st,f as ct,n as lt,o as ut,s as dt,t as en}from"./wiki-B-HQl-Q9.js";import{n as tn,t as nn}from"./Window-CDO_kuMB.js";import{n,t as rn}from"./CalendarDate-DZ0vwm3j-DtI-Xy2g.js";import{a as an,n as on,o as sn,t as v}from"./D1DatePicker-DljFIDma.js";import{n as y,t as g}from"./Field-DKjXZ_tw.js";var x,S,C,w;function T(){return(T=H((()=>{a(),b(),rn(),se(),de(),tt(),an(),it(),ot(),x=class{props;value;constructor(e,t){this.props=e,this.value=t}formattedValue=m(()=>{let e=this.value().item.value,t=this.props.rangeSeparator??` – `;if(!e)return``;if(d(e)){let O=[];for(let t of e){let e=n.normalize(t);e&&O.push(this.formatDate(e))}return O.join(t)}let O=n.normalize(e);return O?this.formatDate(O):``});serializedValue=m(()=>{let e=this.value().item.value;if(!e)return``;if(d(e)){let t=[];for(let O of e){let e=n.normalize(O);e&&t.push(e)}return t.join(`,`)}return n.normalize(e)??``});get locale(){return this.props.locale||ne.getLocation().value}formatDate(e){return new l(e,`date`,this.locale).locale(`date`,`short`)}},S=class extends ee{constructorItems={attributes:{item:ue,parameters:()=>[this.props]},change:{item:ce,parameters:()=>[this.props]},code:{item:o,parameters:()=>[this.props]},datePicker:{item:sn,parameters:()=>[this.props,this.naming,this.components]},display:{item:x,parameters:()=>[this.props,()=>this.i(`value`)]},elementItem:{item:et,parameters:()=>[this.props,this.element]},event:s.getConstrItem(this.props,this.i.bind(this),this.emits,()=>this.callInstance(`form`,e=>e)),field:{item:rt,parameters:()=>[this.props,this.naming,this.components,()=>({iconTrailing:this.iconTrailing,cancel:this.props.cancel??`auto`,spaceValue:this.i(`display`).formattedValue.value}),void 0,()=>this.i(`value`),()=>this.i(`event`),void 0,void 0,()=>this.toggleWindow()]},form:nt.getConstrItem(this.props,this.i.bind(this),()=>this.focus()),validation:r.getConstrItem(this.props,this.i.bind(this),this.isMounted),value:{item:le,parameters:()=>[this.props,()=>this.i(`elementItem`),void 0,!1,!1,!1]},window:{item:at,parameters:()=>[()=>({...this.props,disabled:!!(this.props.disabled||this.props.readonly),autoClose:!1}),this.naming,this.components,()=>({adaptive:`menuWindow`,width:`auto`}),void 0,this.emits]}};constructor(e,t,O,h,V,a,m){super(e,t,O,h,V,a,m),this.i(`event`),this.i(`validation`),this.callInstance(`form`,e=>e)}get aria(){return oe.haspopup(`dialog`)}focus(){this.i(`elementItem`).focus()}onCancel=()=>{this.emits?.(`cancel`),this.i(`window`).getElement()?.toClose()};onConfirm=e=>{this.i(`event`).onValue(e),this.emits?.(`confirm`,e),this.props.closeOnConfirm!==!1&&this.i(`window`).getElement()?.toClose()};toggleWindow(){!this.props.disabled&&!this.props.readonly&&this.i(`window`).getElement()?.toggle()}get iconTrailing(){if(!this.props.disabled)return this.props.iconTrailing??this.props.iconCalendar}},C=class extends O{item;constructor(e,t,O,h=S){super(e,t,O),this.item=this.createLogic(h)}renderWindow=e=>this.item.i(`window`).render({control:t=>this.renderControl(e,t),default:this.renderDatePicker});renderControl=(e,t)=>{let O=this.item.i(`display`),h=[f(`input`,u(e.binds??{},this.item.aria,t.binds,{ref:this.element,id:e.id,type:`text`,readonly:!0,value:O.formattedValue.value,placeholder:this.props.placeholder,class:[e.className,this.classes?.value.input]}))];return this.props.name&&h.push(f(`input`,{type:`hidden`,name:this.props.name,value:O.serializedValue.value})),h};renderDatePicker=()=>{let e={...this.slots?.header?{header:this.slots.header}:{},...this.slots?.footer?{footer:this.slots.footer}:{},...this.slots?.weekday?{weekday:this.slots.weekday}:{},...this.slots?.day?{day:this.slots.day}:{},...this.slots?.dayExtra?{dayExtra:this.slots.dayExtra}:{}};return this.item.i(`datePicker`).render(e,{class:this.classes?.value.picker,modelValue:this.item.i(`value`).item.value,range:this.props.range,min:this.props.min,max:this.props.max,locale:this.props.locale,today:this.props.today,disabledDates:this.props.disabledDates,disabled:this.props.disabled,readonly:this.props.readonly,allowInput:this.props.allowInput,autoConfirm:this.props.autoConfirm,rangeSeparator:this.props.rangeSeparator,onConfirm:this.item.onConfirm,onCancel:this.item.onCancel})};initExpose(){return{...this.item.i(`window`).expose,...this.item.i(`value`).expose(),...this.item.i(`validation`).expose(),toFocus:()=>this.item.focus()}}initClasses(){return{main:{},input:this.naming.getSubClass(`input`),picker:this.naming.getSubClass(`picker`)}}initRender(){let e=this.item.i(`window`).getElement(),t=!!(e&&te(e.getOpen)&&e.getOpen());return this.item.i(`field`).render({...this.slots,default:this.renderWindow},u(this.getAttrs(),{focus:t,class:this.classes?.value.main,style:this.styles?.value,validationMessage:this.item.i(`validation`).message}))}},w={rangeSeparator:` – `,closeOnConfirm:!0,allowInput:!0,autoConfirm:!1}})))()}var E;function D(){return(D=H((()=>{on(),E=v})))()}var _,k;function A(){return(A=H((()=>{T(),_={palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},k={...w,iconCalendar:`calendar_today`}})))()}var j;function M(){return(M=H((()=>{a(),b(),T(),D(),y(),tn(),A(),j=p({name:`D1InputDate`,inheritAttrs:!1,__name:`D1InputDate`,props:c({icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},prefix:{},prefixId:{},suffix:{},suffixId:{},caption:{},captionDecorative:{type:Boolean},label:{},labelId:{},counterShow:{type:Boolean},counterId:{},fieldCounterAttrs:{},required:{type:Boolean},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},disabled:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},loading:{type:[Boolean,Object]},readonly:{type:Boolean},href:{},target:{},detail:{},index:{},isSkeleton:{type:Boolean},textCancel:{type:[String,Function]},id:{},spaceValue:{},focus:{type:Boolean},align:{},cancel:{},fieldAttrs:{},modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},placeholder:{},value:{},type:{},name:{},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},match:{},inputAttrs:{},autoClose:{type:Boolean},disableFocusReturn:{type:Boolean},windowAttrs:{},datePickerAttrs:{},textCalendar:{type:[String,Function]},range:{type:Boolean},min:{},max:{},locale:{},today:{},disabledDates:{type:[Array,Function]},rangeSeparator:{},closeOnConfirm:{type:Boolean},allowInput:{type:Boolean},autoConfirm:{type:Boolean},iconCalendar:{},palette:{}},k),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`,`window`,`confirm`,`cancel`],setup(e,{expose:t,emit:O}){let h=e,a=m(()=>({main:{"d1-inputDate":!0,"d1-inputDate--range":h.range,[`d1-palette d1-palette--${h.palette}`]:V(_.palette,h.palette)}})),b=m(()=>({})),c=new C(`d1.inputDate`,h,{emits:O,classes:a,styles:b,components:{datePicker:E,field:g,window:nn}}),l=c.render();return t(c.expose()),l}})})))()}var N;function P(){return(P=H((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=H((()=>{en(),A(),F=[{name:`align`,type:`string`,option:[`center`,`right`,`left`]},{name:`allowInput`,type:`boolean`},{name:`autoClose`,type:`boolean`},{name:`autoConfirm`,type:`boolean`},{name:`autofocus`,type:`boolean`},{name:`cancel`,type:`string`,option:[`auto`,`always`,`none`]},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`closeOnConfirm`,type:`boolean`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`datePickerAttrs`,type:`ConstrBind<DatePickerProps>`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`disabledDates`,type:`CalendarDisabledDates`},{name:`disableFocusReturn`,type:`boolean`},{name:`fieldAttrs`,type:`ConstrBind<FieldPropsBasic>`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterPropsBasic>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelPropsBasic>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessagePropsBasic>`},{name:`focus`,type:`boolean`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconPropsBasic>`},{name:`iconAttrs`,type:`ConstrBind<IconPropsBasic>`},{name:`iconCalendar`,type:`IconValue`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconPropsBasic>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`id`,type:`string | number`},{name:`index`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressPropsBasic>`},{name:`locale`,type:`string`},{name:`match`,type:`FieldMatch`},{name:`max`,type:`NumberOrString`},{name:`min`,type:`NumberOrString`},{name:`modelValue`,type:`CalendarValue`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<CalendarValue>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<CalendarValue>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`placeholder`,type:`string`},{name:`prefix`,type:`string | number`},{name:`prefixId`,type:`string`},{name:`range`,type:`boolean`},{name:`rangeSeparator`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`spaceValue`,type:`string`},{name:`suffix`,type:`string | number`},{name:`suffixId`,type:`string`},{name:`tabindex`,type:`number`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textCalendar`,type:`TextValue`},{name:`textCancel`,type:`TextValue`},{name:`today`,type:`NumberOrStringOrDate`},{name:`type`,type:`string`,option:[`number`,`text`,`search`,`number-format`,`currency`,`email`,`password`,`datetime`,`date`,`year-month`,`time`,`hour-minute`,`tel`,`url`,`checkbox`,`radio`]},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`CalendarValue`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`},{name:`windowAttrs`,type:`ConstrBind<WindowPropsBasic>`}],I=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`day`,description:`Custom day cell content slot / Пользовательский слот содержимого дня`,properties:[{name:`props`,type:`(CalendarDaySlot) | undefined`}]},{name:`dayExtra`,description:`Extra content slot inside each day cell / Дополнительный слот внутри ячейки дня`,properties:[{name:`props`,type:`(CalendarDaySlot) | undefined`}]},{name:`footer`,description:`Custom footer slot replacing default action buttons / Пользовательский слот подвала`,properties:[{name:`props`,type:`((props: { confirm: () => void; cancel: () => void; isValid: boolean; }) => any) | undefined`}]},{name:`header`,description:`Custom summary header slot / Пользовательский слот заголовка`,properties:[{name:`props`,type:`(DatePickerDisplayView) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for displaying content before the input area / Слот для отображения контента перед областью ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]},{name:`prefix`,description:`Prefix slot/ Слот префикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`suffix`,description:`Suffix slot/ Слот суффикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for displaying content after the input area / Слот для отображения контента после области ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]},{name:`weekday`,description:`Custom weekday header cell slot / Пользовательский слот ячейки дня недели`,properties:[{name:`props`,type:`(CalendarWeekdaySlot) | undefined`}]}],L=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`cancel`,description:`Emitted when date selection is cancelled / Генерируется при отмене выбора даты`},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<CalendarValue>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<CalendarValue>`}]},{name:`confirm`,description:`Emitted when date selection is confirmed / Генерируется при подтверждении выбора даты`,properties:[{name:`value`,type:`CalendarValue`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<CalendarValue>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<CalendarValue>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`CalendarValue`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`CalendarValue`}]},{name:`window`,description:`Window event triggered on state change/ Событие окна при изменении состояния`,properties:[{name:`options`,type:`WindowEmitOptions`}]}],R={component:`InputDate`,props:F,slots:I,events:L,defaults:k,wikiDesign:lt}})))()}var B;function i(){return(i=H((()=>{ct(),ut(),z(),B=new st(R.component,R.props,R.defaults,R.wikiDesign,dt,ae)})))()}var t=e({InputDate:()=>q,InputDateEventConfirm:()=>Y,InputDateExposedMethods:()=>X,InputDateRange:()=>J,InputDateTestStatesAndForm:()=>Z,__namedExportsOrder:()=>Q,default:()=>K}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=H((()=>{re(),P(),i(),a(),ie(),{expect:U,within:W,userEvent:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/InputDate`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},q={render:e=>({components:{D1InputDate:N},setup:()=>({args:e}),template:`
      <div style="max-width: 320px;">
      <D1InputDate
        v-bind="args"
        :label="args.label || 'Date'"
        :today="args.today || '2026-05-14'"
        locale="en-GB"
      />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`input[type="text"]`);await U(t).toBeInTheDocument(),await U(t).toHaveAttribute(`aria-haspopup`,`dialog`)}},J={name:`Режим диапазона`,render:()=>({components:{D1InputDate:N},setup(){return{rangeValue:h([`2026-05-10`,`2026-05-16`])}},template:`
        
        <div style="max-width: 360px;">
          <D1InputDate
            v-model="rangeValue"
            name="stayRange"
            label="Stay period"
            range
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`input[type="hidden"]`);await U(t).toHaveAttribute(`name`,`stayRange`),await U(t).toHaveValue(`2026-05-10,2026-05-16`)}},Y={name:`События confirm и cancel`,render:()=>({components:{D1InputDate:N},setup(){let e=h(`2026-05-14`),t=h(`ready`);return{selected:e,status:t,onConfirm:e=>{t.value=`confirm:`+JSON.stringify(e)}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1InputDate
            v-model="selected"
            label="Departure"
            today="2026-05-14"
            locale="en-GB"
            @confirm="onConfirm"
          />
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`input[type="text"]`);await U(t).toBeInTheDocument()}},X={name:`Экспортируемые методы`,render:()=>({components:{D1InputDate:N},setup(){let e=h(),t=h(`ready`);return{inputDateReference:e,readout:t,readValue:()=>{t.value=String(e.value?.getValue())},openPopup:()=>{e.value?.toOpen(),t.value=`open=`+String(e.value?.getOpen())}}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="readValue">getValue</button>
            <button class="wiki-storybook-button" @click="openPopup">toOpen</button>
          </div>
          <D1InputDate
            ref="inputDateReference"
            model-value="2026-05-14"
            label="Event date"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e),O=e.querySelector(`.wiki-storybook-card`);await G.click(t.getByRole(`button`,{name:`getValue`})),await U(O).toHaveTextContent(`2026-05-14`)}},Z={name:`Тест: Disabled, readonly, скрытое поле формы и closeOnConfirm false`,render:()=>({components:{D1InputDate:N},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1InputDate
            name="eventDate"
            model-value="2026-05-20"
            label="Readonly date"
            readonly
            :close-on-confirm="false"
            today="2026-05-14"
            locale="en-GB"
            class="test-readonly-input-date"
          />
          <D1InputDate
            name="disabledDate"
            label="Disabled date"
            disabled
            today="2026-05-14"
            locale="en-GB"
            class="test-disabled-input-date"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`input[type="hidden"][name="eventDate"]`);await U(t).toHaveValue(`2026-05-20`)}},Q=[`InputDate`,`InputDateRange`,`InputDateEventConfirm`,`InputDateExposedMethods`,`InputDateTestStatesAndForm`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputDate },
    setup: () => ({ args }),
    template: \`
      <div style="max-width: 320px;">
      <D1InputDate
        v-bind="args"
        :label="args.label || 'Date'"
        :today="args.today || '2026-05-14'"
        locale="en-GB"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector('input[type="text"]')
    await expect(input).toBeInTheDocument()
    await expect(input).toHaveAttribute('aria-haspopup', 'dialog')
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Режим диапазона',
  render: () => ({
    components: { D1InputDate },
    setup() {
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-16'])
      return { rangeValue }
    },
    template: \`
        
        <div style="max-width: 360px;">
          <D1InputDate
            v-model="rangeValue"
            name="stayRange"
            label="Stay period"
            range
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hidden = canvasElement.querySelector('input[type="hidden"]')
    await expect(hidden).toHaveAttribute('name', 'stayRange')
    await expect(hidden).toHaveValue('2026-05-10,2026-05-16')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'События confirm и cancel',
  render: () => ({
    components: { D1InputDate },
    setup() {
      const selected: Ref<CalendarValue> = ref('2026-05-14')
      const status: Ref<string> = ref('ready')

      const onConfirm = (value: CalendarValue): void => {
        status.value = 'confirm:' + JSON.stringify(value)
      }

      return { selected, status, onConfirm }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1InputDate
            v-model="selected"
            label="Departure"
            today="2026-05-14"
            locale="en-GB"
            @confirm="onConfirm"
          />
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector('input[type="text"]')
    await expect(input).toBeInTheDocument()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1InputDate },
    setup() {
      const inputDateReference: Ref<InputDateExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const readValue = (): void => {
        readout.value = String(inputDateReference.value?.getValue())
      }

      const openPopup = (): void => {
        inputDateReference.value?.toOpen()
        readout.value = 'open=' + String(inputDateReference.value?.getOpen())
      }

      return { inputDateReference, readout, readValue, openPopup }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="readValue">getValue</button>
            <button class="wiki-storybook-button" @click="openPopup">toOpen</button>
          </div>
          <D1InputDate
            ref="inputDateReference"
            model-value="2026-05-14"
            label="Event date"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'getValue' }))
    await expect(card).toHaveTextContent('2026-05-14')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Disabled, readonly, скрытое поле формы и closeOnConfirm false',
  render: () => ({
    components: { D1InputDate },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1InputDate
            name="eventDate"
            model-value="2026-05-20"
            label="Readonly date"
            readonly
            :close-on-confirm="false"
            today="2026-05-14"
            locale="en-GB"
            class="test-readonly-input-date"
          />
          <D1InputDate
            name="disabledDate"
            label="Disabled date"
            disabled
            today="2026-05-14"
            locale="en-GB"
            class="test-disabled-input-date"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hidden = canvasElement.querySelector('input[type="hidden"][name="eventDate"]')
    await expect(hidden).toHaveValue('2026-05-20')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{J as a,i as c,X as i,q as n,$ as o,Y as r,B as s,t};