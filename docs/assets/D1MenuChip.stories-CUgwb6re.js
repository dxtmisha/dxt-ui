import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as h,Yn as i,dr as v,rr as p,vi as m,yi as c}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as u,o,s,t}from"./wiki-B-HQl-Q9.js";import{n as g,t as _}from"./D1Skeleton-CPlE4ah8.js";import{a,o as y}from"./D1Chip-yozuYj4j.js";import{n as b,t as x}from"./Chip-CtSW-BNN.js";import{n as S,t as C}from"./Menu-BIxdYUVv.js";import{n as w,r as T,t as E}from"./MenuTriggerDesignAbstract-fD5zNKW2-B5O-URsC.js";var D,O,k;function A(){return(A=e((()=>{y(),w(),D=class extends T{createConstructorItems(){return{...this.getSharedItems(this.emits),chip:{item:a,parameters:()=>[this.props,this.naming,this.components,()=>({icon:this.props.icon,disabled:this.props.disabled,readonly:this.props.readonly,iconTrailing:this.iconTrailing})]}}}},O=class extends E{item;constructor(e,r,l,h=D){super(e,r,l),this.item=this.createLogic(h)}get trigger(){return this.item.i(`chip`)}initClasses(){return{main:{},label:this.naming.getSubClass(`label`),separator:this.naming.getSubClass(`separator`),selected:this.naming.getSubClass(`selected`)}}initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose(),...this.item.i(`menu`).expose,toFocus:()=>this.item.focus()}}},k={labelSeparator:`:`,hideLabelValue:!0,hideValueIcon:!0}})))()}var j;function M(){return(M=e((()=>{A(),j={...k,iconArrowDown:`keyboard_arrow_down`}})))()}var N;function P(){return(P=e((()=>{h(),A(),S(),b(),M(),N=p({name:`D1MenuChip`,inheritAttrs:!1,__name:`D1MenuChip`,props:v({label:{},labelId:{},chipAttrs:{},modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},value:{},detail:{},name:{},id:{},required:{type:Boolean},readonly:{type:Boolean},disabled:{type:Boolean},autofocus:{type:Boolean},tabindex:{},form:{},match:{},inputAttrs:{},max:{},autocomplete:{},autocapitalize:{},inputMode:{},enterKeyHint:{},spellcheck:{type:[Boolean,String]},autocorrect:{},option:{type:[Array,Object,Function]},multiple:{type:Boolean},selectionStyle:{},disableFocusReturn:{type:Boolean},menuAttrs:{},labelSeparator:{},icon:{},hideLabelValue:{type:Boolean},hideValueIcon:{type:Boolean},hideList:{type:Boolean},showSearch:{type:Boolean},filterMode:{type:Boolean},iconArrowDown:{}},j),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:r,emit:l}){let h=i(()=>({main:{"d1-menuChip":!0}})),v=i(()=>({})),p=new O(`d1.menuChip`,e,{emits:l,classes:h,styles:v,components:{menu:C,chip:x}}),m=p.render();return r(p.expose()),m}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{t(),M(),L=[{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`chipAttrs`,type:`ConstrBind<ChipProps>`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`filterMode`,type:`boolean`},{name:`form`,type:`string`},{name:`hideLabelValue`,type:`boolean`},{name:`hideList`,type:`boolean`},{name:`hideValueIcon`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`id`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`labelSeparator`,type:`string`},{name:`match`,type:`FieldMatch`},{name:`max`,type:`NumberOrString`},{name:`menuAttrs`,type:`ConstrBind<MenuProps>`},{name:`modelValue`,type:`Value`},{name:`multiple`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<any>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<any>`},{name:`option`,type:`ListRecord | (() => ListRecord)`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selectionStyle`,type:`string`,option:[`checkbox`,`none`,`radio`,`checkmark`,`auto`]},{name:`showSearch`,type:`boolean`},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`tabindex`,type:`number`},{name:`value`,type:`Value`}],R=[{name:`contextBottom`,description:`Context slot for bottom area / Слот контекстной области снизу`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`contextTop`,description:`Context slot for top area / Слот контекстной области сверху`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`default`,description:`Custom trigger chip content slot / Пользовательский слот содержимого чипа-триггера`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`footer`,description:`Footer slot for window bottom/ Слот подвала для низа окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`title`,description:`Title slot for window title/ Слот заголовка для заголовка окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]}],z=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`any`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`any`}]}],B={component:`MenuChip`,props:L,slots:R,events:z,defaults:j,wikiDesign:u}})))()}var H;function U(){return(U=e((()=>{f(),o(),V(),H=new d(B.component,B.props,B.defaults,B.wikiDesign,s,n)})))()}var W=r({MenuChip:()=>J,MenuChipSkeleton:()=>X,MenuChipTestLabelsStatesSlotsAndExpose:()=>Z,MenuChipVModel:()=>Y,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),I(),U(),g(),h(),c(),{expect:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/MenuChip`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1MenuChip:F},setup:()=>({args:e}),template:`
      <D1MenuChip v-bind="args" />
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`[aria-haspopup="listbox"]`),l=e.querySelector(`input[type="hidden"]`);await G(r).toBeInTheDocument(),await G(l).toBeInTheDocument()}},Y={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1MenuChip:F},setup(){return{singleValue:l(`option2`),multipleValue:l([`option1`,`option3`]),options:[{label:`First option`,value:`option1`},{label:`Second option`,value:`option2`},{label:`Third option`,value:`option3`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="menu-chip-single-value">Value: <strong>{{ singleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-set-first" @click="singleValue = 'option1'">Option 1</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-set-second" @click="singleValue = 'option2'">Option 2</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-set-third" @click="singleValue = 'option3'">Option 3</button>
          </div>

          <D1MenuChip
            v-model="singleValue"
            label="Single select"
            :option="options"
          />

          <div class="wiki-storybook-flex-align-center">
            <span data-testid="menu-chip-multiple-value">Value: <strong>{{ multipleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-set-multiple" @click="multipleValue = ['option1', 'option2']">Option 1, 2</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" data-testid="menu-chip-clear-multiple" @click="multipleValue = []">Clear</button>
          </div>

          <D1MenuChip
            v-model="multipleValue"
            label="Multiple select"
            multiple
            :option="options"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let l=e.querySelector(`[data-testid="menu-chip-single-value"]`),h=e.querySelector(`[data-testid="menu-chip-multiple-value"]`),i=e.querySelector(`[data-testid="menu-chip-set-first"]`),v=e.querySelector(`[data-testid="menu-chip-clear-multiple"]`);await G(l).toHaveTextContent(`Value: option2`),await r(`Update single MenuChip value`,async()=>{await K.click(i),await G(l).toHaveTextContent(`Value: option1`)}),await r(`Clear multiple MenuChip value`,async()=>{await K.click(v),await G(h).toHaveTextContent(`Value: []`)})}},X={name:`Скелетон`,render:()=>({components:{D1MenuChip:F,D1Skeleton:_},template:`
        
        <D1Skeleton :active="true" style="max-width:320px">
          <div class="wiki-storybook-flex-column">
            <D1MenuChip
              label="Loading menu chip"
              :option="[
                { label: 'First option', value: 'option1' },
                { label: 'Second option', value: 'option2' },
                { label: 'Third option', value: 'option3' }
              ]"
              :chip-attrs="{ isSkeleton: true }"
            />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{await G(e.textContent).toContain(`Loading menu chip`)}},Z={name:`Тест: Форматирование метки, скрытый input, слоты, состояния и expose`,render:()=>({components:{D1MenuChip:F},setup(){let e=l(null),r=l(`en`),h=l(``);return{menuChipReference:e,selectedValue:r,exposedSnapshot:h,options:[{label:`English`,value:`en`},{label:`Vietnamese`,value:`vi`}],selectVietnamese:()=>{e.value?.setValue(`vi`),h.value=String(e.value?.getValue()??``)},clearSelectedValue:()=>{e.value?.clear(),h.value=String(e.value?.getValue()??`empty`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-set-vietnamese" @click="selectVietnamese">Set Vietnamese</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-clear-expose" @click="clearSelectedValue">Clear via expose</button>
            <span data-testid="menu-chip-expose-snapshot">{{ exposedSnapshot }}</span>
          </div>
          <D1MenuChip
            ref="menuChipReference"
            v-model="selectedValue"
            name="localeChipField"
            label="Locale"
            :hide-label-value="false"
            label-separator=" -> "
            :icon-arrow-down="undefined"
            :filter-mode="true"
            selection-style="radio"
            :option="options"
          />
          <D1MenuChip label="Disabled chip" :disabled="true" value="en" :option="options" />
          <D1MenuChip label="Readonly chip" :readonly="true" value="en" :option="options" />
          <D1MenuChip value="en" :option="options">
            <template #default="{ selectedNames }">
              <span data-testid="menu-chip-custom-slot">Slot: {{ selectedNames?.value?.join(', ') }}</span>
            </template>
          </D1MenuChip>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let l=e.querySelector(`[data-testid="menu-chip-expose-snapshot"]`),h=e.querySelector(`[data-testid="menu-chip-set-vietnamese"]`),i=e.querySelector(`[data-testid="menu-chip-clear-expose"]`),v=e.querySelector(`input[type="hidden"][name="localeChipField"]`),p=e.querySelectorAll(`[aria-haspopup="listbox"]`);await r(`Verify label separator, hidden input, disabled chip visibility, and #default slot`,async()=>{await G(e.textContent).toContain(`Locale`),await G(e.textContent).toContain(`->`),await G(v).toBeInTheDocument(),await G(v?.value).toBe(`en`),await G(p.length).toBe(4),await G(e.querySelector(`[data-testid="menu-chip-custom-slot"]`)).toHaveTextContent(`Slot: English`)}),await r(`Verify expose setValue and clear methods`,async()=>{await K.click(h),await G(l).toHaveTextContent(`vi`),await K.click(i),await G(l).toHaveTextContent(`empty`)})}},Q=[`MenuChip`,`MenuChipVModel`,`MenuChipSkeleton`,`MenuChipTestLabelsStatesSlotsAndExpose`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MenuChip },
    setup: () => ({ args }),
    template: \`
      <D1MenuChip v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerChip = canvasElement.querySelector<HTMLElement>('[aria-haspopup="listbox"]')
    const hiddenInput = canvasElement.querySelector<HTMLInputElement>('input[type="hidden"]')
    await expect(triggerChip).toBeInTheDocument()
    await expect(hiddenInput).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1MenuChip },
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
            <span data-testid="menu-chip-single-value">Value: <strong>{{ singleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-set-first" @click="singleValue = 'option1'">Option 1</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-set-second" @click="singleValue = 'option2'">Option 2</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-set-third" @click="singleValue = 'option3'">Option 3</button>
          </div>

          <D1MenuChip
            v-model="singleValue"
            label="Single select"
            :option="options"
          />

          <div class="wiki-storybook-flex-align-center">
            <span data-testid="menu-chip-multiple-value">Value: <strong>{{ multipleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-set-multiple" @click="multipleValue = ['option1', 'option2']">Option 1, 2</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" data-testid="menu-chip-clear-multiple" @click="multipleValue = []">Clear</button>
          </div>

          <D1MenuChip
            v-model="multipleValue"
            label="Multiple select"
            multiple
            :option="options"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const singleDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="menu-chip-single-value"]')
    const multipleDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="menu-chip-multiple-value"]')
    const setFirstButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="menu-chip-set-first"]')
    const clearMultipleButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="menu-chip-clear-multiple"]')

    await expect(singleDisplay).toHaveTextContent('Value: option2')
    await step('Update single MenuChip value', async () => {
      await userEvent.click(setFirstButton!)
      await expect(singleDisplay).toHaveTextContent('Value: option1')
    })
    await step('Clear multiple MenuChip value', async () => {
      await userEvent.click(clearMultipleButton!)
      await expect(multipleDisplay).toHaveTextContent('Value: []')
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1MenuChip, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true" style="max-width:320px">
          <div class="wiki-storybook-flex-column">
            <D1MenuChip
              label="Loading menu chip"
              :option="[
                { label: 'First option', value: 'option1' },
                { label: 'Second option', value: 'option2' },
                { label: 'Third option', value: 'option3' }
              ]"
              :chip-attrs="{ isSkeleton: true }"
            />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.textContent).toContain('Loading menu chip')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Форматирование метки, скрытый input, слоты, состояния и expose',
  render: () => ({
    components: { D1MenuChip },
    setup() {
      const menuChipReference = ref<MenuChipExpose | null>(null)
      const selectedValue = ref('en')
      const exposedSnapshot = ref('')
      const options = [
        { label: 'English', value: 'en' },
        { label: 'Vietnamese', value: 'vi' }
      ]
      const selectVietnamese = () => {
        menuChipReference.value?.setValue('vi')
        exposedSnapshot.value = String(menuChipReference.value?.getValue() ?? '')
      }
      const clearSelectedValue = () => {
        menuChipReference.value?.clear()
        exposedSnapshot.value = String(menuChipReference.value?.getValue() ?? 'empty')
      }
      return { menuChipReference, selectedValue, exposedSnapshot, options, selectVietnamese, clearSelectedValue }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-set-vietnamese" @click="selectVietnamese">Set Vietnamese</button>
            <button type="button" class="wiki-storybook-button" data-testid="menu-chip-clear-expose" @click="clearSelectedValue">Clear via expose</button>
            <span data-testid="menu-chip-expose-snapshot">{{ exposedSnapshot }}</span>
          </div>
          <D1MenuChip
            ref="menuChipReference"
            v-model="selectedValue"
            name="localeChipField"
            label="Locale"
            :hide-label-value="false"
            label-separator=" -> "
            :icon-arrow-down="undefined"
            :filter-mode="true"
            selection-style="radio"
            :option="options"
          />
          <D1MenuChip label="Disabled chip" :disabled="true" value="en" :option="options" />
          <D1MenuChip label="Readonly chip" :readonly="true" value="en" :option="options" />
          <D1MenuChip value="en" :option="options">
            <template #default="{ selectedNames }">
              <span data-testid="menu-chip-custom-slot">Slot: {{ selectedNames?.value?.join(', ') }}</span>
            </template>
          </D1MenuChip>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const snapshotElement = canvasElement.querySelector<HTMLElement>('[data-testid="menu-chip-expose-snapshot"]')
    const setVietnameseButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="menu-chip-set-vietnamese"]')
    const clearButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="menu-chip-clear-expose"]')
    const hiddenInput = canvasElement.querySelector<HTMLInputElement>('input[type="hidden"][name="localeChipField"]')
    const triggers = canvasElement.querySelectorAll<HTMLElement>('[aria-haspopup="listbox"]')

    await step('Verify label separator, hidden input, disabled chip visibility, and #default slot', async () => {
      await expect(canvasElement.textContent).toContain('Locale')
      await expect(canvasElement.textContent).toContain('->')
      await expect(hiddenInput).toBeInTheDocument()
      await expect(hiddenInput?.value).toBe('en')
      await expect(triggers.length).toBe(4)
      await expect(canvasElement.querySelector('[data-testid="menu-chip-custom-slot"]')).toHaveTextContent('Slot: English')
    })

    await step('Verify expose setValue and clear methods', async () => {
      await userEvent.click(setVietnameseButton!)
      await expect(snapshotElement).toHaveTextContent('vi')
      await userEvent.click(clearButton!)
      await expect(snapshotElement).toHaveTextContent('empty')
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,Y as i,J as n,H as o,X as r,U as s,W as t};