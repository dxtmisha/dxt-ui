import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Rn as r,Rt as i,Tn as a,bn as o,f as s,gn as c,jn as l,mn as u,s as ee,vn as d,vr as te,y as ne,yr as re}from"./iframe-DVSrIVEG.js";import{t as ie}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as f,t as ae}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as oe,t as se}from"./ModelInclude-DKfzDxuS-DHVMNB59.js";import{d as ce,f as le,n as p,o as m,s as h,t as g}from"./wiki-DjMatuzr.js";import{n as _,t as v}from"./D1Skeleton-F1XB6x8C.js";import{a as ue,o as y}from"./D1FieldMessage-Ciq21YUq.js";import{n as de,t as et}from"./FieldMessage-DS--Z2fC.js";import{a as tt,o as b}from"./D1FieldLabel-DmLhBA8N.js";import{n as nt,t as rt}from"./FieldLabel-D-blRTIS.js";import{a as it,n as at,o as x,t as ot}from"./D1InputCodeItem-Cr6pp34C.js";var S,C,w;function T(){return(T=e((()=>{u(),s(),ae(),se(),tt(),ue(),it(),S=class extends ne{value=r(``);stopWatch;stopWatchLength;constructorItems={fieldLabel:{item:b,canCreate:()=>b.is(this.props,void 0,this.slots)||!!this.props.loading,parameters:()=>[this.props,this.naming,this.components,()=>({loading:this.props.loading})]},fieldMessage:{item:y,canCreate:()=>y.is(this.props),parameters:()=>[this.props,this.naming,this.components]},inputCodeItem:{item:x,parameters:()=>[this.props,this.naming,this.components,this.onInput]},model:{item:oe,parameters:()=>[`value`,this.emits]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.value.value=this.props.value??this.props.modelValue??``}get aria(){let e=b.is(this.props,void 0,this.slots);return{...f.role(`group`),...f.labelledby(e?this.callInstance(`fieldLabel`,e=>e.labelId):void 0),...f.describedby(this.callInstance(`fieldMessage`,e=>e.id))}}get expose(){return{getValue:()=>this.value.value,set:this.set,reset:()=>this.i(`inputCodeItem`).resetValue(),focus:()=>this.i(`inputCodeItem`).focus()}}isValidation(){return i(this.props.validation||this.callInstance(`fieldMessage`,e=>e.validation))}set=e=>{let t=this.i(`inputCodeItem`);t.update(String(e),!1),t.onInput()};update=(e=!1)=>{let t=this.props.value??this.props.modelValue??``;this.value.value=t,this.i(`inputCodeItem`).update(t,e)};onInput=e=>{this.value.value!==e&&(this.value.value=e,this.i(`model`).emit(e),this.emits?.(`input`,e))};onMounted=()=>{this.update(!1),this.stopWatch?.(),this.stopWatch=l([()=>this.props.value,()=>this.props.modelValue],()=>this.update(!1)),this.stopWatchLength?.(),this.stopWatchLength=l(()=>this.props.length,()=>this.syncLength(),{flush:`post`})};onUnmounted=()=>{this.stopWatch?.(),this.stopWatch=void 0,this.stopWatchLength?.(),this.stopWatchLength=void 0};syncLength=()=>{this.i(`inputCodeItem`).update(this.value.value,!1)}},C={length:4,match:/[0-9]/,autocomplete:`one-time-code`,inputMode:`numeric`},w=class extends ee{item;constructor(e,t,n,r=S){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderContext=()=>o(`div`,this.getKeyClass(`context`),this.renderItems());renderInput=()=>i(this.props.name)?[o(`input`,{key:`input`,type:`hidden`,name:this.props.name,value:this.item.value.value,disabled:this.props.disabled})]:[];renderItems=()=>{let e=[],t=this.item.i(`inputCodeItem`),n=this.props.length??C.length,r=this.item.isValidation();t.reset();for(let i=0;i<n;i++)e.push(...t.renderItem(i,!0,this.props.success,r));return e};initExpose(){return this.item.expose}initClasses(){return{main:{},context:this.naming.getSubClass(`context`)}}initStyles(){return{}}initRender(){let e=[...this.item.callInstance(`fieldLabel`,e=>e.render(this.slots,void 0,()=>e.is||!!this.slots?.label||!!this.props.loading),[]),this.renderContext(),...this.item.callInstance(`fieldMessage`,e=>e.render(),[]),...this.renderInput()];return o(`div`,n(this.getAttrs(),this.item.aria,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),e)}}})))()}var E;function D(){return(D=e((()=>{at(),E=ot})))()}var O;function k(){return(k=e((()=>{T(),O={...C}})))()}var A;function j(){return(j=e((()=>{u(),T(),nt(),de(),D(),k(),A=d({name:`D1InputCode`,inheritAttrs:!1,__name:`D1InputCode`,props:a({isSkeleton:{type:Boolean},disabled:{type:Boolean},hide:{type:Boolean},name:{},autocomplete:{},match:{},inputMode:{},placeholder:{},itemAttrs:{},label:{},labelId:{},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},success:{type:Boolean},loading:{type:Boolean},value:{},length:{},validation:{type:Boolean}},O),emits:[`update:value`,`update:modelValue`,`input`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=c(()=>({main:{"d1-inputCode":!0,"d1-inputCode--validation":i.validation}})),o=c(()=>({})),s=new w(`d1.inputCode`,i,{emits:r,classes:a,styles:o,components:{inputCodeItem:E,fieldLabel:rt,fieldMessage:et}}),l=s.render();return t(s.expose()),l}})})))()}var M;function N(){return(N=e((()=>{j(),M=A})))()}var P,F,I,L;function R(){return(R=e((()=>{g(),k(),P=[{name:`autocomplete`,type:`string`},{name:`disabled`,type:`boolean`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`forceShowMessage`,type:`boolean`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`hide`,type:`boolean`},{name:`inputMode`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<InputCodeItemProps>`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`length`,type:`number`},{name:`loading`,type:`boolean`},{name:`match`,type:`RegExp`},{name:`modelValue`,type:`string`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`((value: string) => void)`},{name:`onUpdate:value`,type:`((value: string) => void)`},{name:`placeholder`,type:`string`},{name:`success`,type:`boolean`},{name:`validation`,type:`boolean`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`string`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],F=[{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]}],I=[{name:`input`,description:`Event triggered on value change / Событие, вызываемое при изменении значения`,properties:[{name:`value`,type:`string`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]}],L={component:`InputCode`,props:P,slots:F,events:I,defaults:O,wikiDesign:p}})))()}var z;function B(){return(B=e((()=>{le(),m(),R(),z=new ce(L.component,L.props,L.defaults,L.wikiDesign,h,ie)})))()}var st=t({InputCode:()=>K,InputCodeLabelSlot:()=>J,InputCodeSkeleton:()=>Y,InputCodeTestLengthAndExpose:()=>Z,InputCodeTestStatesAndValidation:()=>X,InputCodeVModel:()=>q,__namedExportsOrder:()=>Q,default:()=>G}),V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{te(),N(),B(),_(),u(),re(),{expect:V,within:H,userEvent:U,waitFor:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/InputCode`,component:M,parameters:{design:`d1`,docs:{description:{component:z.getDescription()}}},argTypes:z.getWiki(),args:z.getValues()},K={render:e=>({components:{D1InputCode:M},setup:()=>({args:e}),template:`
      <D1InputCode v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-inputCode`);await V(t).toBeInTheDocument(),await V(t).toHaveAttribute(`role`,`group`);let n=e.querySelectorAll(`input:not([type="hidden"])`);await V(n.length).toBe(4),await V(t?.contains(document.activeElement)).toBe(!1)}},q={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1InputCode:M},setup(){return{codeValue:r(`1234`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="input-code-vmodel-value">Current value: {{ codeValue }}</span>
            <button type="button" class="wiki-storybook-button" @click="codeValue = '4321'">Set 4321</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button-warning" @click="codeValue = ''">Clear</button>
          </div>
          <D1InputCode
            v-model="codeValue"
            label="Code input"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e);await t(`Reflects initial v-model value in inputs without stealing focus`,async()=>{let t=e.querySelector(`.d1-inputCode`),n=e.querySelectorAll(`input`);await V(n.length).toBe(4),await V(n[0].value).toBe(`1`),await V(n[3].value).toBe(`4`),await V(t?.contains(document.activeElement)).toBe(!1)}),await t(`Updates inputs when v-model changes externally`,async()=>{await U.click(n.getByRole(`button`,{name:`Set 4321`})),await W(async()=>{let t=e.querySelectorAll(`input`);await V(n.getByTestId(`input-code-vmodel-value`)).toHaveTextContent(`Current value: 4321`),await V(t[0].value).toBe(`4`),await V(t[3].value).toBe(`1`)}),await U.click(n.getByRole(`button`,{name:`Clear`})),await W(async()=>{let t=e.querySelectorAll(`input`);await V(n.getByTestId(`input-code-vmodel-value`)).toHaveTextContent(`Current value:`),await V(t[0].value).toBe(``)})})}},J={name:`Пользовательский слот метки (#label)`,render:()=>({components:{D1InputCode:M},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputCode
            data-testid="input-code-slot-only"
            label-id="input-code-slot-only-label"
            helper-id="input-code-slot-only-helper"
            helper-message="Linked via aria-labelledby and aria-describedby"
          >
            <template #label>
              <span>Custom <strong>Slotted</strong> Verification Code</span>
            </template>
          </D1InputCode>
          <D1InputCode
            data-testid="input-code-slot-combined"
            label="Prefix: "
            label-id="input-code-slot-combined-label"
          >
            <template #label>
              <span>Combined Label Slot</span>
            </template>
          </D1InputCode>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="input-code-slot-only"]`);await V(t).toHaveAttribute(`role`,`group`),await V(t).toHaveAttribute(`aria-labelledby`,`input-code-slot-only-label`),await V(t).toHaveAttribute(`aria-describedby`,`input-code-slot-only-helper`),await V(t?.querySelector(`#input-code-slot-only-label strong`)).toHaveTextContent(`Slotted`);let n=e.querySelector(`[data-testid="input-code-slot-combined"]`);await V(n).toHaveAttribute(`aria-labelledby`,`input-code-slot-combined-label`),await V(n?.querySelector(`#input-code-slot-combined-label`)).toHaveTextContent(`Prefix: Combined Label Slot`)}},Y={name:`Скелетон`,render:()=>({components:{D1InputCode:M,D1Skeleton:v},template:`
        
        <D1Skeleton :active="true" style="max-width:320px">
          <D1InputCode
            isSkeleton
            label="Loading field"
            helperMessage="This field is loading..."
          />
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`input`);await V(t.length).toBe(4);let n=e.querySelector(`[role="group"]`);await V(n).toBeInTheDocument()}},X={name:`Тест: Состояния, валидация, предупреждение, загрузка, скрытие, отключение, атрибуты и фильтр`,render:()=>({components:{D1InputCode:M},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputCode
            data-testid="input-code-test-validation"
            label="Verification"
            label-id="input-code-test-label-id"
            :validation="true"
            validation-message="<strong>Incorrect</strong> code"
            validation-id="input-code-test-validation-id"
            :has-html-code="true"
            helper-message="Enter 4 digits"
            helper-id="input-code-test-helper-id"
            :field-label-attrs="{ 'data-label-custom': 'yes' }"
            :field-message-attrs="{ 'data-message-custom': 'yes' }"
          />
          <D1InputCode
            data-testid="input-code-test-warning"
            label="Warning state"
            :warning="true"
            warning-message="2 attempts remaining"
            warning-id="input-code-test-warning-id"
          />
          <D1InputCode
            data-testid="input-code-test-success"
            label="Confirmed"
            value="1234"
            :success="true"
            :loading="true"
          />
          <D1InputCode
            data-testid="input-code-test-loading-only"
            :loading="true"
            helper-message="Verifying without label"
          />
          <D1InputCode
            data-testid="input-code-test-disabled"
            label="Locked"
            :disabled="true"
            :force-show-message="true"
            helper-message="Temporarily locked"
          />
          <D1InputCode
            data-testid="input-code-test-alpha"
            :hide="true"
            :match="/[a-zA-Z0-9]/"
            input-mode="text"
            autocomplete="off"
            placeholder="A"
            name="pin"
            :item-attrs="{ 'data-item-custom': 'yes' }"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="input-code-test-validation"]`);await V(n).toHaveAttribute(`role`,`group`),await V(n).toHaveAttribute(`aria-labelledby`,`input-code-test-label-id`),await V(n).toHaveAttribute(`aria-describedby`,`input-code-test-helper-id input-code-test-validation-id`),await V(n).toHaveClass(`d1-inputCode--validation`),await V(n?.querySelector(`input`)).toHaveAttribute(`aria-invalid`,`true`),await V(n?.querySelector(`[data-label-custom="yes"]`)).toBeInTheDocument(),await V(n?.querySelector(`[data-message-custom="yes"] strong`)).toHaveTextContent(`Incorrect`);let r=e.querySelector(`[data-testid="input-code-test-warning"]`);await V(r).toHaveAttribute(`aria-describedby`,`input-code-test-warning-id`),await V(r).toHaveTextContent(`2 attempts remaining`);let i=e.querySelector(`[data-testid="input-code-test-loading-only"]`);await V(i).not.toHaveAttribute(`aria-labelledby`),await V(i).toHaveTextContent(`Verifying without label`);let a=e.querySelector(`[data-testid="input-code-test-disabled"]`);await V(a?.querySelector(`input`)).toHaveAttribute(`aria-disabled`,`true`),await V(a).toHaveTextContent(`Temporarily locked`);let o=e.querySelector(`[data-testid="input-code-test-alpha"]`),s=o?.querySelectorAll(`input`),c=s?.[0];await V(c).toHaveAttribute(`inputmode`,`text`),await V(c).toHaveAttribute(`autocomplete`,`off`),await V(o?.querySelector(`[data-item-custom="yes"]`)).toBeInTheDocument(),await t(`Filters disallowed symbols via match regex and updates hidden form input`,async()=>{await U.click(c),await U.keyboard(`!A9`),await W(async()=>{await V((s?.[0]).value).toBe(`A`),await V((s?.[1]).value).toBe(`9`);let e=o?.querySelector(`input[type="hidden"][name="pin"]`);await V(e).toBeInTheDocument(),await V(e?.value).toBe(`A9`),await V(c).not.toHaveAttribute(`name`)})})}},Z={name:`Тест: Динамическая длина, одиночный эмит модели, событие input и expose API`,render:()=>({components:{D1InputCode:M},setup(){let e=r(null),t=r(6),n=r(``),i=r(0),a=r(``),o=r(``);return{codeReference:e,currentLength:t,modelCode:n,modelEmitCount:i,latestInput:a,readValue:o,onUpdateModelValue:e=>{n.value=e,i.value+=1},onInput:e=>{a.value=e},callSet:()=>{e.value?.set(`654321`),o.value=e.value?.getValue()??``},callExternalUpdate:()=>{n.value=`112233`},callReset:()=>{e.value?.reset(),o.value=e.value?.getValue()??``},callFocus:()=>{e.value?.focus()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="callSet">Set 654321</button>
            <button type="button" class="wiki-storybook-button" @click="currentLength = 4">Length 4</button>
            <button type="button" class="wiki-storybook-button" @click="currentLength = 6">Length 6</button>
            <button type="button" class="wiki-storybook-button" @click="callExternalUpdate">External 112233</button>
            <button type="button" class="wiki-storybook-button" @click="callReset">Reset</button>
            <button type="button" class="wiki-storybook-button" @click="callFocus">Focus</button>
          </div>
          <span data-testid="input-code-test-expose-read">{{ readValue }}</span>
          <span data-testid="input-code-test-input-log">{{ latestInput }}</span>
          <span data-testid="input-code-test-emit-count">{{ modelEmitCount }}</span>
          <D1InputCode
            ref="codeReference"
            :model-value="modelCode"
            :length="currentLength"
            label="Security PIN"
            @update:model-value="onUpdateModelValue"
            @input="onInput"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e);await V(e.querySelectorAll(`input`).length).toBe(6),await t(`Calls expose set and verifies getValue, DOM, input event and single model emit`,async()=>{await U.click(n.getByRole(`button`,{name:`Set 654321`})),await W(async()=>{let t=e.querySelectorAll(`input`);await V(t[0].value).toBe(`6`),await V(t[5].value).toBe(`1`),await V(n.getByTestId(`input-code-test-expose-read`)).toHaveTextContent(`654321`),await V(n.getByTestId(`input-code-test-input-log`)).toHaveTextContent(`654321`),await V(n.getByTestId(`input-code-test-emit-count`)).toHaveTextContent(`1`)})}),await t(`Switches length dynamically between 4 and 6 preserving values without stealing focus`,async()=>{await U.click(n.getByRole(`button`,{name:`Length 4`})),await W(async()=>{let t=e.querySelectorAll(`input`);await V(t.length).toBe(4),await V(t[0].value).toBe(`6`),await V(t[3].value).toBe(`3`)}),await U.click(n.getByRole(`button`,{name:`Length 6`})),await W(async()=>{let t=e.querySelectorAll(`input`);await V(t.length).toBe(6),await V(t[4].value).toBe(`2`),await V(t[5].value).toBe(`1`)})}),await t(`Applies external model update without reverse model emit`,async()=>{await U.click(n.getByRole(`button`,{name:`External 112233`})),await W(async()=>{let t=e.querySelectorAll(`input`);await V(t[0].value).toBe(`1`),await V(t[5].value).toBe(`3`),await V(n.getByTestId(`input-code-test-emit-count`)).toHaveTextContent(`1`)})}),await t(`Resets, focuses and emits once per typed digit`,async()=>{await U.click(n.getByRole(`button`,{name:`Reset`})),await W(async()=>{let t=e.querySelectorAll(`input`);await V(t[0].value).toBe(``),await V(n.getByTestId(`input-code-test-expose-read`)).toHaveTextContent(``)}),await U.click(n.getByRole(`button`,{name:`Focus`}));let t=e.querySelectorAll(`input`);await V(document.activeElement).toBe(t[0]),await U.keyboard(`73`),await W(async()=>{await V(t[0].value).toBe(`7`),await V(t[1].value).toBe(`3`),await V(n.getByTestId(`input-code-test-emit-count`)).toHaveTextContent(`4`)})})}},Q=[`InputCode`,`InputCodeVModel`,`InputCodeLabelSlot`,`InputCodeSkeleton`,`InputCodeTestStatesAndValidation`,`InputCodeTestLengthAndExpose`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputCode },
    setup: () => ({ args }),
    template: \`
      <D1InputCode v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-inputCode')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'group')
    const inputs = canvasElement.querySelectorAll('input:not([type="hidden"])')
    await expect(inputs.length).toBe(4)
    await expect(component?.contains(document.activeElement)).toBe(false)
  }
  // :story-main [!] System label / Системная метка
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1InputCode },
    setup() {
      const codeValue = ref('1234')
      return { codeValue }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="input-code-vmodel-value">Current value: {{ codeValue }}</span>
            <button type="button" class="wiki-storybook-button" @click="codeValue = '4321'">Set 4321</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button-warning" @click="codeValue = ''">Clear</button>
          </div>
          <D1InputCode
            v-model="codeValue"
            label="Code input"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Reflects initial v-model value in inputs without stealing focus', async () => {
      const component = canvasElement.querySelector('.d1-inputCode')
      const inputs = canvasElement.querySelectorAll('input')
      await expect(inputs.length).toBe(4)
      await expect((inputs[0] as HTMLInputElement).value).toBe('1')
      await expect((inputs[3] as HTMLInputElement).value).toBe('4')
      await expect(component?.contains(document.activeElement)).toBe(false)
    })
    await step('Updates inputs when v-model changes externally', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set 4321' }))
      await waitFor(async () => {
        const inputs = canvasElement.querySelectorAll('input')
        await expect(canvas.getByTestId('input-code-vmodel-value')).toHaveTextContent('Current value: 4321')
        await expect((inputs[0] as HTMLInputElement).value).toBe('4')
        await expect((inputs[3] as HTMLInputElement).value).toBe('1')
      })
      await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
      await waitFor(async () => {
        const inputs = canvasElement.querySelectorAll('input')
        await expect(canvas.getByTestId('input-code-vmodel-value')).toHaveTextContent('Current value:')
        await expect((inputs[0] as HTMLInputElement).value).toBe('')
      })
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Пользовательский слот метки (#label)',
  render: () => ({
    components: { D1InputCode },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputCode
            data-testid="input-code-slot-only"
            label-id="input-code-slot-only-label"
            helper-id="input-code-slot-only-helper"
            helper-message="Linked via aria-labelledby and aria-describedby"
          >
            <template #label>
              <span>Custom <strong>Slotted</strong> Verification Code</span>
            </template>
          </D1InputCode>
          <D1InputCode
            data-testid="input-code-slot-combined"
            label="Prefix: "
            label-id="input-code-slot-combined-label"
          >
            <template #label>
              <span>Combined Label Slot</span>
            </template>
          </D1InputCode>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const slotOnlyGroup = canvasElement.querySelector('[data-testid="input-code-slot-only"]')
    await expect(slotOnlyGroup).toHaveAttribute('role', 'group')
    await expect(slotOnlyGroup).toHaveAttribute('aria-labelledby', 'input-code-slot-only-label')
    await expect(slotOnlyGroup).toHaveAttribute('aria-describedby', 'input-code-slot-only-helper')
    await expect(slotOnlyGroup?.querySelector('#input-code-slot-only-label strong')).toHaveTextContent('Slotted')

    const slotCombinedGroup = canvasElement.querySelector('[data-testid="input-code-slot-combined"]')
    await expect(slotCombinedGroup).toHaveAttribute('aria-labelledby', 'input-code-slot-combined-label')
    await expect(slotCombinedGroup?.querySelector('#input-code-slot-combined-label')).toHaveTextContent('Prefix: Combined Label Slot')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1InputCode, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true" style="max-width:320px">
          <D1InputCode
            isSkeleton
            label="Loading field"
            helperMessage="This field is loading..."
          />
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const inputs = canvasElement.querySelectorAll('input')
    await expect(inputs.length).toBe(4)
    const group = canvasElement.querySelector('[role="group"]')
    await expect(group).toBeInTheDocument()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, валидация, предупреждение, загрузка, скрытие, отключение, атрибуты и фильтр',
  render: () => ({
    components: { D1InputCode },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputCode
            data-testid="input-code-test-validation"
            label="Verification"
            label-id="input-code-test-label-id"
            :validation="true"
            validation-message="<strong>Incorrect</strong> code"
            validation-id="input-code-test-validation-id"
            :has-html-code="true"
            helper-message="Enter 4 digits"
            helper-id="input-code-test-helper-id"
            :field-label-attrs="{ 'data-label-custom': 'yes' }"
            :field-message-attrs="{ 'data-message-custom': 'yes' }"
          />
          <D1InputCode
            data-testid="input-code-test-warning"
            label="Warning state"
            :warning="true"
            warning-message="2 attempts remaining"
            warning-id="input-code-test-warning-id"
          />
          <D1InputCode
            data-testid="input-code-test-success"
            label="Confirmed"
            value="1234"
            :success="true"
            :loading="true"
          />
          <D1InputCode
            data-testid="input-code-test-loading-only"
            :loading="true"
            helper-message="Verifying without label"
          />
          <D1InputCode
            data-testid="input-code-test-disabled"
            label="Locked"
            :disabled="true"
            :force-show-message="true"
            helper-message="Temporarily locked"
          />
          <D1InputCode
            data-testid="input-code-test-alpha"
            :hide="true"
            :match="/[a-zA-Z0-9]/"
            input-mode="text"
            autocomplete="off"
            placeholder="A"
            name="pin"
            :item-attrs="{ 'data-item-custom': 'yes' }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const validationGroup = canvasElement.querySelector('[data-testid="input-code-test-validation"]')
    await expect(validationGroup).toHaveAttribute('role', 'group')
    await expect(validationGroup).toHaveAttribute('aria-labelledby', 'input-code-test-label-id')
    await expect(validationGroup).toHaveAttribute('aria-describedby', 'input-code-test-helper-id input-code-test-validation-id')
    await expect(validationGroup).toHaveClass('d1-inputCode--validation')
    await expect(validationGroup?.querySelector('input')).toHaveAttribute('aria-invalid', 'true')
    await expect(validationGroup?.querySelector('[data-label-custom="yes"]')).toBeInTheDocument()
    await expect(validationGroup?.querySelector('[data-message-custom="yes"] strong')).toHaveTextContent('Incorrect')

    const warningGroup = canvasElement.querySelector('[data-testid="input-code-test-warning"]')
    await expect(warningGroup).toHaveAttribute('aria-describedby', 'input-code-test-warning-id')
    await expect(warningGroup).toHaveTextContent('2 attempts remaining')

    const loadingOnlyGroup = canvasElement.querySelector('[data-testid="input-code-test-loading-only"]')
    await expect(loadingOnlyGroup).not.toHaveAttribute('aria-labelledby')
    await expect(loadingOnlyGroup).toHaveTextContent('Verifying without label')

    const disabledGroup = canvasElement.querySelector('[data-testid="input-code-test-disabled"]')
    await expect(disabledGroup?.querySelector('input')).toHaveAttribute('aria-disabled', 'true')
    await expect(disabledGroup).toHaveTextContent('Temporarily locked')

    const alphaGroup = canvasElement.querySelector('[data-testid="input-code-test-alpha"]')
    const alphaInputs = alphaGroup?.querySelectorAll('input')
    const firstAlphaInput = alphaInputs?.[0] as HTMLInputElement
    await expect(firstAlphaInput).toHaveAttribute('inputmode', 'text')
    await expect(firstAlphaInput).toHaveAttribute('autocomplete', 'off')
    await expect(alphaGroup?.querySelector('[data-item-custom="yes"]')).toBeInTheDocument()

    await step('Filters disallowed symbols via match regex and updates hidden form input', async () => {
      await userEvent.click(firstAlphaInput)
      await userEvent.keyboard('!A9')
      await waitFor(async () => {
        await expect((alphaInputs?.[0] as HTMLInputElement).value).toBe('A')
        await expect((alphaInputs?.[1] as HTMLInputElement).value).toBe('9')
        const hiddenInput = alphaGroup?.querySelector('input[type="hidden"][name="pin"]') as HTMLInputElement | null
        await expect(hiddenInput).toBeInTheDocument()
        await expect(hiddenInput?.value).toBe('A9')
        await expect(firstAlphaInput).not.toHaveAttribute('name')
      })
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Динамическая длина, одиночный эмит модели, событие input и expose API',
  render: () => ({
    components: { D1InputCode },
    setup() {
      const codeReference = ref<InputCodeExpose | null>(null)
      const currentLength = ref<number>(6)
      const modelCode = ref<string>('')
      const modelEmitCount = ref<number>(0)
      const latestInput = ref<string>('')
      const readValue = ref<string>('')
      const onUpdateModelValue = (value: string) => {
        modelCode.value = value
        modelEmitCount.value += 1
      }
      const onInput = (value: string) => {
        latestInput.value = value
      }
      const callSet = () => {
        codeReference.value?.set('654321')
        readValue.value = codeReference.value?.getValue() ?? ''
      }
      const callExternalUpdate = () => {
        modelCode.value = '112233'
      }
      const callReset = () => {
        codeReference.value?.reset()
        readValue.value = codeReference.value?.getValue() ?? ''
      }
      const callFocus = () => {
        codeReference.value?.focus()
      }
      return {
        codeReference,
        currentLength,
        modelCode,
        modelEmitCount,
        latestInput,
        readValue,
        onUpdateModelValue,
        onInput,
        callSet,
        callExternalUpdate,
        callReset,
        callFocus
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="callSet">Set 654321</button>
            <button type="button" class="wiki-storybook-button" @click="currentLength = 4">Length 4</button>
            <button type="button" class="wiki-storybook-button" @click="currentLength = 6">Length 6</button>
            <button type="button" class="wiki-storybook-button" @click="callExternalUpdate">External 112233</button>
            <button type="button" class="wiki-storybook-button" @click="callReset">Reset</button>
            <button type="button" class="wiki-storybook-button" @click="callFocus">Focus</button>
          </div>
          <span data-testid="input-code-test-expose-read">{{ readValue }}</span>
          <span data-testid="input-code-test-input-log">{{ latestInput }}</span>
          <span data-testid="input-code-test-emit-count">{{ modelEmitCount }}</span>
          <D1InputCode
            ref="codeReference"
            :model-value="modelCode"
            :length="currentLength"
            label="Security PIN"
            @update:model-value="onUpdateModelValue"
            @input="onInput"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvasElement.querySelectorAll('input').length).toBe(6)

    await step('Calls expose set and verifies getValue, DOM, input event and single model emit', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set 654321' }))
      await waitFor(async () => {
        const inputs = canvasElement.querySelectorAll('input')
        await expect((inputs[0] as HTMLInputElement).value).toBe('6')
        await expect((inputs[5] as HTMLInputElement).value).toBe('1')
        await expect(canvas.getByTestId('input-code-test-expose-read')).toHaveTextContent('654321')
        await expect(canvas.getByTestId('input-code-test-input-log')).toHaveTextContent('654321')
        await expect(canvas.getByTestId('input-code-test-emit-count')).toHaveTextContent('1')
      })
    })

    await step('Switches length dynamically between 4 and 6 preserving values without stealing focus', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Length 4' }))
      await waitFor(async () => {
        const inputs = canvasElement.querySelectorAll('input')
        await expect(inputs.length).toBe(4)
        await expect((inputs[0] as HTMLInputElement).value).toBe('6')
        await expect((inputs[3] as HTMLInputElement).value).toBe('3')
      })
      await userEvent.click(canvas.getByRole('button', { name: 'Length 6' }))
      await waitFor(async () => {
        const inputs = canvasElement.querySelectorAll('input')
        await expect(inputs.length).toBe(6)
        await expect((inputs[4] as HTMLInputElement).value).toBe('2')
        await expect((inputs[5] as HTMLInputElement).value).toBe('1')
      })
    })

    await step('Applies external model update without reverse model emit', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'External 112233' }))
      await waitFor(async () => {
        const inputs = canvasElement.querySelectorAll('input')
        await expect((inputs[0] as HTMLInputElement).value).toBe('1')
        await expect((inputs[5] as HTMLInputElement).value).toBe('3')
        await expect(canvas.getByTestId('input-code-test-emit-count')).toHaveTextContent('1')
      })
    })

    await step('Resets, focuses and emits once per typed digit', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Reset' }))
      await waitFor(async () => {
        const inputs = canvasElement.querySelectorAll('input')
        await expect((inputs[0] as HTMLInputElement).value).toBe('')
        await expect(canvas.getByTestId('input-code-test-expose-read')).toHaveTextContent('')
      })
      await userEvent.click(canvas.getByRole('button', { name: 'Focus' }))
      const inputs = canvasElement.querySelectorAll('input')
      await expect(document.activeElement).toBe(inputs[0])
      await userEvent.keyboard('73')
      await waitFor(async () => {
        await expect((inputs[0] as HTMLInputElement).value).toBe('7')
        await expect((inputs[1] as HTMLInputElement).value).toBe('3')
        await expect(canvas.getByTestId('input-code-test-emit-count')).toHaveTextContent('4')
      })
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{q as a,B as c,Y as i,K as n,$ as o,J as r,z as s,st as t};