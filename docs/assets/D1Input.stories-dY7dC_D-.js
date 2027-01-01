import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as _,vi as h,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{n as p,t as m}from"./D1Skeleton-Th4b0LdO.js";import{i,n as g,r,t as v}from"./D1Input-DoXE7drZ.js";var y,b,x,S;function C(){return(C=e((()=>{c(),i(),y=[{name:`align`,type:`string`,option:[`center`,`right`,`left`]},{name:`arrow`,type:`string`,option:[`auto`,`none`,`carousel`,`stepper`]},{name:`arrowAlign`,type:`string`,option:[`center`,`right`,`left`]},{name:`arrowStep`,type:`NumberOrString`},{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`cancel`,type:`string`,option:[`auto`,`always`,`none`]},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`currency`,type:`string`},{name:`currencyHide`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`fieldAttrs`,type:`ConstrBind<FieldProps>`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`focus`,type:`boolean`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`fraction`,type:`MaskFractionItem`},{name:`fullOnly`,type:`boolean`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`iconVisibility`,type:`string`},{name:`iconVisibilityOff`,type:`string`},{name:`id`,type:`string | number`},{name:`index`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`language`,type:`string`},{name:`list`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`mask`,type:`string | ConstrBind<MaskProps>`},{name:`maskAttrs`,type:`ConstrBind<MaskProps>`},{name:`maskNone`,type:`boolean`},{name:`maskVisible`,type:`boolean`},{name:`match`,type:`FieldMatch`},{name:`max`,type:`NumberOrString`},{name:`maxlength`,type:`NumberOrString`},{name:`min`,type:`NumberOrString`},{name:`minlength`,type:`NumberOrString`},{name:`modelValue`,type:`NumberOrString`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<NumberOrString>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<NumberOrString>`},{name:`pattern`,type:`string`},{name:`placeholder`,type:`string`},{name:`prefix`,type:`string | number`},{name:`prefixId`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`spaceValue`,type:`string`},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`step`,type:`NumberOrString`},{name:`suffix`,type:`string | number`},{name:`suffixId`,type:`string`},{name:`tabindex`,type:`number`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textCancel`,type:`TextValue`},{name:`textEntriesMatch`,type:`TextValue`},{name:`textHide`,type:`TextValue`},{name:`textShow`,type:`TextValue`},{name:`type`,type:`string`,option:[`number`,`currency`,`text`,`search`,`number-format`,`email`,`password`,`datetime`,`date`,`year-month`,`time`,`hour-minute`,`tel`,`url`,`checkbox`,`radio`]},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`NumberOrString`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],b=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for displaying content before the input area / Слот для отображения контента перед областью ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]},{name:`prefix`,description:`Prefix slot/ Слот префикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`suffix`,description:`Suffix slot/ Слот суффикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for displaying content after the input area / Слот для отображения контента после области ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]}],x=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<NumberOrString>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<NumberOrString>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<NumberOrString>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<NumberOrString>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`NumberOrString`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`NumberOrString`}]}],S={component:`Input`,props:y,slots:b,events:x,defaults:r,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,u)})))()}var E=t({Input:()=>A,InputCurrency:()=>N,InputDate:()=>P,InputExpose:()=>z,InputMask:()=>F,InputNumber:()=>M,InputSkeleton:()=>L,InputSlots:()=>R,InputTestArrowsAndAlign:()=>H,InputTestPasswordAndZero:()=>B,InputTestSlotsEventsAndExpose:()=>U,InputTestValidationAndMatch:()=>V,InputTypes:()=>j,InputVModel:()=>I,__namedExportsOrder:()=>W,default:()=>k}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{h(),g(),T(),p(),_(),a(),{expect:D,userEvent:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/Input`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},A={render:e=>({components:{D1Input:v},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-group">
        <D1Input
          class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
          v-bind="args"
        />
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-input`),n=e.querySelector(`input`);await D(t).toBeInTheDocument(),await D(n).toBeInTheDocument()}},j={name:`Типы ввода`,render:()=>({components:{D1Input:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Input type="text" label="Text" placeholder="Enter text" />
          <D1Input type="email" label="Email" placeholder="email@example.com" />
          <D1Input type="password" label="Password" placeholder="Enter password" />
          <D1Input type="number" label="Number" placeholder="0" />
          <D1Input type="text" label="Phone" mask="+1 (***) ***-****" placeholder="+1 (555) 000-0000" />
          <D1Input type="date" label="Date" />
          <D1Input type="search" label="Search" placeholder="Search..." />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`input`);await D(n.length).toBe(7),await t(`Type into text input`,async()=>{await O.click(n[0]),await O.type(n[0],`Hello`)}),await D(n[0].value).toBe(`Hello`)}},M={name:`Форматирование чисел`,render:()=>({components:{D1Input:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Input type="number" value="1234567" label="Number" />
          <D1Input type="number-format" value="1234567" language="en-US" label="Formatted" />
          <D1Input type="number" value="50" :min="0" :max="100" label="From 0 to 100" />
          <D1Input type="number" value="10" arrow="stepper" :step="5" :arrow-step="10" label="Step 5/10" />
          <D1Input type="number-format" value="1234567.89" align="center" :fraction="2" label="Centered" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`input`);await D(t.length).toBe(5),await D(t[1].value).toMatch(/1[\s,\u00a0]234[\s,\u00a0]567/),await D(t[4].value).toMatch(/1[\s,\u00a0]234[\s,\u00a0]567[.,]89/)}},N={name:`Валюта и форматирование чисел`,render:()=>({components:{D1Input:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            type="currency"
            label="Price (USD)"
            currency="USD"
            language="en-US"
          />
          <D1Input
            type="currency"
            label="Price (USD)"
            currency="USD"
            language="en-US"
            value="1234.56"
          />
          <D1Input
            type="currency"
            label="Price (currency-hide)"
            currency="EUR"
            currency-hide
            language="en-US"
            value="1234.56"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`input`);await D(t.length).toBe(3),await D(t[1].value).toMatch(/1[\s,\u00a0]234[.,]56/),await D(t[2].value).toMatch(/1[\s,\u00a0]234[.,]56/),await D(t[2].value).not.toContain(`€`)}},P={name:`Дата и время`,render:()=>({components:{D1Input:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Input type="date" label="Date" language="ru-RU" />
          <D1Input type="datetime" label="Date and Time" language="en-US" />
          <D1Input type="year-month" label="Period" language="ru-RU" />
          <D1Input type="time" label="Time" />
          <D1Input type="hour-minute" label="Hours:Minutes" />
          <D1Input type="date" label="Limited Date" language="ru-RU" min="2024-01-01" max="2024-12-31" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`input`);await D(t.length).toBe(6)}},F={name:`Маскированный ввод`,render:()=>({components:{D1Input:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Input type="tel" mask="+1 (***) ***-****" placeholder="+1 (555) 000-0000" label="Phone" />
          <D1Input type="text" mask="**** **** **** ****" placeholder="0000 0000 0000 0000" label="Card" />
          <D1Input type="tel" mask="+1 (***) ***-****" :mask-visible="false" label="No placeholder" />
          <D1Input type="text" mask="****-****" :mask-none="true" value="raw-123" label="Mask disabled" />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`input`);await D(n.length).toBe(4),await D(n[3].value).toBe(`raw-123`),await t(`Type into phone mask`,async()=>{await O.click(n[0]),await O.type(n[0],`5551234567`),await new Promise(e=>setTimeout(e,50))}),await D(n[0].value).toContain(`+1 (555) 123-4567`)}},I={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Input:v},setup(){return{inputValue:n(`Initial value`),maskValue:n(``),numberValue:n(42)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="text-value">Current value: {{ inputValue }}</span>
            <button class="wiki-storybook-button" @click="inputValue = 'Changed value'">Set text</button>
            <button class="wiki-storybook-button wiki-storybook-button-warning" @click="inputValue = ''">Clear</button>
          </div>
          <D1Input
            v-model="inputValue"
            type="text"
            label="Text input"
            placeholder="Enter text"
          />

          <div class="wiki-storybook-flex">
            <span data-testid="date-value">Current value: {{ maskValue }}</span>
            <button class="wiki-storybook-button" @click="maskValue = '2022-05-13'">Set date</button>
            <button class="wiki-storybook-button wiki-storybook-button-warning" @click="maskValue = ''">Clear</button>
          </div>
          <D1Input
            v-model="maskValue"
            type="date"
            label="Date input"
          />

          <div class="wiki-storybook-flex">
            <span data-testid="number-value">Current value: {{ numberValue }}</span>
            <button class="wiki-storybook-button" @click="numberValue += 10">+10</button>
            <button class="wiki-storybook-button" @click="numberValue -= 10">-10</button>
          </div>
          <D1Input
            v-model="numberValue"
            type="number"
            label="Number input"
            :step="1"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=Array.from(e.querySelectorAll(`button`)).find(e=>e.textContent===`Set text`),_=Array.from(e.querySelectorAll(`button`)).find(e=>e.textContent===`+10`);await t(`Update reactive v-model via buttons`,async()=>{await O.click(n),await O.click(_),await new Promise(e=>setTimeout(e,50))}),await D(e.querySelector(`[data-testid="text-value"]`)).toHaveTextContent(`Changed value`),await D(e.querySelector(`[data-testid="number-value"]`)).toHaveTextContent(`52`)}},L={name:`Скелетон`,render:()=>({components:{D1Input:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true" style="max-width:320px">
          <div class="wiki-storybook-flex-column">
            <D1Input
              isSkeleton
              label="Loading field"
              helperMessage="This field is loading..."
            />
            <D1Input
              isSkeleton
              label="Another field"
              counterShow
            />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-input`);await D(t.length).toBe(2)}},R={name:`Слоты`,render:()=>({components:{D1Input:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            label="Domain"
            value="example"
          >
            <template #leading><span>[Lead]</span></template>
            <template #trailing><span>[Trail]</span></template>
            <template #prefix><span>https://</span></template>
            <template #suffix><span>.dev</span></template>
            <template #caption><span>Hint</span></template>
          </D1Input>
        </div>
      
    `}),play:async({canvasElement:e})=>{await D(e.textContent).toContain(`[Lead]`),await D(e.textContent).toContain(`[Trail]`),await D(e.textContent).toContain(`https://`),await D(e.textContent).toContain(`.dev`),await D(e.textContent).toContain(`Hint`)}},z={name:`Экспонируемые методы`,render:()=>({components:{D1Input:v},setup(){let e=n(),t=n(`Initial`),_=n(`none`);return{inputRef:e,value:t,exposeStatus:_,runSetValue:()=>{e.value?.setValue(`updated`),_.value=String(e.value?.getValue())+`|`+String(e.value?.checkValidity())+`|`+String(e.value?.isChanged())},runClear:()=>{e.value?.clear(),_.value=`cleared:`+String(e.value?.getValue()??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            ref="inputRef"
            v-model="value"
            label="Expose demo"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="button-expose-set" class="wiki-storybook-button" @click="runSetValue">setValue</button>
            <button data-testid="button-expose-clear" class="wiki-storybook-button" @click="runClear">clear</button>
            <span data-testid="button-expose-out">{{ exposeStatus }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{await t(`Call exposed setValue and clear methods`,async()=>{await O.click(e.querySelector(`[data-testid="button-expose-set"]`)),await new Promise(e=>setTimeout(e,50)),await D(e.querySelector(`[data-testid="button-expose-out"]`)).toHaveTextContent(`updated|true|true`),await O.click(e.querySelector(`[data-testid="button-expose-clear"]`)),await new Promise(e=>setTimeout(e,50))}),await D(e.querySelector(`[data-testid="button-expose-out"]`)).toHaveTextContent(`cleared:`)}},B={name:`Тест: Переключатель пароля и числовой ноль`,render:()=>({components:{D1Input:v},setup(){return{zeroValue:n(0)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            type="password"
            value="Secret123"
            label="Password"
            text-show="Show secret"
            text-hide="Hide secret"
          />
          <D1Input
            type="number"
            v-model="zeroValue"
            label="Zero Value"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`input`);await D(n.length).toBe(2),await D(n[0].type).toBe(`password`),await D(n[1].value).toBe(`0`);let _=e.querySelector(`[aria-label="Show secret"]`);await D(_).toBeInTheDocument(),await t(`Toggle password visibility on and off`,async()=>{await O.click(_),await new Promise(e=>setTimeout(e,50))}),await D(n[0].type).toBe(`text`),await D(e.querySelector(`[aria-label="Hide secret"]`)).toBeInTheDocument()}},V={name:`Тест: Валидация, предупреждение, pattern и совпадение (match)`,render:()=>({components:{D1Input:v},setup(){return{password:n(`Secret123`),confirm:n(`Secret`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            label="Pattern Check"
            pattern="[A-Za-z]+"
            :validation-code="{ patternMismatch: 'Letters only allowed' }"
            value="123"
          />
          <D1Input
            label="Forced Error"
            validation-message="Server validation error"
            force-show-message
            value="bad"
          />
          <D1Input
            label="Warning State"
            warning
            warning-message="Caps Lock may be active"
            value="warn"
          />
          <D1Input
            label="Password Source"
            name="story-password-source"
            type="password"
            v-model="password"
          />
          <D1Input
            label="Confirm Password"
            type="password"
            v-model="confirm"
            match="[name='story-password-source']"
            text-entries-match="Passwords do not match"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{await new Promise(e=>setTimeout(e,80)),await D(e.textContent).toContain(`Letters only allowed`),await D(e.textContent).toContain(`Server validation error`),await D(e.textContent).toContain(`Caps Lock may be active`),await D(e.textContent).toContain(`Passwords do not match`);let n=e.querySelectorAll(`input`);await t(`Type matching password into confirm field`,async()=>{await O.clear(n[4]),await O.type(n[4],`Secret123`),await new Promise(e=>setTimeout(e,80))}),await D(e.textContent).not.toContain(`Passwords do not match`)}},H={name:`Тест: Стрелки, шаг и выравнивание`,render:()=>({components:{D1Input:v},setup(){return{numericValue:n(10)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            type="number"
            v-model="numericValue"
            arrow="stepper"
            :min="0"
            :max="30"
            :step="5"
            :arrow-step="5"
            arrow-align="right"
            align="center"
            label="Stepper Input"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`input`);await D(n?.value).toBe(`10`);let _=e.querySelector(`[data-event-type="next"]`);await D(_).toBeInTheDocument(),await t(`Increment number via stepper arrow`,async()=>{await O.click(_),await new Promise(e=>setTimeout(e,50))}),await D(n?.value).toBe(`15`)}},U={name:`Тест: Слоты, события и экспонируемые методы`,render:()=>({components:{D1Input:v},setup(){let e=n(),t=n(`domain`),_=n(`none`),h=n(`none`),a=n(`none`);return{inputRef:e,domainValue:t,lastEvent:_,focusState:h,exposeStatus:a,onFocus:()=>{h.value=`focused`},onBlur:()=>{h.value=`blurred`},onInputLite:e=>{_.value=`inputLite:`+String(e.value)},runSetValue:()=>{e.value?.setValue(`updated`),a.value=String(e.value?.getValue())+`|`+String(e.value?.checkValidity())+`|`+String(e.value?.isChanged())},runClear:()=>{e.value?.clear(),a.value=`cleared:`+String(e.value?.getValue()??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            ref="inputRef"
            v-model="domainValue"
            label="Domain"
            cancel="always"
            counter-show
            :maxlength="30"
            icon="search"
            :field-attrs="{ 'data-test-field': 'true' }"
            :input-attrs="{ 'data-test-input': 'true' }"
            @focus="onFocus"
            @blur="onBlur"
            @input-lite="onInputLite"
          >
            <template #leading><span>[L]</span></template>
            <template #trailing><span>[T]</span></template>
            <template #prefix><span>https://</span></template>
            <template #suffix><span>.dev</span></template>
            <template #caption><span>Hint</span></template>
          </D1Input>
          <div class="wiki-storybook-flex">
            <button data-testid="button-set" class="wiki-storybook-button" @click="runSetValue">setValue</button>
            <button data-testid="button-clear" class="wiki-storybook-button" @click="runClear">clear</button>
            <span data-testid="focus-out">{{ focusState }}</span>
            <span data-testid="event-out">{{ lastEvent }}</span>
            <span data-testid="expose-out">{{ exposeStatus }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{await D(e.textContent).toContain(`[L]`),await D(e.textContent).toContain(`[T]`),await D(e.textContent).toContain(`https://`),await D(e.textContent).toContain(`.dev`),await D(e.textContent).toContain(`Hint`),await D(e.querySelector(`[data-test-field="true"]`)).toBeInTheDocument(),await D(e.querySelector(`[data-test-input="true"]`)).toBeInTheDocument();let n=e.querySelector(`input`);await t(`Verify focus and blur events`,async()=>{await O.click(n),await D(e.querySelector(`[data-testid="focus-out"]`)).toHaveTextContent(`focused`),await O.tab(),await D(e.querySelector(`[data-testid="focus-out"]`)).toHaveTextContent(`blurred`)}),await t(`Call exposed setValue and clear methods`,async()=>{await O.click(e.querySelector(`[data-testid="button-set"]`)),await new Promise(e=>setTimeout(e,50)),await D(e.querySelector(`[data-testid="expose-out"]`)).toHaveTextContent(`updated|true|true`),await O.click(e.querySelector(`[data-testid="button-clear"]`)),await new Promise(e=>setTimeout(e,50))}),await D(e.querySelector(`[data-testid="expose-out"]`)).toHaveTextContent(`cleared:`)}},W=[`Input`,`InputTypes`,`InputNumber`,`InputCurrency`,`InputDate`,`InputMask`,`InputVModel`,`InputSkeleton`,`InputSlots`,`InputExpose`,`InputTestPasswordAndZero`,`InputTestValidationAndMatch`,`InputTestArrowsAndAlign`,`InputTestSlotsEventsAndExpose`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Input },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-group">
        <D1Input
          class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
          v-bind="args"
        />
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-input')
    const inputElement = canvasElement.querySelector<HTMLInputElement>('input')
    await expect(component).toBeInTheDocument()
    await expect(inputElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Типы ввода',
  render: () => ({
    components: { D1Input },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Input type="text" label="Text" placeholder="Enter text" />
          <D1Input type="email" label="Email" placeholder="email@example.com" />
          <D1Input type="password" label="Password" placeholder="Enter password" />
          <D1Input type="number" label="Number" placeholder="0" />
          <D1Input type="text" label="Phone" mask="+1 (***) ***-****" placeholder="+1 (555) 000-0000" />
          <D1Input type="date" label="Date" />
          <D1Input type="search" label="Search" placeholder="Search..." />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    await expect(inputs.length).toBe(7)
    await step('Type into text input', async () => {
      await userEvent.click(inputs[0])
      await userEvent.type(inputs[0], 'Hello')
    })
    await expect(inputs[0].value).toBe('Hello')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Форматирование чисел',
  render: () => ({
    components: { D1Input },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Input type="number" value="1234567" label="Number" />
          <D1Input type="number-format" value="1234567" language="en-US" label="Formatted" />
          <D1Input type="number" value="50" :min="0" :max="100" label="From 0 to 100" />
          <D1Input type="number" value="10" arrow="stepper" :step="5" :arrow-step="10" label="Step 5/10" />
          <D1Input type="number-format" value="1234567.89" align="center" :fraction="2" label="Centered" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    await expect(inputs.length).toBe(5)
    await expect(inputs[1].value).toMatch(/1[\\s,\\u00a0]234[\\s,\\u00a0]567/)
    await expect(inputs[4].value).toMatch(/1[\\s,\\u00a0]234[\\s,\\u00a0]567[.,]89/)
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Валюта и форматирование чисел',
  render: () => ({
    components: { D1Input },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            type="currency"
            label="Price (USD)"
            currency="USD"
            language="en-US"
          />
          <D1Input
            type="currency"
            label="Price (USD)"
            currency="USD"
            language="en-US"
            value="1234.56"
          />
          <D1Input
            type="currency"
            label="Price (currency-hide)"
            currency="EUR"
            currency-hide
            language="en-US"
            value="1234.56"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    await expect(inputs.length).toBe(3)
    await expect(inputs[1].value).toMatch(/1[\\s,\\u00a0]234[.,]56/)
    await expect(inputs[2].value).toMatch(/1[\\s,\\u00a0]234[.,]56/)
    await expect(inputs[2].value).not.toContain('€')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Дата и время',
  render: () => ({
    components: { D1Input },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Input type="date" label="Date" language="ru-RU" />
          <D1Input type="datetime" label="Date and Time" language="en-US" />
          <D1Input type="year-month" label="Period" language="ru-RU" />
          <D1Input type="time" label="Time" />
          <D1Input type="hour-minute" label="Hours:Minutes" />
          <D1Input type="date" label="Limited Date" language="ru-RU" min="2024-01-01" max="2024-12-31" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    await expect(inputs.length).toBe(6)
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Маскированный ввод',
  render: () => ({
    components: { D1Input },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Input type="tel" mask="+1 (***) ***-****" placeholder="+1 (555) 000-0000" label="Phone" />
          <D1Input type="text" mask="**** **** **** ****" placeholder="0000 0000 0000 0000" label="Card" />
          <D1Input type="tel" mask="+1 (***) ***-****" :mask-visible="false" label="No placeholder" />
          <D1Input type="text" mask="****-****" :mask-none="true" value="raw-123" label="Mask disabled" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    await expect(inputs.length).toBe(4)
    await expect(inputs[3].value).toBe('raw-123')
    await step('Type into phone mask', async () => {
      await userEvent.click(inputs[0])
      await userEvent.type(inputs[0], '5551234567')
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    await expect(inputs[0].value).toContain('+1 (555) 123-4567')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Input },
    setup() {
      return {
        inputValue: ref('Initial value'),
        maskValue: ref(''),
        numberValue: ref(42)
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="text-value">Current value: {{ inputValue }}</span>
            <button class="wiki-storybook-button" @click="inputValue = 'Changed value'">Set text</button>
            <button class="wiki-storybook-button wiki-storybook-button-warning" @click="inputValue = ''">Clear</button>
          </div>
          <D1Input
            v-model="inputValue"
            type="text"
            label="Text input"
            placeholder="Enter text"
          />

          <div class="wiki-storybook-flex">
            <span data-testid="date-value">Current value: {{ maskValue }}</span>
            <button class="wiki-storybook-button" @click="maskValue = '2022-05-13'">Set date</button>
            <button class="wiki-storybook-button wiki-storybook-button-warning" @click="maskValue = ''">Clear</button>
          </div>
          <D1Input
            v-model="maskValue"
            type="date"
            label="Date input"
          />

          <div class="wiki-storybook-flex">
            <span data-testid="number-value">Current value: {{ numberValue }}</span>
            <button class="wiki-storybook-button" @click="numberValue += 10">+10</button>
            <button class="wiki-storybook-button" @click="numberValue -= 10">-10</button>
          </div>
          <D1Input
            v-model="numberValue"
            type="number"
            label="Number input"
            :step="1"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const setTextButton = Array.from(canvasElement.querySelectorAll('button')).find((button) => button.textContent === 'Set text')
    const plusButton = Array.from(canvasElement.querySelectorAll('button')).find((button) => button.textContent === '+10')
    await step('Update reactive v-model via buttons', async () => {
      await userEvent.click(setTextButton!)
      await userEvent.click(plusButton!)
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    await expect(canvasElement.querySelector('[data-testid="text-value"]')).toHaveTextContent('Changed value')
    await expect(canvasElement.querySelector('[data-testid="number-value"]')).toHaveTextContent('52')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1Input, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true" style="max-width:320px">
          <div class="wiki-storybook-flex-column">
            <D1Input
              isSkeleton
              label="Loading field"
              helperMessage="This field is loading..."
            />
            <D1Input
              isSkeleton
              label="Another field"
              counterShow
            />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-input')
    await expect(items.length).toBe(2)
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1Input },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            label="Domain"
            value="example"
          >
            <template #leading><span>[Lead]</span></template>
            <template #trailing><span>[Trail]</span></template>
            <template #prefix><span>https://</span></template>
            <template #suffix><span>.dev</span></template>
            <template #caption><span>Hint</span></template>
          </D1Input>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.textContent).toContain('[Lead]')
    await expect(canvasElement.textContent).toContain('[Trail]')
    await expect(canvasElement.textContent).toContain('https://')
    await expect(canvasElement.textContent).toContain('.dev')
    await expect(canvasElement.textContent).toContain('Hint')
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Экспонируемые методы',
  render: () => ({
    components: { D1Input },
    setup() {
      const inputRef = ref()
      const value = ref('Initial')
      const exposeStatus = ref('none')
      return {
        inputRef,
        value,
        exposeStatus,
        runSetValue: () => {
          inputRef.value?.setValue('updated')
          exposeStatus.value = String(inputRef.value?.getValue()) + '|' + String(inputRef.value?.checkValidity()) + '|' + String(inputRef.value?.isChanged())
        },
        runClear: () => {
          inputRef.value?.clear()
          exposeStatus.value = 'cleared:' + String(inputRef.value?.getValue() ?? '')
        }
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            ref="inputRef"
            v-model="value"
            label="Expose demo"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="button-expose-set" class="wiki-storybook-button" @click="runSetValue">setValue</button>
            <button data-testid="button-expose-clear" class="wiki-storybook-button" @click="runClear">clear</button>
            <span data-testid="button-expose-out">{{ exposeStatus }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    await step('Call exposed setValue and clear methods', async () => {
      await userEvent.click(canvasElement.querySelector('[data-testid="button-expose-set"]')!)
      await new Promise((resolve) => setTimeout(resolve, 50))
      await expect(canvasElement.querySelector('[data-testid="button-expose-out"]')).toHaveTextContent('updated|true|true')
      await userEvent.click(canvasElement.querySelector('[data-testid="button-expose-clear"]')!)
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    await expect(canvasElement.querySelector('[data-testid="button-expose-out"]')).toHaveTextContent('cleared:')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Переключатель пароля и числовой ноль',
  render: () => ({
    components: { D1Input },
    setup() {
      return {
        zeroValue: ref(0)
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            type="password"
            value="Secret123"
            label="Password"
            text-show="Show secret"
            text-hide="Hide secret"
          />
          <D1Input
            type="number"
            v-model="zeroValue"
            label="Zero Value"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    await expect(inputs.length).toBe(2)
    await expect(inputs[0].type).toBe('password')
    await expect(inputs[1].value).toBe('0')

    const toggleButton = canvasElement.querySelector<HTMLElement>('[aria-label="Show secret"]')
    await expect(toggleButton).toBeInTheDocument()
    await step('Toggle password visibility on and off', async () => {
      await userEvent.click(toggleButton!)
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    await expect(inputs[0].type).toBe('text')
    await expect(canvasElement.querySelector('[aria-label="Hide secret"]')).toBeInTheDocument()
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Валидация, предупреждение, pattern и совпадение (match)',
  render: () => ({
    components: { D1Input },
    setup() {
      return {
        password: ref('Secret123'),
        confirm: ref('Secret')
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            label="Pattern Check"
            pattern="[A-Za-z]+"
            :validation-code="{ patternMismatch: 'Letters only allowed' }"
            value="123"
          />
          <D1Input
            label="Forced Error"
            validation-message="Server validation error"
            force-show-message
            value="bad"
          />
          <D1Input
            label="Warning State"
            warning
            warning-message="Caps Lock may be active"
            value="warn"
          />
          <D1Input
            label="Password Source"
            name="story-password-source"
            type="password"
            v-model="password"
          />
          <D1Input
            label="Confirm Password"
            type="password"
            v-model="confirm"
            match="[name='story-password-source']"
            text-entries-match="Passwords do not match"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    await new Promise((resolve) => setTimeout(resolve, 80))
    await expect(canvasElement.textContent).toContain('Letters only allowed')
    await expect(canvasElement.textContent).toContain('Server validation error')
    await expect(canvasElement.textContent).toContain('Caps Lock may be active')
    await expect(canvasElement.textContent).toContain('Passwords do not match')

    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input')
    await step('Type matching password into confirm field', async () => {
      await userEvent.clear(inputs[4])
      await userEvent.type(inputs[4], 'Secret123')
      await new Promise((resolve) => setTimeout(resolve, 80))
    })
    await expect(canvasElement.textContent).not.toContain('Passwords do not match')
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Стрелки, шаг и выравнивание',
  render: () => ({
    components: { D1Input },
    setup() {
      return {
        numericValue: ref(10)
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            type="number"
            v-model="numericValue"
            arrow="stepper"
            :min="0"
            :max="30"
            :step="5"
            :arrow-step="5"
            arrow-align="right"
            align="center"
            label="Stepper Input"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const input = canvasElement.querySelector<HTMLInputElement>('input')
    await expect(input?.value).toBe('10')
    const nextButton = canvasElement.querySelector<HTMLElement>('[data-event-type="next"]')
    await expect(nextButton).toBeInTheDocument()
    await step('Increment number via stepper arrow', async () => {
      await userEvent.click(nextButton!)
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    await expect(input?.value).toBe('15')
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слоты, события и экспонируемые методы',
  render: () => ({
    components: { D1Input },
    setup() {
      const inputRef = ref()
      const domainValue = ref('domain')
      const lastEvent = ref('none')
      const focusState = ref('none')
      const exposeStatus = ref('none')
      return {
        inputRef,
        domainValue,
        lastEvent,
        focusState,
        exposeStatus,
        onFocus: () => {
          focusState.value = 'focused'
        },
        onBlur: () => {
          focusState.value = 'blurred'
        },
        onInputLite: (data: FieldValidationItem) => {
          lastEvent.value = 'inputLite:' + String(data.value)
        },
        runSetValue: () => {
          inputRef.value?.setValue('updated')
          exposeStatus.value = String(inputRef.value?.getValue()) + '|' + String(inputRef.value?.checkValidity()) + '|' + String(inputRef.value?.isChanged())
        },
        runClear: () => {
          inputRef.value?.clear()
          exposeStatus.value = 'cleared:' + String(inputRef.value?.getValue() ?? '')
        }
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Input
            ref="inputRef"
            v-model="domainValue"
            label="Domain"
            cancel="always"
            counter-show
            :maxlength="30"
            icon="search"
            :field-attrs="{ 'data-test-field': 'true' }"
            :input-attrs="{ 'data-test-input': 'true' }"
            @focus="onFocus"
            @blur="onBlur"
            @input-lite="onInputLite"
          >
            <template #leading><span>[L]</span></template>
            <template #trailing><span>[T]</span></template>
            <template #prefix><span>https://</span></template>
            <template #suffix><span>.dev</span></template>
            <template #caption><span>Hint</span></template>
          </D1Input>
          <div class="wiki-storybook-flex">
            <button data-testid="button-set" class="wiki-storybook-button" @click="runSetValue">setValue</button>
            <button data-testid="button-clear" class="wiki-storybook-button" @click="runClear">clear</button>
            <span data-testid="focus-out">{{ focusState }}</span>
            <span data-testid="event-out">{{ lastEvent }}</span>
            <span data-testid="expose-out">{{ exposeStatus }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    await expect(canvasElement.textContent).toContain('[L]')
    await expect(canvasElement.textContent).toContain('[T]')
    await expect(canvasElement.textContent).toContain('https://')
    await expect(canvasElement.textContent).toContain('.dev')
    await expect(canvasElement.textContent).toContain('Hint')
    await expect(canvasElement.querySelector('[data-test-field="true"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-test-input="true"]')).toBeInTheDocument()

    const inputElement = canvasElement.querySelector<HTMLInputElement>('input')
    await step('Verify focus and blur events', async () => {
      await userEvent.click(inputElement!)
      await expect(canvasElement.querySelector('[data-testid="focus-out"]')).toHaveTextContent('focused')
      await userEvent.tab()
      await expect(canvasElement.querySelector('[data-testid="focus-out"]')).toHaveTextContent('blurred')
    })

    await step('Call exposed setValue and clear methods', async () => {
      await userEvent.click(canvasElement.querySelector('[data-testid="button-set"]')!)
      await new Promise((resolve) => setTimeout(resolve, 50))
      await expect(canvasElement.querySelector('[data-testid="expose-out"]')).toHaveTextContent('updated|true|true')
      await userEvent.click(canvasElement.querySelector('[data-testid="button-clear"]')!)
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    await expect(canvasElement.querySelector('[data-testid="expose-out"]')).toHaveTextContent('cleared:')
  }
}`,...U.parameters?.docs?.source}}}})))()}export{z as a,L as c,I as d,G as f,P as i,R as l,T as m,A as n,F as o,w as p,N as r,M as s,E as t,j as u};