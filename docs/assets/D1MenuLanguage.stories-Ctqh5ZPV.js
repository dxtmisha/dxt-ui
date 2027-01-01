import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as p,Yn as i,dr as a,rr as g,vi as _,yi as c}from"./iframe-BzIxgMt0.js";import{n as l}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{n as u,r,t as m}from"./props-4VSbGUbd-DDJ3oMRu.js";import{d,f,n as h,o,s,t as v}from"./wiki-B-HQl-Q9.js";import{n as y,t as b}from"./Menu-BIxdYUVv.js";import{n as x,t as S}from"./MenuLanguage-DMGEIBZG-41eIyAQl.js";var C,w;function T(){return(T=e((()=>{u(),x(),p(),C=class extends r{constructor(e,t,n,p=S){super(e,t,n,p)}},w={...m}})))()}var E;function D(){return(D=e((()=>{T(),E={...w}})))()}var O;function k(){return(k=e((()=>{p(),T(),y(),D(),O=g({name:`D1MenuLanguage`,inheritAttrs:!1,__name:`D1MenuLanguage`,props:a({disabled:{type:Boolean},disableFocusReturn:{type:Boolean},menuAttrs:{},modelSelected:{type:[Number,String,Boolean,Array]},"onUpdate:selected":{type:[Function,Array]},"onUpdate:modelSelected":{type:[Function,Array]},selected:{type:[Number,String,Boolean,Array]},list:{},showPhoneCode:{type:Boolean},highlightLengthStart:{},showSearch:{type:Boolean},filterMode:{type:Boolean},isSelectedByValue:{type:Boolean},language:{}},E),emits:[`update:selected`,`update:modelSelected`,`click`,`clickLite`,`clickTo`,`window`,`updateValue`],setup(e,{expose:t,emit:n}){let p=i(()=>({main:{"d1-menuLanguage":!0}})),a=i(()=>({})),g=new C(`d1.menuLanguage`,e,{emits:n,classes:p,styles:a,components:{menu:b},compMod:{menu:{itemAttrs:{iconAttrs:{rect:!0,size:`xl`}}}}}),_=g.render();return t(g.expose()),_}})})))()}var A;function j(){return(j=e((()=>{k(),A=O})))()}var M,N,P,F;function I(){return(I=e((()=>{v(),D(),M=[{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`filterMode`,type:`boolean`},{name:`highlightLengthStart`,type:`number`},{name:`isSelectedByValue`,type:`boolean`},{name:`language`,type:`string`},{name:`list`,type:`string[]`},{name:`menuAttrs`,type:`ConstrBind<MenuProps>`},{name:`modelSelected`,type:`ListSelectedList`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<ListSelectedList>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<ListSelectedList>`},{name:`selected`,type:`ListSelectedList`},{name:`showPhoneCode`,type:`boolean`},{name:`showSearch`,type:`boolean`}],N=[{name:`contextBottom`,description:`Context slot for bottom area / Слот контекстной области снизу`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`contextTop`,description:`Context slot for top area / Слот контекстной области сверху`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`control`,description:`Control slot for window management / Слот управления для управления окном`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`footer`,description:`Footer slot for window bottom/ Слот подвала для низа окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`title`,description:`Title slot for window title/ Слот заголовка для заголовка окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]}],P=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]},{name:`updateValue`,description:`Event for updating the value / Событие обновления значения`,properties:[{name:`value?`,type:`NumberOrStringOrBoolean | undefined`}]},{name:`window`,description:`Window event triggered on state change/ Событие окна при изменении состояния`,properties:[{name:`options`,type:`WindowEmitOptions`}]}],F={component:`MenuLanguage`,props:M,slots:N,events:P,defaults:E,wikiDesign:h}})))()}var L;function R(){return(R=e((()=>{f(),o(),I(),L=new d(F.component,F.props,F.defaults,F.wikiDesign,s,l)})))()}var z=t({MenuLanguage:()=>W,MenuLanguageEvents:()=>q,MenuLanguageExposeApi:()=>J,MenuLanguageFilter:()=>G,MenuLanguageSlots:()=>K,MenuLanguageTestSearchAndModels:()=>X,MenuLanguageTestStates:()=>Y,__namedExportsOrder:()=>Z,default:()=>U}),B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{_(),j(),R(),p(),c(),{expect:B,userEvent:V,waitFor:H}=__STORYBOOK_MODULE_TEST__,U={title:`Ui/MenuLanguage`,component:A,parameters:{design:`d1`,docs:{description:{component:L.getDescription()}}},argTypes:L.getWiki(),args:L.getValues()},W={render:e=>({components:{D1MenuLanguage:A},setup:()=>({args:e}),template:`
      <D1MenuLanguage v-bind="args">
      <template #control="{ binds }">
        <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="menu-language-main-trigger">
          Select Language
        </button>
      </template>
    </D1MenuLanguage>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="menu-language-main-trigger"]`);await B(t).toBeInTheDocument(),await B(t).toHaveAttribute(`aria-haspopup`,`listbox`)}},G={name:`Фильтрация языков`,render:()=>({components:{D1MenuLanguage:A},setup(){return{selectedLanguage:n(`en`),languageCodes:[`en`,`vi`]}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuLanguage
            v-model:selected="selectedLanguage"
            :list="languageCodes"
            is-selected-by-value
          >
            <template #control="{ binds, selectedNames }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                data-testid="filter-trigger"
              >
                Selected: {{ selectedNames.value[0] || 'None' }}
              </button>
            </template>
          </D1MenuLanguage>
          <span class="wiki-storybook-card" data-testid="filter-value">{{ selectedLanguage }}</span>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="filter-trigger"]`),n=e.querySelector(`[data-testid="filter-value"]`);await B(t).toBeInTheDocument(),await B(n).toHaveTextContent(`en`),await V.click(t),await H(async()=>{let e=Array.from(document.querySelectorAll(`[role="option"]`));await B(e.length).toBe(2),await B(document.querySelector(`[role="option"][data-value="vi"]`)).not.toBeNull()});let p=document.querySelector(`[role="option"][data-value="vi"]`);await V.click(p),await H(async()=>{await B(n).toHaveTextContent(`vi`)})}},K={name:`Пользовательские слоты`,render:()=>({components:{D1MenuLanguage:A},setup(){return{selectedLanguage:n(`en`),languageCodes:[`en`,`vi`]}},template:`
        
        <D1MenuLanguage
          v-model:selected="selectedLanguage"
          :list="languageCodes"
          is-selected-by-value
        >
          <template #control="{ binds }">
            <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="slots-trigger">
              Open Slots Menu
            </button>
          </template>
          <template #title>
            <div data-testid="slot-title">Title Slot</div>
          </template>
          <template #contextTop>
            <div data-testid="slot-top">Top Context</div>
          </template>
          <template #contextBottom>
            <div data-testid="slot-bottom">Bottom Context</div>
          </template>
          <template #footer>
            <div data-testid="slot-footer">Footer Slot</div>
          </template>
        </D1MenuLanguage>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="slots-trigger"]`);await V.click(t),await H(async()=>{await B(document.querySelector(`[data-testid="slot-title"]`)).toHaveTextContent(`Title Slot`),await B(document.querySelector(`[data-testid="slot-top"]`)).toHaveTextContent(`Top Context`),await B(document.querySelector(`[data-testid="slot-bottom"]`)).toHaveTextContent(`Bottom Context`),await B(document.querySelector(`[data-testid="slot-footer"]`)).toHaveTextContent(`Footer Slot`)}),await V.keyboard(`{Escape}`)}},q={name:`События (click, updateValue, window)`,render:()=>({components:{D1MenuLanguage:A},setup(){let e=n(null),t=n(`en`),p=n(`none`),i=n(`none`),a=n(!1);return{eventsMenuReference:e,selectedLanguage:t,lastClick:p,lastUpdateValue:i,lastWindowOpen:a,onClick:(e,t)=>{p.value=`click:`+String(t?.value??``)},onUpdateValue:e=>{i.value=`updateValue:`+String(e??``)},onWindow:e=>{a.value=e.open}}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuLanguage
            ref="eventsMenuReference"
            v-model:selected="selectedLanguage"
            :list="['en', 'vi']"
            is-selected-by-value
            @click="onClick"
            @update-value="onUpdateValue"
            @window="onWindow"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="events-trigger">
                Events Trigger
              </button>
            </template>
          </D1MenuLanguage>
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="events-next"
            @click="eventsMenuReference?.next()"
          >
            Next
          </button>
          <span class="wiki-storybook-card" data-testid="events-log">{{ lastClick }} | {{ lastUpdateValue }} | open={{ lastWindowOpen }}</span>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="events-trigger"]`),n=e.querySelector(`[data-testid="events-next"]`),p=e.querySelector(`[data-testid="events-log"]`);await V.click(t),await H(async()=>{await B(p).toHaveTextContent(`open=true`),await B(document.querySelector(`[role="option"][data-value="vi"]`)).not.toBeNull()});let i=document.querySelector(`[role="option"][data-value="vi"]`);await V.click(i),await H(async()=>{await B(p).toHaveTextContent(`click:vi`)}),await V.click(n),await H(async()=>{await B(p).toHaveTextContent(`updateValue:en`)})}},J={name:`Программное управление через expose`,render:()=>({components:{D1MenuLanguage:A},setup(){let e=n(null),t=n(`en`),p=n(``);return{menuLanguageReference:e,selectedLanguage:t,exposeInfo:p,readExpose:()=>{e.value&&(p.value=`open=`+String(e.value.getOpen())+`, values=`+JSON.stringify(e.value.getSelectedValues()))}}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuLanguage
            ref="menuLanguageReference"
            v-model:selected="selectedLanguage"
            :list="['en', 'vi']"
            is-selected-by-value
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="expose-trigger">
                Expose Menu
              </button>
            </template>
          </D1MenuLanguage>
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="expose-next"
            @click="menuLanguageReference?.next(); readExpose()"
          >
            Next & Read
          </button>
          <span class="wiki-storybook-card" data-testid="expose-output">{{ exposeInfo }}</span>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="expose-next"]`),n=e.querySelector(`[data-testid="expose-output"]`);await V.click(t),await H(async()=>{await B(n).toHaveTextContent(`values=["vi"]`)})}},Y={name:`Тест: Отключённое состояние, встроенный поиск и массив выбора`,render:()=>({components:{D1MenuLanguage:A},setup(){return{selectedDisabled:n(`en`),selectedEmbedded:n([`en`,`vi`])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1MenuLanguage
            v-model:selected="selectedDisabled"
            :list="['en', 'vi']"
            disabled
          >
            <template #control="{ binds }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                :disabled="true"
                data-testid="test-disabled-trigger"
              >
                Disabled Trigger
              </button>
            </template>
          </D1MenuLanguage>

          <D1MenuLanguage
            v-model:selected="selectedEmbedded"
            :list="['en', 'vi']"
            :is-selected-by-value="false"
            show-phone-code
            :menu-attrs="{ embedded: true, showSearch: true, filterMode: true, windowAttrs: { open: true } }"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="test-disabled-trigger"]`);await B(t).toBeDisabled(),await H(async()=>{let t=e.querySelector(`.d1-menuLanguage`);await B(t).toBeInTheDocument();let n=Array.from(e.querySelectorAll(`[role="option"]`));await B(n.length).toBe(2)})}},X={name:`Тест: Свойства поиска, highlightLengthStart, modelSelected и disableFocusReturn`,render:()=>({components:{D1MenuLanguage:A},setup(){return{selectedModel:n(`en`),selectedSearch:n(`en`)}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuLanguage
            v-model:model-selected="selectedModel"
            :list="['en', 'vi']"
            :show-search="false"
            :window-attrs="{ 'data-menu-group': 'model' }"
            language="en"
            disable-focus-return
          >
            <template #control="{ binds, selectedNames }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                data-testid="test-model-nosearch-trigger"
              >
                {{ selectedNames.value[0] || 'None' }}
              </button>
            </template>
          </D1MenuLanguage>

          <D1MenuLanguage
            v-model:selected="selectedSearch"
            :list="['en', 'vi']"
            :highlight-length-start="2"
            :window-attrs="{ 'data-menu-group': 'search' }"
            language="en"
            show-search
            filter-mode
          >
            <template #control="{ binds }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                data-testid="test-search-trigger"
              >
                Search Language: {{ selectedSearch }}
              </button>
            </template>
          </D1MenuLanguage>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="test-model-nosearch-trigger"]`);await B(t).toHaveTextContent(`English`),await V.click(t),await H(async()=>{await B(document.querySelector(`[data-menu-group="model"] [role="option"][data-value="vi"]`)).not.toBeNull()});let n=document.querySelector(`[data-menu-group="model"] [role="option"][data-value="vi"]`);await V.click(n),await H(async()=>{await B(t).toHaveTextContent(`Vietnamese`)});let p=e.querySelector(`[data-testid="test-search-trigger"]`);await V.click(p),await H(async()=>{let e=document.querySelector(`[data-menu-group="search"] input`);await B(e).not.toBeNull()});let i=document.querySelector(`[data-menu-group="search"] input`);await V.type(i,`Viet`),await H(async()=>{let e=document.querySelector(`[data-menu-group="search"] [role="option"][data-value="vi"]`);await B(e).not.toBeNull()});let a=document.querySelector(`[data-menu-group="search"] [role="option"][data-value="vi"]`);await V.click(a),await H(async()=>{await B(p).toHaveTextContent(`Search Language: vi`)})}},Z=[`MenuLanguage`,`MenuLanguageFilter`,`MenuLanguageSlots`,`MenuLanguageEvents`,`MenuLanguageExposeApi`,`MenuLanguageTestStates`,`MenuLanguageTestSearchAndModels`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MenuLanguage },
    setup: () => ({ args }),
    template: \`
      <D1MenuLanguage v-bind="args">
      <template #control="{ binds }">
        <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="menu-language-main-trigger">
          Select Language
        </button>
      </template>
    </D1MenuLanguage>
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="menu-language-main-trigger"]')
    await expect(triggerButton).toBeInTheDocument()
    await expect(triggerButton).toHaveAttribute('aria-haspopup', 'listbox')
  }
  // :story-main [!] System label / Системная метка
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Фильтрация языков',
  render: () => ({
    components: { D1MenuLanguage },
    setup() {
      return {
        selectedLanguage: ref<ListSelectedList>('en'),
        languageCodes: ['en', 'vi']
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuLanguage
            v-model:selected="selectedLanguage"
            :list="languageCodes"
            is-selected-by-value
          >
            <template #control="{ binds, selectedNames }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                data-testid="filter-trigger"
              >
                Selected: {{ selectedNames.value[0] || 'None' }}
              </button>
            </template>
          </D1MenuLanguage>
          <span class="wiki-storybook-card" data-testid="filter-value">{{ selectedLanguage }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="filter-trigger"]')
    const valueDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="filter-value"]')
    await expect(triggerButton).toBeInTheDocument()
    await expect(valueDisplay).toHaveTextContent('en')

    await userEvent.click(triggerButton!)
    await waitFor(async () => {
      const options = Array.from(document.querySelectorAll<HTMLElement>('[role="option"]'))
      await expect(options.length).toBe(2)
      await expect(document.querySelector('[role="option"][data-value="vi"]')).not.toBeNull()
    })

    const vietnameseOption = document.querySelector<HTMLElement>('[role="option"][data-value="vi"]')
    await userEvent.click(vietnameseOption!)

    await waitFor(async () => {
      await expect(valueDisplay).toHaveTextContent('vi')
    })
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Пользовательские слоты',
  render: () => ({
    components: { D1MenuLanguage },
    setup() {
      return {
        selectedLanguage: ref<ListSelectedList>('en'),
        languageCodes: ['en', 'vi']
      }
    },
    template: \`
        
        <D1MenuLanguage
          v-model:selected="selectedLanguage"
          :list="languageCodes"
          is-selected-by-value
        >
          <template #control="{ binds }">
            <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="slots-trigger">
              Open Slots Menu
            </button>
          </template>
          <template #title>
            <div data-testid="slot-title">Title Slot</div>
          </template>
          <template #contextTop>
            <div data-testid="slot-top">Top Context</div>
          </template>
          <template #contextBottom>
            <div data-testid="slot-bottom">Bottom Context</div>
          </template>
          <template #footer>
            <div data-testid="slot-footer">Footer Slot</div>
          </template>
        </D1MenuLanguage>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="slots-trigger"]')
    await userEvent.click(triggerButton!)

    await waitFor(async () => {
      await expect(document.querySelector('[data-testid="slot-title"]')).toHaveTextContent('Title Slot')
      await expect(document.querySelector('[data-testid="slot-top"]')).toHaveTextContent('Top Context')
      await expect(document.querySelector('[data-testid="slot-bottom"]')).toHaveTextContent('Bottom Context')
      await expect(document.querySelector('[data-testid="slot-footer"]')).toHaveTextContent('Footer Slot')
    })
    await userEvent.keyboard('{Escape}')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'События (click, updateValue, window)',
  render: () => ({
    components: { D1MenuLanguage },
    setup() {
      const eventsMenuReference = ref<MenuLanguageExpose | null>(null)
      const selectedLanguage = ref<ListSelectedList>('en')
      const lastClick = ref('none')
      const lastUpdateValue = ref('none')
      const lastWindowOpen = ref(false)

      const onClick = (_event: MouseEvent, options?: EventClickValue) => {
        lastClick.value = 'click:' + String(options?.value ?? '')
      }

      const onUpdateValue = (value?: NumberOrStringOrBoolean) => {
        lastUpdateValue.value = 'updateValue:' + String(value ?? '')
      }

      const onWindow = (options: WindowEmitOptions) => {
        lastWindowOpen.value = options.open
      }

      return {
        eventsMenuReference,
        selectedLanguage,
        lastClick,
        lastUpdateValue,
        lastWindowOpen,
        onClick,
        onUpdateValue,
        onWindow
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuLanguage
            ref="eventsMenuReference"
            v-model:selected="selectedLanguage"
            :list="['en', 'vi']"
            is-selected-by-value
            @click="onClick"
            @update-value="onUpdateValue"
            @window="onWindow"
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="events-trigger">
                Events Trigger
              </button>
            </template>
          </D1MenuLanguage>
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="events-next"
            @click="eventsMenuReference?.next()"
          >
            Next
          </button>
          <span class="wiki-storybook-card" data-testid="events-log">{{ lastClick }} | {{ lastUpdateValue }} | open={{ lastWindowOpen }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="events-trigger"]')
    const nextButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="events-next"]')
    const eventLog = canvasElement.querySelector<HTMLElement>('[data-testid="events-log"]')
    await userEvent.click(triggerButton!)

    await waitFor(async () => {
      await expect(eventLog).toHaveTextContent('open=true')
      await expect(document.querySelector('[role="option"][data-value="vi"]')).not.toBeNull()
    })

    const vietnameseOption = document.querySelector<HTMLElement>('[role="option"][data-value="vi"]')
    await userEvent.click(vietnameseOption!)

    await waitFor(async () => {
      await expect(eventLog).toHaveTextContent('click:vi')
    })

    await userEvent.click(nextButton!)
    await waitFor(async () => {
      await expect(eventLog).toHaveTextContent('updateValue:en')
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Программное управление через expose',
  render: () => ({
    components: { D1MenuLanguage },
    setup() {
      const menuLanguageReference = ref<MenuLanguageExpose | null>(null)
      const selectedLanguage = ref<ListSelectedList>('en')
      const exposeInfo = ref('')

      const readExpose = () => {
        if (menuLanguageReference.value) {
          exposeInfo.value = 'open=' + String(menuLanguageReference.value.getOpen()) + ', values=' + JSON.stringify(menuLanguageReference.value.getSelectedValues())
        }
      }

      return {
        menuLanguageReference,
        selectedLanguage,
        exposeInfo,
        readExpose
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuLanguage
            ref="menuLanguageReference"
            v-model:selected="selectedLanguage"
            :list="['en', 'vi']"
            is-selected-by-value
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="expose-trigger">
                Expose Menu
              </button>
            </template>
          </D1MenuLanguage>
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="expose-next"
            @click="menuLanguageReference?.next(); readExpose()"
          >
            Next & Read
          </button>
          <span class="wiki-storybook-card" data-testid="expose-output">{{ exposeInfo }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const nextButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="expose-next"]')
    const outputElement = canvasElement.querySelector<HTMLElement>('[data-testid="expose-output"]')
    await userEvent.click(nextButton!)

    await waitFor(async () => {
      await expect(outputElement).toHaveTextContent('values=["vi"]')
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое состояние, встроенный поиск и массив выбора',
  render: () => ({
    components: { D1MenuLanguage },
    setup() {
      return {
        selectedDisabled: ref<ListSelectedList>('en'),
        selectedEmbedded: ref<ListSelectedList>(['en', 'vi'])
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1MenuLanguage
            v-model:selected="selectedDisabled"
            :list="['en', 'vi']"
            disabled
          >
            <template #control="{ binds }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                :disabled="true"
                data-testid="test-disabled-trigger"
              >
                Disabled Trigger
              </button>
            </template>
          </D1MenuLanguage>

          <D1MenuLanguage
            v-model:selected="selectedEmbedded"
            :list="['en', 'vi']"
            :is-selected-by-value="false"
            show-phone-code
            :menu-attrs="{ embedded: true, showSearch: true, filterMode: true, windowAttrs: { open: true } }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const disabledTrigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="test-disabled-trigger"]')
    await expect(disabledTrigger).toBeDisabled()

    await waitFor(async () => {
      const embeddedMenu = canvasElement.querySelector<HTMLElement>('.d1-menuLanguage')
      await expect(embeddedMenu).toBeInTheDocument()
      const options = Array.from(canvasElement.querySelectorAll<HTMLElement>('[role="option"]'))
      await expect(options.length).toBe(2)
    })
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Свойства поиска, highlightLengthStart, modelSelected и disableFocusReturn',
  render: () => ({
    components: { D1MenuLanguage },
    setup() {
      return {
        selectedModel: ref<ListSelectedList>('en'),
        selectedSearch: ref<ListSelectedList>('en')
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuLanguage
            v-model:model-selected="selectedModel"
            :list="['en', 'vi']"
            :show-search="false"
            :window-attrs="{ 'data-menu-group': 'model' }"
            language="en"
            disable-focus-return
          >
            <template #control="{ binds, selectedNames }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                data-testid="test-model-nosearch-trigger"
              >
                {{ selectedNames.value[0] || 'None' }}
              </button>
            </template>
          </D1MenuLanguage>

          <D1MenuLanguage
            v-model:selected="selectedSearch"
            :list="['en', 'vi']"
            :highlight-length-start="2"
            :window-attrs="{ 'data-menu-group': 'search' }"
            language="en"
            show-search
            filter-mode
          >
            <template #control="{ binds }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                data-testid="test-search-trigger"
              >
                Search Language: {{ selectedSearch }}
              </button>
            </template>
          </D1MenuLanguage>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const modelTrigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="test-model-nosearch-trigger"]')
    await expect(modelTrigger).toHaveTextContent('English')

    await userEvent.click(modelTrigger!)
    await waitFor(async () => {
      await expect(document.querySelector('[data-menu-group="model"] [role="option"][data-value="vi"]')).not.toBeNull()
    })
    const vietnameseOption = document.querySelector<HTMLElement>('[data-menu-group="model"] [role="option"][data-value="vi"]')
    await userEvent.click(vietnameseOption!)
    await waitFor(async () => {
      await expect(modelTrigger).toHaveTextContent('Vietnamese')
    })

    const searchTrigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="test-search-trigger"]')
    await userEvent.click(searchTrigger!)
    await waitFor(async () => {
      const searchInput = document.querySelector<HTMLInputElement>('[data-menu-group="search"] input')
      await expect(searchInput).not.toBeNull()
    })

    const searchInput = document.querySelector<HTMLInputElement>('[data-menu-group="search"] input')
    await userEvent.type(searchInput!, 'Viet')
    await waitFor(async () => {
      const matchedOption = document.querySelector<HTMLElement>('[data-menu-group="search"] [role="option"][data-value="vi"]')
      await expect(matchedOption).not.toBeNull()
    })
    const matchedOption = document.querySelector<HTMLElement>('[data-menu-group="search"] [role="option"][data-value="vi"]')
    await userEvent.click(matchedOption!)
    await waitFor(async () => {
      await expect(searchTrigger).toHaveTextContent('Search Language: vi')
    })
  }
}`,...X.parameters?.docs?.source}}}})))()}export{G as a,L as c,J as i,R as l,W as n,K as o,q as r,Q as s,z as t};