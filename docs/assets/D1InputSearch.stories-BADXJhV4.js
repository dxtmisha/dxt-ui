import{n as H,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O as n,Pr as p,Tr as g,Vn as y,Yn as o,b,dr as c,fr as l,i,or as x,rr as ee,v as te,vi as ne,yi as S}from"./iframe-BzIxgMt0.js";import{n as re}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as ie,t as ae}from"./TextInclude-BohJ98qL-CAHKJYGy.js";import{a as oe,c as se,i as ce,l as le,n as ue,o as de,r,s,t as h,u}from"./FieldElementInclude-CaOPoU2O-DGg0pRxv.js";import{n as _,t as v}from"./FieldInputModeInclude-DtOv9wXW-C6pqrin_.js";import{a,i as m}from"./field-ClDgg-19.js";import{d,f,n as C,o as et,s as tt,t as nt}from"./wiki-B-HQl-Q9.js";import{n as rt,t as it}from"./Field-DKjXZ_tw.js";var w,T,E,D;function O(){return(O=H((()=>{y(),b(),le(),h(),v(),ae(),m(),w=class extends te{props;event;value;loading=p(!1);draft=p();eventItem=void 0;data=void 0;constructor(e,t,n){super(),this.props=e,this.event=t,this.value=n}onChange=e=>{this.hasTimeout()&&this.emitInput(),this.event().onChange(e)};onClear=e=>{this.stopTimer(),this.event().onClear(e)};onInput=(e,t)=>{if(this.stopTimer(),!this.event().isEnabled())return;let n=this.getValue(e,t),p=this.getMinQuery();if(n.length===0||n.length>=p){let p=this.getDelay();p>0?(this.eventItem=e,this.data=t,this.draft.value=n,this.loading.value=!0,this.startTimeout(this.emitInput,p)):this.event().onInput(e,t)}else this.draft.value=n};onKeydown=e=>{e.isComposing||e.key===`Enter`&&this.hasTimeout()&&this.emitInput()};onMounted=()=>{this.stopWatch(),this.value&&this.registerWatch(g(()=>this.value?.()?.item.value,()=>{this.stopTimer()}))};onUnmounted=()=>{this.stopTimer()};stopTimer(){(this.hasTimeout()||this.loading.value||this.draft.value!==void 0||this.eventItem!==void 0||this.data!==void 0)&&(this.stopTimeout(),this.loading.value=!1,this.draft.value=void 0,this.eventItem=void 0,this.data=void 0)}getDelay(){let e=Number(this.props.delay??0);return Number.isFinite(e)&&e>0?e:0}getMinQuery(){let e=Number(this.props.minQuery??0);return Number.isFinite(e)&&e>0?e:0}getValue(e,t){return String(t?.value??e?.target?.value??``)}emitInput=()=>{if(this.eventItem){let e=this.eventItem,t=this.data;this.stopTimer(),this.event().onInput(e,t)}}},T=class extends i{constructorItems={attributes:{item:ce,parameters:()=>[()=>({...this.props,placeholder:this.props.placeholder??this.i(`text`).search}),void 0,void 0,()=>this.i(`inputMode`),`search`]},change:{item:oe,parameters:()=>[this.props]},code:{item:de,parameters:()=>[this.props]},elementItem:{item:ue,parameters:()=>[this.props,this.element]},event:s.getConstrItem(this.props,this.i.bind(this),this.emits,()=>this.callInstance(`form`,e=>e)),field:{item:a,parameters:()=>[this.props,this.naming,this.components,()=>({loading:this.props.loading||this.i(`query`).loading.value,maxlength:this.props.maxlength}),void 0,()=>this.getFieldValue(),()=>this.getFieldEvent()]},form:u.getConstrItem(this.props,this.i.bind(this),()=>this.i(`elementItem`).focus()),inputMode:{item:_,parameters:()=>[this.props]},query:{item:w,parameters:()=>[this.props,()=>this.i(`event`),()=>this.i(`value`)]},text:ie.getConstrItem(this.props),validation:r.getConstrItem(this.props,this.i.bind(this),this.isMounted),value:{item:se,parameters:()=>[this.props,()=>this.i(`elementItem`),void 0,!1,!1,!0]}};constructor(e,t,n,p,g,y,o){super(e,t,n,p,g,y,o),this.i(`event`),this.i(`validation`),this.callInstance(`form`,e=>e)}get binds(){let e=this.i(`query`),t=this.i(`event`);return l(this.i(`attributes`).listForInput,{value:e.draft.value??this.i(`value`).item.value,onFocus:t.onFocus,onBlur:t.onBlur,onInput:e.onInput,onChange:e.onChange,onKeydown:e.onKeydown})}getFieldEvent(){let e=this.i(`event`);return Object.assign(Object.create(e),{onClear:this.i(`query`).onClear})}getFieldValue(){let e=this.i(`value`),t=this.i(`query`).draft.value;if(t===void 0)return e;let n=t.length>0;return Object.create(e,{item:{value:{value:t},enumerable:!0},boolean:{value:n,enumerable:!0},length:{value:t.length,enumerable:!0},is:{value:()=>n,enumerable:!0}})}},E=class extends n{item;constructor(e,t,n,p=T){super(e,t,n),this.item=this.createLogic(p)}renderInput=e=>[x(`input`,l(this.item.binds,e.binds,{ref:this.element}))];initClasses(){return{main:{}}}initExpose(){return{...this.item.i(`value`).expose(),...this.item.i(`validation`).expose(),...this.item.i(`elementItem`).expose()}}initRender(){return this.item.i(`field`).render({...this.slots,default:this.renderInput},l(this.getAttrs(),{class:this.classes?.value.main,style:this.styles?.value,validationMessage:this.item.i(`validation`).message}))}},D={type:`search`,autocomplete:`off`,autocapitalize:`off`,autocorrect:`off`,spellcheck:!1,enterKeyHint:`search`,inputMode:`search`,icon:`search`,minQuery:2,delay:320}})))()}var k;function A(){return(A=H((()=>{O(),k={...D}})))()}var j;function M(){return(M=H((()=>{y(),O(),rt(),A(),j=ee({name:`D1InputSearch`,inheritAttrs:!1,__name:`D1InputSearch`,props:c({icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},prefix:{},prefixId:{},suffix:{},suffixId:{},caption:{},captionDecorative:{type:Boolean},label:{},labelId:{},counterShow:{type:Boolean},counterId:{},fieldCounterAttrs:{},required:{type:Boolean},fieldLabelAttrs:{},forceShowMessage:{type:Boolean},hasHtmlCode:{type:Boolean},disabled:{type:Boolean},warning:{type:Boolean},helperMessage:{},warningMessage:{},validationMessage:{},fieldMessageAttrs:{},helperId:{},warningId:{},validationId:{},loading:{type:[Boolean,Object]},readonly:{type:Boolean},href:{},target:{},detail:{},index:{},isSkeleton:{type:Boolean},textCancel:{type:[String,Function]},id:{},spaceValue:{},focus:{type:Boolean},align:{},cancel:{},fieldAttrs:{},textSearch:{type:[String,Function]},modelValue:{},"onUpdate:value":{type:[Function,Array]},"onUpdate:modelValue":{type:[Function,Array]},placeholder:{},value:{},name:{},autofocus:{type:Boolean},tabindex:{},form:{},validationCode:{},match:{},inputAttrs:{},minlength:{},maxlength:{},autocomplete:{},autocapitalize:{},inputMode:{},enterKeyHint:{},spellcheck:{type:[Boolean,String]},autocorrect:{},type:{},minQuery:{},delay:{}},k),emits:[`update:value`,`update:modelValue`,`input`,`inputLite`,`change`,`changeLite`,`focus`,`blur`],setup(e,{expose:t,emit:n}){let p=o(()=>({main:{"d1-inputSearch":!0}})),g=o(()=>({})),y=new E(`d1.inputSearch`,e,{emits:n,classes:p,styles:g,components:{field:it}}),b=y.render();return t(y.expose()),b}})})))()}var N;function P(){return(P=H((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=H((()=>{nt(),A(),F=[{name:`align`,type:`string`,option:[`center`,`right`,`left`]},{name:`autocapitalize`,type:`string`,option:[`off`,`none`,`sentences`,`words`,`characters`]},{name:`autocomplete`,type:`string`},{name:`autocorrect`,type:`string`,option:[`on`,`off`]},{name:`autofocus`,type:`boolean`},{name:`cancel`,type:`string`,option:[`auto`,`always`,`none`]},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`delay`,type:`number`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`enterKeyHint`,type:`string`,option:[`enter`,`done`,`go`,`next`,`previous`,`search`,`send`]},{name:`fieldAttrs`,type:`ConstrBind<FieldProps>`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`fieldLabelAttrs`,type:`ConstrBind<FieldLabelProps>`},{name:`fieldMessageAttrs`,type:`ConstrBind<FieldMessageProps>`},{name:`focus`,type:`boolean`},{name:`forceShowMessage`,type:`boolean`},{name:`form`,type:`string`},{name:`hasHtmlCode`,type:`boolean`},{name:`helperId`,type:`string`},{name:`helperMessage`,type:`string`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`id`,type:`string | number`},{name:`index`,type:`string | number`},{name:`inputAttrs`,type:`ConstrBind<Record<string, any>>`},{name:`inputMode`,type:`string`,option:[`none`,`text`,`decimal`,`numeric`,`tel`,`search`,`email`,`url`]},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`match`,type:`FieldMatch`},{name:`maxlength`,type:`NumberOrString`},{name:`minlength`,type:`NumberOrString`},{name:`minQuery`,type:`number`},{name:`modelValue`,type:`string`},{name:`name`,type:`string`},{name:`onUpdate:modelValue`,type:`ModelUpdateHandler<string>`},{name:`onUpdate:value`,type:`ModelUpdateHandler<string>`},{name:`placeholder`,type:`string`},{name:`prefix`,type:`string | number`},{name:`prefixId`,type:`string`},{name:`readonly`,type:`boolean`},{name:`required`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`spaceValue`,type:`string`},{name:`spellcheck`,type:`string`,option:[`true`,`false`]},{name:`suffix`,type:`string | number`},{name:`suffixId`,type:`string`},{name:`tabindex`,type:`number`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textCancel`,type:`TextValue`},{name:`textSearch`,type:`TextValue`},{name:`type`,type:`string`,option:[`text`,`search`]},{name:`validationCode`,type:`FieldValidityCode`},{name:`validationId`,type:`string`},{name:`validationMessage`,type:`string`},{name:`value`,type:`string`},{name:`warning`,type:`boolean`},{name:`warningId`,type:`string`},{name:`warningMessage`,type:`string`}],I=[{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for displaying content before the input area / Слот для отображения контента перед областью ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]},{name:`prefix`,description:`Prefix slot/ Слот префикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`suffix`,description:`Suffix slot/ Слот суффикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for displaying content after the input area / Слот для отображения контента после области ввода`,properties:[{name:`props`,type:`(FieldControl) | undefined`}]}],L=[{name:`blur`,description:`Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`change`,description:`Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<string>`}]},{name:`changeLite`,description:`Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<string>`}]},{name:`focus`,description:`Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`,properties:[{name:`event`,type:`FocusEvent`}]},{name:`input`,description:`Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`,properties:[{name:`event`,type:`InputEvent | Event`},{name:`value`,type:`FieldValidationItem<string>`}]},{name:`inputLite`,description:`Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`,properties:[{name:`value`,type:`FieldValidationItem<string>`}]},{name:`update:modelValue`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:value`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]}],R={component:`InputSearch`,props:F,slots:I,events:L,defaults:k,wikiDesign:C}})))()}var B;function V(){return(V=H((()=>{f(),et(),z(),B=new d(R.component,R.props,R.defaults,R.wikiDesign,tt,re)})))()}var t=e({InputSearch:()=>J,InputSearchQuery:()=>X,InputSearchTestBehaviorAndStates:()=>Z,InputSearchVModel:()=>Y,__namedExportsOrder:()=>Q,default:()=>q}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=H((()=>{ne(),P(),V(),y(),S(),{expect:U,within:W,userEvent:G,waitFor:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/InputSearch`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},J={render:e=>({components:{D1InputSearch:N},setup:()=>({args:e}),template:`
      <D1InputSearch v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-inputSearch`);await U(t).toBeInTheDocument()}},Y={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1InputSearch:N},setup(){return{query:p(``)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="input-search-vmodel-value">Current query: {{ query || '—' }}</span>
            <button type="button" class="wiki-storybook-button" @click="query = 'search text'">Set query</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button-warning" @click="query = ''">Clear</button>
          </div>
          <D1InputSearch
            v-model:value="query"
            placeholder="Search query..."
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e),n=t.getByPlaceholderText(`Search query...`);await U(t.getByTestId(`input-search-vmodel-value`)).toHaveTextContent(`Current query: —`),await G.click(t.getByRole(`button`,{name:`Set query`})),await U(t.getByTestId(`input-search-vmodel-value`)).toHaveTextContent(`Current query: search text`),await U(n.value).toBe(`search text`),await G.click(t.getByRole(`button`,{name:`Clear`})),await U(t.getByTestId(`input-search-vmodel-value`)).toHaveTextContent(`Current query: —`),await U(n.value).toBe(``)}},X={name:`Управление запросом (minQuery и delay)`,render:()=>({components:{D1InputSearch:N},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1InputSearch
            :min-query="3"
            :delay="500"
            placeholder="Min 3 chars, 500ms delay..."
            helper-message="Triggers only after 3 characters with 500ms debounce"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e),n=t.getByPlaceholderText(`Min 3 chars, 500ms delay...`);await U(n).toBeInTheDocument(),await U(t.getByText(`Triggers only after 3 characters with 500ms debounce`)).toBeInTheDocument()}},Z={name:`Тест: Debounce, Enter, состояния, валидация и слоты`,render:()=>({components:{D1InputSearch:N},setup(){return{model:p(``),enterModel:p(``)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="is-test-model">{{ model || 'empty' }}</span>
          <D1InputSearch
            v-model:value="model"
            :min-query="3"
            :delay="80"
            placeholder="Type 3+ chars"
          />
          <span data-testid="is-test-enter">{{ enterModel || 'empty' }}</span>
          <D1InputSearch
            v-model:value="enterModel"
            :min-query="2"
            :delay="5000"
            text-search="Fallback search placeholder"
          />
          <D1InputSearch
            data-testid="is-test-validation"
            label="Search products"
            validation-message="Invalid query"
          >
            <template #leading><span>[L]</span></template>
            <template #trailing><span>[T]</span></template>
          </D1InputSearch>
          <D1InputSearch :disabled="true" placeholder="Disabled search" />
          <D1InputSearch :readonly="true" value="Readonly query" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=W(e),n=t.getByPlaceholderText(`Type 3+ chars`);await G.type(n,`ab`),await U(t.getByTestId(`is-test-model`)).toHaveTextContent(`empty`),await G.type(n,`c`),await K(async()=>{await U(t.getByTestId(`is-test-model`)).toHaveTextContent(`abc`)});let p=t.getByPlaceholderText(`Fallback search placeholder`);await G.type(p,`go{Enter}`),await U(t.getByTestId(`is-test-enter`)).toHaveTextContent(`go`),await U(t.getByText(`[L]`)).toBeInTheDocument(),await U(t.getByText(`[T]`)).toBeInTheDocument(),await U(t.getByText(`Invalid query`)).toBeInTheDocument(),await U(t.getByPlaceholderText(`Disabled search`)).toBeDisabled()}},Q=[`InputSearch`,`InputSearchVModel`,`InputSearchQuery`,`InputSearchTestBehaviorAndStates`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputSearch },
    setup: () => ({ args }),
    template: \`
      <D1InputSearch v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-inputSearch')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1InputSearch },
    setup() {
      return {
        query: ref('')
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="input-search-vmodel-value">Current query: {{ query || '—' }}</span>
            <button type="button" class="wiki-storybook-button" @click="query = 'search text'">Set query</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button-warning" @click="query = ''">Clear</button>
          </div>
          <D1InputSearch
            v-model:value="query"
            placeholder="Search query..."
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText('Search query...') as HTMLInputElement
    await expect(canvas.getByTestId('input-search-vmodel-value')).toHaveTextContent('Current query: —')
    await userEvent.click(canvas.getByRole('button', { name: 'Set query' }))
    await expect(canvas.getByTestId('input-search-vmodel-value')).toHaveTextContent('Current query: search text')
    await expect(input.value).toBe('search text')
    await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
    await expect(canvas.getByTestId('input-search-vmodel-value')).toHaveTextContent('Current query: —')
    await expect(input.value).toBe('')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Управление запросом (minQuery и delay)',
  render: () => ({
    components: { D1InputSearch },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1InputSearch
            :min-query="3"
            :delay="500"
            placeholder="Min 3 chars, 500ms delay..."
            helper-message="Triggers only after 3 characters with 500ms debounce"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText('Min 3 chars, 500ms delay...') as HTMLInputElement
    await expect(input).toBeInTheDocument()
    await expect(canvas.getByText('Triggers only after 3 characters with 500ms debounce')).toBeInTheDocument()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Debounce, Enter, состояния, валидация и слоты',
  render: () => ({
    components: { D1InputSearch },
    setup() {
      return {
        model: ref(''),
        enterModel: ref('')
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="is-test-model">{{ model || 'empty' }}</span>
          <D1InputSearch
            v-model:value="model"
            :min-query="3"
            :delay="80"
            placeholder="Type 3+ chars"
          />
          <span data-testid="is-test-enter">{{ enterModel || 'empty' }}</span>
          <D1InputSearch
            v-model:value="enterModel"
            :min-query="2"
            :delay="5000"
            text-search="Fallback search placeholder"
          />
          <D1InputSearch
            data-testid="is-test-validation"
            label="Search products"
            validation-message="Invalid query"
          >
            <template #leading><span>[L]</span></template>
            <template #trailing><span>[T]</span></template>
          </D1InputSearch>
          <D1InputSearch :disabled="true" placeholder="Disabled search" />
          <D1InputSearch :readonly="true" value="Readonly query" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const debounceInput = canvas.getByPlaceholderText('Type 3+ chars') as HTMLInputElement
    await userEvent.type(debounceInput, 'ab')
    await expect(canvas.getByTestId('is-test-model')).toHaveTextContent('empty')
    await userEvent.type(debounceInput, 'c')
    await waitFor(async () => {
      await expect(canvas.getByTestId('is-test-model')).toHaveTextContent('abc')
    })

    const enterInput = canvas.getByPlaceholderText('Fallback search placeholder') as HTMLInputElement
    await userEvent.type(enterInput, 'go{Enter}')
    await expect(canvas.getByTestId('is-test-enter')).toHaveTextContent('go')

    await expect(canvas.getByText('[L]')).toBeInTheDocument()
    await expect(canvas.getByText('[T]')).toBeInTheDocument()
    await expect(canvas.getByText('Invalid query')).toBeInTheDocument()
    await expect(canvas.getByPlaceholderText('Disabled search')).toBeDisabled()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,Y as i,J as n,B as o,X as r,V as s,t};