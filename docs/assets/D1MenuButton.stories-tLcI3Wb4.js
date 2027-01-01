import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as h,Pr as m,Vn as p,Yn as a,b,dr as _,rr as c,vi as l,yi as u}from"./iframe-iCmjGDZ9.js";import{t as ee}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{i,r}from"./button-hpbF030r.js";import{d,f,n,o,s,t}from"./wiki-DYkaeY2K.js";import{n as y,t as g}from"./Button-DAdgroZg.js";import{n as x,t as S}from"./D1Skeleton-Th4b0LdO.js";import{n as C,t as w}from"./Menu-BqLszUZK.js";import{n as T,r as E,t as te}from"./MenuTriggerDesignAbstract-fD5zNKW2-CQAPrUEo.js";var D,O,k;function A(){return(A=W((()=>{b(),r(),T(),D=class extends E{createConstructorItems(){return{...this.getSharedItems(this.emits),button:{item:i,parameters:()=>[this.props,this.naming,this.components,()=>({icon:h(this.props.icon)?this.props.icon:void 0,disabled:this.props.disabled,readonly:this.props.readonly,iconTrailing:this.iconTrailing})]}}}},O=class extends te{item;constructor(e,v,h,m=D){super(e,v,h),this.item=this.createLogic(m)}get trigger(){return this.item.i(`button`)}initClasses(){return{main:{},label:this.naming.getSubClass(`label`),separator:this.naming.getSubClass(`separator`),selected:this.naming.getSubClass(`selected`)}}initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose(),...this.item.i(`menu`).expose,toFocus:()=>this.item.focus()}}},k={labelSeparator:`:`,hideLabelValue:!0,hideValueIcon:!0}})))()}var j;function M(){return(M=W((()=>{A(),j={...k,iconArrowDown:`keyboard_arrow_down`}})))()}var N;function P(){return(P=W((()=>{p(),A(),C(),y(),M(),N=c({name:`D1MenuButton`,inheritAttrs:!1,__name:`D1MenuButton`,props:_({label:{},labelId:{},buttonAttrs:{},modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},value:{},detail:{},name:{},id:{},required:{type:Boolean},readonly:{type:Boolean},disabled:{type:Boolean},autofocus:{type:Boolean},tabindex:{},form:{},match:{},inputAttrs:{},max:{},autocomplete:{},autocapitalize:{},inputMode:{},enterKeyHint:{},spellcheck:{type:[Boolean,String]},autocorrect:{},option:{type:[Array,Object,Function]},multiple:{type:Boolean},selectionStyle:{},disableFocusReturn:{type:Boolean},menuAttrs:{},labelSeparator:{},icon:{},hideLabelValue:{type:Boolean},hideValueIcon:{type:Boolean},hideList:{type:Boolean},showSearch:{type:Boolean},filterMode:{type:Boolean},iconArrowDown:{}},j),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:v,emit:h}){let m=e,p=a(()=>({main:{"d1-menuButton":!0}})),b=a(()=>({})),_=a(()=>!(m.buttonAttrs?.primary||m.buttonAttrs?.secondary===!1||m.buttonAttrs?.outline||m.buttonAttrs?.text)),c=new O(`d1.menuButton`,m,{emits:h,classes:p,styles:b,components:{menu:w,button:g},compMod:{button:{secondary:_,size:`sm`}}}),l=c.render();return v(c.expose()),l}})})))()}var F;function I(){return(I=W((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=W((()=>{t(),M(),L=[{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`filterMode`,type:`boolean`},{name:`form`,type:`string`},{name:`hideLabelValue`,type:`boolean`},{name:`hideList`,type:`boolean`},{name:`hideValueIcon`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`id`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`labelSeparator`,type:`string`},{name:`match`,type:`FieldMatch`},{name:`max`,type:`NumberOrString`},{name:`menuAttrs`,type:`ConstrBind<MenuProps>`},{name:`modelValue`,type:`Value`},{name:`multiple`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<any>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<any>`},{name:`option`,type:`ListRecord | (() => ListRecord)`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selectionStyle`,type:`string`,option:[`checkbox`,`none`,`radio`,`checkmark`,`auto`]},{name:`showSearch`,type:`boolean`},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`tabindex`,type:`number`},{name:`value`,type:`Value`}],R=[{name:`contextBottom`,description:`Context slot for bottom area / Слот контекстной области снизу`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`contextTop`,description:`Context slot for top area / Слот контекстной области сверху`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`default`,description:`Custom trigger button content slot / Пользовательский слот содержимого кнопки-триггера`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`footer`,description:`Footer slot for window bottom/ Слот подвала для низа окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`title`,description:`Title slot for window title/ Слот заголовка для заголовка окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]}],z=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`any`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`any`}]}],B={component:`MenuButton`,props:L,slots:R,events:z,defaults:j,wikiDesign:n}})))()}var H;function U(){return(U=W((()=>{f(),o(),V(),H=new d(B.component,B.props,B.defaults,B.wikiDesign,s,ee)})))()}var v=e({MenuButton:()=>J,MenuButtonSkeleton:()=>X,MenuButtonTestLabelsStatesSlotsAndExpose:()=>Z,MenuButtonVModel:()=>Y,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=W((()=>{l(),I(),U(),x(),p(),u(),{expect:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/MenuButton`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1MenuButton:F},setup:()=>({args:e}),template:`
      <D1MenuButton v-bind="args" />
    `}),play:async({canvasElement:e})=>{let v=e.querySelector(`button`),h=e.querySelector(`input[type="hidden"]`);await G(v).toBeInTheDocument(),await G(h).toBeInTheDocument()}},Y={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1MenuButton:F},setup(){return{singleValue:m(`option2`),multipleValue:m([`option1`,`option3`]),options:[{label:`First option`,value:`option1`},{label:`Second option`,value:`option2`},{label:`Third option`,value:`option3`}]}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:v})=>{let h=e.querySelector(`[data-testid="menu-button-single-value"]`),m=e.querySelector(`[data-testid="menu-button-multiple-value"]`),p=e.querySelector(`[data-testid="menu-button-set-first"]`),a=e.querySelector(`[data-testid="menu-button-clear-multiple"]`);await G(h).toHaveTextContent(`Value: option2`),await v(`Update single MenuButton value`,async()=>{await K.click(p),await G(h).toHaveTextContent(`Value: option1`)}),await v(`Clear multiple MenuButton value`,async()=>{await K.click(a),await G(m).toHaveTextContent(`Value: []`)})}},X={name:`Скелетон`,render:()=>({components:{D1MenuButton:F,D1Skeleton:S},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{await G(e.textContent).toContain(`Loading menu button`)}},Z={name:`Тест: Форматирование метки, скрытый input, слоты, состояния и expose`,render:()=>({components:{D1MenuButton:F},setup(){let e=m(null),v=m(`en`),h=m(``);return{menuButtonReference:e,selectedValue:v,exposedSnapshot:h,options:[{label:`English`,value:`en`},{label:`Russian`,value:`ru`}],selectRussian:()=>{e.value?.setValue(`ru`),h.value=String(e.value?.getValue()??``)},clearSelectedValue:()=>{e.value?.clear(),h.value=String(e.value?.getValue()??`empty`)}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:v})=>{let h=e.querySelector(`[data-testid="menu-button-expose-snapshot"]`),m=e.querySelector(`[data-testid="menu-button-set-russian"]`),p=e.querySelector(`[data-testid="menu-button-clear-expose"]`),a=e.querySelector(`input[type="hidden"][name="localeField"]`),b=e.querySelector(`button:disabled`);await v(`Verify label separator, hidden input, disabled visibility, and #default slot`,async()=>{await G(e.textContent).toContain(`Locale`),await G(e.textContent).toContain(`->`),await G(a).toBeInTheDocument(),await G(a?.value).toBe(`en`),await G(b).toBeInTheDocument(),await G(e.querySelector(`[data-testid="menu-button-custom-slot"]`)).toHaveTextContent(`Slot: English`)}),await v(`Verify expose setValue and clear methods`,async()=>{await K.click(m),await G(h).toHaveTextContent(`ru`),await K.click(p),await G(h).toHaveTextContent(`empty`)})}},Q=[`MenuButton`,`MenuButtonVModel`,`MenuButtonSkeleton`,`MenuButtonTestLabelsStatesSlotsAndExpose`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,Y as i,J as n,H as o,X as r,U as s,v as t};