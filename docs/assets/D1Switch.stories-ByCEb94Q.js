import{n as I,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,V as r,Vn as i,Yn as a,b,bi as s,dr as c,fr as l,or as u,rr as ee,yi as te}from"./iframe-DcaNqZNv.js";import{n as d}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as f,t as ne}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{i as re,r as p}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{n as ie,r as ae,t as oe}from"./CheckboxDesign-BgaMbVfz-bMKQjcxq.js";import{n as se,t as ce}from"./Image-CFohzWCQ.js";import{d as le,f as ue,l as de,n as et,o as tt,t as nt}from"./wiki-_4Is9OVk.js";import{n as rt,t as it}from"./D1Skeleton-D8JGZ40E.js";import{n as m,t as h}from"./Ripple-CUic82fX.js";import{n as g,t as _}from"./FieldMessage-D5-As9k9.js";import{n as at,t as ot}from"./Progress-wBGL1C2H.js";var v,y,o;function x(){return(x=I((()=>{ne(),ie(),i(),p(),v=class extends ae{get aria(){return{...f.role(`switch`),...f.readonly(!!this.props.readonly),...f.invalid(this.i(`validation`).isError()),...this.callInstance(`progress`,e=>e.aria.value)}}},y=class extends oe{constructor(e,t,n,r=v){super(e,t,n,r)}renderChecked=()=>[u(`span`,{class:[this.classes?.value.track,this.item.callInstance(`skeleton`,e=>e.classesSkeleton.classBackground,()=>re.getClassesListByDesign(this.naming.getDesign()).classBackground)],...f.hidden()},this.renderCheckedItem())];renderInput=()=>u(`input`,l(this.item.binds,this.item.i(`attributes`).listForCheckbox,{class:this.classes?.value.input,type:this.item.type,checked:!!this.item.i(`value`).item.value,onClick:this.item.onClick,onInput:this.item.onInput,onFocus:this.item.i(`event`).onFocus,onBlur:this.item.i(`event`).onBlur,...this.item.aria}));initClasses(){return{main:this.item.classes,input:this.naming.getSubClass(`input`),body:this.naming.getSubClass(`body`),item:this.naming.getSubClass(`item`),icon:this.naming.getSubClass(`icon`),loading:this.naming.getSubClass(`loading`),info:this.naming.getSubClass(`info`),label:this.naming.getSubClass(`label`),track:this.naming.getSubClass(`track`)}}},o={modelValue:void 0,value:void 0,valueVariant:void 0,valueVariantHide:`0`,block:!0,itemCenter:!0}})))()}var S,C;function w(){return(w=I((()=>{x(),S={adaptive:[`rightAlways`,`rightSm`,`rightMd`,`rightLg`,`rightXl`,`right2xl`],container:[`rightSm`,`rightMd`,`rightLg`,`rightXl`,`right2xl`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},C={...o,block:!0,itemCenter:!0}})))()}var T;function E(){return(E=I((()=>{i(),b(),x(),se(),g(),at(),m(),w(),T=ee({name:`D1Switch`,inheritAttrs:!1,__name:`D1Switch`,props:c({label:{},labelId:{},description:{},descriptionId:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},disabled:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},counter:{},counterShow:{type:Boolean},counterTemplate:{},counterId:{},maxlength:{},fieldCounterAttrs:{},modelValue:{type:Boolean},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},placeholder:{},value:{type:Boolean},detail:{},name:{},id:{},required:{type:Boolean},readonly:{type:Boolean},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},match:{},inputAttrs:{},autocomplete:{},autocapitalize:{},inputMode:{},enterKeyHint:{},spellcheck:{type:[Boolean,String]},autocorrect:{},valueVariant:{type:[Number,String,Boolean]},valueVariantHide:{type:[Number,String,Boolean]},indeterminate:{type:Boolean},loading:{type:[Boolean,Object]},modelSelected:{},"onUpdate:selected":{type:[Function,Array]},"onUpdate:modelSelected":{type:[Function,Array]},isSkeleton:{type:Boolean},selected:{},iconCheckbox:{},iconIndeterminate:{},block:{type:Boolean},adaptive:{},container:{},itemCenter:{type:Boolean},focus:{type:Boolean},palette:{}},C),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`,`update:selected`,`update:modelSelected`],setup(e,{expose:t,emit:n}){let i=e,b=a(()=>({main:{"d1-switch":!0,"d1-switch--block":i.block,[`d1-switch--adaptive--${i.adaptive}`]:r(S.adaptive,i.adaptive),[`d1-switch--container--${i.container}`]:r(S.container,i.container),"d1-switch--required":i.required,"d1-switch--itemCenter":i.itemCenter,"d1-switch--focus":i.focus,"d1-switch--disabled":i.disabled,[`d1-palette d1-palette--${i.palette}`]:r(S.palette,i.palette)}})),s=a(()=>({})),c=new y(`d1.switch`,i,{emits:n,classes:b,styles:s,components:{image:ce,fieldMessage:_,progress:ot,ripple:h}}),l=c.render();return t(c.expose()),l}})})))()}var D;function O(){return(O=I((()=>{E(),D=T})))()}var k,A,j,M;function N(){return(N=I((()=>{nt(),w(),k=[{name:`adaptive`,type:`string`,option:[`rightAlways`,`rightSm`,`rightMd`,`rightLg`,`rightXl`,`right2xl`]},{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`block`,type:`boolean`},{name:`container`,type:`string`,option:[`rightSm`,`rightMd`,`rightLg`,`rightXl`,`right2xl`]},{name:`counter`,type:`string | number`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`counterTemplate`,type:`string`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`focus`,type:`boolean`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`iconCheckbox`,type:`string | ConstrBind<ImageProps> | null`},{name:`iconIndeterminate`,type:`string | ConstrBind<ImageProps> | null`},{name:`id`,type:`string | number`},{name:`indeterminate`,type:`boolean`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`isSkeleton`,type:`boolean`},{name:`itemCenter`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`match`,type:`FieldMatch`},{name:`maxlength`,type:`string | number`},{name:`modelSelected`,type:`string`},{name:`modelValue`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<string>`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<string>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<boolean>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`placeholder`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`string`},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`tabindex`,type:`number`},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`boolean`},{name:`valueVariant`,type:`NumberOrStringOrBoolean`},{name:`valueVariantHide`,type:`NumberOrStringOrBoolean`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],A=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],j=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<boolean>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<boolean>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<boolean>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<boolean>`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`boolean`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`boolean`}]}],M={component:`Switch`,props:k,slots:A,events:j,defaults:C,wikiDesign:et}})))()}var P;function F(){return(F=I((()=>{ue(),tt(),N(),P=new le(M.component,M.props,M.defaults,M.wikiDesign,de,d)})))()}var t=e({Switch:()=>U,SwitchEventsAndExpose:()=>q,SwitchSkeleton:()=>G,SwitchSlots:()=>K,SwitchTestCombinationsAndAttributes:()=>Z,SwitchTestLayoutAndMessages:()=>X,SwitchTestSelected:()=>Y,SwitchTestStates:()=>J,SwitchVModel:()=>W,__namedExportsOrder:()=>Q,default:()=>H}),L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=I((()=>{te(),O(),F(),rt(),i(),s(),{expect:L,within:R,userEvent:z,waitFor:B,fireEvent:V}=__STORYBOOK_MODULE_TEST__,H={title:`Ui/Switch`,component:D,parameters:{design:`d1`,docs:{description:{component:P.getDescription()}}},argTypes:P.getWiki(),args:P.getValues()},U={render:e=>({components:{D1Switch:D},setup:()=>({args:e}),template:`
      <D1Switch v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-switch`),n=e.querySelector(`input[type="checkbox"]`),r=e.querySelector(`.d1-switch__track`);await L(t).toBeInTheDocument(),await L(n).toBeInTheDocument(),await L(n).toHaveAttribute(`role`,`switch`),await L(r).toBeInTheDocument()}},W={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Switch:D},setup(){return{switchValue:n(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="switchValue = !switchValue">Toggle {{ switchValue }}</button>
          </div>
          <D1Switch
            v-model="switchValue"
            label="Switch with v-model"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`button.wiki-storybook-button`),r=e.querySelector(`input[type="checkbox"]`);await L(n).toBeInTheDocument(),await L(r).toBeInTheDocument(),await L(r).toHaveAttribute(`role`,`switch`),await L(r?.checked).toBe(!1),await t(`Toggle switch programmatically via button`,async()=>{n&&await z.click(n),await B(async()=>{await L(r?.checked).toBe(!0),await L(n).toHaveTextContent(`Toggle true`)})}),await t(`Toggle switch directly via user interaction`,async()=>{r&&await z.click(r),await B(async()=>{await L(r?.checked).toBe(!1),await L(n).toHaveTextContent(`Toggle false`)})})}},G={name:`Скелетон`,render:()=>({components:{D1Switch:D,D1Skeleton:it},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1Switch isSkeleton label="Loading switch" />
            <D1Switch isSkeleton label="Another loading switch" />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-switch`);await L(t.length).toBe(2),await L(t[0].querySelector(`input[type="checkbox"]`)).toHaveAttribute(`role`,`switch`),await L(t[0].querySelector(`.d1-switch__track`)).toBeInTheDocument(),await L(t[0].querySelector(`.d1-switch__label`)).toHaveTextContent(`Loading switch`),await L(t[1].querySelector(`.d1-switch__label`)).toHaveTextContent(`Another loading switch`)}},K={name:`Использование слотов`,render:()=>({components:{D1Switch:D},template:`
        
        <D1Switch>
          <template #default>
            <strong>Custom label slot</strong>
          </template>
          <template #description>
            <em>Custom description slot</em>
          </template>
        </D1Switch>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`input[type="checkbox"]`),n=e.querySelector(`.d1-switch__label strong`),r=e.querySelector(`.d1-switch__description em`);await L(t).toHaveAttribute(`role`,`switch`),await L(n).toHaveTextContent(`Custom label slot`),await L(r).toHaveTextContent(`Custom description slot`)}},q={name:`События и expose API`,render:()=>({components:{D1Switch:D},setup(){let e=n(null),t=n(!1),r=n(`none`),i=n(`idle`),a=n(`ready`),b=e=>{r.value=`inputLite:`+String(e.value)},s=e=>{r.value=`changeLite:`+String(e.value)},c=e=>{e.type===`focus`&&(i.value=`focused`)},l=e=>{e.type===`blur`&&(i.value=`blurred`)},u=()=>{let t=e.value?.getValue(),n=e.value?.checkValidity(),r=e.value?.getValidationMessage(),i=e.value?.isChanged();a.value=`value:`+String(t)+`|valid:`+String(n)+`|changed:`+String(i)+`|message:`+String(r)};return{switchReference:e,switchValue:t,lastEvent:r,focusState:i,exposeSummary:a,onInputLite:b,onChangeLite:s,onFocus:c,onBlur:l,readExpose:u,applyTrue:()=>{e.value?.setValue(!0),u()},clearValue:()=>{e.value?.clear(),u()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="readExpose">Check expose</button>
            <button type="button" class="wiki-storybook-button" @click="applyTrue">Set true</button>
            <button type="button" class="wiki-storybook-button" @click="clearValue">Clear</button>
          </div>
          <D1Switch
            ref="switchReference"
            v-model="switchValue"
            label="Accept required policy"
            required
            :validation-code="{ valueMissing: 'Acceptance required' }"
            @input-lite="onInputLite"
            @change-lite="onChangeLite"
            @focus="onFocus"
            @blur="onBlur"
          />
          <div class="wiki-storybook-card">
            <span data-testid="switch-event-output">{{ lastEvent }}</span>
            |
            <span data-testid="switch-focus-output">{{ focusState }}</span>
            |
            <span data-testid="switch-expose-output">{{ exposeSummary }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=R(e),r=e.querySelector(`input[type="checkbox"]`);await L(r).toBeInTheDocument(),await L(r).toHaveAttribute(`role`,`switch`),await t(`Validate required unchecked switch via expose`,async()=>{await z.click(n.getByRole(`button`,{name:`Check expose`})),await L(n.getByTestId(`switch-expose-output`)).toHaveTextContent(`value:false|valid:false|changed:false|message:`)}),await t(`Focus, click, and blur switch to trigger events`,async()=>{r&&(await V.focus(r),await L(n.getByTestId(`switch-focus-output`)).toHaveTextContent(`focused`),await z.click(r),await V.blur(r)),await B(async()=>{await L(r?.checked).toBe(!0),await L(n.getByTestId(`switch-focus-output`)).toHaveTextContent(`blurred`),await L(n.getByTestId(`switch-event-output`)).toHaveTextContent(`true`)})}),await t(`Verify valid state, clear(), and setValue(true)`,async()=>{await z.click(n.getByRole(`button`,{name:`Check expose`})),await L(n.getByTestId(`switch-expose-output`)).toHaveTextContent(`value:true|valid:true|changed:true|message:`),await z.click(n.getByRole(`button`,{name:`Clear`})),await L(n.getByTestId(`switch-expose-output`)).toHaveTextContent(`value:undefined|valid:false|changed:true|message:Acceptance required`),await z.click(n.getByRole(`button`,{name:`Set true`})),await L(n.getByTestId(`switch-expose-output`)).toHaveTextContent(`value:true|valid:true`)})}},J={name:`Тест: Состояния disabled, readonly, focus, loading и indeterminate`,render:()=>({components:{D1Switch:D},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Switch label="Disabled" disabled />
          <D1Switch label="Readonly" readonly />
          <D1Switch label="Focus" focus />
          <D1Switch label="Loading boolean" loading :modelValue="true" />
          <D1Switch label="Loading object" :loading="{ visible: true, circular: true }" :modelValue="true" />
          <D1Switch label="Indeterminate" indeterminate :modelValue="true" />
          <D1Switch label="Disabled with forceShowMessage" disabled forceShowMessage helperMessage="Forced message" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-switch`);await L(t.length).toBe(7),t.forEach(e=>{let t=e.querySelector(`input[type="checkbox"]`);L(t).toHaveAttribute(`role`,`switch`),L(e.querySelector(`.d1-switch__track`)).toBeInTheDocument()});let n=t[0].querySelector(`input[type="checkbox"]`);await L(t[0]).toHaveClass(`d1-switch--disabled`),await L(n?.disabled).toBe(!0);let r=t[1].querySelector(`input[type="checkbox"]`);await L(r).toHaveAttribute(`aria-readonly`,`true`),await L(r?.checked).toBe(!1),r&&await z.click(r),await L(r?.checked).toBe(!1),await L(t[2]).toHaveClass(`d1-switch--focus`),await L(t[3].querySelector(`.d1-switch__loading`)).toBeInTheDocument(),await L(t[4].querySelector(`.d1-switch__loading`)).toBeInTheDocument(),await L(t[6]).toHaveTextContent(`Forced message`)}},Y={name:`Тест: Синхронизация selected и valueVariant`,render:()=>({components:{D1Switch:D},setup(){return{selectedValue:n(`alpha`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">Selected: {{ selectedValue }}</div>
          <D1Switch
            v-model:selected="selectedValue"
            name="switch-group-test"
            valueVariant="alpha"
            valueVariantHide="none"
            label="Alpha"
          />
          <D1Switch
            v-model:selected="selectedValue"
            name="switch-group-test"
            valueVariant="beta"
            valueVariantHide="none"
            label="Beta"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.wiki-storybook-card`),n=e.querySelectorAll(`input[type="checkbox"]`),r=e.querySelectorAll(`input[type="hidden"]`);await L(n[0]).toHaveAttribute(`role`,`switch`),await L(n[1]).toHaveAttribute(`role`,`switch`),await L(n[0].checked).toBe(!0),await L(n[1].checked).toBe(!1),await L(r[0].value).toBe(`none`),await L(r[0].name).toBe(`switch-group-test`),await L(t).toHaveTextContent(`Selected: alpha`),await z.click(n[1]),await B(async()=>{await L(n[0].checked).toBe(!1),await L(n[1].checked).toBe(!0),await L(t).toHaveTextContent(`Selected: beta`)})}},X={name:`Тест: Компоновка, container, числовой ноль, иконки и HTML-сообщения`,render:()=>({components:{D1Switch:D},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Switch :label="0" :description="0" :modelValue="false" />
          <D1Switch label="Inline" :block="false" :itemCenter="false" container="rightMd" description="Top aligned" />
          <D1Switch label="Required" required validationMessage="Validation failed" />
          <D1Switch label="Warning" warningMessage="Check this setting" />
          <D1Switch label="HTML helper" hasHtmlCode helperMessage="Helper <strong>bold</strong> text" />
          <D1Switch label="Object icon" :iconCheckbox="{ value: 'verified' }" :modelValue="true" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-switch`);await L(t.length).toBe(6),await L(t[0].querySelector(`.d1-switch__label`)).toHaveTextContent(`0`),await L(t[0].querySelector(`.d1-switch__description`)).toHaveTextContent(`0`),await L(t[0].querySelector(`input[type="checkbox"]`)?.checked).toBe(!1),await L(t[1]).not.toHaveClass(`d1-switch--block`),await L(t[1]).not.toHaveClass(`d1-switch--itemCenter`),await L(t[1]).toHaveClass(`d1-switch--container--rightMd`);let n=t[2].querySelector(`input[type="checkbox"]`);await L(t[2]).toHaveClass(`d1-switch--required`),await L(n).toHaveAttribute(`role`,`switch`),await L(n).toHaveAttribute(`aria-invalid`,`true`),await L(t[2]).toHaveTextContent(`Validation failed`),await L(t[3]).toHaveTextContent(`Check this setting`),await L(t[4].querySelector(`strong`)).toHaveTextContent(`bold`),await L(t[5].querySelector(`input[type="checkbox"]`)?.checked).toBe(!0)}},Z={name:`Тест: Комбинированные состояния, ARIA-атрибуты, adaptive и числовой valueVariant`,render:()=>({components:{D1Switch:D},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Switch
            label="Disabled + Selected"
            disabled
            selected="yes"
            valueVariant="yes"
          />
          <D1Switch
            label="Readonly + Focus"
            readonly
            focus
            :modelValue="true"
          />
          <D1Switch
            label="Adaptive Right Always"
            adaptive="rightAlways"
            form="settings-form"
            labelId="story-switch-label"
            description="Accessible description"
            descriptionId="story-switch-description"
            :tabindex="1"
            :inputAttrs="{ id: 'story-switch-input', 'data-custom': 'switch-input' }"
          />
          <D1Switch
            label="Zero Variant"
            :valueVariant="0"
            :modelValue="true"
            :iconCheckbox="null"
          />
          <D1Switch
            label="Custom Indeterminate"
            indeterminate
            iconIndeterminate="close"
            :modelValue="true"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-switch`);await L(t.length).toBe(5);let n=t[0].querySelector(`input[type="checkbox"]`);await L(t[0]).toHaveClass(`d1-switch--disabled`),await L(n).toHaveAttribute(`role`,`switch`),await L(n?.checked).toBe(!0),await L(n?.disabled).toBe(!0);let r=t[1].querySelector(`input[type="checkbox"]`);await L(t[1]).toHaveClass(`d1-switch--focus`),await L(r).toHaveAttribute(`role`,`switch`),await L(r).toHaveAttribute(`aria-readonly`,`true`),await L(r?.checked).toBe(!0);let i=t[2].querySelector(`input[type="checkbox"]`);await L(t[2]).toHaveClass(`d1-switch--adaptive--rightAlways`),await L(i).toHaveAttribute(`aria-labelledby`,`story-switch-label`),await L(i).toHaveAttribute(`aria-describedby`,`story-switch-description`),await L(i).toHaveAttribute(`role`,`switch`),await L(i).toHaveAttribute(`id`,`story-switch-input`),await L(i).toHaveAttribute(`form`,`settings-form`),await L(i).toHaveAttribute(`tabindex`,`1`),await L(i).toHaveAttribute(`data-custom`,`switch-input`);let a=t[3].querySelector(`input[type="checkbox"]`);await L(a).toHaveAttribute(`role`,`switch`),await L(a?.checked).toBe(!0),await L(a?.value).toBe(`0`);let b=t[4].querySelector(`input[type="checkbox"]`);await L(b).toHaveAttribute(`role`,`switch`),await L(b?.checked).toBe(!0)}},Q=[`Switch`,`SwitchVModel`,`SwitchSkeleton`,`SwitchSlots`,`SwitchEventsAndExpose`,`SwitchTestStates`,`SwitchTestSelected`,`SwitchTestLayoutAndMessages`,`SwitchTestCombinationsAndAttributes`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Switch },
    setup: () => ({ args }),
    template: \`
      <D1Switch v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-switch')
    const switchInput = canvasElement.querySelector<HTMLInputElement>('input[type="checkbox"]')
    const track = canvasElement.querySelector('.d1-switch__track')

    await expect(component).toBeInTheDocument()
    await expect(switchInput).toBeInTheDocument()
    await expect(switchInput).toHaveAttribute('role', 'switch')
    await expect(track).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Switch },
    setup() {
      return {
        switchValue: ref(false)
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="switchValue = !switchValue">Toggle {{ switchValue }}</button>
          </div>
          <D1Switch
            v-model="switchValue"
            label="Switch with v-model"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const button = canvasElement.querySelector<HTMLButtonElement>('button.wiki-storybook-button')
    const switchInput = canvasElement.querySelector<HTMLInputElement>('input[type="checkbox"]')

    await expect(button).toBeInTheDocument()
    await expect(switchInput).toBeInTheDocument()
    await expect(switchInput).toHaveAttribute('role', 'switch')
    await expect(switchInput?.checked).toBe(false)

    await step('Toggle switch programmatically via button', async () => {
      if (button) {
        await userEvent.click(button)
      }
      await waitFor(async () => {
        await expect(switchInput?.checked).toBe(true)
        await expect(button).toHaveTextContent('Toggle true')
      })
    })

    await step('Toggle switch directly via user interaction', async () => {
      if (switchInput) {
        await userEvent.click(switchInput)
      }
      await waitFor(async () => {
        await expect(switchInput?.checked).toBe(false)
        await expect(button).toHaveTextContent('Toggle false')
      })
    })
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1Switch, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1Switch isSkeleton label="Loading switch" />
            <D1Switch isSkeleton label="Another loading switch" />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-switch')
    await expect(items.length).toBe(2)

    await expect(items[0].querySelector('input[type="checkbox"]')).toHaveAttribute('role', 'switch')
    await expect(items[0].querySelector('.d1-switch__track')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-switch__label')).toHaveTextContent('Loading switch')
    await expect(items[1].querySelector('.d1-switch__label')).toHaveTextContent('Another loading switch')
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Switch },
    template: \`
        
        <D1Switch>
          <template #default>
            <strong>Custom label slot</strong>
          </template>
          <template #description>
            <em>Custom description slot</em>
          </template>
        </D1Switch>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const switchInput = canvasElement.querySelector<HTMLInputElement>('input[type="checkbox"]')
    const labelStrong = canvasElement.querySelector('.d1-switch__label strong')
    const descriptionEm = canvasElement.querySelector('.d1-switch__description em')

    await expect(switchInput).toHaveAttribute('role', 'switch')
    await expect(labelStrong).toHaveTextContent('Custom label slot')
    await expect(descriptionEm).toHaveTextContent('Custom description slot')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'События и expose API',
  render: () => ({
    components: { D1Switch },
    setup() {
      const switchReference = ref<SwitchExpose | null>(null)
      const switchValue = ref(false)
      const lastEvent = ref('none')
      const focusState = ref('idle')
      const exposeSummary = ref('ready')

      const onInputLite = (validationItem: FieldValidationItem<boolean>) => {
        lastEvent.value = 'inputLite:' + String(validationItem.value)
      }
      const onChangeLite = (validationItem: FieldValidationItem<boolean>) => {
        lastEvent.value = 'changeLite:' + String(validationItem.value)
      }
      const onFocus = (event: FocusEvent) => {
        if (event.type === 'focus') {
          focusState.value = 'focused'
        }
      }
      const onBlur = (event: FocusEvent) => {
        if (event.type === 'blur') {
          focusState.value = 'blurred'
        }
      }
      const readExpose = () => {
        const currentValue = switchReference.value?.getValue()
        const isValid = switchReference.value?.checkValidity()
        const validationText = switchReference.value?.getValidationMessage()
        const changed = switchReference.value?.isChanged()
        exposeSummary.value = 'value:' + String(currentValue)
          + '|valid:' + String(isValid)
          + '|changed:' + String(changed)
          + '|message:' + String(validationText)
      }
      const applyTrue = () => {
        switchReference.value?.setValue(true)
        readExpose()
      }
      const clearValue = () => {
        switchReference.value?.clear()
        readExpose()
      }

      return {
        switchReference,
        switchValue,
        lastEvent,
        focusState,
        exposeSummary,
        onInputLite,
        onChangeLite,
        onFocus,
        onBlur,
        readExpose,
        applyTrue,
        clearValue
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="readExpose">Check expose</button>
            <button type="button" class="wiki-storybook-button" @click="applyTrue">Set true</button>
            <button type="button" class="wiki-storybook-button" @click="clearValue">Clear</button>
          </div>
          <D1Switch
            ref="switchReference"
            v-model="switchValue"
            label="Accept required policy"
            required
            :validation-code="{ valueMissing: 'Acceptance required' }"
            @input-lite="onInputLite"
            @change-lite="onChangeLite"
            @focus="onFocus"
            @blur="onBlur"
          />
          <div class="wiki-storybook-card">
            <span data-testid="switch-event-output">{{ lastEvent }}</span>
            |
            <span data-testid="switch-focus-output">{{ focusState }}</span>
            |
            <span data-testid="switch-expose-output">{{ exposeSummary }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const switchInput = canvasElement.querySelector<HTMLInputElement>('input[type="checkbox"]')

    await expect(switchInput).toBeInTheDocument()
    await expect(switchInput).toHaveAttribute('role', 'switch')

    await step('Validate required unchecked switch via expose', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Check expose' }))
      await expect(canvas.getByTestId('switch-expose-output')).toHaveTextContent('value:false|valid:false|changed:false|message:')
    })

    await step('Focus, click, and blur switch to trigger events', async () => {
      if (switchInput) {
        await fireEvent.focus(switchInput)
        await expect(canvas.getByTestId('switch-focus-output')).toHaveTextContent('focused')
        await userEvent.click(switchInput)
        await fireEvent.blur(switchInput)
      }
      await waitFor(async () => {
        await expect(switchInput?.checked).toBe(true)
        await expect(canvas.getByTestId('switch-focus-output')).toHaveTextContent('blurred')
        await expect(canvas.getByTestId('switch-event-output')).toHaveTextContent('true')
      })
    })

    await step('Verify valid state, clear(), and setValue(true)', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Check expose' }))
      await expect(canvas.getByTestId('switch-expose-output')).toHaveTextContent('value:true|valid:true|changed:true|message:')

      await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
      await expect(canvas.getByTestId('switch-expose-output')).toHaveTextContent('value:undefined|valid:false|changed:true|message:Acceptance required')

      await userEvent.click(canvas.getByRole('button', { name: 'Set true' }))
      await expect(canvas.getByTestId('switch-expose-output')).toHaveTextContent('value:true|valid:true')
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния disabled, readonly, focus, loading и indeterminate',
  render: () => ({
    components: { D1Switch },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Switch label="Disabled" disabled />
          <D1Switch label="Readonly" readonly />
          <D1Switch label="Focus" focus />
          <D1Switch label="Loading boolean" loading :modelValue="true" />
          <D1Switch label="Loading object" :loading="{ visible: true, circular: true }" :modelValue="true" />
          <D1Switch label="Indeterminate" indeterminate :modelValue="true" />
          <D1Switch label="Disabled with forceShowMessage" disabled forceShowMessage helperMessage="Forced message" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-switch')
    await expect(items.length).toBe(7)

    items.forEach((item) => {
      const input = item.querySelector<HTMLInputElement>('input[type="checkbox"]')
      expect(input).toHaveAttribute('role', 'switch')
      expect(item.querySelector('.d1-switch__track')).toBeInTheDocument()
    })

    const disabledInput = items[0].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[0]).toHaveClass('d1-switch--disabled')
    await expect(disabledInput?.disabled).toBe(true)

    const readonlyInput = items[1].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(readonlyInput).toHaveAttribute('aria-readonly', 'true')
    await expect(readonlyInput?.checked).toBe(false)

    if (readonlyInput) {
      await userEvent.click(readonlyInput)
    }
    await expect(readonlyInput?.checked).toBe(false)

    await expect(items[2]).toHaveClass('d1-switch--focus')
    await expect(items[3].querySelector('.d1-switch__loading')).toBeInTheDocument()
    await expect(items[4].querySelector('.d1-switch__loading')).toBeInTheDocument()
    await expect(items[6]).toHaveTextContent('Forced message')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Синхронизация selected и valueVariant',
  render: () => ({
    components: { D1Switch },
    setup() {
      return {
        selectedValue: ref('alpha')
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">Selected: {{ selectedValue }}</div>
          <D1Switch
            v-model:selected="selectedValue"
            name="switch-group-test"
            valueVariant="alpha"
            valueVariantHide="none"
            label="Alpha"
          />
          <D1Switch
            v-model:selected="selectedValue"
            name="switch-group-test"
            valueVariant="beta"
            valueVariantHide="none"
            label="Beta"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('.wiki-storybook-card')
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')
    const hiddenInputs = canvasElement.querySelectorAll<HTMLInputElement>('input[type="hidden"]')

    await expect(inputs[0]).toHaveAttribute('role', 'switch')
    await expect(inputs[1]).toHaveAttribute('role', 'switch')
    await expect(inputs[0].checked).toBe(true)
    await expect(inputs[1].checked).toBe(false)
    await expect(hiddenInputs[0].value).toBe('none')
    await expect(hiddenInputs[0].name).toBe('switch-group-test')
    await expect(card).toHaveTextContent('Selected: alpha')

    await userEvent.click(inputs[1])
    await waitFor(async () => {
      await expect(inputs[0].checked).toBe(false)
      await expect(inputs[1].checked).toBe(true)
      await expect(card).toHaveTextContent('Selected: beta')
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Компоновка, container, числовой ноль, иконки и HTML-сообщения',
  render: () => ({
    components: { D1Switch },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Switch :label="0" :description="0" :modelValue="false" />
          <D1Switch label="Inline" :block="false" :itemCenter="false" container="rightMd" description="Top aligned" />
          <D1Switch label="Required" required validationMessage="Validation failed" />
          <D1Switch label="Warning" warningMessage="Check this setting" />
          <D1Switch label="HTML helper" hasHtmlCode helperMessage="Helper <strong>bold</strong> text" />
          <D1Switch label="Object icon" :iconCheckbox="{ value: 'verified' }" :modelValue="true" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-switch')
    await expect(items.length).toBe(6)

    await expect(items[0].querySelector('.d1-switch__label')).toHaveTextContent('0')
    await expect(items[0].querySelector('.d1-switch__description')).toHaveTextContent('0')
    await expect(items[0].querySelector<HTMLInputElement>('input[type="checkbox"]')?.checked).toBe(false)

    await expect(items[1]).not.toHaveClass('d1-switch--block')
    await expect(items[1]).not.toHaveClass('d1-switch--itemCenter')
    await expect(items[1]).toHaveClass('d1-switch--container--rightMd')

    const requiredInput = items[2].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[2]).toHaveClass('d1-switch--required')
    await expect(requiredInput).toHaveAttribute('role', 'switch')
    await expect(requiredInput).toHaveAttribute('aria-invalid', 'true')
    await expect(items[2]).toHaveTextContent('Validation failed')

    await expect(items[3]).toHaveTextContent('Check this setting')
    await expect(items[4].querySelector('strong')).toHaveTextContent('bold')
    await expect(items[5].querySelector<HTMLInputElement>('input[type="checkbox"]')?.checked).toBe(true)
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Комбинированные состояния, ARIA-атрибуты, adaptive и числовой valueVariant',
  render: () => ({
    components: { D1Switch },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Switch
            label="Disabled + Selected"
            disabled
            selected="yes"
            valueVariant="yes"
          />
          <D1Switch
            label="Readonly + Focus"
            readonly
            focus
            :modelValue="true"
          />
          <D1Switch
            label="Adaptive Right Always"
            adaptive="rightAlways"
            form="settings-form"
            labelId="story-switch-label"
            description="Accessible description"
            descriptionId="story-switch-description"
            :tabindex="1"
            :inputAttrs="{ id: 'story-switch-input', 'data-custom': 'switch-input' }"
          />
          <D1Switch
            label="Zero Variant"
            :valueVariant="0"
            :modelValue="true"
            :iconCheckbox="null"
          />
          <D1Switch
            label="Custom Indeterminate"
            indeterminate
            iconIndeterminate="close"
            :modelValue="true"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-switch')
    await expect(items.length).toBe(5)

    const disabledInput = items[0].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[0]).toHaveClass('d1-switch--disabled')
    await expect(disabledInput).toHaveAttribute('role', 'switch')
    await expect(disabledInput?.checked).toBe(true)
    await expect(disabledInput?.disabled).toBe(true)

    const readonlyInput = items[1].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[1]).toHaveClass('d1-switch--focus')
    await expect(readonlyInput).toHaveAttribute('role', 'switch')
    await expect(readonlyInput).toHaveAttribute('aria-readonly', 'true')
    await expect(readonlyInput?.checked).toBe(true)

    const adaptiveInput = items[2].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[2]).toHaveClass('d1-switch--adaptive--rightAlways')
    await expect(adaptiveInput).toHaveAttribute('aria-labelledby', 'story-switch-label')
    await expect(adaptiveInput).toHaveAttribute('aria-describedby', 'story-switch-description')
    await expect(adaptiveInput).toHaveAttribute('role', 'switch')
    await expect(adaptiveInput).toHaveAttribute('id', 'story-switch-input')
    await expect(adaptiveInput).toHaveAttribute('form', 'settings-form')
    await expect(adaptiveInput).toHaveAttribute('tabindex', '1')
    await expect(adaptiveInput).toHaveAttribute('data-custom', 'switch-input')

    const zeroInput = items[3].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(zeroInput).toHaveAttribute('role', 'switch')
    await expect(zeroInput?.checked).toBe(true)
    await expect(zeroInput?.value).toBe('0')

    const indeterminateInput = items[4].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(indeterminateInput).toHaveAttribute('role', 'switch')
    await expect(indeterminateInput?.checked).toBe(true)
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{K as a,P as c,G as i,F as l,U as n,W as o,q as r,$ as s,t};