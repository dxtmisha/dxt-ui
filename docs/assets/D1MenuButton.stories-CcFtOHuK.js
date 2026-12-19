import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,Tn as r,gn as i,mn as a,vn as o,vr as s,yr as c}from"./iframe-DVSrIVEG.js";import{t as l}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as u,f as d,n as ee,o as f,s as p,t as m}from"./wiki-DjMatuzr.js";import{a as h,o as g}from"./D1Button-DbGFmBiT.js";import{n as _,t as v}from"./Button-D1hyZswr.js";import{n as y,t as b}from"./D1Skeleton-F1XB6x8C.js";import{n as x,t as S}from"./Menu-JtaMIx1Z.js";import{n as C,r as w,t as T}from"./MenuTriggerDesignAbstract-D7Dk3hGS-tROQlqDJ.js";var E,D,O;function k(){return(k=e((()=>{h(),C(),E=class extends T{createConstructorItems(){return{...this.getSharedItems(this.emits),button:{item:g,parameters:()=>[this.props,this.naming,this.components,()=>({icon:this.props.icon,disabled:this.props.disabled,readonly:this.props.readonly,iconTrailing:this.iconTrailing})]}}}},D=class extends w{item;constructor(e,t,n,r=E){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}get trigger(){return this.item.i(`button`)}initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose(),...this.item.i(`menu`).expose}}initClasses(){return{main:{},label:this.naming.getSubClass(`label`),separator:this.naming.getSubClass(`separator`),selected:this.naming.getSubClass(`selected`)}}},O={labelSeparator:`:`,hideLabelValue:!0,hideValueIcon:!0}})))()}var A;function j(){return(j=e((()=>{k(),A={...O,iconArrowDown:`keyboard_arrow_down`}})))()}var M;function N(){return(N=e((()=>{a(),k(),x(),_(),j(),M=o({name:`D1MenuButton`,inheritAttrs:!1,__name:`D1MenuButton`,props:r({label:{},labelId:{},buttonAttrs:{},modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},value:{},detail:{},name:{},id:{},required:{type:Boolean},readonly:{type:Boolean},disabled:{type:Boolean},autofocus:{type:Boolean},tabindex:{},form:{},match:{},inputAttrs:{},max:{},autocomplete:{},autocapitalize:{},inputMode:{},enterKeyHint:{},spellcheck:{type:[Boolean,String]},autocorrect:{},option:{},multiple:{type:Boolean},selectionStyle:{},disableFocusReturn:{type:Boolean},menuAttrs:{},labelSeparator:{},icon:{},hideLabelValue:{type:Boolean},hideValueIcon:{type:Boolean},hideList:{type:Boolean},showSearch:{type:Boolean},filterMode:{type:Boolean},iconArrowDown:{}},A),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:t,emit:n}){let r=n,a=e,o=i(()=>({main:{"d1-menuButton":!0}})),s=i(()=>({})),c=new D(`d1.menuButton`,a,{emits:r,classes:o,styles:s,components:{menu:S,button:v},compMod:{button:{secondary:!0,size:`sm`}}}),l=c.render();return t(c.expose()),l}})})))()}var P;function F(){return(F=e((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=e((()=>{m(),j(),I=[{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`filterMode`,type:`boolean`},{name:`form`,type:`string`},{name:`hideLabelValue`,type:`boolean`},{name:`hideList`,type:`boolean`},{name:`hideValueIcon`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`id`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`labelSeparator`,type:`string`},{name:`match`,type:`FieldMatch`},{name:`max`,type:`NumberOrString`},{name:`menuAttrs`,type:`ConstrBind<MenuProps>`},{name:`modelValue`,type:`Value`},{name:`multiple`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`((value: any) => void)`},{name:`onUpdate:value`,type:`((value: any) => void)`},{name:`option`,type:`ListRecord`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selectionStyle`,type:`string`,option:[`checkbox`,`none`,`radio`,`checkmark`,`auto`]},{name:`showSearch`,type:`boolean`},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`tabindex`,type:`number`},{name:`value`,type:`Value`}],L=[{name:`contextBottom`,description:`Context slot for bottom area / Слот контекстной области снизу`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`contextTop`,description:`Context slot for top area / Слот контекстной области сверху`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`default`,description:`Custom trigger button content slot / Пользовательский слот содержимого кнопки-триггера`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`footer`,description:`Footer slot for window bottom/ Слот подвала для низа окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`title`,description:`Title slot for window title/ Слот заголовка для заголовка окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]}],R=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`any`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`any`}]}],z={component:`MenuButton`,props:I,slots:L,events:R,defaults:A,wikiDesign:ee}})))()}var V;function H(){return(H=e((()=>{d(),f(),B(),V=new u(z.component,z.props,z.defaults,z.wikiDesign,p,l)})))()}var U=t({MenuButton:()=>q,MenuButtonBasic:()=>J,MenuButtonSkeleton:()=>X,MenuButtonTestLabelsStatesSlotsAndExpose:()=>Z,MenuButtonVModel:()=>Y,__namedExportsOrder:()=>Q,default:()=>K}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{s(),F(),H(),y(),a(),c(),{expect:W,userEvent:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/MenuButton`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},q={render:e=>({components:{D1MenuButton:P},setup:()=>({args:e}),template:`
      <D1MenuButton v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`button`),n=e.querySelector(`input[type="hidden"]`);await W(t).toBeInTheDocument(),await W(n).toBeInTheDocument()}},J={name:`Базовые`,render:()=>({components:{D1MenuButton:P},setup(){return{options:n([{label:`English`,value:`en`},{label:`Russian`,value:`ru`},{label:`Vietnamese`,value:`vi`},{label:`Spanish`,value:`es`}]),primaryValue:n(`en`),searchValue:n(`ru`),iconOnlyValue:n(`vi`)}},template:`
        
        <div class="wiki-storybook-flex">
          <D1MenuButton
            v-model="primaryValue"
            label="Language"
            :option="options"
          />
          <D1MenuButton
            v-model="searchValue"
            label="With search"
            show-search
            :option="options"
          />
          <D1MenuButton
            v-model="iconOnlyValue"
            label="Hide value if icon"
            icon="settings"
            hide-value-icon
            :option="options"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`button`);await W(t.length).toBe(3),await W(t[0].textContent).toContain(`English`),await W(t[1].textContent).toContain(`Russian`),await W(t[2].textContent).toContain(`Hide value if icon`)}},Y={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1MenuButton:P},setup(){return{singleValue:n(`option2`),multipleValue:n([`option1`,`option3`]),options:[{label:`First option`,value:`option1`},{label:`Second option`,value:`option2`},{label:`Third option`,value:`option3`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="menu-button-single-value">Value: <strong>{{ singleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-set-first" @click="singleValue = 'option1'">Option 1</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-set-second" @click="singleValue = 'option2'">Option 2</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-set-third" @click="singleValue = 'option3'">Option 3</button>
          </div>

          <D1MenuButton
            v-model="singleValue"
            label="Single select"
            :option="options"
          />

          <div class="wiki-storybook-flex-align-center">
            <span data-testid="menu-button-multiple-value">Value: <strong>{{ multipleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-set-multiple" @click="multipleValue = ['option1', 'option2']">Option 1, 2</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" data-testid="menu-button-clear-multiple" @click="multipleValue = []">Clear</button>
          </div>

          <D1MenuButton
            v-model="multipleValue"
            label="Multiple select"
            multiple
            :option="options"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="menu-button-single-value"]`),r=e.querySelector(`[data-testid="menu-button-multiple-value"]`),i=e.querySelector(`[data-testid="menu-button-set-first"]`),a=e.querySelector(`[data-testid="menu-button-clear-multiple"]`);await W(n).toHaveTextContent(`Value: option2`),await t(`Update single MenuButton value`,async()=>{await G.click(i),await W(n).toHaveTextContent(`Value: option1`)}),await t(`Clear multiple MenuButton value`,async()=>{await G.click(a),await W(r).toHaveTextContent(`Value: []`)})}},X={name:`Скелетон`,render:()=>({components:{D1MenuButton:P,D1Skeleton:b},template:`
        
        <D1Skeleton :active="true" style="max-width:320px">
          <div class="wiki-storybook-flex-column">
            <D1MenuButton
              label="Loading menu button"
              :option="[
                { label: 'First option', value: 'option1' },
                { label: 'Second option', value: 'option2' },
                { label: 'Third option', value: 'option3' }
              ]"
              :button-attrs="{ isSkeleton: true }"
            />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{await W(e.textContent).toContain(`Loading menu button`)}},Z={name:`Тест: Форматирование метки, скрытый input, слоты, состояния и expose`,render:()=>({components:{D1MenuButton:P},setup(){let e=n(null),t=n(`en`),r=n(``);return{menuButtonReference:e,selectedValue:t,exposedSnapshot:r,options:[{label:`English`,value:`en`},{label:`Russian`,value:`ru`}],selectRussian:()=>{e.value?.setValue(`ru`),r.value=String(e.value?.getValue()??``)},clearSelectedValue:()=>{e.value?.clear(),r.value=String(e.value?.getValue()??`empty`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-set-russian" @click="selectRussian">Set Russian</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-clear-expose" @click="clearSelectedValue">Clear via expose</button>
            <span data-testid="menu-button-expose-snapshot">{{ exposedSnapshot }}</span>
          </div>
          <D1MenuButton
            ref="menuButtonReference"
            v-model="selectedValue"
            name="localeField"
            label="Locale"
            :hide-label-value="false"
            label-separator=" -> "
            :icon-arrow-down="undefined"
            :filter-mode="true"
            selection-style="radio"
            :option="options"
          />
          <D1MenuButton label="Disabled button" :disabled="true" value="en" :option="options" />
          <D1MenuButton label="Readonly button" :readonly="true" value="en" :option="options" />
          <D1MenuButton value="en" :option="options">
            <template #default="{ selectedNames }">
              <span data-testid="menu-button-custom-slot">Slot: {{ selectedNames?.value?.join(', ') }}</span>
            </template>
          </D1MenuButton>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="menu-button-expose-snapshot"]`),r=e.querySelector(`[data-testid="menu-button-set-russian"]`),i=e.querySelector(`[data-testid="menu-button-clear-expose"]`),a=e.querySelector(`input[type="hidden"][name="localeField"]`),o=e.querySelector(`button:disabled`);await t(`Verify label separator, hidden input, disabled visibility, and #default slot`,async()=>{await W(e.textContent).toContain(`Locale`),await W(e.textContent).toContain(`->`),await W(a).toBeInTheDocument(),await W(a?.value).toBe(`en`),await W(o).toBeInTheDocument(),await W(e.querySelector(`[data-testid="menu-button-custom-slot"]`)).toHaveTextContent(`Slot: English`)}),await t(`Verify expose setValue and clear methods`,async()=>{await G.click(r),await W(n).toHaveTextContent(`ru`),await G.click(i),await W(n).toHaveTextContent(`empty`)})}},Q=[`MenuButton`,`MenuButtonBasic`,`MenuButtonVModel`,`MenuButtonSkeleton`,`MenuButtonTestLabelsStatesSlotsAndExpose`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MenuButton },
    setup: () => ({ args }),
    template: \`
      <D1MenuButton v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('button')
    const hiddenInput = canvasElement.querySelector<HTMLInputElement>('input[type="hidden"]')
    await expect(triggerButton).toBeInTheDocument()
    await expect(hiddenInput).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1MenuButton },
    setup() {
      const options = ref([
        { label: 'English', value: 'en' },
        { label: 'Russian', value: 'ru' },
        { label: 'Vietnamese', value: 'vi' },
        { label: 'Spanish', value: 'es' }
      ])
      const primaryValue = ref('en')
      const searchValue = ref('ru')
      const iconOnlyValue = ref('vi')

      return { options, primaryValue, searchValue, iconOnlyValue }
    },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1MenuButton
            v-model="primaryValue"
            label="Language"
            :option="options"
          />
          <D1MenuButton
            v-model="searchValue"
            label="With search"
            show-search
            :option="options"
          />
          <D1MenuButton
            v-model="iconOnlyValue"
            label="Hide value if icon"
            icon="settings"
            hide-value-icon
            :option="options"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll<HTMLButtonElement>('button')
    await expect(buttons.length).toBe(3)
    await expect(buttons[0].textContent).toContain('English')
    await expect(buttons[1].textContent).toContain('Russian')
    await expect(buttons[2].textContent).toContain('Hide value if icon')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1MenuButton },
    setup() {
      const singleValue = ref('option2')
      const multipleValue = ref(['option1', 'option3'])
      const options = [
        { label: 'First option', value: 'option1' },
        { label: 'Second option', value: 'option2' },
        { label: 'Third option', value: 'option3' }
      ]

      return { singleValue, multipleValue, options }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="menu-button-single-value">Value: <strong>{{ singleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-set-first" @click="singleValue = 'option1'">Option 1</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-set-second" @click="singleValue = 'option2'">Option 2</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-set-third" @click="singleValue = 'option3'">Option 3</button>
          </div>

          <D1MenuButton
            v-model="singleValue"
            label="Single select"
            :option="options"
          />

          <div class="wiki-storybook-flex-align-center">
            <span data-testid="menu-button-multiple-value">Value: <strong>{{ multipleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-set-multiple" @click="multipleValue = ['option1', 'option2']">Option 1, 2</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" data-testid="menu-button-clear-multiple" @click="multipleValue = []">Clear</button>
          </div>

          <D1MenuButton
            v-model="multipleValue"
            label="Multiple select"
            multiple
            :option="options"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const singleDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="menu-button-single-value"]')
    const multipleDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="menu-button-multiple-value"]')
    const setFirstButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="menu-button-set-first"]')
    const clearMultipleButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="menu-button-clear-multiple"]')

    await expect(singleDisplay).toHaveTextContent('Value: option2')
    await step('Update single MenuButton value', async () => {
      await userEvent.click(setFirstButton!)
      await expect(singleDisplay).toHaveTextContent('Value: option1')
    })
    await step('Clear multiple MenuButton value', async () => {
      await userEvent.click(clearMultipleButton!)
      await expect(multipleDisplay).toHaveTextContent('Value: []')
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1MenuButton, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true" style="max-width:320px">
          <div class="wiki-storybook-flex-column">
            <D1MenuButton
              label="Loading menu button"
              :option="[
                { label: 'First option', value: 'option1' },
                { label: 'Second option', value: 'option2' },
                { label: 'Third option', value: 'option3' }
              ]"
              :button-attrs="{ isSkeleton: true }"
            />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.textContent).toContain('Loading menu button')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Форматирование метки, скрытый input, слоты, состояния и expose',
  render: () => ({
    components: { D1MenuButton },
    setup() {
      const menuButtonReference = ref<MenuButtonExpose | null>(null)
      const selectedValue = ref('en')
      const exposedSnapshot = ref('')
      const options = [
        { label: 'English', value: 'en' },
        { label: 'Russian', value: 'ru' }
      ]
      const selectRussian = () => {
        menuButtonReference.value?.setValue('ru')
        exposedSnapshot.value = String(menuButtonReference.value?.getValue() ?? '')
      }
      const clearSelectedValue = () => {
        menuButtonReference.value?.clear()
        exposedSnapshot.value = String(menuButtonReference.value?.getValue() ?? 'empty')
      }
      return { menuButtonReference, selectedValue, exposedSnapshot, options, selectRussian, clearSelectedValue }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-set-russian" @click="selectRussian">Set Russian</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-button-clear-expose" @click="clearSelectedValue">Clear via expose</button>
            <span data-testid="menu-button-expose-snapshot">{{ exposedSnapshot }}</span>
          </div>
          <D1MenuButton
            ref="menuButtonReference"
            v-model="selectedValue"
            name="localeField"
            label="Locale"
            :hide-label-value="false"
            label-separator=" -> "
            :icon-arrow-down="undefined"
            :filter-mode="true"
            selection-style="radio"
            :option="options"
          />
          <D1MenuButton label="Disabled button" :disabled="true" value="en" :option="options" />
          <D1MenuButton label="Readonly button" :readonly="true" value="en" :option="options" />
          <D1MenuButton value="en" :option="options">
            <template #default="{ selectedNames }">
              <span data-testid="menu-button-custom-slot">Slot: {{ selectedNames?.value?.join(', ') }}</span>
            </template>
          </D1MenuButton>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const snapshotElement = canvasElement.querySelector<HTMLElement>('[data-testid="menu-button-expose-snapshot"]')
    const setRussianButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="menu-button-set-russian"]')
    const clearButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="menu-button-clear-expose"]')
    const hiddenInput = canvasElement.querySelector<HTMLInputElement>('input[type="hidden"][name="localeField"]')
    const disabledButton = canvasElement.querySelector<HTMLButtonElement>('button:disabled')

    await step('Verify label separator, hidden input, disabled visibility, and #default slot', async () => {
      await expect(canvasElement.textContent).toContain('Locale')
      await expect(canvasElement.textContent).toContain('->')
      await expect(hiddenInput).toBeInTheDocument()
      await expect(hiddenInput?.value).toBe('en')
      await expect(disabledButton).toBeInTheDocument()
      await expect(canvasElement.querySelector('[data-testid="menu-button-custom-slot"]')).toHaveTextContent('Slot: English')
    })

    await step('Verify expose setValue and clear methods', async () => {
      await userEvent.click(setRussianButton!)
      await expect(snapshotElement).toHaveTextContent('ru')
      await userEvent.click(clearButton!)
      await expect(snapshotElement).toHaveTextContent('empty')
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{Y as a,H as c,X as i,q as n,$ as o,J as r,V as s,U as t};