import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as _,vi as h,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t as c}from"./wiki-B-HQl-Q9.js";import{n as p,t as m}from"./D1Skeleton-CPlE4ah8.js";import{i,n as g,r,t as v}from"./D1Checkbox-COeSZmPF.js";var y,b,x,S;function C(){return(C=e((()=>{c(),i(),y=[{name:`adaptive`,type:`string`,option:[`rightAlways`,`rightSm`,`rightMd`,`rightLg`,`rightXl`,`right2xl`]},{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`block`,type:`boolean`},{name:`container`,type:`string`,option:[`rightSm`,`rightMd`,`rightLg`,`rightXl`,`right2xl`]},{name:`counter`,type:`string | number`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`counterTemplate`,type:`string`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`focus`,type:`boolean`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`iconCheckbox`,type:`string | ConstrBind<ImageProps> | null`},{name:`iconIndeterminate`,type:`string | ConstrBind<ImageProps> | null`},{name:`id`,type:`string | number`},{name:`indeterminate`,type:`boolean`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`isSkeleton`,type:`boolean`},{name:`itemCenter`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`match`,type:`FieldMatch`},{name:`maxlength`,type:`string | number`},{name:`modelSelected`,type:`string`},{name:`modelValue`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<string>`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<string>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<boolean>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`placeholder`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`string`},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`tabindex`,type:`number`},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`boolean`},{name:`valueVariant`,type:`NumberOrStringOrBoolean`},{name:`valueVariantHide`,type:`NumberOrStringOrBoolean`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],b=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<boolean>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<boolean>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<boolean>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<boolean>`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`boolean`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`boolean`}]}],S={component:`Checkbox`,props:y,slots:b,events:x,defaults:r,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,u)})))()}var E=t({Checkbox:()=>j,CheckboxSkeleton:()=>N,CheckboxSlots:()=>P,CheckboxTestCombinationsAndAttributes:()=>R,CheckboxTestLayoutAndBoundaries:()=>L,CheckboxTestSelected:()=>I,CheckboxTestStates:()=>F,CheckboxVModel:()=>M,__namedExportsOrder:()=>z,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{h(),g(),T(),p(),_(),a(),{expect:D,userEvent:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/Checkbox`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:e=>({components:{D1Checkbox:v},setup:()=>({args:e}),template:`
      <D1Checkbox v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-checkbox`);await D(t).toBeInTheDocument()}},M={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Checkbox:v},setup(){return{checkboxValue:n(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="checkboxValue = !checkboxValue">Check {{ checkboxValue }}</button>
          </div>
          <D1Checkbox
            v-model="checkboxValue"
            label="Checkbox with v-model"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`button.wiki-storybook-button`),n=e.querySelector(`input[type="checkbox"]`);await D(t).toBeInTheDocument(),await D(n).toBeInTheDocument(),await D(n?.checked).toBe(!1),t&&await O.click(t),await k(async()=>{await D(n?.checked).toBe(!0),await D(t).toHaveTextContent(`Check true`)}),n&&await O.click(n),await k(async()=>{await D(n?.checked).toBe(!1),await D(t).toHaveTextContent(`Check false`)})}},N={name:`Скелетон`,render:()=>({components:{D1Checkbox:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1Checkbox isSkeleton label="Loading checkbox" />
            <D1Checkbox isSkeleton label="Another loading checkbox" />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-checkbox`);await D(t.length).toBe(2),await D(t[0].querySelector(`.d1-checkbox__label`)).toHaveTextContent(`Loading checkbox`),await D(t[1].querySelector(`.d1-checkbox__label`)).toHaveTextContent(`Another loading checkbox`)}},P={name:`Использование слотов`,render:()=>({components:{D1Checkbox:v},template:`
        
        <D1Checkbox>
          <template #default>
            <strong>Custom label slot</strong>
          </template>
          <template #description>
            <em>Custom description slot</em>
          </template>
        </D1Checkbox>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-checkbox__label strong`),n=e.querySelector(`.d1-checkbox__description em`);await D(t).toHaveTextContent(`Custom label slot`),await D(n).toHaveTextContent(`Custom description slot`)}},F={name:`Тест: Состояния disabled, readonly, focus, loading и indeterminate`,render:()=>({components:{D1Checkbox:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Checkbox label="Disabled" disabled />
          <D1Checkbox label="Readonly" readonly />
          <D1Checkbox label="Focus" focus />
          <D1Checkbox label="Loading boolean" loading :modelValue="true" />
          <D1Checkbox label="Loading object" :loading="{ visible: true, circular: true }" :modelValue="true" />
          <D1Checkbox label="Indeterminate" indeterminate :modelValue="true" />
          <D1Checkbox label="Disabled with forceShowMessage" disabled forceShowMessage helperMessage="Forced message" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-checkbox`);await D(t.length).toBe(7);let n=t[1].querySelector(`input[type="checkbox"]`);await D(n).toHaveAttribute(`aria-readonly`,`true`),await D(n?.checked).toBe(!1),n&&await O.click(n),await D(n?.checked).toBe(!1),await D(t[3].querySelector(`.d1-checkbox__loading`)).toBeInTheDocument();let _=t[3].querySelector(`input[type="checkbox"]`);await D(_).toHaveAttribute(`aria-disabled`,`true`),await D(_?.checked).toBe(!0),_&&await O.click(_),await D(_?.checked).toBe(!0),await D(t[4].querySelector(`.d1-checkbox__loading`)).toBeInTheDocument(),await D(t[6]).toHaveTextContent(`Forced message`)}},I={name:`Тест: Синхронизация selected, modelSelected и valueVariant`,render:()=>({components:{D1Checkbox:v},setup(){return{selectedValue:n(`alpha`),modelSelectedValue:n(`first`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">Selected: {{ selectedValue }} | ModelSelected: {{ modelSelectedValue }}</div>
          <D1Checkbox
            v-model:selected="selectedValue"
            name="group-test"
            valueVariant="alpha"
            valueVariantHide="none"
            label="Alpha"
          />
          <D1Checkbox
            v-model:selected="selectedValue"
            name="group-test"
            valueVariant="beta"
            valueVariantHide="none"
            label="Beta"
          />
          <D1Checkbox
            v-model:modelSelected="modelSelectedValue"
            name="group-model-test"
            valueVariant="first"
            valueVariantHide="0"
            label="First"
          />
          <D1Checkbox
            v-model:modelSelected="modelSelectedValue"
            name="group-model-test"
            valueVariant="second"
            valueVariantHide="0"
            label="Second"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.wiki-storybook-card`),n=e.querySelectorAll(`input[type="checkbox"]`),_=e.querySelectorAll(`input[type="hidden"]`);await D(n[0].checked).toBe(!0),await D(n[1].checked).toBe(!1),await D(n[2].checked).toBe(!0),await D(n[3].checked).toBe(!1),await D(_[0].value).toBe(`none`),await D(t).toHaveTextContent(`Selected: alpha | ModelSelected: first`),await O.click(n[1]),await k(async()=>{await D(n[0].checked).toBe(!1),await D(n[1].checked).toBe(!0),await D(t).toHaveTextContent(`Selected: beta | ModelSelected: first`)}),await O.click(n[3]),await k(async()=>{await D(n[2].checked).toBe(!1),await D(n[3].checked).toBe(!0),await D(t).toHaveTextContent(`Selected: beta | ModelSelected: second`)}),await O.click(n[1]),await k(async()=>{await D(n[1].checked).toBe(!1),await D(t).toHaveTextContent(`Selected: none | ModelSelected: second`)})}},L={name:`Тест: Компоновка, числовой ноль, иконки и HTML-сообщения`,render:()=>({components:{D1Checkbox:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Checkbox :label="0" :description="0" :modelValue="false" />
          <D1Checkbox label="Inline" :block="false" :itemCenter="false" description="Top aligned" />
          <D1Checkbox label="Required" required validationMessage="Validation failed" />
          <D1Checkbox label="Warning" warningMessage="Check this setting" />
          <D1Checkbox label="HTML helper" hasHtmlCode helperMessage="Helper <strong>bold</strong> text" />
          <D1Checkbox label="Object icon" :iconCheckbox="{ value: 'verified' }" :modelValue="true" />
          <D1Checkbox helperMessage="Standalone message without label" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-checkbox`);await D(t.length).toBe(7),await D(t[0].querySelector(`.d1-checkbox__label`)).toHaveTextContent(`0`),await D(t[0].querySelector(`.d1-checkbox__description`)).toHaveTextContent(`0`),await D(t[0].querySelector(`input[type="checkbox"]`)?.checked).toBe(!1),await D(t[1]).not.toHaveClass(`d1-checkbox--block`),await D(t[1]).not.toHaveClass(`d1-checkbox--itemCenter`);let n=t[2].querySelector(`input[type="checkbox"]`);await D(t[2]).toHaveClass(`d1-checkbox--required`),await D(n).toHaveAttribute(`aria-invalid`,`true`),await D(t[2]).toHaveTextContent(`Validation failed`),await D(t[3]).toHaveTextContent(`Check this setting`),await D(t[4].querySelector(`strong`)).toHaveTextContent(`bold`),await D(t[6].querySelector(`.d1-checkbox__label`)).toBeNull(),await D(t[6].querySelector(`.d1-checkbox__info`)).toHaveTextContent(`Standalone message without label`)}},R={name:`Тест: Комбинированные состояния, ARIA-атрибуты, adaptive и числовой valueVariant`,render:()=>({components:{D1Checkbox:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Checkbox
            label="Disabled + Selected"
            disabled
            selected="yes"
            valueVariant="yes"
          />
          <D1Checkbox
            label="Readonly + Focus"
            readonly
            focus
            :modelValue="true"
          />
          <D1Checkbox
            label="Adaptive Right Always"
            adaptive="rightAlways"
            labelId="story-cb-label"
            description="Accessible description"
            descriptionId="story-cb-desc"
            :tabindex="1"
            :inputAttrs="{ 'data-custom': 'checkbox-input' }"
          />
          <D1Checkbox
            label="Zero Variant"
            :valueVariant="0"
            :modelValue="true"
            :iconCheckbox="null"
          />
          <D1Checkbox
            label="Custom Indeterminate"
            indeterminate
            iconIndeterminate="close"
            :modelValue="true"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-checkbox`);await D(t.length).toBe(5);let n=t[0].querySelector(`input[type="checkbox"]`);await D(t[0]).toHaveClass(`d1-checkbox--disabled`),await D(n?.checked).toBe(!0),await D(n?.disabled).toBe(!0);let _=t[1].querySelector(`input[type="checkbox"]`);await D(t[1]).toHaveClass(`d1-checkbox--focus`),await D(_).toHaveAttribute(`aria-readonly`,`true`),await D(_?.checked).toBe(!0);let h=t[2].querySelector(`input[type="checkbox"]`);await D(t[2]).toHaveClass(`d1-checkbox--adaptive--rightAlways`),await D(h).toHaveAttribute(`aria-labelledby`,`story-cb-label`),await D(h).toHaveAttribute(`aria-describedby`,`story-cb-desc`),await D(h).toHaveAttribute(`tabindex`,`1`),await D(h).toHaveAttribute(`data-custom`,`checkbox-input`);let a=t[3].querySelector(`input[type="checkbox"]`);await D(a?.checked).toBe(!0),await D(a?.value).toBe(`0`);let u=t[4].querySelector(`input[type="checkbox"]`);await D(u?.checked).toBe(!0),await D(u?.indeterminate).toBe(!0),await D(u).toHaveAttribute(`aria-checked`,`mixed`)}},z=[`Checkbox`,`CheckboxVModel`,`CheckboxSkeleton`,`CheckboxSlots`,`CheckboxTestStates`,`CheckboxTestSelected`,`CheckboxTestLayoutAndBoundaries`,`CheckboxTestCombinationsAndAttributes`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Checkbox },
    setup: () => ({ args }),
    template: \`
      <D1Checkbox v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-checkbox')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Checkbox },
    setup() {
      return {
        checkboxValue: ref(false)
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="checkboxValue = !checkboxValue">Check {{ checkboxValue }}</button>
          </div>
          <D1Checkbox
            v-model="checkboxValue"
            label="Checkbox with v-model"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button.wiki-storybook-button')
    const input = canvasElement.querySelector<HTMLInputElement>('input[type="checkbox"]')

    await expect(button).toBeInTheDocument()
    await expect(input).toBeInTheDocument()
    await expect(input?.checked).toBe(false)

    if (button) {
      await userEvent.click(button)
    }
    await waitFor(async () => {
      await expect(input?.checked).toBe(true)
      await expect(button).toHaveTextContent('Check true')
    })

    if (input) {
      await userEvent.click(input)
    }
    await waitFor(async () => {
      await expect(input?.checked).toBe(false)
      await expect(button).toHaveTextContent('Check false')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1Checkbox, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1Checkbox isSkeleton label="Loading checkbox" />
            <D1Checkbox isSkeleton label="Another loading checkbox" />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-checkbox')
    await expect(items.length).toBe(2)
    await expect(items[0].querySelector('.d1-checkbox__label')).toHaveTextContent('Loading checkbox')
    await expect(items[1].querySelector('.d1-checkbox__label')).toHaveTextContent('Another loading checkbox')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1Checkbox },
    template: \`
        
        <D1Checkbox>
          <template #default>
            <strong>Custom label slot</strong>
          </template>
          <template #description>
            <em>Custom description slot</em>
          </template>
        </D1Checkbox>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const labelStrong = canvasElement.querySelector('.d1-checkbox__label strong')
    const descriptionEm = canvasElement.querySelector('.d1-checkbox__description em')

    await expect(labelStrong).toHaveTextContent('Custom label slot')
    await expect(descriptionEm).toHaveTextContent('Custom description slot')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния disabled, readonly, focus, loading и indeterminate',
  render: () => ({
    components: { D1Checkbox },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Checkbox label="Disabled" disabled />
          <D1Checkbox label="Readonly" readonly />
          <D1Checkbox label="Focus" focus />
          <D1Checkbox label="Loading boolean" loading :modelValue="true" />
          <D1Checkbox label="Loading object" :loading="{ visible: true, circular: true }" :modelValue="true" />
          <D1Checkbox label="Indeterminate" indeterminate :modelValue="true" />
          <D1Checkbox label="Disabled with forceShowMessage" disabled forceShowMessage helperMessage="Forced message" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-checkbox')
    await expect(items.length).toBe(7)

    const readonlyInput = items[1].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(readonlyInput).toHaveAttribute('aria-readonly', 'true')
    await expect(readonlyInput?.checked).toBe(false)

    if (readonlyInput) {
      await userEvent.click(readonlyInput)
    }
    await expect(readonlyInput?.checked).toBe(false)

    await expect(items[3].querySelector('.d1-checkbox__loading')).toBeInTheDocument()
    const loadingInput = items[3].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(loadingInput).toHaveAttribute('aria-disabled', 'true')
    await expect(loadingInput?.checked).toBe(true)
    if (loadingInput) {
      await userEvent.click(loadingInput)
    }
    await expect(loadingInput?.checked).toBe(true)

    await expect(items[4].querySelector('.d1-checkbox__loading')).toBeInTheDocument()
    await expect(items[6]).toHaveTextContent('Forced message')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Синхронизация selected, modelSelected и valueVariant',
  render: () => ({
    components: { D1Checkbox },
    setup() {
      return {
        selectedValue: ref('alpha'),
        modelSelectedValue: ref('first')
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">Selected: {{ selectedValue }} | ModelSelected: {{ modelSelectedValue }}</div>
          <D1Checkbox
            v-model:selected="selectedValue"
            name="group-test"
            valueVariant="alpha"
            valueVariantHide="none"
            label="Alpha"
          />
          <D1Checkbox
            v-model:selected="selectedValue"
            name="group-test"
            valueVariant="beta"
            valueVariantHide="none"
            label="Beta"
          />
          <D1Checkbox
            v-model:modelSelected="modelSelectedValue"
            name="group-model-test"
            valueVariant="first"
            valueVariantHide="0"
            label="First"
          />
          <D1Checkbox
            v-model:modelSelected="modelSelectedValue"
            name="group-model-test"
            valueVariant="second"
            valueVariantHide="0"
            label="Second"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('.wiki-storybook-card')
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')
    const hiddenInputs = canvasElement.querySelectorAll<HTMLInputElement>('input[type="hidden"]')

    await expect(inputs[0].checked).toBe(true)
    await expect(inputs[1].checked).toBe(false)
    await expect(inputs[2].checked).toBe(true)
    await expect(inputs[3].checked).toBe(false)
    await expect(hiddenInputs[0].value).toBe('none')
    await expect(card).toHaveTextContent('Selected: alpha | ModelSelected: first')

    await userEvent.click(inputs[1])
    await waitFor(async () => {
      await expect(inputs[0].checked).toBe(false)
      await expect(inputs[1].checked).toBe(true)
      await expect(card).toHaveTextContent('Selected: beta | ModelSelected: first')
    })

    await userEvent.click(inputs[3])
    await waitFor(async () => {
      await expect(inputs[2].checked).toBe(false)
      await expect(inputs[3].checked).toBe(true)
      await expect(card).toHaveTextContent('Selected: beta | ModelSelected: second')
    })

    await userEvent.click(inputs[1])
    await waitFor(async () => {
      await expect(inputs[1].checked).toBe(false)
      await expect(card).toHaveTextContent('Selected: none | ModelSelected: second')
    })
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Компоновка, числовой ноль, иконки и HTML-сообщения',
  render: () => ({
    components: { D1Checkbox },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Checkbox :label="0" :description="0" :modelValue="false" />
          <D1Checkbox label="Inline" :block="false" :itemCenter="false" description="Top aligned" />
          <D1Checkbox label="Required" required validationMessage="Validation failed" />
          <D1Checkbox label="Warning" warningMessage="Check this setting" />
          <D1Checkbox label="HTML helper" hasHtmlCode helperMessage="Helper <strong>bold</strong> text" />
          <D1Checkbox label="Object icon" :iconCheckbox="{ value: 'verified' }" :modelValue="true" />
          <D1Checkbox helperMessage="Standalone message without label" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-checkbox')
    await expect(items.length).toBe(7)

    await expect(items[0].querySelector('.d1-checkbox__label')).toHaveTextContent('0')
    await expect(items[0].querySelector('.d1-checkbox__description')).toHaveTextContent('0')
    await expect(items[0].querySelector<HTMLInputElement>('input[type="checkbox"]')?.checked).toBe(false)

    await expect(items[1]).not.toHaveClass('d1-checkbox--block')
    await expect(items[1]).not.toHaveClass('d1-checkbox--itemCenter')

    const requiredInput = items[2].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[2]).toHaveClass('d1-checkbox--required')
    await expect(requiredInput).toHaveAttribute('aria-invalid', 'true')
    await expect(items[2]).toHaveTextContent('Validation failed')

    await expect(items[3]).toHaveTextContent('Check this setting')

    await expect(items[4].querySelector('strong')).toHaveTextContent('bold')
    await expect(items[6].querySelector('.d1-checkbox__label')).toBeNull()
    await expect(items[6].querySelector('.d1-checkbox__info')).toHaveTextContent('Standalone message without label')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Комбинированные состояния, ARIA-атрибуты, adaptive и числовой valueVariant',
  render: () => ({
    components: { D1Checkbox },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Checkbox
            label="Disabled + Selected"
            disabled
            selected="yes"
            valueVariant="yes"
          />
          <D1Checkbox
            label="Readonly + Focus"
            readonly
            focus
            :modelValue="true"
          />
          <D1Checkbox
            label="Adaptive Right Always"
            adaptive="rightAlways"
            labelId="story-cb-label"
            description="Accessible description"
            descriptionId="story-cb-desc"
            :tabindex="1"
            :inputAttrs="{ 'data-custom': 'checkbox-input' }"
          />
          <D1Checkbox
            label="Zero Variant"
            :valueVariant="0"
            :modelValue="true"
            :iconCheckbox="null"
          />
          <D1Checkbox
            label="Custom Indeterminate"
            indeterminate
            iconIndeterminate="close"
            :modelValue="true"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-checkbox')
    await expect(items.length).toBe(5)

    const disabledInput = items[0].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[0]).toHaveClass('d1-checkbox--disabled')
    await expect(disabledInput?.checked).toBe(true)
    await expect(disabledInput?.disabled).toBe(true)

    const readonlyInput = items[1].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[1]).toHaveClass('d1-checkbox--focus')
    await expect(readonlyInput).toHaveAttribute('aria-readonly', 'true')
    await expect(readonlyInput?.checked).toBe(true)

    const adaptiveInput = items[2].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[2]).toHaveClass('d1-checkbox--adaptive--rightAlways')
    await expect(adaptiveInput).toHaveAttribute('aria-labelledby', 'story-cb-label')
    await expect(adaptiveInput).toHaveAttribute('aria-describedby', 'story-cb-desc')
    await expect(adaptiveInput).toHaveAttribute('tabindex', '1')
    await expect(adaptiveInput).toHaveAttribute('data-custom', 'checkbox-input')

    const zeroInput = items[3].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(zeroInput?.checked).toBe(true)
    await expect(zeroInput?.value).toBe('0')

    const indeterminateInput = items[4].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(indeterminateInput?.checked).toBe(true)
    await expect(indeterminateInput?.indeterminate).toBe(true)
    await expect(indeterminateInput).toHaveAttribute('aria-checked', 'mixed')
  }
}`,...R.parameters?.docs?.source}}}})))()}export{E as a,T as c,M as i,N as n,B as o,P as r,w as s,j as t};