import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as g,Yn as i,dr as a,rr as v,vi as y,yi as c}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as u,r as h,t}from"./form-MGq7sW_O.js";import{n as p,t as m}from"./D1Button-BM7hWH0O.js";import{d,f,n as _,o,s,t as b}from"./wiki-B-HQl-Q9.js";import{n as x,t as S}from"./D1Input-DfekzI8R.js";var C;function w(){return(w=e((()=>{h(),C={...t}})))()}var T;function E(){return(E=e((()=>{g(),h(),w(),T=v({name:`D1Form`,inheritAttrs:!1,__name:`D1Form`,props:a({modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},value:{},native:{type:Boolean},preventSubmit:{type:Boolean},action:{},method:{},enctype:{},target:{},autocomplete:{}},C),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`inputValues`,`change`,`changeLite`,`changeValues`,`reset`,`submit`],setup(e,{expose:r,emit:l}){let g=i(()=>({main:{"d1-form":!0}})),a=i(()=>({})),v=new u(`d1.form`,e,{emits:l,classes:g,styles:a}),y=v.render();return r(v.expose()),y}})})))()}var D;function O(){return(O=e((()=>{E(),D=T})))()}var k,A,j,M;function N(){return(N=e((()=>{b(),w(),k=[{name:`action`,type:`string`},{name:`autocomplete`,type:`string`},{name:`enctype`,type:`string`},{name:`method`,type:`string`},{name:`modelValue`,type:`FormElementsValues`},{name:`native`,type:`boolean`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<FormElementsValues>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<FormElementsValues>`},{name:`preventSubmit`,type:`boolean`},{name:`target`,type:`string`},{name:`value`,type:`FormElementsValues`}],A=[{name:`default`,description:`Default slot for form content and input elements /
Основной слот для содержимого формы и элементов ввода`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`footer`,description:`Footer slot for form actions and buttons /
Слот подвала для действий и кнопок формы`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`header`,description:`Header slot for form title or top controls /
Слот заголовка для названия формы или верхних элементов управления`,properties:[{name:`props`,type:`(any) | undefined`}]}],j=[{name:`change`,description:`Form change event / Событие изменения формы`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`data`,type:`FormElementsData`},{name:`values`,type:`FormElementsValues`}]},{name:`changeLite`,description:`Form change event (lite version) / Событие изменения формы (упрощенная версия)`,properties:[{name:`data`,type:`FormElementsData`},{name:`values`,type:`FormElementsValues`}]},{name:`changeValues`,description:`Form change values event / Событие значений изменения формы`,properties:[{name:`values`,type:`FormElementsValues`}]},{name:`input`,description:`Form input event / Событие ввода формы`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`data`,type:`FormElementsData`},{name:`values`,type:`FormElementsValues`}]},{name:`inputLite`,description:`Form input event (lite version) / Событие ввода формы (упрощенная версия)`,properties:[{name:`data`,type:`FormElementsData`},{name:`values`,type:`FormElementsValues`}]},{name:`inputValues`,description:`Form input values event / Событие значений ввода формы`,properties:[{name:`values`,type:`FormElementsValues`}]},{name:`reset`,description:`Form reset event / Событие сброса формы`,properties:[{name:`event`,type:`Event`}]},{name:`submit`,description:`Form submission event / Событие отправки формы`,properties:[{name:`event`,type:`SubmitEvent`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`FormElementsValues`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`FormElementsValues`}]}],M={component:`Form`,props:k,slots:A,events:j,defaults:C,wikiDesign:_}})))()}var P;function F(){return(F=e((()=>{f(),o(),N(),P=new d(M.component,M.props,M.defaults,M.wikiDesign,s,n)})))()}var I=r({Form:()=>V,FormNative:()=>H,FormSlots:()=>W,FormTestAttributesAndExpose:()=>G,FormVModel:()=>U,__namedExportsOrder:()=>K,default:()=>B}),L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{y(),O(),F(),x(),p(),g(),c(),{expect:L,within:R,userEvent:z}=__STORYBOOK_MODULE_TEST__,B={title:`Ui/Form`,component:D,parameters:{design:`d1`,docs:{description:{component:P.getDescription()}}},argTypes:P.getWiki(),args:P.getValues()},V={render:e=>({components:{D1Form:D},setup:()=>({args:e}),template:`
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
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`form.d1-form`);await L(r).toBeInTheDocument(),await L(r).toHaveAttribute(`novalidate`)}},H={name:`Нативные элементы формы`,render:()=>({components:{D1Form:D},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`form.d1-form`);await L(r).toBeInTheDocument();let l=r?.querySelector(`input[name="title"]`);await L(l).toHaveValue(`Default Title`)}},U={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Form:D,D1Input:S,D1Button:m},setup(){return{formValue:l({username:`john_doe`,email:`john@example.com`})}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:r})=>{let l=R(e);await r(`Update v-model via Set Alice button`,async()=>{await z.click(l.getByRole(`button`,{name:`Set Alice`})),await L(l.getByTestId(`form-vmodel-display`)).toHaveTextContent(`alice`)})}},W={name:`Использование слотов (header, default, footer)`,render:()=>({components:{D1Form:D},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let r=R(e);await L(r.getByText(`Registration Form`)).toBeInTheDocument(),await L(r.getByRole(`button`,{name:`Register`})).toBeInTheDocument(),await L(r.getByRole(`button`,{name:`Cancel`})).toBeInTheDocument()}},G={name:`Тест: Атрибуты формы, методы expose в native-режиме и события submit/reset`,render:()=>({components:{D1Form:D},setup(){let e=l(null),r=l(``),g=l(``),i=l(``);return{formRef:e,snapshot:r,validity:g,lastEvent:i,onApply:()=>{e.value?.set(`title`,`Single Updated`),e.value?.setValues({notes:`Patched Notes`}),r.value=JSON.stringify(e.value?.getValues()??{})},onValidate:()=>{g.value=String(e.value?.checkValidity()??!1)},onReset:()=>{e.value?.reset()},onSubmit:()=>{i.value=`submitted`}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:r})=>{let l=R(e),g=e.querySelector(`form.d1-form`);await L(g).toHaveAttribute(`action`,`/submit-test`),await L(g).toHaveAttribute(`method`,`post`),await L(g).toHaveAttribute(`enctype`,`multipart/form-data`),await L(g).toHaveAttribute(`target`,`_self`),await L(g).toHaveAttribute(`autocomplete`,`off`),await L(g).toHaveAttribute(`novalidate`),await r(`Apply set() / setValues() / getValues() / checkValidity()`,async()=>{await z.click(l.getByRole(`button`,{name:`Apply Expose`})),await L(l.getByTestId(`form-snapshot`)).toHaveTextContent(`Single Updated`),await L(l.getByTestId(`form-snapshot`)).toHaveTextContent(`Patched Notes`),await z.click(l.getByRole(`button`,{name:`Validate`})),await L(l.getByTestId(`form-validity`)).toHaveTextContent(`true`)}),await r(`Submit native form and emit submit event`,async()=>{await z.click(l.getByRole(`button`,{name:`Submit`})),await L(l.getByTestId(`form-submit-event`)).toHaveTextContent(`submitted`)})}},K=[`Form`,`FormNative`,`FormVModel`,`FormSlots`,`FormTestAttributesAndExpose`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}}})))()}export{U as a,F as c,W as i,V as n,q as o,H as r,P as s,I as t};