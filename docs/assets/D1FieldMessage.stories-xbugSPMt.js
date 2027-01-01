import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as h,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r,t as g}from"./D1FieldMessage-DKkb2NWA.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`counter`,type:`string | number`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`counterTemplate`,type:`string`},{name:`disabled`,type:`boolean`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`forceShow`,type:`boolean`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`maxlength`,type:`string | number`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],v=[{name:`helper`,description:`Slot for helper message / Слот для вспомогательного сообщения`,properties:[{name:`props`,type:`(FieldMessageSlot) | undefined`}]},{name:`validation`,description:`Slot for validation message / Слот для сообщения об ошибке`,properties:[{name:`props`,type:`(FieldMessageSlot) | undefined`}]},{name:`warning`,description:`Slot for warning message / Слот для предупреждающего сообщения`,properties:[{name:`props`,type:`(FieldMessageSlot) | undefined`}]}],y=[],b={component:`FieldMessage`,props:_,slots:v,events:y,defaults:r,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=t({FieldMessage:()=>k,FieldMessageSlots:()=>j,FieldMessageStates:()=>A,FieldMessageTestBoundaries:()=>N,FieldMessageTestReactivity:()=>M,__namedExportsOrder:()=>P,default:()=>O}),T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{p(),m(),C(),h(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/FieldMessage`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1FieldMessage:g},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
        <D1FieldMessage v-bind="args"/>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-fieldMessage`);t&&await T(t.tagName).toBe(`DIV`)}},A={name:`Состояния disabled, forceShow, HTML и скелетон`,render:()=>({components:{D1FieldMessage:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding disabled-host">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Disabled (hidden)</div>
            <D1FieldMessage helper-message="Hidden while disabled" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Disabled + forceShow</div>
            <D1FieldMessage helper-message="Forced visible message" disabled force-show/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">hasHtmlCode</div>
            <D1FieldMessage helper-message="Formatted <strong>HTML</strong> helper" has-html-code/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">isSkeleton</div>
            <D1FieldMessage helper-message="Skeleton message" is-skeleton/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.disabled-host`);await T(t?.querySelector(`.d1-fieldMessage`)).toBeNull();let n=e.querySelectorAll(`.d1-fieldMessage`);await T(n.length).toBe(3),await T(n[0].textContent?.trim()).toBe(`Forced visible message`),await T(n[1].querySelector(`strong`)).toBeInTheDocument(),await T(n[2].querySelector(`.d1-fieldMessage__info`)?.className).toContain(`skeleton`)}},j={name:`Слоты (#helper, #warning и #validation)`,render:()=>({components:{D1FieldMessage:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1FieldMessage>
            <template #helper>
              <span><b>Helper:</b> You can use Latin letters</span>
            </template>
          </D1FieldMessage>
          <D1FieldMessage>
            <template #warning>
              <span><b>Warning:</b> Value needs confirmation</span>
            </template>
          </D1FieldMessage>
          <D1FieldMessage>
            <template #validation>
              <span><b>Validation:</b> Please fill out this field</span>
            </template>
          </D1FieldMessage>
          <D1FieldMessage helper-message="Details" warning-message="Check" validation-message="Required">
            <template #helper="{ helperMessage }">
              <span>Scoped ({{ helperMessage }}): </span>
            </template>
            <template #warning="{ warningMessage }">
              <span>Warn ({{ warningMessage }}): </span>
            </template>
            <template #validation="{ validationMessage }">
              <span>Error ({{ validationMessage }}): </span>
            </template>
          </D1FieldMessage>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-fieldMessage`);await T(t.length).toBe(4),await T(t[0].textContent?.trim()).toBe(`Helper: You can use Latin letters`),await T(t[1].classList.contains(`d1-fieldMessage--warning`)).toBe(!0),await T(t[1].textContent?.trim()).toBe(`Warning: Value needs confirmation`),await T(t[2].classList.contains(`d1-fieldMessage--validation`)).toBe(!0),await T(t[2].textContent?.trim()).toBe(`Validation: Please fill out this field`),await T(t[3].querySelector(`.d1-fieldMessage__info`)?.textContent?.trim()).toBe(`Scoped (Details): Details`),await T(t[3].querySelector(`.d1-fieldMessage__warning`)?.textContent?.trim()).toBe(`Warn (Check): Check`),await T(t[3].querySelector(`.d1-fieldMessage__error`)?.textContent?.trim()).toBe(`Error (Required): Required`)}},M={name:`Тест: Реактивность и условное размонтирование`,render:()=>({components:{D1FieldMessage:g},setup(){return{helperMessage:n(`Initial helper`),warningMessage:n(``),validationMessage:n(``),disabled:n(!1),forceShow:n(!1),hasHtmlCode:n(!1),isSkeleton:n(!1),counterShow:n(!0),counter:n(5)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="helperMessage = helperMessage ? '' : 'Initial helper'">Toggle Helper</button>
            <button type="button" class="wiki-storybook-button" @click="warningMessage = warningMessage ? '' : 'Warning text'">Toggle Warning</button>
            <button type="button" class="wiki-storybook-button" @click="validationMessage = validationMessage ? '' : 'Error text'">Toggle Validation</button>
            <button type="button" class="wiki-storybook-button" @click="disabled = !disabled">Toggle Disabled</button>
            <button type="button" class="wiki-storybook-button" @click="forceShow = !forceShow">Toggle Force Show</button>
            <button type="button" class="wiki-storybook-button" @click="hasHtmlCode = !hasHtmlCode">Toggle HTML</button>
            <button type="button" class="wiki-storybook-button" @click="isSkeleton = !isSkeleton">Toggle Skeleton</button>
            <button type="button" class="wiki-storybook-button" @click="counterShow = !counterShow">Toggle Counter</button>
            <button type="button" class="wiki-storybook-button" @click="counter = counter + 5">Increment Counter</button>
          </div>
          <div class="reactive-host">
            <D1FieldMessage
              :helper-message="helperMessage"
              :warning-message="warningMessage"
              :validation-message="validationMessage"
              :disabled="disabled"
              :force-show="forceShow"
              :has-html-code="hasHtmlCode"
              :is-skeleton="isSkeleton"
              :counter-show="counterShow"
              :counter="counter"
              :maxlength="40"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e),h=e.querySelector(`.reactive-host`);await t(`Initial state renders helper message and counter`,async()=>{let e=h.querySelector(`.d1-fieldMessage`);await T(e).toBeInTheDocument(),await T(e?.querySelector(`.d1-fieldMessage__info`)?.textContent?.trim()).toBe(`Initial helper`),await T(e?.textContent).toContain(`5 / 40`)}),await t(`Toggling warning and validation switches modifiers and alert element`,async()=>{let e=n.getByRole(`button`,{name:`Toggle Warning`}),t=n.getByRole(`button`,{name:`Toggle Validation`});await D.click(e),await T(h.querySelector(`.d1-fieldMessage`)?.classList.contains(`d1-fieldMessage--warning`)).toBe(!0),await T(h.querySelector(`.d1-fieldMessage__warning`)?.textContent?.trim()).toBe(`Warning text`),await D.click(t),await T(h.querySelector(`.d1-fieldMessage`)?.classList.contains(`d1-fieldMessage--validation`)).toBe(!0),await T(h.querySelector(`.d1-fieldMessage`)?.classList.contains(`d1-fieldMessage--warning`)).toBe(!0),await T(h.querySelector(`.d1-fieldMessage__error`)).toHaveAttribute(`role`,`alert`),await D.click(t),await T(h.querySelector(`.d1-fieldMessage`)?.classList.contains(`d1-fieldMessage--validation`)).toBe(!1),await D.click(e),await T(h.querySelector(`.d1-fieldMessage`)?.classList.contains(`d1-fieldMessage--warning`)).toBe(!1)}),await t(`Toggling disabled hides root until forceShow is enabled`,async()=>{let e=n.getByRole(`button`,{name:`Toggle Disabled`}),t=n.getByRole(`button`,{name:`Toggle Force Show`});await D.click(e),await T(h.querySelector(`.d1-fieldMessage`)).toBeNull(),await D.click(t),await T(h.querySelector(`.d1-fieldMessage`)).toBeInTheDocument(),await D.click(t),await D.click(e)}),await t(`Incrementing counter, toggling skeleton, and clearing all content updates DOM`,async()=>{await D.click(n.getByRole(`button`,{name:`Increment Counter`})),await T(h.textContent).toContain(`10 / 40`);let e=n.getByRole(`button`,{name:`Toggle Skeleton`});await D.click(e),await T(h.querySelector(`.d1-fieldMessage__info`)?.className).toContain(`skeleton`),await D.click(e),await D.click(n.getByRole(`button`,{name:`Toggle Helper`})),await D.click(n.getByRole(`button`,{name:`Toggle Counter`})),await T(h.querySelector(`.d1-fieldMessage`)).toBeNull()})}},N={name:`Тест: Ноль, экранирование текста, многоязычный текст и RTL`,render:()=>({components:{D1FieldMessage:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="empty-host">
            <D1FieldMessage helper-message="" warning-message="   " validation-message="   "/>
          </div>
          <div class="multilingual-host">
            <D1FieldMessage
              helper-message="Học tiếng Việt — Подсказка поля 🚀"
              validation-message="Lỗi xác thực — Ошибка ввода 🔒"
              counter-show
              :counter="24"
              :maxlength="100"
            />
          </div>
          <div class="rtl-host" dir="rtl">
            <D1FieldMessage
              helper-message="أدخل رقم الهاتف مع رمز الدولة"
              counter-show
              :counter="12"
              :maxlength="40"
            />
          </div>
          <div class="zero-host">
            <D1FieldMessage validation-message="0"/>
          </div>
          <div class="escaped-text-host">
            <D1FieldMessage helper-message="<b>Literal text</b>"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{await t(`Empty and whitespace-only messages render nothing in DOM`,async()=>{await T(e.querySelector(`.empty-host .d1-fieldMessage`)).toBeNull()}),await t(`Multilingual diacritics, Cyrillic, Emoji, and RTL render cleanly`,async()=>{let t=e.querySelector(`.multilingual-host .d1-fieldMessage`);await T(t).toBeInTheDocument(),await T(t?.querySelector(`.d1-fieldMessage__info`)?.textContent?.trim()).toBe(`Học tiếng Việt — Подсказка поля 🚀`),await T(t?.querySelector(`.d1-fieldMessage__error`)?.textContent?.trim()).toBe(`Lỗi xác thực — Ошибка ввода 🔒`);let n=e.querySelector(`.rtl-host .d1-fieldMessage`);await T(n).toBeInTheDocument(),await T(window.getComputedStyle(n).direction).toBe(`rtl`)}),await t(`The text zero remains a validation message`,async()=>{await T(e.querySelector(`.zero-host [role="alert"]`)).toHaveTextContent(`0`)}),await t(`Markup renders as plain text when hasHtmlCode is false`,async()=>{let t=e.querySelector(`.escaped-text-host .d1-fieldMessage`);await T(t).toBeInTheDocument(),await T(t?.textContent?.trim()).toBe(`<b>Literal text</b>`),await T(t?.querySelector(`b`)).toBeNull()})}},P=[`FieldMessage`,`FieldMessageStates`,`FieldMessageSlots`,`FieldMessageTestReactivity`,`FieldMessageTestBoundaries`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FieldMessage },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
        <D1FieldMessage v-bind="args"/>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-fieldMessage')
    if (component) {
      await expect(component.tagName).toBe('DIV')
    }
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Состояния disabled, forceShow, HTML и скелетон',
  render: () => ({
    components: { D1FieldMessage },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding disabled-host">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Disabled (hidden)</div>
            <D1FieldMessage helper-message="Hidden while disabled" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Disabled + forceShow</div>
            <D1FieldMessage helper-message="Forced visible message" disabled force-show/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">hasHtmlCode</div>
            <D1FieldMessage helper-message="Formatted <strong>HTML</strong> helper" has-html-code/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">isSkeleton</div>
            <D1FieldMessage helper-message="Skeleton message" is-skeleton/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const disabledHost = canvasElement.querySelector<HTMLElement>('.disabled-host')
    await expect(disabledHost?.querySelector('.d1-fieldMessage')).toBeNull()

    const messages = canvasElement.querySelectorAll<HTMLElement>('.d1-fieldMessage')
    await expect(messages.length).toBe(3)
    await expect(messages[0].textContent?.trim()).toBe('Forced visible message')
    await expect(messages[1].querySelector('strong')).toBeInTheDocument()
    await expect(messages[2].querySelector('.d1-fieldMessage__info')?.className).toContain('skeleton')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Слоты (#helper, #warning и #validation)',
  render: () => ({
    components: { D1FieldMessage },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1FieldMessage>
            <template #helper>
              <span><b>Helper:</b> You can use Latin letters</span>
            </template>
          </D1FieldMessage>
          <D1FieldMessage>
            <template #warning>
              <span><b>Warning:</b> Value needs confirmation</span>
            </template>
          </D1FieldMessage>
          <D1FieldMessage>
            <template #validation>
              <span><b>Validation:</b> Please fill out this field</span>
            </template>
          </D1FieldMessage>
          <D1FieldMessage helper-message="Details" warning-message="Check" validation-message="Required">
            <template #helper="{ helperMessage }">
              <span>Scoped ({{ helperMessage }}): </span>
            </template>
            <template #warning="{ warningMessage }">
              <span>Warn ({{ warningMessage }}): </span>
            </template>
            <template #validation="{ validationMessage }">
              <span>Error ({{ validationMessage }}): </span>
            </template>
          </D1FieldMessage>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const messages = canvasElement.querySelectorAll<HTMLElement>('.d1-fieldMessage')
    await expect(messages.length).toBe(4)
    await expect(messages[0].textContent?.trim()).toBe('Helper: You can use Latin letters')
    await expect(messages[1].classList.contains('d1-fieldMessage--warning')).toBe(true)
    await expect(messages[1].textContent?.trim()).toBe('Warning: Value needs confirmation')
    await expect(messages[2].classList.contains('d1-fieldMessage--validation')).toBe(true)
    await expect(messages[2].textContent?.trim()).toBe('Validation: Please fill out this field')
    await expect(messages[3].querySelector('.d1-fieldMessage__info')?.textContent?.trim()).toBe('Scoped (Details): Details')
    await expect(messages[3].querySelector('.d1-fieldMessage__warning')?.textContent?.trim()).toBe('Warn (Check): Check')
    await expect(messages[3].querySelector('.d1-fieldMessage__error')?.textContent?.trim()).toBe('Error (Required): Required')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Реактивность и условное размонтирование',
  render: () => ({
    components: { D1FieldMessage },
    setup() {
      const helperMessage = ref('Initial helper')
      const warningMessage = ref('')
      const validationMessage = ref('')
      const disabled = ref(false)
      const forceShow = ref(false)
      const hasHtmlCode = ref(false)
      const isSkeleton = ref(false)
      const counterShow = ref(true)
      const counter = ref(5)

      return {
        helperMessage,
        warningMessage,
        validationMessage,
        disabled,
        forceShow,
        hasHtmlCode,
        isSkeleton,
        counterShow,
        counter
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="helperMessage = helperMessage ? '' : 'Initial helper'">Toggle Helper</button>
            <button type="button" class="wiki-storybook-button" @click="warningMessage = warningMessage ? '' : 'Warning text'">Toggle Warning</button>
            <button type="button" class="wiki-storybook-button" @click="validationMessage = validationMessage ? '' : 'Error text'">Toggle Validation</button>
            <button type="button" class="wiki-storybook-button" @click="disabled = !disabled">Toggle Disabled</button>
            <button type="button" class="wiki-storybook-button" @click="forceShow = !forceShow">Toggle Force Show</button>
            <button type="button" class="wiki-storybook-button" @click="hasHtmlCode = !hasHtmlCode">Toggle HTML</button>
            <button type="button" class="wiki-storybook-button" @click="isSkeleton = !isSkeleton">Toggle Skeleton</button>
            <button type="button" class="wiki-storybook-button" @click="counterShow = !counterShow">Toggle Counter</button>
            <button type="button" class="wiki-storybook-button" @click="counter = counter + 5">Increment Counter</button>
          </div>
          <div class="reactive-host">
            <D1FieldMessage
              :helper-message="helperMessage"
              :warning-message="warningMessage"
              :validation-message="validationMessage"
              :disabled="disabled"
              :force-show="forceShow"
              :has-html-code="hasHtmlCode"
              :is-skeleton="isSkeleton"
              :counter-show="counterShow"
              :counter="counter"
              :maxlength="40"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const host = canvasElement.querySelector<HTMLElement>('.reactive-host')!

    await step('Initial state renders helper message and counter', async () => {
      const root = host.querySelector<HTMLElement>('.d1-fieldMessage')
      await expect(root).toBeInTheDocument()
      await expect(root?.querySelector('.d1-fieldMessage__info')?.textContent?.trim()).toBe('Initial helper')
      await expect(root?.textContent).toContain('5 / 40')
    })

    await step('Toggling warning and validation switches modifiers and alert element', async () => {
      const toggleWarningButton = canvas.getByRole('button', { name: 'Toggle Warning' })
      const toggleValidationButton = canvas.getByRole('button', { name: 'Toggle Validation' })
      await userEvent.click(toggleWarningButton)
      await expect(host.querySelector('.d1-fieldMessage')?.classList.contains('d1-fieldMessage--warning')).toBe(true)
      await expect(host.querySelector('.d1-fieldMessage__warning')?.textContent?.trim()).toBe('Warning text')
      await userEvent.click(toggleValidationButton)
      await expect(host.querySelector('.d1-fieldMessage')?.classList.contains('d1-fieldMessage--validation')).toBe(true)
      await expect(host.querySelector('.d1-fieldMessage')?.classList.contains('d1-fieldMessage--warning')).toBe(true)
      await expect(host.querySelector('.d1-fieldMessage__error')).toHaveAttribute('role', 'alert')
      await userEvent.click(toggleValidationButton)
      await expect(host.querySelector('.d1-fieldMessage')?.classList.contains('d1-fieldMessage--validation')).toBe(false)
      await userEvent.click(toggleWarningButton)
      await expect(host.querySelector('.d1-fieldMessage')?.classList.contains('d1-fieldMessage--warning')).toBe(false)
    })

    await step('Toggling disabled hides root until forceShow is enabled', async () => {
      const toggleDisabledButton = canvas.getByRole('button', { name: 'Toggle Disabled' })
      const toggleForceShowButton = canvas.getByRole('button', { name: 'Toggle Force Show' })
      await userEvent.click(toggleDisabledButton)
      await expect(host.querySelector('.d1-fieldMessage')).toBeNull()
      await userEvent.click(toggleForceShowButton)
      await expect(host.querySelector('.d1-fieldMessage')).toBeInTheDocument()
      await userEvent.click(toggleForceShowButton)
      await userEvent.click(toggleDisabledButton)
    })

    await step('Incrementing counter, toggling skeleton, and clearing all content updates DOM', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Increment Counter' }))
      await expect(host.textContent).toContain('10 / 40')

      const toggleSkeletonButton = canvas.getByRole('button', { name: 'Toggle Skeleton' })
      await userEvent.click(toggleSkeletonButton)
      await expect(host.querySelector('.d1-fieldMessage__info')?.className).toContain('skeleton')
      await userEvent.click(toggleSkeletonButton)

      await userEvent.click(canvas.getByRole('button', { name: 'Toggle Helper' }))
      await userEvent.click(canvas.getByRole('button', { name: 'Toggle Counter' }))
      await expect(host.querySelector('.d1-fieldMessage')).toBeNull()
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Ноль, экранирование текста, многоязычный текст и RTL',
  render: () => ({
    components: { D1FieldMessage },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="empty-host">
            <D1FieldMessage helper-message="" warning-message="   " validation-message="   "/>
          </div>
          <div class="multilingual-host">
            <D1FieldMessage
              helper-message="Học tiếng Việt — Подсказка поля 🚀"
              validation-message="Lỗi xác thực — Ошибка ввода 🔒"
              counter-show
              :counter="24"
              :maxlength="100"
            />
          </div>
          <div class="rtl-host" dir="rtl">
            <D1FieldMessage
              helper-message="أدخل رقم الهاتف مع رمز الدولة"
              counter-show
              :counter="12"
              :maxlength="40"
            />
          </div>
          <div class="zero-host">
            <D1FieldMessage validation-message="0"/>
          </div>
          <div class="escaped-text-host">
            <D1FieldMessage helper-message="<b>Literal text</b>"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    await step('Empty and whitespace-only messages render nothing in DOM', async () => {
      await expect(canvasElement.querySelector('.empty-host .d1-fieldMessage')).toBeNull()
    })

    await step('Multilingual diacritics, Cyrillic, Emoji, and RTL render cleanly', async () => {
      const multi = canvasElement.querySelector<HTMLElement>('.multilingual-host .d1-fieldMessage')
      await expect(multi).toBeInTheDocument()
      await expect(multi?.querySelector('.d1-fieldMessage__info')?.textContent?.trim()).toBe('Học tiếng Việt — Подсказка поля 🚀')
      await expect(multi?.querySelector('.d1-fieldMessage__error')?.textContent?.trim()).toBe('Lỗi xác thực — Ошибка ввода 🔒')

      const rtl = canvasElement.querySelector<HTMLElement>('.rtl-host .d1-fieldMessage')
      await expect(rtl).toBeInTheDocument()
      await expect(window.getComputedStyle(rtl!).direction).toBe('rtl')
    })

    await step('The text zero remains a validation message', async () => {
      await expect(canvasElement.querySelector('.zero-host [role="alert"]')).toHaveTextContent('0')
    })

    await step('Markup renders as plain text when hasHtmlCode is false', async () => {
      const escapedText = canvasElement.querySelector<HTMLElement>('.escaped-text-host .d1-fieldMessage')
      await expect(escapedText).toBeInTheDocument()
      await expect(escapedText?.textContent?.trim()).toBe('<b>Literal text</b>')
      await expect(escapedText?.querySelector('b')).toBeNull()
    })
  }
}`,...N.parameters?.docs?.source}}}})))()}export{F as a,A as i,k as n,S as o,j as r,C as s,w as t};