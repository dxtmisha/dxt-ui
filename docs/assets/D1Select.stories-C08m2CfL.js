import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{En as n,Pt as r,Rn as i,Tn as a,bn as o,f as s,gn as c,mn as l,s as u,vn as d,vr as f,yr as ee}from"./iframe-DVSrIVEG.js";import{t as te}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as ne,t as re}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{d as ie,f as ae,n as p,o as oe,s as m,t as se}from"./wiki-DjMatuzr.js";import{n as ce,t as h}from"./D1Skeleton-F1XB6x8C.js";import{a as g,o as _}from"./D1Field-B9ghvgfh.js";import{n as v,t as y}from"./Field-B-Qb7KEv.js";import{n as le,t as ue}from"./Menu-JtaMIx1Z.js";import{n as b,t as x}from"./SelectAbstract-Bc6oMdda-Dld-LiqO.js";import{n as S,t as C}from"./D1SelectValue-C6N5IbC7.js";var w,T,E,D;function O(){return(O=e((()=>{l(),s(),re(),g(),b(),w=class{props;attributes;event;constructor(e,t,n){this.props=e,this.attributes=t,this.event=n}get aria(){return{...ne.role(`combobox`)}}get binds(){let e=this.event();return n(this.attributes().listForInput,r({name:this.props.name,type:`text`,required:this.props.required,readonly:!this.isEdit(),placeholder:this.props.placeholder,"data-menu-control":`1`,onFocus:e.onFocus,onBlur:e.onBlur,onInput:this.isEdit()?e.onInput:e.onSelect}),this.aria)}isEdit(){return!(!this.props.editValue||this.props.multiple)}},T=class extends x{constructorItems={...this.getSharedItems(this.emits),field:{item:_,parameters:()=>[this.props,this.naming,this.components,()=>({iconTrailing:this.iconTrailing,maxlength:this.props.max,cancel:this.props.cancel??(this.props.multiple?`auto`:`none`)}),void 0,()=>this.i(`value`),()=>this.i(`event`),void 0,void 0,()=>this.i(`menu`).getElement()?.toggle(),()=>this.i(`menu`).getElement()?.next(),()=>this.i(`menu`).getElement()?.previous()]},input:{item:w,parameters:()=>[this.props,()=>this.i(`attributes`),()=>this.i(`event`)]}};constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o),this.initializeField()}onInputValue=()=>{this.i(`menu`).getElement()?.toOpen()}},E=class extends u{item;constructor(e,t,n,r=T){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}renderMenu=e=>this.item.i(`menu`).render({control:t=>this.renderMenuControl(e,t),title:this.renderTitle,footer:this.renderFooter,contextTop:this.renderContextTop,contextBottom:this.renderContextBottom},{selected:this.item.i(`value`).item.value});renderMenuControl=(e,t)=>{let n=[];if(!this.item.i(`input`).isEdit()){let r=this.renderMenuControlValue(e,t);r&&n.push(r)}return n.push(this.renderMenuControlInput(e,t)),n};renderMenuControlInput=(e,t)=>{let r=this.item.i(`input`),i=r.isEdit()?e.className:e.classForFocus;return o(`input`,n(r.binds,t.binds,{ref:this.element,id:e.id,value:this.item.i(`value`).get(),class:i,autocomplete:`off`,onInput:this.item.onInputValue}))};renderMenuControlValue=(e,t)=>this.components?.renderOne(`selectValue`,n(t.binds,this.item.i(`input`).aria,{class:e.className,disabled:this.props.disabled,value:t.selectedList.value,multiple:this.props.multiple,placeholder:this.props.placeholder,onClick:this.item.i(`event`).onSelect}));renderTitle=e=>this.initSlot(`title`,void 0,e);renderFooter=e=>this.initSlot(`footer`,void 0,e);renderContextTop=e=>this.initSlot(`contextTop`,void 0,e);renderContextBottom=e=>this.initSlot(`contextBottom`,void 0,e);initExpose(){return{...this.item.i(`menu`).expose,...this.item.i(`value`).expose(),...this.item.i(`validation`).expose()}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){let e=this.item.i(`menu`).expose.getOpen();return this.item.i(`field`).render({...this.slots,default:this.renderMenu},n(this.getAttrs(),{focus:e,iconTurn:e,class:this.classes?.value.main,style:this.styles?.value,validationMessage:this.item.i(`validation`).message}))}},D={}})))()}var k;function A(){return(A=e((()=>{S(),k=C})))()}var j;function M(){return(M=e((()=>{O(),j={...D,iconArrowDown:`keyboard_arrow_down`,menuAttrs:{itemAttrs:{dense:!0}}}})))()}var N;function P(){return(P=e((()=>{l(),O(),le(),v(),A(),M(),N=d({name:`D1Select`,inheritAttrs:!1,__name:`D1Select`,props:a({icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},prefix:{},prefixId:{},suffix:{},suffixId:{},caption:{},captionDecorative:{type:Boolean},label:{},labelId:{},counterShow:{type:Boolean},counterId:{},fieldCounterAttrs:{},required:{type:Boolean},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},disabled:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},loading:{type:[Boolean,Object]},readonly:{type:Boolean},href:{},detail:{},index:{},isSkeleton:{type:Boolean},textCancel:{type:[String,Function]},id:{},focus:{type:Boolean},align:{},cancel:{},fieldAttrs:{},modelValue:{},"onUpdate:value":{type:Function},"onUpdate:modelValue":{type:Function},placeholder:{},value:{},name:{},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},match:{},inputAttrs:{},max:{},arrow:{},arrowStep:{},arrowAlign:{},autocomplete:{},autocapitalize:{},inputMode:{},enterKeyHint:{},spellcheck:{type:[Boolean,String]},autocorrect:{},option:{},multiple:{type:Boolean},selectionStyle:{},disableFocusReturn:{type:Boolean},menuAttrs:{},editValue:{type:Boolean},hideList:{type:Boolean},showSearch:{type:Boolean},filterMode:{type:Boolean},iconArrowDown:{}},j),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=c(()=>({main:{"d1-select":!0}})),o=c(()=>({})),s=new E(`d1.select`,i,{emits:r,classes:a,styles:o,components:{menu:ue,field:y,selectValue:k}}),l=s.render();return t(s.expose()),l}})})))()}var F;function I(){return(I=e((()=>{P(),F=N})))()}var L,R,z,B;function V(){return(V=e((()=>{se(),M(),L=[{name:`align`,type:`string`,option:[`center`,`right`,`left`]},{name:`arrow`,type:`string`,option:[`none`,`auto`,`carousel`,`stepper`]},{name:`arrowAlign`,type:`string`,option:[`center`,`right`,`left`]},{name:`arrowStep`,type:`NumberOrString`},{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`cancel`,type:`string`,option:[`none`,`auto`,`always`]},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`editValue`,type:`boolean`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`fieldAttrs`,type:`ConstrBind<FieldProps>`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`filterMode`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`hideList`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`id`,type:`string | number`},{name:`index`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`match`,type:`FieldMatch`},{name:`max`,type:`NumberOrString`},{name:`menuAttrs`,type:`ConstrBind<MenuProps>`},{name:`modelValue`,type:`Value`},{name:`multiple`,type:`boolean`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`((value: any) => void)`},{name:`onUpdate:value`,type:`((value: any) => void)`},{name:`option`,type:`ListRecord`},{name:`placeholder`,type:`string`},{name:`prefix`,type:`string | number`},{name:`prefixId`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`selectionStyle`,type:`string`,option:[`checkbox`,`none`,`radio`,`auto`,`checkmark`]},{name:`showSearch`,type:`boolean`},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`suffix`,type:`string | number`},{name:`suffixId`,type:`string`},{name:`tabindex`,type:`number`},{name:`textCancel`,type:`TextValue`},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`Value`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],R=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`contextBottom`,description:`Context slot for bottom area / Слот контекстной области снизу`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`contextTop`,description:`Context slot for top area / Слот контекстной области сверху`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`footer`,description:`Footer slot for window bottom/ Слот подвала для низа окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for displaying content before the input area / Слот для отображения контента перед областью ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]},{name:`prefix`,description:`Prefix slot/ Слот префикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`suffix`,description:`Suffix slot/ Слот суффикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`title`,description:`Title slot for window title/ Слот заголовка для заголовка окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`trailing`,description:`Slot for displaying content after the input area / Слот для отображения контента после области ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]}],z=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<any>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<any>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`any`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`any`}]}],B={component:`Select`,props:L,slots:R,events:z,defaults:j,wikiDesign:p}})))()}var H;function U(){return(U=e((()=>{ae(),oe(),V(),H=new ie(B.component,B.props,B.defaults,B.wikiDesign,m,te)})))()}var de=t({Select:()=>q,SelectBasic:()=>J,SelectSkeleton:()=>X,SelectTestStatesSlotsAndExpose:()=>Z,SelectVModel:()=>Y,__namedExportsOrder:()=>Q,default:()=>K}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f(),I(),U(),ce(),l(),ee(),{expect:W,userEvent:G}=__STORYBOOK_MODULE_TEST__,K={title:`Ui/Select`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},q={args:{editValue:!0,multiple:!0},render:e=>({components:{D1Select:F},setup:()=>({args:e}),template:`
      <D1Select v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-select`),n=e.querySelector(`input[role="combobox"]`);await W(t).toBeInTheDocument(),await W(n).toBeInTheDocument()}},J={name:`Базовые`,render:()=>({components:{D1Select:F},setup(){return{options:i([{label:`JavaScript`,value:`js`},{label:`TypeScript`,value:`ts`},{label:`Python`,value:`py`},{label:`Java`,value:`java`},{label:`C++`,value:`cpp`},{label:`Ruby`,value:`rb`},{label:`Go`,value:`go`},{label:`PHP`,value:`php`}])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Select
            label="Standard select"
            placeholder="Select option"
            :option="options"
          />
          <D1Select
            label="With search"
            placeholder="Search..."
            show-search
            :option="options"
          />
          <D1Select
            label="With filter"
            placeholder="Type to filter"
            show-search
            filter-mode
            :option="options"
          />
          <D1Select
            label="Edit value"
            placeholder="Select or type"
            edit-value
            filter-mode
            :option="options"
          />
          <D1Select
            label="With arrows"
            placeholder="Select option"
            arrow="carousel"
            :option="options"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelectorAll(`input[role="combobox"]`);await W(n.length).toBe(5),await t(`Verify editValue input is editable and accepts user typing`,async()=>{await W(n[0]).toHaveAttribute(`readonly`),await W(n[3]).not.toHaveAttribute(`readonly`),await G.click(n[3]),await G.type(n[3],`Go`),await W(n[3].value).toContain(`Go`)})}},Y={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Select:F},setup(){return{singleValue:i(`option2`),multipleValue:i([`option1`,`option3`]),options:[{label:`First option`,value:`option1`},{label:`Second option`,value:`option2`},{label:`Third option`,value:`option3`}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="select-single-value">Value: <strong>{{ singleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="select-set-first" @click="singleValue = 'option1'">Option 1</button>
            <button type="button" class="wiki-storybook-button" data-testid="select-set-second" @click="singleValue = 'option2'">Option 2</button>
            <button type="button" class="wiki-storybook-button" data-testid="select-set-third" @click="singleValue = 'option3'">Option 3</button>
          </div>

          <D1Select
            v-model="singleValue"
            label="Single select"
            :option="options"
          />

          <div class="wiki-storybook-flex-align-center">
            <span data-testid="select-multiple-value">Value: <strong>{{ multipleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="select-set-multiple" @click="multipleValue = ['option1', 'option2']">Option 1, 2</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" data-testid="select-clear-multiple" @click="multipleValue = []">Clear</button>
          </div>

          <D1Select
            v-model="multipleValue"
            label="Multiple select"
            multiple
            :option="options"
          />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="select-single-value"]`),r=e.querySelector(`[data-testid="select-multiple-value"]`),i=e.querySelector(`[data-testid="select-set-first"]`),a=e.querySelector(`[data-testid="select-clear-multiple"]`);await W(n).toHaveTextContent(`Value: option2`),await t(`Update single v-model value`,async()=>{await G.click(i),await W(n).toHaveTextContent(`Value: option1`)}),await t(`Clear multiple v-model value`,async()=>{await G.click(a),await W(r).toHaveTextContent(`Value: []`)})}},X={name:`Скелетон`,render:()=>({components:{D1Select:F,D1Skeleton:h},template:`
        
        <D1Skeleton :active="true" style="max-width:320px">
          <div class="wiki-storybook-flex-column">
            <D1Select
              is-skeleton
              label="Loading select"
              helper-message="Options are loading..."
              :option="[
                { label: 'First option', value: 'option1' },
                { label: 'Second option', value: 'option2' },
                { label: 'Third option', value: 'option3' }
              ]"
            />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.textContent??``;await W(t).toContain(`Loading select`),await W(t).toContain(`Options are loading...`)}},Z={name:`Тест: Состояния, валидация, слоты и методы expose`,render:()=>({components:{D1Select:F},setup(){let e=i(null),t=i(`js`),n=i(``);return{selectReference:e,selectedValue:t,exposedSnapshot:n,options:[{label:`Zero Option`,value:0},{label:`JavaScript`,value:`js`},{label:`TypeScript`,value:`ts`}],applyZeroValue:()=>{e.value?.setValue(0),n.value=String(e.value?.getValue()??``)},clearSelectedValue:()=>{e.value?.clear(),n.value=String(e.value?.getValue()??`empty`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="select-apply-zero" @click="applyZeroValue">Set zero</button>
            <button type="button" class="wiki-storybook-button" data-testid="select-clear-expose" @click="clearSelectedValue">Clear via expose</button>
            <span data-testid="select-expose-snapshot">{{ exposedSnapshot }}</span>
          </div>
          <D1Select
            ref="selectReference"
            v-model="selectedValue"
            name="technologyStack"
            label="Tech stack"
            selection-style="checkbox"
            :max="2"
            :option="options"
          >
            <template #leading><span data-testid="select-slot-leading">[Lead]</span></template>
            <template #prefix><span data-testid="select-slot-prefix">[Pre]</span></template>
            <template #suffix><span data-testid="select-slot-suffix">[Suf]</span></template>
            <template #trailing><span data-testid="select-slot-trailing">[Trail]</span></template>
          </D1Select>
          <D1Select
            label="Validated select"
            :required="true"
            validation-message="Selection is required"
            force-show-message
            :option="options"
          />
          <D1Select label="Disabled select" :disabled="true" value="ts" :option="options" />
          <D1Select label="Readonly select" :readonly="true" value="js" :option="options" />
          <D1Select label="Hidden list select" :hide-list="true" :option="options" />
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="select-expose-snapshot"]`),r=e.querySelector(`[data-testid="select-apply-zero"]`),i=e.querySelector(`[data-testid="select-clear-expose"]`);await t(`Verify Field slots and validation message render`,async()=>{await W(e.querySelector(`[data-testid="select-slot-leading"]`)).toBeInTheDocument(),await W(e.querySelector(`[data-testid="select-slot-prefix"]`)).toBeInTheDocument(),await W(e.querySelector(`[data-testid="select-slot-suffix"]`)).toBeInTheDocument(),await W(e.querySelector(`[data-testid="select-slot-trailing"]`)).toBeInTheDocument(),await W(e.textContent).toContain(`Selection is required`)}),await t(`Verify numeric 0 boundary and clear via expose API`,async()=>{await G.click(r),await W(n).toHaveTextContent(`0`),await G.click(i),await W(n).toHaveTextContent(`empty`)})}},Q=[`Select`,`SelectBasic`,`SelectVModel`,`SelectSkeleton`,`SelectTestStatesSlotsAndExpose`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    editValue: true,
    multiple: true
  },

  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Select },
    setup: () => ({ args }),
    template: \`
      <D1Select v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-select')
    const comboboxInput = canvasElement.querySelector<HTMLInputElement>('input[role="combobox"]')
    await expect(component).toBeInTheDocument()
    await expect(comboboxInput).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1Select },
    setup() {
      const options = ref([
        { label: 'JavaScript', value: 'js' },
        { label: 'TypeScript', value: 'ts' },
        { label: 'Python', value: 'py' },
        { label: 'Java', value: 'java' },
        { label: 'C++', value: 'cpp' },
        { label: 'Ruby', value: 'rb' },
        { label: 'Go', value: 'go' },
        { label: 'PHP', value: 'php' }
      ])

      return { options }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Select
            label="Standard select"
            placeholder="Select option"
            :option="options"
          />
          <D1Select
            label="With search"
            placeholder="Search..."
            show-search
            :option="options"
          />
          <D1Select
            label="With filter"
            placeholder="Type to filter"
            show-search
            filter-mode
            :option="options"
          />
          <D1Select
            label="Edit value"
            placeholder="Select or type"
            edit-value
            filter-mode
            :option="options"
          />
          <D1Select
            label="With arrows"
            placeholder="Select option"
            arrow="carousel"
            :option="options"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const comboboxInputs = canvasElement.querySelectorAll<HTMLInputElement>('input[role="combobox"]')
    await expect(comboboxInputs.length).toBe(5)
    await step('Verify editValue input is editable and accepts user typing', async () => {
      await expect(comboboxInputs[0]).toHaveAttribute('readonly')
      await expect(comboboxInputs[3]).not.toHaveAttribute('readonly')
      await userEvent.click(comboboxInputs[3])
      await userEvent.type(comboboxInputs[3], 'Go')
      await expect(comboboxInputs[3].value).toContain('Go')
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Select },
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
            <span data-testid="select-single-value">Value: <strong>{{ singleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="select-set-first" @click="singleValue = 'option1'">Option 1</button>
            <button type="button" class="wiki-storybook-button" data-testid="select-set-second" @click="singleValue = 'option2'">Option 2</button>
            <button type="button" class="wiki-storybook-button" data-testid="select-set-third" @click="singleValue = 'option3'">Option 3</button>
          </div>

          <D1Select
            v-model="singleValue"
            label="Single select"
            :option="options"
          />

          <div class="wiki-storybook-flex-align-center">
            <span data-testid="select-multiple-value">Value: <strong>{{ multipleValue }}</strong></span>
            <button type="button" class="wiki-storybook-button" data-testid="select-set-multiple" @click="multipleValue = ['option1', 'option2']">Option 1, 2</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button--warning" data-testid="select-clear-multiple" @click="multipleValue = []">Clear</button>
          </div>

          <D1Select
            v-model="multipleValue"
            label="Multiple select"
            multiple
            :option="options"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const singleDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="select-single-value"]')
    const multipleDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="select-multiple-value"]')
    const setFirstButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="select-set-first"]')
    const clearMultipleButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="select-clear-multiple"]')

    await expect(singleDisplay).toHaveTextContent('Value: option2')
    await step('Update single v-model value', async () => {
      await userEvent.click(setFirstButton!)
      await expect(singleDisplay).toHaveTextContent('Value: option1')
    })
    await step('Clear multiple v-model value', async () => {
      await userEvent.click(clearMultipleButton!)
      await expect(multipleDisplay).toHaveTextContent('Value: []')
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1Select, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true" style="max-width:320px">
          <div class="wiki-storybook-flex-column">
            <D1Select
              is-skeleton
              label="Loading select"
              helper-message="Options are loading..."
              :option="[
                { label: 'First option', value: 'option1' },
                { label: 'Second option', value: 'option2' },
                { label: 'Third option', value: 'option3' }
              ]"
            />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const helperText = canvasElement.textContent ?? ''
    await expect(helperText).toContain('Loading select')
    await expect(helperText).toContain('Options are loading...')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, валидация, слоты и методы expose',
  render: () => ({
    components: { D1Select },
    setup() {
      const selectReference = ref<SelectExpose | null>(null)
      const selectedValue = ref<string | number>('js')
      const exposedSnapshot = ref('')
      const options = [
        { label: 'Zero Option', value: 0 },
        { label: 'JavaScript', value: 'js' },
        { label: 'TypeScript', value: 'ts' }
      ]
      const applyZeroValue = () => {
        selectReference.value?.setValue(0)
        exposedSnapshot.value = String(selectReference.value?.getValue() ?? '')
      }
      const clearSelectedValue = () => {
        selectReference.value?.clear()
        exposedSnapshot.value = String(selectReference.value?.getValue() ?? 'empty')
      }
      return {
        selectReference,
        selectedValue,
        exposedSnapshot,
        options,
        applyZeroValue,
        clearSelectedValue
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="select-apply-zero" @click="applyZeroValue">Set zero</button>
            <button type="button" class="wiki-storybook-button" data-testid="select-clear-expose" @click="clearSelectedValue">Clear via expose</button>
            <span data-testid="select-expose-snapshot">{{ exposedSnapshot }}</span>
          </div>
          <D1Select
            ref="selectReference"
            v-model="selectedValue"
            name="technologyStack"
            label="Tech stack"
            selection-style="checkbox"
            :max="2"
            :option="options"
          >
            <template #leading><span data-testid="select-slot-leading">[Lead]</span></template>
            <template #prefix><span data-testid="select-slot-prefix">[Pre]</span></template>
            <template #suffix><span data-testid="select-slot-suffix">[Suf]</span></template>
            <template #trailing><span data-testid="select-slot-trailing">[Trail]</span></template>
          </D1Select>
          <D1Select
            label="Validated select"
            :required="true"
            validation-message="Selection is required"
            force-show-message
            :option="options"
          />
          <D1Select label="Disabled select" :disabled="true" value="ts" :option="options" />
          <D1Select label="Readonly select" :readonly="true" value="js" :option="options" />
          <D1Select label="Hidden list select" :hide-list="true" :option="options" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const snapshotElement = canvasElement.querySelector<HTMLElement>('[data-testid="select-expose-snapshot"]')
    const applyZeroButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="select-apply-zero"]')
    const clearButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="select-clear-expose"]')

    await step('Verify Field slots and validation message render', async () => {
      await expect(canvasElement.querySelector('[data-testid="select-slot-leading"]')).toBeInTheDocument()
      await expect(canvasElement.querySelector('[data-testid="select-slot-prefix"]')).toBeInTheDocument()
      await expect(canvasElement.querySelector('[data-testid="select-slot-suffix"]')).toBeInTheDocument()
      await expect(canvasElement.querySelector('[data-testid="select-slot-trailing"]')).toBeInTheDocument()
      await expect(canvasElement.textContent).toContain('Selection is required')
    })

    await step('Verify numeric 0 boundary and clear via expose API', async () => {
      await userEvent.click(applyZeroButton!)
      await expect(snapshotElement).toHaveTextContent('0')
      await userEvent.click(clearButton!)
      await expect(snapshotElement).toHaveTextContent('empty')
    })
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{Y as a,U as c,X as i,q as n,$ as o,J as r,H as s,de as t};