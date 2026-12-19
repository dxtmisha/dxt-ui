import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1Mask-CbeU2SIc.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`align`,type:`string`,option:[`center`,`left`,`right`]},{name:`check`,type:`FieldPatternItemOrFunction`},{name:`currency`,type:`string`},{name:`currencyHide`,type:`boolean`},{name:`dir`,type:`string`,option:[`ltr`,`rtl`]},{name:`fraction`,type:`MaskFractionItem`},{name:`fullOnly`,type:`boolean`},{name:`groupSave`,type:`boolean`},{name:`inputAttrs`,type:`ConstrBind<Partial<HTMLInputElement>>`},{name:`language`,type:`string`},{name:`mask`,type:`MaskList`},{name:`match`,type:`MaskMatchItem`},{name:`name`,type:`string`},{name:`pattern`,type:`FieldPatternItemOrFunction`},{name:`special`,type:`MaskSpecialProp`},{name:`type`,type:`string`,option:[`number`,`full`,`datetime`,`date`,`year-month`,`year`,`month`,`day`,`day-month`,`time`,`hour-minute`,`hour`,`minute`,`second`,`text`,`number-format`,`currency`]},{name:`value`,type:`string | number`},{name:`valueDefault`,type:`string | number`},{name:`view`,type:`string`},{name:`visible`,type:`boolean`},{name:`visiblePartly`,type:`boolean`}],v=[],y=[{name:`beforeinput`,description:`Event triggered before input/ Событие перед вводом`,properties:[{name:`event`,type:`InputEvent`}]},{name:`blur`,description:`Event triggered on blur/ Событие при потере фокуса`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Event triggered on change/ Событие при изменении`,properties:[{name:`event`,type:`InputEvent`},{name:`value`,type:`FieldValidationItem`}]},{name:`changeLite`,description:`Event triggered on simplified change/ Событие при упрощенном изменении`,properties:[{name:`value`,type:`FieldValidationItem`}]},{name:`focus`,description:`Event triggered on focus/ Событие при фокусе`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Event triggered on input/ Событие при вводе`,properties:[{name:`event`,type:`InputEvent`},{name:`value`,type:`FieldValidationItem`}]},{name:`inputLite`,description:`Event triggered on simplified input/ Событие при упрощенном вводе`,properties:[{name:`value`,type:`FieldValidationItem`}]},{name:`keydown`,description:`Event triggered on key down/ Событие при нажатии клавиши`,properties:[{name:`event`,type:`KeyboardEvent`}]},{name:`keyup`,description:`Event triggered on key up/ Событие при отпускании клавиши`,properties:[{name:`event`,type:`KeyboardEvent`}]},{name:`paste`,description:`Event triggered on paste/ Событие при вставке`,properties:[{name:`event`,type:`ClipboardEvent`}]},{name:`reset`,description:`Event triggered on reset/ Событие при сбросе`,properties:[{name:`event`,type:`Event`}]}],b={component:`Mask`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({Mask:()=>O,MaskBasic:()=>k,MaskDateTypes:()=>F,MaskEvents:()=>L,MaskExpose:()=>R,MaskGroupSave:()=>M,MaskMatch:()=>N,MaskNumberTypes:()=>P,MaskSpecial:()=>A,MaskTestAlignDirView:()=>z,MaskTestRubberAndFullOnly:()=>B,MaskValidation:()=>j,MaskVisible:()=>I,__namedExportsOrder:()=>V,default:()=>D}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{i(),m(),C(),r(),a(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/Mask`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:e=>({components:{D1Mask:g},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-group">
      <D1Mask
        class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
        v-bind="args"
      />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-mask`),n=e.querySelector(`.d1-mask__input`);await T(t).toBeInTheDocument(),await T(n).toBeInTheDocument()}},k={name:`Примеры масок`,render:()=>({components:{D1Mask:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Phone number format (+1 area code)</div>
            <D1Mask :mask="'+1 *** *** ** **'"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Auto format selection (multiple masks)</div>
            <D1Mask :mask="['*** *** ***', '**** **** ****']"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`.d1-mask__input`);await T(n.length).toBe(2),await t(`Type into single phone mask`,async()=>{await E.click(n[0]),await E.type(n[0],`900123`),await new Promise(e=>setTimeout(e,50))}),await T(n[0].value).toContain(`+1 900 123`),await t(`Type into multi-pattern mask`,async()=>{await E.click(n[1]),await E.type(n[1],`1234567890`),await new Promise(e=>setTimeout(e,50))}),await T(n[1].value).toContain(`1234 5678 90`)}},A={name:`Специальные символы`,render:()=>({components:{D1Mask:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Default special symbol (*)</div>
            <D1Mask :mask="'+7 *** *** ** **'"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Custom special symbol (X)</div>
            <D1Mask :mask="'XX.XX.XXXX'" special="X"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Multiple special symbols (*, #, X)</div>
            <D1Mask :mask="'***-###-XXX'" :special="['*', '#', 'X']"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`.d1-mask__input`);await T(n.length).toBe(3),await t(`Type into custom special character mask`,async()=>{await E.click(n[1]),await E.type(n[1],`31122026`),await new Promise(e=>setTimeout(e,50))}),await T(n[1].value).toBe(`31.12.2026`)}},j={name:`Валидация`,render:()=>({components:{D1Mask:g},setup(){return{checkPin:e=>(e?.[`*`]?.value||``)===`1234`?{}:{pattern:`1234`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Pattern validation (6-9 digits only)</div>
            <D1Mask :mask="'***'" pattern="[6-9]{3}" value="123"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Group-specific pattern (*, # groups)</div>
            <D1Mask :mask="'**:##'" :special="['*', '#']" pattern="[6-9]+"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Global check validation (requires 1234)</div>
            <D1Mask :mask="'****'" :check="checkPin" value="9999"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-mask`);await T(t.length).toBe(3),await T(t[0].querySelectorAll(`.d1-mask__character__item--error`).length).toBe(3),await T(t[2].querySelectorAll(`.d1-mask__character__item--error`).length).toBe(4)}},M={name:`Навигация по группам (groupSave)`,render:()=>({components:{D1Mask:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Smart navigation enabled (groupSave: true)</div>
            <D1Mask :mask="'****-####'" :special="['*', '#']" :groupSave="true" value="123456"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Smart navigation disabled (groupSave: false)</div>
            <D1Mask :mask="'****-####'" :special="['*', '#']" :groupSave="false" value="123456"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-mask__input`);await T(t.length).toBe(2),await T(t[0].value).toBe(`1234-56`),await T(t[1].value).toBe(`1234-56`)}},N={name:`Допустимые символы (match)`,render:()=>({components:{D1Mask:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">HEX characters (0-9, A-F)</div>
            <D1Mask :mask="'***-***'" match="[A-F0-9]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Letters only (A-Z, a-z)</div>
            <D1Mask :mask="'***-***'" match="[A-Za-z]"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`.d1-mask__input`);await T(n.length).toBe(2),await t(`Reject non-letter characters on letters-only mask`,async()=>{await E.click(n[1]),await E.type(n[1],`A1B2C3`),await new Promise(e=>setTimeout(e,50))}),await T(n[1].value).toContain(`ABC`)}},P={name:`Числовые типы`,render:()=>({components:{D1Mask:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Simple number</div>
            <D1Mask type="number" :fraction="2"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Formatted number with separators</div>
            <D1Mask type="number-format" language="ru" :fraction="2" value="12345.6"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Currency (RUB)</div>
            <D1Mask type="currency" currency="RUB" language="ru" value="1250.5"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-mask__input`);await T(t.length).toBe(3),await T(t[1].value).toContain(`12`),await T(t[2].value).toContain(`1`)}},F={name:`Типы дат и времени`,render:()=>({components:{D1Mask:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Full date (DD.MM.YYYY)</div>
            <D1Mask type="date" language="ru" value="2026-11-16"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Date and time</div>
            <D1Mask type="datetime" language="ru"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Time only (HH:MM)</div>
            <D1Mask type="hour-minute"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-mask__input`);await T(t.length).toBe(3),await T(t[0].value).toBe(`16.11.2026`)}},I={name:`Управление видимостью`,render:()=>({components:{D1Mask:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">visible: true (default)</div>
            <D1Mask mask="+7 (***) ***" :visible="true"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">visible: false</div>
            <D1Mask mask="+7 (***) ***" :visible="false"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">visiblePartly: true</div>
            <D1Mask mask="+7 (***) ***" :visible="false" :visiblePartly="true" value="900"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-mask`);await T(t.length).toBe(3),await T(t[0]).toHaveClass(`d1-mask--visible`),await T(t[1]).not.toHaveClass(`d1-mask--visible`),await T(t[2]).toHaveClass(`d1-mask--visiblePartly`)}},L={name:`События (input, inputLite, focus, blur)`,render:()=>({components:{D1Mask:g},setup(){let e=n(``),t=n(`none`);return{lastValue:e,eventLog:t,onFocus:()=>{t.value=`focus`},onBlur:()=>{t.value=`blur`},onInputLite:n=>{e.value=String(n.value??``),t.value=`inputLite`},onChangeLite:n=>{e.value=String(n.value??``),t.value=`changeLite`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <D1Mask
              mask="****"
              @focus="onFocus"
              @blur="onBlur"
              @input-lite="onInputLite"
              @change-lite="onChangeLite"
            />
          </div>
          <div class="wiki-storybook-card wiki-storybook-item--padding">
            <div>Last Event: <span class="mask-event-log">{{ eventLog }}</span></div>
            <div>Last Value: <span class="mask-event-value">{{ lastValue }}</span></div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`.d1-mask__input`),r=e.querySelector(`.mask-event-log`),i=e.querySelector(`.mask-event-value`);await T(n).toBeInTheDocument(),await t(`Type characters and verify inputLite emission`,async()=>{await E.click(n),await E.type(n,`45`),await new Promise(e=>setTimeout(e,120))}),await T(i).toHaveTextContent(`45`),await T(r).toHaveTextContent(`inputLite`)}},R={name:`Экспортируемые методы (getValue, setValue, clear)`,render:()=>({components:{D1Mask:g},setup(){let e=n(),t=n(``),r=n(``),i=()=>{e.value&&(t.value=e.value.getValue(),r.value=e.value.getValueBasic())};return{maskReference:e,currentFormatted:t,currentBasic:r,syncValues:i,applyPreset:()=>{e.value?.setValue(`987654`),i()},clearMask:()=>{e.value?.clear(),i()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <D1Mask
              ref="maskReference"
              mask="***-***"
              value="123"
              valueDefault="000"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button expose-read" @click="syncValues">Read Values</button>
            <button class="wiki-storybook-button expose-set" @click="applyPreset">Set 987654</button>
            <button class="wiki-storybook-button expose-clear" @click="clearMask">Clear</button>
          </div>
          <div class="wiki-storybook-card wiki-storybook-item--padding">
            <div>getValue: <span class="expose-formatted">{{ currentFormatted }}</span></div>
            <div>getValueBasic: <span class="expose-basic">{{ currentBasic }}</span></div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`.expose-read`),r=e.querySelector(`.expose-set`),i=e.querySelector(`.expose-clear`),a=e.querySelector(`.expose-formatted`),o=e.querySelector(`.expose-basic`);await t(`Read initial exposed values`,async()=>{await E.click(n)}),await T(a).toHaveTextContent(`123-`),await t(`Set value via expose.setValue`,async()=>{await E.click(r)}),await T(a).toHaveTextContent(`987-654`),await T(o).toHaveTextContent(`987-654`),await t(`Reset value via expose.clear to valueDefault`,async()=>{await E.click(i)}),await T(a).toHaveTextContent(`000-`)}},z={name:`Тест: Выравнивание, направление, view, name, inputAttrs и числовой ноль`,render:()=>({components:{D1Mask:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">align="left"</div>
            <D1Mask mask="****" align="left" value="12"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">align="center"</div>
            <D1Mask mask="****" align="center" value="12"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">align="right"</div>
            <D1Mask mask="****" align="right" value="12"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">dir="rtl"</div>
            <D1Mask mask="****" dir="rtl" value="12"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">view="0", name &amp; inputAttrs</div>
            <D1Mask
              mask="**-**"
              view="0"
              name="pin-field"
              value="12"
              :input-attrs="{ inputMode: 'numeric', 'aria-label': 'Custom mask input' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">value=0, valueDefault=0</div>
            <D1Mask type="number" :value="0" :value-default="0"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-mask`);await T(t.length).toBe(6),await T(t[0]).toHaveClass(`d1-mask--align--left`),await T(t[1]).toHaveClass(`d1-mask--align--center`),await T(t[2]).toHaveClass(`d1-mask--align--right`),await T(t[3]).toHaveClass(`d1-mask--dir--rtl`);let n=e.querySelector(`input[type="hidden"][name="pin-field"]`),r=e.querySelector(`input[aria-label="Custom mask input"]`);await T(n).toBeInTheDocument(),await T(n?.value).toBe(`12-`),await T(r).toHaveAttribute(`inputmode`,`numeric`);let i=t[5].querySelector(`.d1-mask__input`);await T(i?.value).toBe(`0`),await T(t[5]).toHaveClass(`d1-mask--value`)}},B={name:`Тест: Резиновые группы, currencyHide, fraction и fullOnly`,render:()=>({components:{D1Mask:g},setup(){let e=n(``);return{fullOnlyValue:e,onFullOnlyInput:t=>{e.value=String(t.value??``)}}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">rubber special groups</div>
            <D1Mask
              mask="*-#"
              :special="{
                '*': { rubber: true, maxLength: 3, transitionChar: '-' },
                '#': { rubber: true, maxLength: 3 }
              }"
              value="12-345"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">currencyHide &amp; fraction</div>
            <D1Mask
              type="currency"
              currency="USD"
              :currency-hide="true"
              :fraction="true"
              language="en-US"
              value="1234.5"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">fullOnly mode</div>
            <D1Mask
              mask="****"
              :full-only="true"
              :input-attrs="{ 'aria-label': 'Full only test' }"
              @input-lite="onFullOnlyInput"
            />
            <div class="full-only-output">{{ fullOnlyValue }}</div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`.d1-mask`);await T(n.length).toBe(3);let r=n[0].querySelector(`.d1-mask__input`);await T(r?.value).toBe(`12-345`);let i=n[1].querySelector(`.d1-mask__input`);await T(i?.value).not.toContain(`$`);let a=e.querySelector(`input[aria-label="Full only test"]`),o=e.querySelector(`.full-only-output`);await t(`Partial input must not emit fullOnly value`,async()=>{await E.click(a),await E.type(a,`12`),await new Promise(e=>setTimeout(e,120))}),await T(o).toHaveTextContent(``),await t(`Complete input emits fullOnly value`,async()=>{await E.type(a,`34`),await new Promise(e=>setTimeout(e,120))}),await T(o).toHaveTextContent(`1234`)}},V=[`Mask`,`MaskBasic`,`MaskSpecial`,`MaskValidation`,`MaskGroupSave`,`MaskMatch`,`MaskNumberTypes`,`MaskDateTypes`,`MaskVisible`,`MaskEvents`,`MaskExpose`,`MaskTestAlignDirView`,`MaskTestRubberAndFullOnly`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Mask },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-group">
      <D1Mask
        class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding"
        v-bind="args"
      />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-mask')
    const inputElement = canvasElement.querySelector<HTMLInputElement>('.d1-mask__input')
    await expect(component).toBeInTheDocument()
    await expect(inputElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Примеры масок',
  render: () => ({
    components: { D1Mask },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Phone number format (+1 area code)</div>
            <D1Mask :mask="'+1 *** *** ** **'"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Auto format selection (multiple masks)</div>
            <D1Mask :mask="['*** *** ***', '**** **** ****']"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('.d1-mask__input')
    await expect(inputs.length).toBe(2)

    await step('Type into single phone mask', async () => {
      await userEvent.click(inputs[0])
      await userEvent.type(inputs[0], '900123')
      await new Promise(resolve => setTimeout(resolve, 50))
    })
    await expect(inputs[0].value).toContain('+1 900 123')

    await step('Type into multi-pattern mask', async () => {
      await userEvent.click(inputs[1])
      await userEvent.type(inputs[1], '1234567890')
      await new Promise(resolve => setTimeout(resolve, 50))
    })
    await expect(inputs[1].value).toContain('1234 5678 90')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Специальные символы',
  render: () => ({
    components: { D1Mask },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Default special symbol (*)</div>
            <D1Mask :mask="'+7 *** *** ** **'"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Custom special symbol (X)</div>
            <D1Mask :mask="'XX.XX.XXXX'" special="X"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Multiple special symbols (*, #, X)</div>
            <D1Mask :mask="'***-###-XXX'" :special="['*', '#', 'X']"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('.d1-mask__input')
    await expect(inputs.length).toBe(3)

    await step('Type into custom special character mask', async () => {
      await userEvent.click(inputs[1])
      await userEvent.type(inputs[1], '31122026')
      await new Promise(resolve => setTimeout(resolve, 50))
    })
    await expect(inputs[1].value).toBe('31.12.2026')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Валидация',
  render: () => ({
    components: { D1Mask },
    setup() {
      const checkPin = (masks?: FieldMasks) => {
        const groupValue = masks?.['*']?.value || ''
        return groupValue === '1234' ? {} : { pattern: '1234' }
      }

      return {
        checkPin
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Pattern validation (6-9 digits only)</div>
            <D1Mask :mask="'***'" pattern="[6-9]{3}" value="123"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Group-specific pattern (*, # groups)</div>
            <D1Mask :mask="'**:##'" :special="['*', '#']" pattern="[6-9]+"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Global check validation (requires 1234)</div>
            <D1Mask :mask="'****'" :check="checkPin" value="9999"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const maskElements = canvasElement.querySelectorAll<HTMLElement>('.d1-mask')
    await expect(maskElements.length).toBe(3)
    await expect(maskElements[0].querySelectorAll('.d1-mask__character__item--error').length).toBe(3)
    await expect(maskElements[2].querySelectorAll('.d1-mask__character__item--error').length).toBe(4)
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Навигация по группам (groupSave)',
  render: () => ({
    components: { D1Mask },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Smart navigation enabled (groupSave: true)</div>
            <D1Mask :mask="'****-####'" :special="['*', '#']" :groupSave="true" value="123456"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Smart navigation disabled (groupSave: false)</div>
            <D1Mask :mask="'****-####'" :special="['*', '#']" :groupSave="false" value="123456"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('.d1-mask__input')
    await expect(inputs.length).toBe(2)
    await expect(inputs[0].value).toBe('1234-56')
    await expect(inputs[1].value).toBe('1234-56')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Допустимые символы (match)',
  render: () => ({
    components: { D1Mask },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">HEX characters (0-9, A-F)</div>
            <D1Mask :mask="'***-***'" match="[A-F0-9]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Letters only (A-Z, a-z)</div>
            <D1Mask :mask="'***-***'" match="[A-Za-z]"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('.d1-mask__input')
    await expect(inputs.length).toBe(2)

    await step('Reject non-letter characters on letters-only mask', async () => {
      await userEvent.click(inputs[1])
      await userEvent.type(inputs[1], 'A1B2C3')
      await new Promise(resolve => setTimeout(resolve, 50))
    })
    await expect(inputs[1].value).toContain('ABC')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Числовые типы',
  render: () => ({
    components: { D1Mask },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Simple number</div>
            <D1Mask type="number" :fraction="2"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Formatted number with separators</div>
            <D1Mask type="number-format" language="ru" :fraction="2" value="12345.6"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Currency (RUB)</div>
            <D1Mask type="currency" currency="RUB" language="ru" value="1250.5"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('.d1-mask__input')
    await expect(inputs.length).toBe(3)
    await expect(inputs[1].value).toContain('12')
    await expect(inputs[2].value).toContain('1')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Типы дат и времени',
  render: () => ({
    components: { D1Mask },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Full date (DD.MM.YYYY)</div>
            <D1Mask type="date" language="ru" value="2026-11-16"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Date and time</div>
            <D1Mask type="datetime" language="ru"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Time only (HH:MM)</div>
            <D1Mask type="hour-minute"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('.d1-mask__input')
    await expect(inputs.length).toBe(3)
    await expect(inputs[0].value).toBe('16.11.2026')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Управление видимостью',
  render: () => ({
    components: { D1Mask },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">visible: true (default)</div>
            <D1Mask mask="+7 (***) ***" :visible="true"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">visible: false</div>
            <D1Mask mask="+7 (***) ***" :visible="false"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">visiblePartly: true</div>
            <D1Mask mask="+7 (***) ***" :visible="false" :visiblePartly="true" value="900"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const maskElements = canvasElement.querySelectorAll<HTMLElement>('.d1-mask')
    await expect(maskElements.length).toBe(3)
    await expect(maskElements[0]).toHaveClass('d1-mask--visible')
    await expect(maskElements[1]).not.toHaveClass('d1-mask--visible')
    await expect(maskElements[2]).toHaveClass('d1-mask--visiblePartly')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'События (input, inputLite, focus, blur)',
  render: () => ({
    components: { D1Mask },
    setup() {
      const lastValue = ref('')
      const eventLog = ref('none')

      const onFocus = () => {
        eventLog.value = 'focus'
      }

      const onBlur = () => {
        eventLog.value = 'blur'
      }

      const onInputLite = (validation: FieldValidationItem) => {
        lastValue.value = String(validation.value ?? '')
        eventLog.value = 'inputLite'
      }

      const onChangeLite = (validation: FieldValidationItem) => {
        lastValue.value = String(validation.value ?? '')
        eventLog.value = 'changeLite'
      }

      return {
        lastValue,
        eventLog,
        onFocus,
        onBlur,
        onInputLite,
        onChangeLite
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <D1Mask
              mask="****"
              @focus="onFocus"
              @blur="onBlur"
              @input-lite="onInputLite"
              @change-lite="onChangeLite"
            />
          </div>
          <div class="wiki-storybook-card wiki-storybook-item--padding">
            <div>Last Event: <span class="mask-event-log">{{ eventLog }}</span></div>
            <div>Last Value: <span class="mask-event-value">{{ lastValue }}</span></div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const inputElement = canvasElement.querySelector<HTMLInputElement>('.d1-mask__input')
    const logOutput = canvasElement.querySelector<HTMLElement>('.mask-event-log')
    const valueOutput = canvasElement.querySelector<HTMLElement>('.mask-event-value')

    await expect(inputElement).toBeInTheDocument()
    await step('Type characters and verify inputLite emission', async () => {
      await userEvent.click(inputElement!)
      await userEvent.type(inputElement!, '45')
      await new Promise(resolve => setTimeout(resolve, 120))
    })
    await expect(valueOutput).toHaveTextContent('45')
    await expect(logOutput).toHaveTextContent('inputLite')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемые методы (getValue, setValue, clear)',
  render: () => ({
    components: { D1Mask },
    setup() {
      const maskReference = ref()
      const currentFormatted = ref('')
      const currentBasic = ref('')

      const syncValues = () => {
        if (maskReference.value) {
          currentFormatted.value = maskReference.value.getValue()
          currentBasic.value = maskReference.value.getValueBasic()
        }
      }

      const applyPreset = () => {
        maskReference.value?.setValue('987654')
        syncValues()
      }

      const clearMask = () => {
        maskReference.value?.clear()
        syncValues()
      }

      return {
        maskReference,
        currentFormatted,
        currentBasic,
        syncValues,
        applyPreset,
        clearMask
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <D1Mask
              ref="maskReference"
              mask="***-***"
              value="123"
              valueDefault="000"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button expose-read" @click="syncValues">Read Values</button>
            <button class="wiki-storybook-button expose-set" @click="applyPreset">Set 987654</button>
            <button class="wiki-storybook-button expose-clear" @click="clearMask">Clear</button>
          </div>
          <div class="wiki-storybook-card wiki-storybook-item--padding">
            <div>getValue: <span class="expose-formatted">{{ currentFormatted }}</span></div>
            <div>getValueBasic: <span class="expose-basic">{{ currentBasic }}</span></div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const readButton = canvasElement.querySelector<HTMLButtonElement>('.expose-read')
    const setButton = canvasElement.querySelector<HTMLButtonElement>('.expose-set')
    const clearButton = canvasElement.querySelector<HTMLButtonElement>('.expose-clear')
    const formattedOutput = canvasElement.querySelector<HTMLElement>('.expose-formatted')
    const basicOutput = canvasElement.querySelector<HTMLElement>('.expose-basic')

    await step('Read initial exposed values', async () => {
      await userEvent.click(readButton!)
    })
    await expect(formattedOutput).toHaveTextContent('123-')

    await step('Set value via expose.setValue', async () => {
      await userEvent.click(setButton!)
    })
    await expect(formattedOutput).toHaveTextContent('987-654')
    await expect(basicOutput).toHaveTextContent('987-654')

    await step('Reset value via expose.clear to valueDefault', async () => {
      await userEvent.click(clearButton!)
    })
    await expect(formattedOutput).toHaveTextContent('000-')
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выравнивание, направление, view, name, inputAttrs и числовой ноль',
  render: () => ({
    components: { D1Mask },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">align="left"</div>
            <D1Mask mask="****" align="left" value="12"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">align="center"</div>
            <D1Mask mask="****" align="center" value="12"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">align="right"</div>
            <D1Mask mask="****" align="right" value="12"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">dir="rtl"</div>
            <D1Mask mask="****" dir="rtl" value="12"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">view="0", name &amp; inputAttrs</div>
            <D1Mask
              mask="**-**"
              view="0"
              name="pin-field"
              value="12"
              :input-attrs="{ inputMode: 'numeric', 'aria-label': 'Custom mask input' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">value=0, valueDefault=0</div>
            <D1Mask type="number" :value="0" :value-default="0"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const maskElements = canvasElement.querySelectorAll<HTMLElement>('.d1-mask')
    await expect(maskElements.length).toBe(6)

    await expect(maskElements[0]).toHaveClass('d1-mask--align--left')
    await expect(maskElements[1]).toHaveClass('d1-mask--align--center')
    await expect(maskElements[2]).toHaveClass('d1-mask--align--right')
    await expect(maskElements[3]).toHaveClass('d1-mask--dir--rtl')

    const hiddenInput = canvasElement.querySelector<HTMLInputElement>('input[type="hidden"][name="pin-field"]')
    const customInput = canvasElement.querySelector<HTMLInputElement>('input[aria-label="Custom mask input"]')
    await expect(hiddenInput).toBeInTheDocument()
    await expect(hiddenInput?.value).toBe('12-')
    await expect(customInput).toHaveAttribute('inputmode', 'numeric')

    const zeroInput = maskElements[5].querySelector<HTMLInputElement>('.d1-mask__input')
    await expect(zeroInput?.value).toBe('0')
    await expect(maskElements[5]).toHaveClass('d1-mask--value')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Резиновые группы, currencyHide, fraction и fullOnly',
  render: () => ({
    components: { D1Mask },
    setup() {
      const fullOnlyValue = ref('')

      const onFullOnlyInput = (validation: FieldValidationItem) => {
        fullOnlyValue.value = String(validation.value ?? '')
      }

      return {
        fullOnlyValue,
        onFullOnlyInput
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">rubber special groups</div>
            <D1Mask
              mask="*-#"
              :special="{
                '*': { rubber: true, maxLength: 3, transitionChar: '-' },
                '#': { rubber: true, maxLength: 3 }
              }"
              value="12-345"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">currencyHide &amp; fraction</div>
            <D1Mask
              type="currency"
              currency="USD"
              :currency-hide="true"
              :fraction="true"
              language="en-US"
              value="1234.5"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">fullOnly mode</div>
            <D1Mask
              mask="****"
              :full-only="true"
              :input-attrs="{ 'aria-label': 'Full only test' }"
              @input-lite="onFullOnlyInput"
            />
            <div class="full-only-output">{{ fullOnlyValue }}</div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const maskElements = canvasElement.querySelectorAll<HTMLElement>('.d1-mask')
    await expect(maskElements.length).toBe(3)

    const rubberInput = maskElements[0].querySelector<HTMLInputElement>('.d1-mask__input')
    await expect(rubberInput?.value).toBe('12-345')

    const currencyInput = maskElements[1].querySelector<HTMLInputElement>('.d1-mask__input')
    await expect(currencyInput?.value).not.toContain('$')

    const fullOnlyInput = canvasElement.querySelector<HTMLInputElement>('input[aria-label="Full only test"]')
    const fullOnlyOutput = canvasElement.querySelector<HTMLElement>('.full-only-output')

    await step('Partial input must not emit fullOnly value', async () => {
      await userEvent.click(fullOnlyInput!)
      await userEvent.type(fullOnlyInput!, '12')
      await new Promise(resolve => setTimeout(resolve, 120))
    })
    await expect(fullOnlyOutput).toHaveTextContent('')

    await step('Complete input emits fullOnly value', async () => {
      await userEvent.type(fullOnlyInput!, '34')
      await new Promise(resolve => setTimeout(resolve, 120))
    })
    await expect(fullOnlyOutput).toHaveTextContent('1234')
  }
}`,...B.parameters?.docs?.source}}}})))()}export{L as a,N as c,j as d,I as f,C as h,F as i,P as l,S as m,O as n,R as o,H as p,k as r,M as s,w as t,A as u};