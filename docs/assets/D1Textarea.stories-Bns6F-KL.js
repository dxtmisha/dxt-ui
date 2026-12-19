import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Pt as r,Rn as i,Tn as a,bn as o,f as s,gn as c,mn as l,s as u,vn as d,vr as ee,y as te,yr as ne}from"./iframe-DVSrIVEG.js";import{t as f}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as re,f as ie,n as ae,o as oe,s as se,t as ce}from"./wiki-DjMatuzr.js";import{a as le,c as p,i as ue,n as de,o as et,r as tt,s as nt,t as rt}from"./FieldValueInclude-S8eTHCVt-BOQ75YtJ.js";import{n as it,t as m}from"./FieldElementInclude-B-epH1KH-DDe2n_yu.js";import{n as h,t as at}from"./D1Skeleton-F1XB6x8C.js";import{a as ot,o as st}from"./D1Field-B9ghvgfh.js";import{n as ct,t as g}from"./Field-B-Qb7KEv.js";import{n as _,t as v}from"./D1TextareaAutosize-DUtx-JVg.js";var y,b,x;function S(){return(S=e((()=>{l(),s(),nt(),it(),ot(),y=class extends te{constructorItems={attributes:{item:de,parameters:()=>[this.props]},change:{item:tt,parameters:()=>[this.props]},code:{item:ue,parameters:()=>[this.props]},elementItem:{item:m,parameters:()=>[this.props,this.element]},event:{item:le,parameters:()=>[this.props,()=>this.i(`change`),()=>this.i(`value`),()=>this.i(`validation`),this.emits,()=>this.callInstance(`form`,e=>e)]},field:{item:st,parameters:()=>[this.props,this.naming,this.components,()=>({maxlength:this.props.maxlength}),void 0,()=>this.i(`value`),()=>this.i(`event`)]},form:{item:p,canCreate:()=>p.is(this.props),parameters:()=>[this.props,()=>this.i(`value`),()=>this.i(`validation`)]},validation:{item:rt,parameters:()=>[this.props,()=>this.i(`attributes`),()=>this.i(`value`),()=>this.i(`change`),()=>this.i(`code`),void 0,this.isMounted]},value:{item:et,parameters:()=>[this.props,()=>this.i(`elementItem`),void 0,!1,!1,!0]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.i(`event`),this.i(`validation`),this.callInstance(`form`,e=>e)}get binds(){let e=this.i(`event`);return n(this.props.textareaAttrs??{},r({autosize:this.props.autosize}),{value:this.i(`value`).item.value,onFocus:e.onFocus,onBlur:e.onBlur,onInput:e.onInput,onChange:e.onChange})}get bindsInput(){return n(this.i(`attributes`).listForTextarea,this.props.textareaAttrs?.inputAttrs??{},r({cols:this.props.cols,rows:this.props.rows,wrap:this.props.wrap,fieldSizing:this.props.fieldSizing}))}},b={cancel:`none`,autosize:!0},x=class extends u{item;constructor(e,t,n,r=y){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderInput=e=>{let t=n(e.binds,this.item.bindsInput);if(this.components?.is(`textareaAutosize`))return this.components.render(`textareaAutosize`,n(this.item.binds,{ref:this.element,inputAttrs:t}));let r=this.item.i(`event`),i={...this.props.textareaAttrs??{}};return delete i.inputAttrs,delete i.autosize,[o(`textarea`,n(i,t,{ref:this.element,value:this.item.i(`value`).item.value,onFocus:r.onFocus,onBlur:r.onBlur,onInput:r.onInput,onChange:r.onChange}))]};initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose()}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){return this.item.i(`field`).render({...this.slots,default:this.renderInput},n(this.getAttrs(),{class:this.classes?.value.main,style:this.styles?.value,validationMessage:this.item.i(`validation`).message}))}}})))()}var C;function w(){return(w=e((()=>{_(),C=v})))()}var T;function E(){return(E=e((()=>{S(),T={...b}})))()}var D;function O(){return(O=e((()=>{l(),S(),w(),ct(),E(),D=d({name:`D1Textarea`,inheritAttrs:!1,__name:`D1Textarea`,props:a({textareaAttrs:{},autosize:{type:Boolean},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},prefix:{},prefixId:{},suffix:{},suffixId:{},caption:{},captionDecorative:{type:Boolean},label:{},labelId:{},counterShow:{type:Boolean},counterId:{},fieldCounterAttrs:{},required:{type:Boolean},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},disabled:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},loading:{type:[Boolean,Object]},readonly:{type:Boolean},href:{},detail:{},index:{},isSkeleton:{type:Boolean},textCancel:{type:[String,Function]},id:{},focus:{type:Boolean},align:{},cancel:{},fieldAttrs:{},modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},placeholder:{},value:{},name:{},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},match:{},inputAttrs:{},minlength:{},maxlength:{},autocomplete:{},autocapitalize:{},inputMode:{},enterKeyHint:{},spellcheck:{type:[Boolean,String]},autocorrect:{},rows:{},cols:{},wrap:{},fieldSizing:{}},T),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=c(()=>({main:{"d1-textarea":!0}})),o=c(()=>({})),s=new x(`d1.textarea`,i,{emits:r,classes:a,styles:o,components:{textareaAutosize:C,field:g}}),l=s.render();return t(s.expose()),l}})})))()}var k;function A(){return(A=e((()=>{O(),k=D})))()}var j,M,N,P;function F(){return(F=e((()=>{ce(),E(),j=[{name:`align`,type:`string`,option:[`center`,`right`,`left`]},{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`autosize`,type:`boolean`},{name:`cancel`,type:`string`,option:[`auto`,`always`,`none`]},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`cols`,type:`NumberOrString`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`fieldAttrs`,type:`ConstrBind<FieldProps>`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`fieldSizing`,type:`string`,option:[`content`,`fixed`]},{name:`focus`,type:`boolean`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`id`,type:`string | number`},{name:`index`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`match`,type:`FieldMatch`},{name:`maxlength`,type:`NumberOrString`},{name:`minlength`,type:`NumberOrString`},{name:`modelValue`,type:`string`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`((value: string) => void)`},{name:`onUpdate:value`,type:`((value: string) => void)`},{name:`placeholder`,type:`string`},{name:`prefix`,type:`string | number`},{name:`prefixId`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`rows`,type:`NumberOrString`},{name:`selected`,type:`boolean`},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`suffix`,type:`string | number`},{name:`suffixId`,type:`string`},{name:`tabindex`,type:`number`},{name:`textareaAttrs`,type:`ConstrBind<TextareaAutosizeProps>`},{name:`textCancel`,type:`TextValue`},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`string`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`},{name:`wrap`,type:`string`,option:[`soft`,`hard`,`off`]}],M=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for displaying content before the input area / Слот для отображения контента перед областью ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]},{name:`prefix`,description:`Prefix slot/ Слот префикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`suffix`,description:`Suffix slot/ Слот суффикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for displaying content after the input area / Слот для отображения контента после области ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]}],N=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`any`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`any`}]}],P={component:`Textarea`,props:j,slots:M,events:N,defaults:T,wikiDesign:ae}})))()}var I;function L(){return(L=e((()=>{ie(),oe(),F(),I=new re(P.component,P.props,P.defaults,P.wikiDesign,se,f)})))()}var lt=t({Textarea:()=>U,TextareaAutosize:()=>W,TextareaExpose:()=>J,TextareaSkeleton:()=>q,TextareaSlots:()=>K,TextareaTestEvents:()=>Z,TextareaTestStatesAndCancel:()=>Y,TextareaTestValidationCounterAndAttrs:()=>X,TextareaVModel:()=>G,__namedExportsOrder:()=>Q,default:()=>H}),R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ee(),A(),L(),h(),l(),ne(),{expect:R,within:z,userEvent:B,waitFor:V}=__STORYBOOK_MODULE_TEST__,H={title:`Ui/Textarea`,component:k,parameters:{design:`d1`,docs:{description:{component:I.getDescription()}}},argTypes:I.getWiki(),args:I.getValues()},U={render:e=>({components:{D1Textarea:k},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-group">
        <D1Textarea
          class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
          v-bind="args"
        />
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-textarea`),n=e.querySelector(`textarea`);await R(t).toBeInTheDocument(),await R(n).toBeInTheDocument()}},W={name:`Автоматическое изменение размера и фиксированные строки`,render:()=>({components:{D1Textarea:k},setup(){return{initialLines:`First line
Second line`}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            label="Auto-growing comment"
            placeholder="Start typing..."
            :autosize="true"
            :value="initialLines"
          />
          <D1Textarea
            label="Fixed size textarea"
            placeholder="Fixed 4 rows"
            :autosize="false"
            :rows="4"
            :cols="32"
            wrap="soft"
            value="Static height content"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`textarea`);await R(n.length).toBe(2),await R(n[1]).toHaveAttribute(`rows`,`4`),await R(n[1]).toHaveAttribute(`cols`,`32`),await R(n[1]).toHaveAttribute(`wrap`,`soft`),await t(`Type into autosize textarea`,async()=>{await B.click(n[0]),await B.type(n[0],` more text`),await R(n[0].value).toContain(`more text`)})}},G={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Textarea:k},setup(){return{commentValue:i(`Initial notes`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="textarea-vmodel-value">Current value: {{ commentValue }}</span>
            <button class="wiki-storybook-button" @click="commentValue = 'Updated description'">Set text</button>
            <button class="wiki-storybook-button wiki-storybook-button-warning" @click="commentValue = ''">Clear</button>
          </div>
          <D1Textarea
            v-model="commentValue"
            label="Description"
            placeholder="Write a detailed description"
            helper-message="Up to 120 characters"
            counter-show
            :maxlength="120"
            cancel="always"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=z(e),r=e.querySelector(`textarea`);await R(r).toBeInTheDocument(),await R(n.getByTestId(`textarea-vmodel-value`)).toHaveTextContent(`Initial notes`),await R(e.textContent).toContain(`Up to 120 characters`),await t(`Update v-model programmatically via button`,async()=>{await B.click(n.getByRole(`button`,{name:`Set text`})),await V(()=>{R(n.getByTestId(`textarea-vmodel-value`)).toHaveTextContent(`Updated description`),R(r?.value).toBe(`Updated description`)})}),await t(`Type directly into textarea and verify v-model sync`,async()=>{await B.click(r),await B.type(r,`!`),await R(n.getByTestId(`textarea-vmodel-value`)).toHaveTextContent(`Updated description!`)}),await t(`Clear value via button`,async()=>{await B.click(n.getByRole(`button`,{name:`Clear`})),await V(()=>{R(r?.value).toBe(``)})})}},K={name:`Слоты`,render:()=>({components:{D1Textarea:k},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            label="Message with slots"
            value="Hello team"
          >
            <template #leading><span>[Lead]</span></template>
            <template #trailing><span>[Trail]</span></template>
            <template #prefix><span>Note:</span></template>
            <template #suffix><span>(draft)</span></template>
            <template #caption><span>Caption</span></template>
          </D1Textarea>
        </div>
      
    `}),play:async({canvasElement:e})=>{await R(e.textContent).toContain(`[Lead]`),await R(e.textContent).toContain(`[Trail]`),await R(e.textContent).toContain(`Note:`),await R(e.textContent).toContain(`(draft)`),await R(e.textContent).toContain(`Caption`)}},q={name:`Состояние скелетона`,render:()=>({components:{D1Textarea:k,D1Skeleton:at},template:`
        
        <D1Skeleton :active="true" style="max-width: 360px">
          <div class="wiki-storybook-flex-column">
            <D1Textarea
              is-skeleton
              label="Loading biography"
              helper-message="Fetching profile details..."
            />
            <D1Textarea
              is-skeleton
              label="Loading summary"
              counter-show
            />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-textarea`);await R(t.length).toBe(2)}},J={name:`Экспонируемые методы`,render:()=>({components:{D1Textarea:k},setup(){let e=i(null),t=i(``),n=i(`none`);return{textareaReference:e,noteValue:t,exposeStatus:n,runCheckValidity:()=>{let t=e.value?.checkValidity(),r=e.value?.getValidationMessage()??``;n.value=`valid:`+String(t)+`|hasMessage:`+String(r.length>0)},runSetValue:()=>{e.value?.setValue(`Programmatic value`);let t=e.value?.getValue(),r=e.value?.checkValidity(),i=e.value?.isChanged();n.value=String(t)+`|`+String(r)+`|`+String(i)},runClear:()=>{e.value?.clear(),n.value=`cleared:`+String(e.value?.getValue()??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            ref="textareaReference"
            v-model="noteValue"
            label="Required note"
            required
          />
          <div class="wiki-storybook-flex">
            <button data-testid="textarea-expose-check" class="wiki-storybook-button" @click="runCheckValidity">checkValidity</button>
            <button data-testid="textarea-expose-set" class="wiki-storybook-button" @click="runSetValue">setValue</button>
            <button data-testid="textarea-expose-clear" class="wiki-storybook-button" @click="runClear">clear</button>
            <span data-testid="textarea-expose-out">{{ exposeStatus }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=z(e);await t(`Check validity when empty untouched required textarea fails validation`,async()=>{await B.click(n.getByTestId(`textarea-expose-check`)),await V(()=>{R(n.getByTestId(`textarea-expose-out`)).toHaveTextContent(`valid:false|hasMessage:false`)})}),await t(`Set value programmatically and verify getValue and checkValidity`,async()=>{await B.click(n.getByTestId(`textarea-expose-set`)),await V(()=>{R(n.getByTestId(`textarea-expose-out`)).toHaveTextContent(`Programmatic value|true|false`)})}),await t(`Type, clear value programmatically, and verify validation message after user change`,async()=>{let t=e.querySelector(`textarea`);await B.click(t),await B.type(t,`!`),await B.click(n.getByTestId(`textarea-expose-clear`)),await V(()=>{R(n.getByTestId(`textarea-expose-out`)).toHaveTextContent(`cleared:`)}),await B.click(n.getByTestId(`textarea-expose-check`)),await V(()=>{R(n.getByTestId(`textarea-expose-out`)).toHaveTextContent(`valid:false|hasMessage:true`)})})}},Y={name:`Тест: Отключённое, только чтение, загрузка, кнопка очистки и комбинации`,render:()=>({components:{D1Textarea:k},setup(){return{clearableValue:i(`Clearable note`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            label="Disabled textarea"
            value="Cannot edit"
            disabled
          />
          <D1Textarea
            label="Readonly textarea"
            value="Read only value"
            readonly
          />
          <D1Textarea
            label="Disabled and readonly"
            value="Locked both"
            disabled
            readonly
          />
          <D1Textarea
            label="Loading textarea"
            value="Loading..."
            loading
          />
          <D1Textarea
            v-model="clearableValue"
            label="Cancel always with icons"
            cancel="always"
            align="center"
            icon="edit"
            icon-trailing="check"
          />
          <D1Textarea
            label="Cancel none (default)"
            value="No clear button"
            cancel="none"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`textarea`);await R(n.length).toBe(6),await R(n[0]).toBeDisabled(),await R(n[0].value).toBe(`Cannot edit`),await R(n[1]).toHaveAttribute(`readonly`),await R(n[1].value).toBe(`Read only value`),await t(`Readonly textarea ignores typing`,async()=>{await B.click(n[1]),await B.type(n[1],`added`),await R(n[1].value).toBe(`Read only value`)}),await R(n[2]).toBeDisabled(),await R(n[2]).toHaveAttribute(`readonly`);let r=e.querySelectorAll(`.d1-textarea`);await V(()=>{R(r[3].querySelector(`[role="status"]`)).toBeInTheDocument()}),await R(n[4].value).toBe(`Clearable note`);let i=r[4].querySelector(`[data-event-type="cancel"]`);await R(i).toBeInTheDocument(),await t(`Click cancel button to clear textarea value`,async()=>{await B.click(i),await V(()=>{R(n[4].value).toBe(``)})}),await R(r[5].querySelector(`[data-event-type="cancel"]`)).toBeNull()}},X={name:`Тест: Валидация, предупреждения, счётчик, maxlength и кастомные атрибуты`,render:()=>({components:{D1Textarea:k},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            label="Helper and counter"
            value="Hello"
            helper-message="Helpful guidance"
            counter-show
            :maxlength="50"
          />
          <D1Textarea
            label="Forced validation error"
            value="Invalid entry"
            validation-message="Server rejected this message"
            force-show-message
          />
          <D1Textarea
            label="Warning message"
            value="Check spelling"
            warning
            warning-message="Potential typo detected"
          />
          <D1Textarea
            label="Custom attributes"
            value="Wrapped text"
            :autosize="false"
            :rows="3"
            :cols="28"
            wrap="hard"
            :minlength="4"
            :field-attrs="{ 'data-test-field': 'true' }"
            :input-attrs="{ 'data-test-input': 'true' }"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{await V(()=>{R(e.textContent).toContain(`Helpful guidance`),R(e.textContent).toContain(`5`),R(e.textContent).toContain(`50`),R(e.textContent).toContain(`Server rejected this message`),R(e.textContent).toContain(`Potential typo detected`)}),await R(e.querySelector(`[data-test-field="true"]`)).toBeInTheDocument();let t=e.querySelector(`[data-test-input="true"]`);await R(t).toBeInTheDocument(),await R(t).toHaveAttribute(`rows`,`3`),await R(t).toHaveAttribute(`cols`,`28`),await R(t).toHaveAttribute(`wrap`,`hard`),await R(t).toHaveAttribute(`minlength`,`4`)}},Z={name:`Тест: Управляемое значение и события input, change, focus, blur`,render:()=>({components:{D1Textarea:k},setup(){let e=i(`Start`),t=i(`none`),n=i(`none`),r=i(`none`),a=i(`none`),o=i(`none`);return{controlledText:e,focusOutput:t,inputOutput:n,inputLiteOutput:r,changeOutput:a,changeLiteOutput:o,onFocus:e=>{t.value=`focused`},onBlur:e=>{t.value=`blurred`},onInput:(t,r)=>{e.value=r.value,n.value=`input:`+String(r.value)},onInputLite:e=>{r.value=`inputLite:`+String(e.value)},onChange:(e,t)=>{a.value=`change:`+String(t.value)},onChangeLite:e=>{o.value=`changeLite:`+String(e.value)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            :value="controlledText"
            label="Event tracking textarea"
            placeholder="Type here"
            @focus="onFocus"
            @blur="onBlur"
            @input="onInput"
            @input-lite="onInputLite"
            @change="onChange"
            @change-lite="onChangeLite"
          />
          <button class="wiki-storybook-button" type="button">Blur target</button>
          <div class="wiki-storybook-flex">
            <span data-testid="textarea-focus-out">{{ focusOutput }}</span>
            <span data-testid="textarea-input-out">{{ inputOutput }}</span>
            <span data-testid="textarea-input-lite-out">{{ inputLiteOutput }}</span>
            <span data-testid="textarea-change-out">{{ changeOutput }}</span>
            <span data-testid="textarea-change-lite-out">{{ changeLiteOutput }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=z(e),r=e.querySelector(`textarea`);await R(r).toBeInTheDocument(),await t(`Focus textarea and type new text`,async()=>{await B.click(r),await R(n.getByTestId(`textarea-focus-out`)).toHaveTextContent(`focused`),await B.type(r,`ed`),await V(()=>{R(n.getByTestId(`textarea-input-out`)).toHaveTextContent(`input:Started`),R(n.getByTestId(`textarea-input-lite-out`)).toHaveTextContent(`inputLite:Started`)})}),await t(`Blur textarea to trigger blur and change events`,async()=>{await B.click(n.getByRole(`button`,{name:`Blur target`})),await V(()=>{R(n.getByTestId(`textarea-focus-out`)).toHaveTextContent(`blurred`),R(n.getByTestId(`textarea-change-out`)).toHaveTextContent(`change:Started`),R(n.getByTestId(`textarea-change-lite-out`)).toHaveTextContent(`changeLite:Started`)})})}},Q=[`Textarea`,`TextareaAutosize`,`TextareaVModel`,`TextareaSlots`,`TextareaSkeleton`,`TextareaExpose`,`TextareaTestStatesAndCancel`,`TextareaTestValidationCounterAndAttrs`,`TextareaTestEvents`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Textarea },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-group">
        <D1Textarea
          class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
          v-bind="args"
        />
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-textarea')
    const textareaElement = canvasElement.querySelector<HTMLTextAreaElement>('textarea')
    await expect(component).toBeInTheDocument()
    await expect(textareaElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Автоматическое изменение размера и фиксированные строки',
  render: () => ({
    components: { D1Textarea },
    setup() {
      const initialLines = 'First line\\nSecond line'
      return {
        initialLines
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            label="Auto-growing comment"
            placeholder="Start typing..."
            :autosize="true"
            :value="initialLines"
          />
          <D1Textarea
            label="Fixed size textarea"
            placeholder="Fixed 4 rows"
            :autosize="false"
            :rows="4"
            :cols="32"
            wrap="soft"
            value="Static height content"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const textareas = canvasElement.querySelectorAll<HTMLTextAreaElement>('textarea')
    await expect(textareas.length).toBe(2)

    await expect(textareas[1]).toHaveAttribute('rows', '4')
    await expect(textareas[1]).toHaveAttribute('cols', '32')
    await expect(textareas[1]).toHaveAttribute('wrap', 'soft')

    await step('Type into autosize textarea', async () => {
      await userEvent.click(textareas[0])
      await userEvent.type(textareas[0], ' more text')
      await expect(textareas[0].value).toContain('more text')
    })
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Textarea },
    setup() {
      const commentValue = ref('Initial notes')
      return {
        commentValue
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="textarea-vmodel-value">Current value: {{ commentValue }}</span>
            <button class="wiki-storybook-button" @click="commentValue = 'Updated description'">Set text</button>
            <button class="wiki-storybook-button wiki-storybook-button-warning" @click="commentValue = ''">Clear</button>
          </div>
          <D1Textarea
            v-model="commentValue"
            label="Description"
            placeholder="Write a detailed description"
            helper-message="Up to 120 characters"
            counter-show
            :maxlength="120"
            cancel="always"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const textareaElement = canvasElement.querySelector<HTMLTextAreaElement>('textarea')
    await expect(textareaElement).toBeInTheDocument()
    await expect(canvas.getByTestId('textarea-vmodel-value')).toHaveTextContent('Initial notes')
    await expect(canvasElement.textContent).toContain('Up to 120 characters')

    await step('Update v-model programmatically via button', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set text' }))
      await waitFor(() => {
        expect(canvas.getByTestId('textarea-vmodel-value')).toHaveTextContent('Updated description')
        expect(textareaElement?.value).toBe('Updated description')
      })
    })

    await step('Type directly into textarea and verify v-model sync', async () => {
      await userEvent.click(textareaElement!)
      await userEvent.type(textareaElement!, '!')
      await expect(canvas.getByTestId('textarea-vmodel-value')).toHaveTextContent('Updated description!')
    })

    await step('Clear value via button', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
      await waitFor(() => {
        expect(textareaElement?.value).toBe('')
      })
    })
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1Textarea },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            label="Message with slots"
            value="Hello team"
          >
            <template #leading><span>[Lead]</span></template>
            <template #trailing><span>[Trail]</span></template>
            <template #prefix><span>Note:</span></template>
            <template #suffix><span>(draft)</span></template>
            <template #caption><span>Caption</span></template>
          </D1Textarea>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.textContent).toContain('[Lead]')
    await expect(canvasElement.textContent).toContain('[Trail]')
    await expect(canvasElement.textContent).toContain('Note:')
    await expect(canvasElement.textContent).toContain('(draft)')
    await expect(canvasElement.textContent).toContain('Caption')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Состояние скелетона',
  render: () => ({
    components: { D1Textarea, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true" style="max-width: 360px">
          <div class="wiki-storybook-flex-column">
            <D1Textarea
              is-skeleton
              label="Loading biography"
              helper-message="Fetching profile details..."
            />
            <D1Textarea
              is-skeleton
              label="Loading summary"
              counter-show
            />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const components = canvasElement.querySelectorAll('.d1-textarea')
    await expect(components.length).toBe(2)
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Экспонируемые методы',
  render: () => ({
    components: { D1Textarea },
    setup() {
      const textareaReference = ref<TextareaExposeType | null>(null)
      const noteValue = ref('')
      const exposeStatus = ref('none')

      const runCheckValidity = () => {
        const isValid = textareaReference.value?.checkValidity()
        const message = textareaReference.value?.getValidationMessage() ?? ''
        exposeStatus.value = 'valid:' + String(isValid) + '|hasMessage:' + String(message.length > 0)
      }

      const runSetValue = () => {
        textareaReference.value?.setValue('Programmatic value')
        const currentValue = textareaReference.value?.getValue()
        const isValid = textareaReference.value?.checkValidity()
        const changed = textareaReference.value?.isChanged()
        exposeStatus.value = String(currentValue) + '|' + String(isValid) + '|' + String(changed)
      }

      const runClear = () => {
        textareaReference.value?.clear()
        exposeStatus.value = 'cleared:' + String(textareaReference.value?.getValue() ?? '')
      }

      return {
        textareaReference,
        noteValue,
        exposeStatus,
        runCheckValidity,
        runSetValue,
        runClear
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            ref="textareaReference"
            v-model="noteValue"
            label="Required note"
            required
          />
          <div class="wiki-storybook-flex">
            <button data-testid="textarea-expose-check" class="wiki-storybook-button" @click="runCheckValidity">checkValidity</button>
            <button data-testid="textarea-expose-set" class="wiki-storybook-button" @click="runSetValue">setValue</button>
            <button data-testid="textarea-expose-clear" class="wiki-storybook-button" @click="runClear">clear</button>
            <span data-testid="textarea-expose-out">{{ exposeStatus }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Check validity when empty untouched required textarea fails validation', async () => {
      await userEvent.click(canvas.getByTestId('textarea-expose-check'))
      await waitFor(() => {
        expect(canvas.getByTestId('textarea-expose-out')).toHaveTextContent('valid:false|hasMessage:false')
      })
    })

    await step('Set value programmatically and verify getValue and checkValidity', async () => {
      await userEvent.click(canvas.getByTestId('textarea-expose-set'))
      await waitFor(() => {
        expect(canvas.getByTestId('textarea-expose-out')).toHaveTextContent('Programmatic value|true|false')
      })
    })

    await step('Type, clear value programmatically, and verify validation message after user change', async () => {
      const textareaElement = canvasElement.querySelector<HTMLTextAreaElement>('textarea')
      await userEvent.click(textareaElement!)
      await userEvent.type(textareaElement!, '!')
      await userEvent.click(canvas.getByTestId('textarea-expose-clear'))
      await waitFor(() => {
        expect(canvas.getByTestId('textarea-expose-out')).toHaveTextContent('cleared:')
      })
      await userEvent.click(canvas.getByTestId('textarea-expose-check'))
      await waitFor(() => {
        expect(canvas.getByTestId('textarea-expose-out')).toHaveTextContent('valid:false|hasMessage:true')
      })
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое, только чтение, загрузка, кнопка очистки и комбинации',
  render: () => ({
    components: { D1Textarea },
    setup() {
      const clearableValue = ref('Clearable note')
      return {
        clearableValue
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            label="Disabled textarea"
            value="Cannot edit"
            disabled
          />
          <D1Textarea
            label="Readonly textarea"
            value="Read only value"
            readonly
          />
          <D1Textarea
            label="Disabled and readonly"
            value="Locked both"
            disabled
            readonly
          />
          <D1Textarea
            label="Loading textarea"
            value="Loading..."
            loading
          />
          <D1Textarea
            v-model="clearableValue"
            label="Cancel always with icons"
            cancel="always"
            align="center"
            icon="edit"
            icon-trailing="check"
          />
          <D1Textarea
            label="Cancel none (default)"
            value="No clear button"
            cancel="none"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const textareas = canvasElement.querySelectorAll<HTMLTextAreaElement>('textarea')
    await expect(textareas.length).toBe(6)

    // 0. disabled
    await expect(textareas[0]).toBeDisabled()
    await expect(textareas[0].value).toBe('Cannot edit')

    // 1. readonly
    await expect(textareas[1]).toHaveAttribute('readonly')
    await expect(textareas[1].value).toBe('Read only value')

    await step('Readonly textarea ignores typing', async () => {
      await userEvent.click(textareas[1])
      await userEvent.type(textareas[1], 'added')
      await expect(textareas[1].value).toBe('Read only value')
    })

    // 2. disabled + readonly combined
    await expect(textareas[2]).toBeDisabled()
    await expect(textareas[2]).toHaveAttribute('readonly')

    // 3. loading state renders indeterminate progress status indicator
    const components = canvasElement.querySelectorAll<HTMLElement>('.d1-textarea')
    await waitFor(() => {
      expect(components[3].querySelector('[role="status"]')).toBeInTheDocument()
    })

    // 4. cancel="always" clears textarea value on click
    await expect(textareas[4].value).toBe('Clearable note')
    const cancelButton = components[4].querySelector<HTMLElement>('[data-event-type="cancel"]')
    await expect(cancelButton).toBeInTheDocument()

    await step('Click cancel button to clear textarea value', async () => {
      await userEvent.click(cancelButton!)
      await waitFor(() => {
        expect(textareas[4].value).toBe('')
      })
    })

    // 5. cancel="none" has no cancel button
    await expect(components[5].querySelector('[data-event-type="cancel"]')).toBeNull()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Валидация, предупреждения, счётчик, maxlength и кастомные атрибуты',
  render: () => ({
    components: { D1Textarea },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            label="Helper and counter"
            value="Hello"
            helper-message="Helpful guidance"
            counter-show
            :maxlength="50"
          />
          <D1Textarea
            label="Forced validation error"
            value="Invalid entry"
            validation-message="Server rejected this message"
            force-show-message
          />
          <D1Textarea
            label="Warning message"
            value="Check spelling"
            warning
            warning-message="Potential typo detected"
          />
          <D1Textarea
            label="Custom attributes"
            value="Wrapped text"
            :autosize="false"
            :rows="3"
            :cols="28"
            wrap="hard"
            :minlength="4"
            :field-attrs="{ 'data-test-field': 'true' }"
            :input-attrs="{ 'data-test-input': 'true' }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      expect(canvasElement.textContent).toContain('Helpful guidance')
      expect(canvasElement.textContent).toContain('5')
      expect(canvasElement.textContent).toContain('50')
      expect(canvasElement.textContent).toContain('Server rejected this message')
      expect(canvasElement.textContent).toContain('Potential typo detected')
    })

    await expect(canvasElement.querySelector('[data-test-field="true"]')).toBeInTheDocument()
    const customTextarea = canvasElement.querySelector<HTMLTextAreaElement>('[data-test-input="true"]')
    await expect(customTextarea).toBeInTheDocument()
    await expect(customTextarea).toHaveAttribute('rows', '3')
    await expect(customTextarea).toHaveAttribute('cols', '28')
    await expect(customTextarea).toHaveAttribute('wrap', 'hard')
    await expect(customTextarea).toHaveAttribute('minlength', '4')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Управляемое значение и события input, change, focus, blur',
  render: () => ({
    components: { D1Textarea },
    setup() {
      const controlledText = ref('Start')
      const focusOutput = ref('none')
      const inputOutput = ref('none')
      const inputLiteOutput = ref('none')
      const changeOutput = ref('none')
      const changeLiteOutput = ref('none')

      const onFocus = (_event: FocusEvent) => {
        focusOutput.value = 'focused'
      }

      const onBlur = (_event: FocusEvent) => {
        focusOutput.value = 'blurred'
      }

      const onInput = (_event: InputEvent | Event, data: FieldValidationItem<string>) => {
        controlledText.value = data.value
        inputOutput.value = 'input:' + String(data.value)
      }

      const onInputLite = (data: FieldValidationItem<string>) => {
        inputLiteOutput.value = 'inputLite:' + String(data.value)
      }

      const onChange = (_event: InputEvent | Event, data: FieldValidationItem<string>) => {
        changeOutput.value = 'change:' + String(data.value)
      }

      const onChangeLite = (data: FieldValidationItem<string>) => {
        changeLiteOutput.value = 'changeLite:' + String(data.value)
      }

      return {
        controlledText,
        focusOutput,
        inputOutput,
        inputLiteOutput,
        changeOutput,
        changeLiteOutput,
        onFocus,
        onBlur,
        onInput,
        onInputLite,
        onChange,
        onChangeLite
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Textarea
            :value="controlledText"
            label="Event tracking textarea"
            placeholder="Type here"
            @focus="onFocus"
            @blur="onBlur"
            @input="onInput"
            @input-lite="onInputLite"
            @change="onChange"
            @change-lite="onChangeLite"
          />
          <button class="wiki-storybook-button" type="button">Blur target</button>
          <div class="wiki-storybook-flex">
            <span data-testid="textarea-focus-out">{{ focusOutput }}</span>
            <span data-testid="textarea-input-out">{{ inputOutput }}</span>
            <span data-testid="textarea-input-lite-out">{{ inputLiteOutput }}</span>
            <span data-testid="textarea-change-out">{{ changeOutput }}</span>
            <span data-testid="textarea-change-lite-out">{{ changeLiteOutput }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const textareaElement = canvasElement.querySelector<HTMLTextAreaElement>('textarea')
    await expect(textareaElement).toBeInTheDocument()

    await step('Focus textarea and type new text', async () => {
      await userEvent.click(textareaElement!)
      await expect(canvas.getByTestId('textarea-focus-out')).toHaveTextContent('focused')

      await userEvent.type(textareaElement!, 'ed')
      await waitFor(() => {
        expect(canvas.getByTestId('textarea-input-out')).toHaveTextContent('input:Started')
        expect(canvas.getByTestId('textarea-input-lite-out')).toHaveTextContent('inputLite:Started')
      })
    })

    await step('Blur textarea to trigger blur and change events', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Blur target' }))
      await waitFor(() => {
        expect(canvas.getByTestId('textarea-focus-out')).toHaveTextContent('blurred')
        expect(canvas.getByTestId('textarea-change-out')).toHaveTextContent('change:Started')
        expect(canvas.getByTestId('textarea-change-lite-out')).toHaveTextContent('changeLite:Started')
      })
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{q as a,$ as c,J as i,I as l,U as n,K as o,W as r,G as s,lt as t,L as u};