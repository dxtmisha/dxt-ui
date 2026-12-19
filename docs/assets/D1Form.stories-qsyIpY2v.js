import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,An as r,Bn as i,En as a,Rn as o,Tn as s,Un as c,Zt as l,an as u,at as d,bn as ee,f as te,gn as ne,jn as f,mn as p,s as re,u as m,vn as ie,vr as ae,y as oe,yn as h,yr as se,yt as ce}from"./iframe-DVSrIVEG.js";import{t as le}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as ue,t as de}from"./ModelInclude-DKfzDxuS-DHVMNB59.js";import{d as et,f as tt,n as nt,o as rt,s as it,t as at}from"./wiki-DjMatuzr.js";import{n as ot,t as g}from"./D1Button-DbGFmBiT.js";import{n as st,t as _}from"./D1Input-BOnvKz8r.js";import{u as ct}from"./FieldValueInclude-S8eTHCVt-BOQ75YtJ.js";function v(e,t,n){t===`__proto__`?Object.defineProperty(e,t,{value:n,enumerable:!0,writable:!0,configurable:!0}):e[t]=n}var y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{p(),ce(),te(),ct(),de(),y=class{item=i([]);isError(){return this.item.value.some(e=>u(e.checkValidity)&&!e.checkValidity()||e.data?.status===!1)}get(){return this.item}getById(e){return this.item.value.find(t=>t.id===e)}register=e=>{let t=this.item.value,n=t.findIndex(t=>t===e||e.id!==void 0&&t.id===e.id);if(n===-1)this.item.value=[...t,e];else if(t[n]!==e){let r=[...t];r[n]=e,this.item.value=r}};trigger(){return c(this.item),this}unregister=e=>{if(this.item.value.length===0)return;let t=this.item.value.filter(t=>t.id!==e);t.length!==this.item.value.length&&(this.item.value=t)}},b=[`button`,`submit`,`reset`,`image`],x=class extends m{element;constructor(e){super(),this.element=e}item=i({});isError(){return this.element.value?!this.element.value.checkValidity():Object.values(this.item.value).some(e=>e.status===!1)}get(){return this.item.value}getValue(e){return Object.hasOwn(this.item.value,e)?this.item.value[e]?.value:void 0}getValues(){let e={};for(let[t,n]of Object.entries(this.item.value))d(n.value)||v(e,t,n.value);return e}set(e,t){let n=this.element.value;if(n?.elements){let r=n.elements.namedItem(e);l(r,t)&&this.update()}return this}setValues(e){let t=this.element.value;if(t?.elements){let n=!1;for(let[r,i]of Object.entries(e)){let e=t.elements.namedItem(r);l(e,i)&&(n=!0)}n&&this.update()}return this}setValuesAll(e){let t=this.element.value;if(t?.elements){for(let n of Array.from(t.elements))if(`name`in n&&n.name){let t=String(n.name),r=Object.hasOwn(e,t)?e[t]:void 0;l(n,r)}}return this.update(),this}update=()=>{let e={},t=this.element.value;if(t?.elements)for(let n of Array.from(t.elements))this.isInput(n)?v(e,n.name,{value:this.getElementValue(n),validationMessage:n.validationMessage,validity:n.validity,status:n.checkValidity?.()??!0}):this.isInvalidUncheckedRadio(n)&&!Object.hasOwn(e,n.name)&&v(e,n.name,{value:void 0,validationMessage:n.validationMessage,validity:n.validity,status:!1});return this.item.value=e,this};reset=e=>this.setValuesAll(e??{});onMounted=()=>{this.update(),this.stopWatch(),this.registerWatch(f(this.element,()=>{this.update()}))};isInput(e){return!(!(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement)||!e.name||e instanceof HTMLInputElement&&(e.type===`radio`&&!e.checked||n(b,e.type)))}isInvalidUncheckedRadio(e){return e instanceof HTMLInputElement&&e.type===`radio`&&!!e.name&&!e.checked&&e.checkValidity?.()===!1}getElementValue(e){return e instanceof HTMLInputElement&&e.type===`checkbox`?e.checked:e.value}},S=class{elements;constructor(e){this.elements=e}getData(){return this.getDataAndValues().data}getDataAndValues(){let e={},t={};for(let n of this.elements().get().value){let r=this.getElementValue(n),i=n.data!==void 0&&(n.data.value!==void 0||n.data.status===!1);if(i||!d(r)||!Object.hasOwn(e,n.name)){let t=n.data?i?n.data:{...n.data,value:r}:{value:r};v(e,n.name,t)}d(r)||v(t,n.name,r)}return{data:e,values:t}}getValue=e=>{for(let t of this.elements().get().value)if(t.name===e){let e=this.getElementValue(t);if(!d(e))return e}};getValues(){return this.getDataAndValues().values}set(e,t){let n=!1;for(let r of this.elements().get().value)r.name===e&&(this.setElementValue(r,t),n=!0);return n&&this.elements().trigger(),this}setValues(e){let t=!1;for(let n of this.elements().get().value)Object.hasOwn(e,n.name)&&(this.setElementValue(n,e[n.name]),t=!0);return t&&this.elements().trigger(),this}setValuesAll(e){let t=!1;for(let n of this.elements().get().value){let r=Object.hasOwn(e,n.name)?e[n.name]:void 0;r===(u(n.getValue)?n.getValue():void 0)?r===void 0&&n.data!==void 0&&(n.data=void 0,t=!0):(r===void 0?u(n.clear)?(n.data=void 0,n.clear()):this.setElementValue(n,void 0):this.setElementValue(n,r),t=!0)}return t&&this.elements().trigger(),this}updateData=(e,t)=>{let n=this.elements().getById(e);n&&(this.clearByName(n.name,n.id),n.data=t,this.elements().trigger())};reset=e=>this.setValuesAll(e??{});clearByName(e,t){let n=!1;for(let r of this.elements().get().value)r.name===e&&(t===void 0||r.id!==t)&&(this.setElementValue(r,void 0),n=!0);return n&&this.elements().trigger(),this}getElementValue(e){if(e)return e.data!==void 0&&e.data.value!==void 0?e.data.value:u(e.getValue)?e.getValue():void 0}setElementValue(e,t){return e.data=void 0,u(e.setValue)?e.setValue(t):e.value&&(e.value.value=t),this}},C=class extends m{props;elements;native;constructor(e,t,n){super(),this.props=e,this.elements=t,this.native=n}error=o(!1);errors=i({});isError(){return this.props.native?this.native().isError():this.elements().isError()}get(){return this.error.value}getErrors(){return this.errors.value}update=()=>{if(this.props.native)this.error.value=this.isError(),this.errors.value=this.getErrorsNative();else{let{error:e,errors:t}=this.getErrorsElements();this.error.value=e,this.errors.value=t}return this};reset=()=>(this.error.value=!1,this.errors.value={},this);checkValidity=()=>!this.isError();onMounted=()=>{this.update(),this.stopWatch(),this.registerWatch(f([()=>this.props.native,()=>this.props.native?this.native().item.value:this.elements().item.value],()=>{this.update()},{deep:!0}))};getErrorsElements(){let e=!1,t={};for(let n of this.elements().item.value)if(u(n.checkValidity)&&!n.checkValidity()||n.data?.status===!1){e=!0;let r=n.getValidationMessage?.()||n.data?.validationMessage||n.data?.validityMessage||``;v(t,n.name,r)}return{error:e,errors:t}}getErrorsNative(){let e={};for(let[t,n]of Object.entries(this.native().get()))n.status===!1&&v(e,t,n.validationMessage||n.validityMessage||``);return e}},w=class{model;value;emits;constructor(e,t,n){this.model=e,this.value=t,this.emits=n}onChange=e=>{let{data:t,values:n}=this.getData();this.model().emit(n),e&&this.emits?.(`change`,e,t,n),this.emits?.(`changeLite`,t,n),this.emits?.(`changeValues`,n)};onInput=e=>{this.value().update();let{data:t,values:n}=this.getData();this.model().emit(n),e&&this.emits?.(`input`,e,t,n),this.emits?.(`inputLite`,t,n),this.emits?.(`inputValues`,n)};onReset=e=>{e?.preventDefault(),this.value().reset(),e&&this.emits?.(`reset`,e),this.onInput(e),this.onChange(e)};onSubmit=e=>{this.emits?.(`submit`,e)};getData(){return this.value().getDataAndValues()}},T=class{elements;elementsValue;event;constructor(e,t,n){this.elements=e,this.elementsValue=t,this.event=n,h()&&r(`form-element`,{getValue:this.getValue,register:this.register,unregister:this.unregister,updateData:this.updateData})}getValue=e=>this.elementsValue().getValue(e);updateData=(e,t,n)=>{this.elementsValue().updateData(e,t),this.event().onInput(n)};register=e=>{this.elements().register(e)};unregister=e=>{this.elements().unregister(e)}},E=class extends m{props;elements;native;static is(e){return!!(e?.value||e?.modelValue)}cache={};constructor(e,t,n){super(),this.props=e,this.elements=t,this.native=n,this.props.value?this.cache={...this.props.value}:this.props.modelValue&&(this.cache={...this.props.modelValue})}get(){return this.props.native?this.native().getValues():this.elements().getValues()}getCache(){return this.cache}getData(){return this.props.native?this.native().get():this.elements().getData()}getDataAndValues(){if(this.props.native){let e=this.native();return{data:e.get(),values:e.getValues()}}return this.elements().getDataAndValues()}getValue(e){return this.props.native?this.native().getValue(e):this.elements().getValue(e)}set=(e,t)=>{this.props.native?this.native().set(e,t):this.elements().set(e,t)};setValues=e=>{this.props.native?this.native().setValues(e):this.elements().setValues(e)};setValuesAll=e=>{this.props.native?this.native().setValuesAll(e):this.elements().setValuesAll(e)};update=()=>(this.props.native&&this.native().update(),this);reset=()=>{this.props.native?this.native().reset(this.cache):this.elements().reset(this.cache)};onMounted=()=>{Object.keys(this.cache).length>0&&this.setValues(this.cache),this.stopWatch(),this.registerWatch(f(()=>this.props.value,e=>{e&&this.setValuesAll(e)}),f(()=>this.props.modelValue,e=>{e&&this.setValuesAll(e)}))}},D=class extends oe{constructorItems={elements:{item:y},elementsValue:{item:S,parameters:()=>[()=>this.i(`elements`)]},error:{item:C,parameters:()=>[this.props,()=>this.i(`elements`),()=>this.i(`native`)]},event:{item:w,parameters:()=>[()=>this.i(`model`),()=>this.i(`value`),this.emits]},model:{item:ue,parameters:()=>[`value`,this.emits]},native:{item:x,parameters:()=>[this.element]},provide:{item:T,parameters:()=>[()=>this.i(`elements`),()=>this.i(`elementsValue`),()=>this.i(`event`)]},value:{item:E,conditions:()=>E.is(this.props),parameters:()=>[this.props,()=>this.i(`elementsValue`),()=>this.i(`native`)]}};constructor(e,t,n,r,i,a,o,s=!0){super(e,t,n,r,i,a,o,s),h()&&this.i(`provide`)}get binds(){let e=this.i(`event`);return{action:this.props.action,autocomplete:this.props.autocomplete,enctype:this.props.enctype,method:this.props.method,novalidate:!0,target:this.props.target,onChange:e.onChange,onInput:e.onInput,onReset:e.onReset,onSubmit:e.onSubmit}}setValues=e=>{let t=this.i(`value`);t.setValues(e),this.i(`model`).emit({...t.get(),...e})};setValuesAll=e=>{this.i(`value`).setValuesAll(e),this.i(`model`).emit(e)};submit=()=>{let e=this.element.value;e&&(u(e.requestSubmit)?e.requestSubmit():e.submit())}},O={},k=class extends re{item;constructor(e,t,n,r=D){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{checkValidity:()=>this.item.i(`error`).checkValidity(),getValues:()=>this.item.i(`value`).get(),reset:()=>this.item.i(`value`).reset(),set:(e,t)=>this.item.i(`value`).set(e,t),setValues:this.item.setValues,setValuesAll:this.item.setValuesAll,submit:this.item.submit}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){let e=[];return this.initSlot(`header`,e),this.initSlot(`default`,e),this.initSlot(`footer`,e),ee(`form`,a(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),e)}}})))()}var j;function M(){return(M=e((()=>{A(),j={...O}})))()}var N;function P(){return(P=e((()=>{p(),A(),M(),N=ie({name:`D1Form`,inheritAttrs:!1,__name:`D1Form`,props:s({modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},value:{},native:{type:Boolean},action:{},method:{},enctype:{},target:{},autocomplete:{}},j),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`inputValues`,`change`,`changeLite`,`changeValues`,`reset`,`submit`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=ne(()=>({main:{"d1-form":!0}})),o=ne(()=>({})),s=new k(`d1.form`,i,{emits:r,classes:a,styles:o}),c=s.render();return t(s.expose()),c}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{at(),M(),L=[{name:`action`,type:`string`},{name:`autocomplete`,type:`string`},{name:`enctype`,type:`string`},{name:`method`,type:`string`},{name:`modelValue`,type:`FormElementsValues`},{name:`native`,type:`boolean`},{name:`onUpdate:modelValue`,type:`((value: FormElementsValues) => void)`},{name:`onUpdate:value`,type:`((value: FormElementsValues) => void)`},{name:`target`,type:`string`},{name:`value`,type:`FormElementsValues`}],R=[{name:`default`,description:`Default slot for form content and input elements /
Основной слот для содержимого формы и элементов ввода`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`footer`,description:`Footer slot for form actions and buttons /
Слот подвала для действий и кнопок формы`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`header`,description:`Header slot for form title or top controls /
Слот заголовка для названия формы или верхних элементов управления`,properties:[{name:`props`,type:`(any) | undefined`}]}],z=[{name:`change`,description:`Form change event / Событие изменения формы`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`data`,type:`FormElementsData`},{name:`values`,type:`FormElementsValues`}]},{name:`changeLite`,description:`Form change event (lite version) / Событие изменения формы (упрощенная версия)`,properties:[{name:`data`,type:`FormElementsData`},{name:`values`,type:`FormElementsValues`}]},{name:`changeValues`,description:`Form change values event / Событие значений изменения формы`,properties:[{name:`values`,type:`FormElementsValues`}]},{name:`input`,description:`Form input event / Событие ввода формы`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`data`,type:`FormElementsData`},{name:`values`,type:`FormElementsValues`}]},{name:`inputLite`,description:`Form input event (lite version) / Событие ввода формы (упрощенная версия)`,properties:[{name:`data`,type:`FormElementsData`},{name:`values`,type:`FormElementsValues`}]},{name:`inputValues`,description:`Form input values event / Событие значений ввода формы`,properties:[{name:`values`,type:`FormElementsValues`}]},{name:`reset`,description:`Form reset event / Событие сброса формы`,properties:[{name:`event`,type:`Event`}]},{name:`submit`,description:`Form submission event / Событие отправки формы`,properties:[{name:`event`,type:`SubmitEvent`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`FormElementsValues`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`FormElementsValues`}]}],B={component:`Form`,props:L,slots:R,events:z,defaults:j,wikiDesign:nt}})))()}var H;function U(){return(U=e((()=>{tt(),rt(),V(),H=new et(B.component,B.props,B.defaults,B.wikiDesign,it,le)})))()}var lt=t({Form:()=>q,FormBasic:()=>J,FormNative:()=>Y,FormSlots:()=>Z,FormTestAttributesAndExpose:()=>Q,FormVModel:()=>X,__namedExportsOrder:()=>dt,default:()=>ut}),W,G,K,ut,q,J,Y,X,Z,Q,dt;function $(){return($=e((()=>{ae(),I(),U(),st(),ot(),p(),se(),{expect:W,within:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,ut={title:`Ui/Form`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},q={render:e=>({components:{D1Form:F},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-group">
        <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
          <D1Form v-bind="args">
            <template #default>
              <div class="wiki-storybook-flex-column">
                <input class="wiki-storybook-input" name="username" placeholder="Username" />
                <input class="wiki-storybook-input" name="email" type="email" placeholder="Email" />
                <button class="wiki-storybook-button" type="submit">Submit</button>
              </div>
            </template>
          </D1Form>
        </div>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`form.d1-form`);await W(t).toBeInTheDocument(),await W(t).toHaveAttribute(`novalidate`)}},J={name:`Базовая форма`,render:()=>({components:{D1Form:F,D1Input:_,D1Button:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1Form
              action="/api/submit"
              method="post"
            >
              <div class="wiki-storybook-flex-column">
                <D1Input name="username" label="Username" placeholder="Enter username" />
                <D1Input name="email" type="email" label="Email" placeholder="Enter email" />
                <div class="wiki-storybook-flex">
                  <D1Button type="submit">Submit</D1Button>
                  <D1Button type="reset">Reset</D1Button>
                </div>
              </div>
            </D1Form>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`form.d1-form`);await W(t).toBeInTheDocument(),await W(t).toHaveAttribute(`action`,`/api/submit`),await W(t).toHaveAttribute(`method`,`post`)}},Y={name:`Нативные элементы формы`,render:()=>({components:{D1Form:F},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1Form
              :native="true"
            >
              <div class="wiki-storybook-flex-column">
                <label class="wiki-storybook-flex-column">
                  Text:
                  <input class="wiki-storybook-input" name="title" value="Default Title" />
                </label>
                <label class="wiki-storybook-flex-column">
                  Role:
                  <select class="wiki-storybook-input" name="role">
                    <option value="developer">Developer</option>
                    <option value="designer">Designer</option>
                    <option value="manager">Manager</option>
                  </select>
                </label>
                <label class="wiki-storybook-flex-align-center">
                  <input name="subscribe" type="checkbox" checked />
                  Subscribe to newsletter
                </label>
                <div class="wiki-storybook-flex">
                  <button class="wiki-storybook-button" type="submit">Save</button>
                  <button class="wiki-storybook-button" type="reset">Reset</button>
                </div>
              </div>
            </D1Form>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`form.d1-form`);await W(t).toBeInTheDocument();let n=t?.querySelector(`input[name="title"]`);await W(n).toHaveValue(`Default Title`)}},X={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Form:F,D1Input:_,D1Button:g},setup(){return{formValue:o({username:`john_doe`,email:`john@example.com`})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="form-vmodel-display">Current values: <strong>{{ formValue }}</strong></span>
            <button
              class="wiki-storybook-button"
              type="button"
              @click="formValue = { username: 'alice', email: 'alice@example.com' }"
            >
              Set Alice
            </button>
            <button
              class="wiki-storybook-button"
              type="button"
              @click="formValue = {}"
            >
              Clear
            </button>
          </div>

          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Custom Components</div>
              <D1Form v-model="formValue">
                <div class="wiki-storybook-flex-column">
                  <D1Input name="username" label="Username" placeholder="Enter username" />
                  <D1Input name="email" type="email" label="Email" placeholder="Enter email" />
                  <div class="wiki-storybook-flex">
                    <D1Button type="submit">Submit</D1Button>
                    <D1Button type="reset">Reset</D1Button>
                  </div>
                </div>
              </D1Form>
            </div>

            <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Native Elements</div>
              <D1Form
                v-model="formValue"
                :native="true"
              >
                <div class="wiki-storybook-flex-column">
                  <label class="wiki-storybook-flex-column">
                    Username:
                    <input class="wiki-storybook-input" name="username" />
                  </label>
                  <label class="wiki-storybook-flex-column">
                    Email:
                    <input class="wiki-storybook-input" name="email" type="email" />
                  </label>
                  <div class="wiki-storybook-flex">
                    <button class="wiki-storybook-button" type="submit">Submit</button>
                    <button class="wiki-storybook-button" type="reset">Reset</button>
                  </div>
                </div>
              </D1Form>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=G(e);await t(`Update v-model via Set Alice button`,async()=>{await K.click(n.getByRole(`button`,{name:`Set Alice`})),await W(n.getByTestId(`form-vmodel-display`)).toHaveTextContent(`alice`)})}},Z={name:`Использование слотов (header, default, footer)`,render:()=>({components:{D1Form:F},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1Form>
              <template #header>
                <h3>Registration Form</h3>
              </template>
              <template #default>
                <div class="wiki-storybook-flex-column">
                  <input class="wiki-storybook-input" name="firstName" placeholder="First Name" />
                  <input class="wiki-storybook-input" name="lastName" placeholder="Last Name" />
                </div>
              </template>
              <template #footer>
                <div class="wiki-storybook-flex">
                  <button class="wiki-storybook-button" type="reset">Cancel</button>
                  <button class="wiki-storybook-button" type="submit">Register</button>
                </div>
              </template>
            </D1Form>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=G(e);await W(t.getByText(`Registration Form`)).toBeInTheDocument(),await W(t.getByRole(`button`,{name:`Register`})).toBeInTheDocument(),await W(t.getByRole(`button`,{name:`Cancel`})).toBeInTheDocument()}},Q={name:`Тест: Атрибуты формы, методы expose в native-режиме и события submit/reset`,render:()=>({components:{D1Form:F},setup(){let e=o(null),t=o(``),n=o(``),r=o(``);return{formRef:e,snapshot:t,validity:n,lastEvent:r,onApply:()=>{e.value?.set(`title`,`Single Updated`),e.value?.setValues({notes:`Patched Notes`}),t.value=JSON.stringify(e.value?.getValues()??{})},onValidate:()=>{n.value=String(e.value?.checkValidity()??!1)},onReset:()=>{e.value?.reset()},onSubmit:()=>{r.value=`submitted`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Form
            ref="formRef"
            action="/submit-test"
            method="post"
            enctype="multipart/form-data"
            target="_self"
            autocomplete="off"
            :native="true"
            :value="{ title: 'Initial', notes: 'Start' }"
            @submit="onSubmit"
          >
            <div class="wiki-storybook-flex-column">
              <input class="wiki-storybook-input" name="title" required />
              <textarea class="wiki-storybook-input" name="notes" />
              <button class="wiki-storybook-button" type="submit">Submit</button>
            </div>
          </D1Form>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="onApply">Apply Expose</button>
            <button class="wiki-storybook-button" type="button" @click="onValidate">Validate</button>
            <button class="wiki-storybook-button" type="button" @click="onReset">Reset Expose</button>
          </div>
          <span data-testid="form-snapshot">{{ snapshot }}</span>
          <span data-testid="form-validity">{{ validity }}</span>
          <span data-testid="form-submit-event">{{ lastEvent }}</span>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=G(e),r=e.querySelector(`form.d1-form`);await W(r).toHaveAttribute(`action`,`/submit-test`),await W(r).toHaveAttribute(`method`,`post`),await W(r).toHaveAttribute(`enctype`,`multipart/form-data`),await W(r).toHaveAttribute(`target`,`_self`),await W(r).toHaveAttribute(`autocomplete`,`off`),await W(r).toHaveAttribute(`novalidate`),await t(`Apply set() / setValues() / getValues() / checkValidity()`,async()=>{await K.click(n.getByRole(`button`,{name:`Apply Expose`})),await W(n.getByTestId(`form-snapshot`)).toHaveTextContent(`Single Updated`),await W(n.getByTestId(`form-snapshot`)).toHaveTextContent(`Patched Notes`),await K.click(n.getByRole(`button`,{name:`Validate`})),await W(n.getByTestId(`form-validity`)).toHaveTextContent(`true`)}),await t(`Submit native form and emit submit event`,async()=>{await K.click(n.getByRole(`button`,{name:`Submit`})),await W(n.getByTestId(`form-submit-event`)).toHaveTextContent(`submitted`)})}},dt=[`Form`,`FormBasic`,`FormNative`,`FormVModel`,`FormSlots`,`FormTestAttributesAndExpose`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Form },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-group">
        <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
          <D1Form v-bind="args">
            <template #default>
              <div class="wiki-storybook-flex-column">
                <input class="wiki-storybook-input" name="username" placeholder="Username" />
                <input class="wiki-storybook-input" name="email" type="email" placeholder="Email" />
                <button class="wiki-storybook-button" type="submit">Submit</button>
              </div>
            </template>
          </D1Form>
        </div>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const form = canvasElement.querySelector('form.d1-form')
    await expect(form).toBeInTheDocument()
    await expect(form).toHaveAttribute('novalidate')
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Базовая форма',
  render: () => ({
    components: { D1Form, D1Input, D1Button },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1Form
              action="/api/submit"
              method="post"
            >
              <div class="wiki-storybook-flex-column">
                <D1Input name="username" label="Username" placeholder="Enter username" />
                <D1Input name="email" type="email" label="Email" placeholder="Enter email" />
                <div class="wiki-storybook-flex">
                  <D1Button type="submit">Submit</D1Button>
                  <D1Button type="reset">Reset</D1Button>
                </div>
              </div>
            </D1Form>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const form = canvasElement.querySelector('form.d1-form')
    await expect(form).toBeInTheDocument()
    await expect(form).toHaveAttribute('action', '/api/submit')
    await expect(form).toHaveAttribute('method', 'post')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Нативные элементы формы',
  render: () => ({
    components: { D1Form },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1Form
              :native="true"
            >
              <div class="wiki-storybook-flex-column">
                <label class="wiki-storybook-flex-column">
                  Text:
                  <input class="wiki-storybook-input" name="title" value="Default Title" />
                </label>
                <label class="wiki-storybook-flex-column">
                  Role:
                  <select class="wiki-storybook-input" name="role">
                    <option value="developer">Developer</option>
                    <option value="designer">Designer</option>
                    <option value="manager">Manager</option>
                  </select>
                </label>
                <label class="wiki-storybook-flex-align-center">
                  <input name="subscribe" type="checkbox" checked />
                  Subscribe to newsletter
                </label>
                <div class="wiki-storybook-flex">
                  <button class="wiki-storybook-button" type="submit">Save</button>
                  <button class="wiki-storybook-button" type="reset">Reset</button>
                </div>
              </div>
            </D1Form>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const form = canvasElement.querySelector('form.d1-form')
    await expect(form).toBeInTheDocument()
    const titleInput = form?.querySelector('input[name="title"]')
    await expect(titleInput).toHaveValue('Default Title')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Form, D1Input, D1Button },
    setup() {
      return {
        formValue: ref<FormElementsValues>({
          username: 'john_doe',
          email: 'john@example.com'
        })
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="form-vmodel-display">Current values: <strong>{{ formValue }}</strong></span>
            <button
              class="wiki-storybook-button"
              type="button"
              @click="formValue = { username: 'alice', email: 'alice@example.com' }"
            >
              Set Alice
            </button>
            <button
              class="wiki-storybook-button"
              type="button"
              @click="formValue = {}"
            >
              Clear
            </button>
          </div>

          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Custom Components</div>
              <D1Form v-model="formValue">
                <div class="wiki-storybook-flex-column">
                  <D1Input name="username" label="Username" placeholder="Enter username" />
                  <D1Input name="email" type="email" label="Email" placeholder="Enter email" />
                  <div class="wiki-storybook-flex">
                    <D1Button type="submit">Submit</D1Button>
                    <D1Button type="reset">Reset</D1Button>
                  </div>
                </div>
              </D1Form>
            </div>

            <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
              <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Native Elements</div>
              <D1Form
                v-model="formValue"
                :native="true"
              >
                <div class="wiki-storybook-flex-column">
                  <label class="wiki-storybook-flex-column">
                    Username:
                    <input class="wiki-storybook-input" name="username" />
                  </label>
                  <label class="wiki-storybook-flex-column">
                    Email:
                    <input class="wiki-storybook-input" name="email" type="email" />
                  </label>
                  <div class="wiki-storybook-flex">
                    <button class="wiki-storybook-button" type="submit">Submit</button>
                    <button class="wiki-storybook-button" type="reset">Reset</button>
                  </div>
                </div>
              </D1Form>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Update v-model via Set Alice button', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set Alice' }))
      await expect(canvas.getByTestId('form-vmodel-display')).toHaveTextContent('alice')
    })
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов (header, default, footer)',
  render: () => ({
    components: { D1Form },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1Form>
              <template #header>
                <h3>Registration Form</h3>
              </template>
              <template #default>
                <div class="wiki-storybook-flex-column">
                  <input class="wiki-storybook-input" name="firstName" placeholder="First Name" />
                  <input class="wiki-storybook-input" name="lastName" placeholder="Last Name" />
                </div>
              </template>
              <template #footer>
                <div class="wiki-storybook-flex">
                  <button class="wiki-storybook-button" type="reset">Cancel</button>
                  <button class="wiki-storybook-button" type="submit">Register</button>
                </div>
              </template>
            </D1Form>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Registration Form')).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: 'Register' })).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Атрибуты формы, методы expose в native-режиме и события submit/reset',
  render: () => ({
    components: { D1Form },
    setup() {
      const formRef = ref<FormExpose | null>(null)
      const snapshot = ref<string>('')
      const validity = ref<string>('')
      const lastEvent = ref<string>('')
      const onApply = () => {
        formRef.value?.set('title', 'Single Updated')
        formRef.value?.setValues({ notes: 'Patched Notes' })
        snapshot.value = JSON.stringify(formRef.value?.getValues() ?? {})
      }
      const onValidate = () => {
        validity.value = String(formRef.value?.checkValidity() ?? false)
      }
      const onReset = () => {
        formRef.value?.reset()
      }
      const onSubmit = () => {
        lastEvent.value = 'submitted'
      }
      return { formRef, snapshot, validity, lastEvent, onApply, onValidate, onReset, onSubmit }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Form
            ref="formRef"
            action="/submit-test"
            method="post"
            enctype="multipart/form-data"
            target="_self"
            autocomplete="off"
            :native="true"
            :value="{ title: 'Initial', notes: 'Start' }"
            @submit="onSubmit"
          >
            <div class="wiki-storybook-flex-column">
              <input class="wiki-storybook-input" name="title" required />
              <textarea class="wiki-storybook-input" name="notes" />
              <button class="wiki-storybook-button" type="submit">Submit</button>
            </div>
          </D1Form>
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="onApply">Apply Expose</button>
            <button class="wiki-storybook-button" type="button" @click="onValidate">Validate</button>
            <button class="wiki-storybook-button" type="button" @click="onReset">Reset Expose</button>
          </div>
          <span data-testid="form-snapshot">{{ snapshot }}</span>
          <span data-testid="form-validity">{{ validity }}</span>
          <span data-testid="form-submit-event">{{ lastEvent }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const form = canvasElement.querySelector('form.d1-form')
    await expect(form).toHaveAttribute('action', '/submit-test')
    await expect(form).toHaveAttribute('method', 'post')
    await expect(form).toHaveAttribute('enctype', 'multipart/form-data')
    await expect(form).toHaveAttribute('target', '_self')
    await expect(form).toHaveAttribute('autocomplete', 'off')
    await expect(form).toHaveAttribute('novalidate')

    await step('Apply set() / setValues() / getValues() / checkValidity()', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Apply Expose' }))
      await expect(canvas.getByTestId('form-snapshot')).toHaveTextContent('Single Updated')
      await expect(canvas.getByTestId('form-snapshot')).toHaveTextContent('Patched Notes')
      await userEvent.click(canvas.getByRole('button', { name: 'Validate' }))
      await expect(canvas.getByTestId('form-validity')).toHaveTextContent('true')
    })

    await step('Submit native form and emit submit event', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
      await expect(canvas.getByTestId('form-submit-event')).toHaveTextContent('submitted')
    })
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{Z as a,H as c,Y as i,U as l,q as n,X as o,J as r,$ as s,lt as t};