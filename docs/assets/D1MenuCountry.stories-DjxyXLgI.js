import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1MenuCountry-CezZAutf.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`filterMode`,type:`boolean`},{name:`highlightLengthStart`,type:`number`},{name:`isSelectedByValue`,type:`boolean`},{name:`language`,type:`string`},{name:`list`,type:`string[]`},{name:`menuAttrs`,type:`ConstrBind<MenuProps>`},{name:`modelSelected`,type:`ListSelectedList`},{name:`onUpdate:modelSelected`,type:`((value: ListSelectedList) => void)`},{name:`onUpdate:selected`,type:`((value: ListSelectedList) => void)`},{name:`selected`,type:`ListSelectedList`},{name:`showPhoneCode`,type:`boolean`},{name:`showSearch`,type:`boolean`}],v=[{name:`contextBottom`,description:`Context slot for bottom area / Слот контекстной области снизу`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`contextTop`,description:`Context slot for top area / Слот контекстной области сверху`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`control`,description:`Control slot for window management / Слот управления для управления окном`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`footer`,description:`Footer slot for window bottom/ Слот подвала для низа окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`title`,description:`Title slot for window title/ Слот заголовка для заголовка окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]}],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]},{name:`updateValue`,description:`Event for updating the value / Событие обновления значения`,properties:[{name:`value?`,type:`NumberOrStringOrBoolean | undefined`}]},{name:`window`,description:`Window event triggered on state change/ Событие окна при изменении состояния`,properties:[{name:`options`,type:`WindowEmitOptions`}]}],b={component:`MenuCountry`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({MenuCountry:()=>k,MenuCountryEvents:()=>P,MenuCountryExposeApi:()=>F,MenuCountryFilter:()=>A,MenuCountryLanguage:()=>M,MenuCountryPhoneCode:()=>j,MenuCountrySlots:()=>N,MenuCountryTestSearchAndDialGroups:()=>L,MenuCountryTestStates:()=>I,__namedExportsOrder:()=>R,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{i(),m(),C(),r(),a(),{expect:T,userEvent:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/MenuCountry`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1MenuCountry:g},setup:()=>({args:e}),template:`
      <D1MenuCountry v-bind="args">
      <template #control="{ binds }">
        <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="menu-country-main-trigger">
          Select Country
        </button>
      </template>
    </D1MenuCountry>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="menu-country-main-trigger"]`);await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`aria-haspopup`,`listbox`)}},A={name:`Фильтрация стран`,render:()=>({components:{D1MenuCountry:g},setup(){return{selectedValue:n(`US`),list:[`US`,`VN`]}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuCountry
            v-model:selected="selectedValue"
            :list="list"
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
          </D1MenuCountry>
          <span class="wiki-storybook-card" data-testid="filter-value">{{ selectedValue }}</span>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="filter-trigger"]`),n=e.querySelector(`[data-testid="filter-value"]`);await T(t).toBeInTheDocument(),await T(n).toHaveTextContent(`US`),await E.click(t),await D(async()=>{let e=Array.from(document.querySelectorAll(`[role="option"]`));await T(e.length).toBe(2),await T(document.querySelector(`[role="option"][data-value="VN"]`)).not.toBeNull()});let r=document.querySelector(`[role="option"][data-value="VN"]`);await E.click(r),await D(async()=>{await T(n).toHaveTextContent(`VN`)})}},j={name:`Телефонные коды (showPhoneCode)`,render:()=>({components:{D1MenuCountry:g},setup(){return{selectedCountry:n(`VN`),countryCodes:[`US`,`VN`]}},template:`
        
        <D1MenuCountry
          v-model:selected="selectedCountry"
          :list="countryCodes"
          show-phone-code
          is-selected-by-value
        >
          <template #control="{ binds, selectedNames }">
            <button
              class="wiki-storybook-button"
              type="button"
              v-bind="binds"
              data-testid="phone-code-trigger"
            >
              Country: {{ selectedNames.value[0] || 'None' }}
            </button>
          </template>
        </D1MenuCountry>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="phone-code-trigger"]`);await T(t).toBeInTheDocument(),await E.click(t),await D(async()=>{let e=document.querySelector(`[role="listbox"]`);await T(e).toBeInTheDocument(),await T(e).toHaveTextContent(`+1`),await T(e).toHaveTextContent(`+84`)}),await E.keyboard(`{Escape}`)}},M={name:`Языковая локализация (language)`,render:()=>({components:{D1MenuCountry:g},setup(){return{selectedCountry:n(`VN`),currentLanguage:n(`ru`),countryCodes:[`US`,`VN`]}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="switch-en"
            @click="currentLanguage = 'en'"
          >
            EN
          </button>
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="switch-ru"
            @click="currentLanguage = 'ru'"
          >
            RU
          </button>
          <D1MenuCountry
            v-model:selected="selectedCountry"
            :list="countryCodes"
            :language="currentLanguage"
            is-selected-by-value
          >
            <template #control="{ binds, selectedNames }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                data-testid="language-trigger"
              >
                {{ selectedNames.value[0] || 'Select' }}
              </button>
            </template>
          </D1MenuCountry>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="language-trigger"]`),n=e.querySelector(`[data-testid="switch-en"]`);await T(t).toHaveTextContent(`Вьетнам`),await E.click(n),await D(async()=>{await T(t).toHaveTextContent(`Vietnam`)})}},N={name:`Пользовательские слоты`,render:()=>({components:{D1MenuCountry:g},setup(){return{selectedCountry:n(`US`),countryCodes:[`US`,`VN`]}},template:`
        
        <D1MenuCountry
          v-model:selected="selectedCountry"
          :list="countryCodes"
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
        </D1MenuCountry>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="slots-trigger"]`);await E.click(t),await D(async()=>{await T(document.querySelector(`[data-testid="slot-title"]`)).toHaveTextContent(`Title Slot`),await T(document.querySelector(`[data-testid="slot-top"]`)).toHaveTextContent(`Top Context`),await T(document.querySelector(`[data-testid="slot-bottom"]`)).toHaveTextContent(`Bottom Context`),await T(document.querySelector(`[data-testid="slot-footer"]`)).toHaveTextContent(`Footer Slot`)}),await E.keyboard(`{Escape}`)}},P={name:`События (click, updateValue, window)`,render:()=>({components:{D1MenuCountry:g},setup(){let e=n(null),t=n(`US`),r=n(`none`),i=n(`none`),a=n(!1);return{eventsMenuRef:e,selectedCountry:t,lastClick:r,lastUpdateValue:i,lastWindowOpen:a,onClick:(e,t)=>{r.value=`click:`+String(t?.value??``)},onUpdateValue:e=>{i.value=`updateValue:`+String(e??``)},onWindow:e=>{a.value=e.open}}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuCountry
            ref="eventsMenuRef"
            v-model:selected="selectedCountry"
            :list="['US', 'VN']"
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
          </D1MenuCountry>
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="events-next"
            @click="eventsMenuRef?.next()"
          >
            Next
          </button>
          <span class="wiki-storybook-card" data-testid="events-log">{{ lastClick }} | {{ lastUpdateValue }} | open={{ lastWindowOpen }}</span>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="events-trigger"]`),n=e.querySelector(`[data-testid="events-next"]`),r=e.querySelector(`[data-testid="events-log"]`);await E.click(t),await D(async()=>{await T(r).toHaveTextContent(`open=true`),await T(document.querySelector(`[role="option"][data-value="VN"]`)).not.toBeNull()});let i=document.querySelector(`[role="option"][data-value="VN"]`);await E.click(i),await D(async()=>{await T(r).toHaveTextContent(`click:VN`)}),await E.click(n),await D(async()=>{await T(r).toHaveTextContent(`updateValue:US`)})}},F={name:`Программное управление через expose`,render:()=>({components:{D1MenuCountry:g},setup(){let e=n(null),t=n(`US`),r=n(``);return{menuCountryRef:e,selectedCountry:t,exposeInfo:r,readExpose:()=>{e.value&&(r.value=`open=`+String(e.value.getOpen())+`, values=`+JSON.stringify(e.value.getSelectedValues()))}}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuCountry
            ref="menuCountryRef"
            v-model:selected="selectedCountry"
            :list="['US', 'VN']"
            is-selected-by-value
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="expose-trigger">
                Expose Menu
              </button>
            </template>
          </D1MenuCountry>
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="expose-next"
            @click="menuCountryRef?.next(); readExpose()"
          >
            Next & Read
          </button>
          <span class="wiki-storybook-card" data-testid="expose-output">{{ exposeInfo }}</span>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="expose-next"]`),n=e.querySelector(`[data-testid="expose-output"]`);await E.click(t),await D(async()=>{await T(n).toHaveTextContent(`values=["VN"]`)})}},I={name:`Тест: Отключённое состояние, встроенный поиск и массив выбора`,render:()=>({components:{D1MenuCountry:g},setup(){return{selectedDisabled:n(`US`),selectedEmbedded:n([`US`,`VN`])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1MenuCountry
            v-model:selected="selectedDisabled"
            :list="['US', 'VN']"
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
          </D1MenuCountry>

          <D1MenuCountry
            v-model:selected="selectedEmbedded"
            :list="['US', 'VN']"
            :is-selected-by-value="false"
            show-phone-code
            :menu-attrs="{ embedded: true, showSearch: true, filterMode: true, windowAttrs: { open: true } }"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="test-disabled-trigger"]`);await T(t).toBeDisabled(),await D(async()=>{let t=e.querySelector(`.d1-menuCountry`);await T(t).toBeInTheDocument();let n=Array.from(e.querySelectorAll(`[role="option"]`));await T(n.length).toBe(2)})}},L={name:`Тест: Группы альтернативных кодов, свойства поиска, modelSelected и disableFocusReturn`,render:()=>({components:{D1MenuCountry:g},setup(){return{selectedModel:n(`GB`),selectedGroup:n(`VN`)}},template:`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuCountry
            v-model:model-selected="selectedModel"
            :list="['US', 'GB', 'VN']"
            :show-search="false"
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
          </D1MenuCountry>

          <D1MenuCountry
            v-model:selected="selectedGroup"
            :list="['VN', 'DO']"
            :highlight-length-start="2"
            show-phone-code
            show-search
            filter-mode
          >
            <template #control="{ binds }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                data-testid="test-group-search-trigger"
              >
                Dial Group: {{ selectedGroup }}
              </button>
            </template>
          </D1MenuCountry>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="test-model-nosearch-trigger"]`);await T(t).toHaveTextContent(`United Kingdom`),await E.click(t),await D(async()=>{await T(document.querySelector(`[role="option"][data-value="VN"]`)).not.toBeNull()});let n=document.querySelector(`[role="option"][data-value="VN"]`);await E.click(n),await D(async()=>{await T(t).toHaveTextContent(`Vietnam`)});let r=e.querySelector(`[data-testid="test-group-search-trigger"]`);await E.click(r),await D(async()=>{let e=document.querySelector(`[data-status="open"] input`);await T(e).not.toBeNull()});let i=document.querySelector(`[data-status="open"] input`);await E.type(i,`1829`),await D(async()=>{let e=document.querySelector(`[role="option"][data-value="DO-1-829"]`);await T(e).not.toBeNull()});let a=document.querySelector(`[role="option"][data-value="DO-1-829"]`);await E.click(a),await D(async()=>{await T(r).toHaveTextContent(`Dial Group: DO-1-829`)})}},R=[`MenuCountry`,`MenuCountryFilter`,`MenuCountryPhoneCode`,`MenuCountryLanguage`,`MenuCountrySlots`,`MenuCountryEvents`,`MenuCountryExposeApi`,`MenuCountryTestStates`,`MenuCountryTestSearchAndDialGroups`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MenuCountry },
    setup: () => ({ args }),
    template: \`
      <D1MenuCountry v-bind="args">
      <template #control="{ binds }">
        <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="menu-country-main-trigger">
          Select Country
        </button>
      </template>
    </D1MenuCountry>
    \`
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="menu-country-main-trigger"]')
    await expect(trigger).toBeInTheDocument()
    await expect(trigger).toHaveAttribute('aria-haspopup', 'listbox')
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Фильтрация стран',
  render: () => ({
    components: { D1MenuCountry },
    setup() {
      return {
        selectedValue: ref<ListSelectedList>('US'),
        list: ['US', 'VN']
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuCountry
            v-model:selected="selectedValue"
            :list="list"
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
          </D1MenuCountry>
          <span class="wiki-storybook-card" data-testid="filter-value">{{ selectedValue }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="filter-trigger"]')
    const valueDisplay = canvasElement.querySelector<HTMLElement>('[data-testid="filter-value"]')
    await expect(trigger).toBeInTheDocument()
    await expect(valueDisplay).toHaveTextContent('US')

    await userEvent.click(trigger!)
    await waitFor(async () => {
      const options = Array.from(document.querySelectorAll<HTMLElement>('[role="option"]'))
      await expect(options.length).toBe(2)
      await expect(document.querySelector('[role="option"][data-value="VN"]')).not.toBeNull()
    })

    const vietnamOption = document.querySelector<HTMLElement>('[role="option"][data-value="VN"]')
    await userEvent.click(vietnamOption!)

    await waitFor(async () => {
      await expect(valueDisplay).toHaveTextContent('VN')
    })
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Телефонные коды (showPhoneCode)',
  render: () => ({
    components: { D1MenuCountry },
    setup() {
      return {
        selectedCountry: ref<ListSelectedList>('VN'),
        countryCodes: ['US', 'VN']
      }
    },
    template: \`
        
        <D1MenuCountry
          v-model:selected="selectedCountry"
          :list="countryCodes"
          show-phone-code
          is-selected-by-value
        >
          <template #control="{ binds, selectedNames }">
            <button
              class="wiki-storybook-button"
              type="button"
              v-bind="binds"
              data-testid="phone-code-trigger"
            >
              Country: {{ selectedNames.value[0] || 'None' }}
            </button>
          </template>
        </D1MenuCountry>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="phone-code-trigger"]')
    await expect(trigger).toBeInTheDocument()
    await userEvent.click(trigger!)

    await waitFor(async () => {
      const listbox = document.querySelector('[role="listbox"]')
      await expect(listbox).toBeInTheDocument()
      await expect(listbox).toHaveTextContent('+1')
      await expect(listbox).toHaveTextContent('+84')
    })

    await userEvent.keyboard('{Escape}')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Языковая локализация (language)',
  render: () => ({
    components: { D1MenuCountry },
    setup() {
      return {
        selectedCountry: ref<ListSelectedList>('VN'),
        currentLanguage: ref('ru'),
        countryCodes: ['US', 'VN']
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="switch-en"
            @click="currentLanguage = 'en'"
          >
            EN
          </button>
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="switch-ru"
            @click="currentLanguage = 'ru'"
          >
            RU
          </button>
          <D1MenuCountry
            v-model:selected="selectedCountry"
            :list="countryCodes"
            :language="currentLanguage"
            is-selected-by-value
          >
            <template #control="{ binds, selectedNames }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                data-testid="language-trigger"
              >
                {{ selectedNames.value[0] || 'Select' }}
              </button>
            </template>
          </D1MenuCountry>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="language-trigger"]')
    const switchEn = canvasElement.querySelector<HTMLButtonElement>('[data-testid="switch-en"]')
    await expect(trigger).toHaveTextContent('Вьетнам')

    await userEvent.click(switchEn!)
    await waitFor(async () => {
      await expect(trigger).toHaveTextContent('Vietnam')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Пользовательские слоты',
  render: () => ({
    components: { D1MenuCountry },
    setup() {
      return {
        selectedCountry: ref<ListSelectedList>('US'),
        countryCodes: ['US', 'VN']
      }
    },
    template: \`
        
        <D1MenuCountry
          v-model:selected="selectedCountry"
          :list="countryCodes"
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
        </D1MenuCountry>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="slots-trigger"]')
    await userEvent.click(trigger!)

    await waitFor(async () => {
      await expect(document.querySelector('[data-testid="slot-title"]')).toHaveTextContent('Title Slot')
      await expect(document.querySelector('[data-testid="slot-top"]')).toHaveTextContent('Top Context')
      await expect(document.querySelector('[data-testid="slot-bottom"]')).toHaveTextContent('Bottom Context')
      await expect(document.querySelector('[data-testid="slot-footer"]')).toHaveTextContent('Footer Slot')
    })
    await userEvent.keyboard('{Escape}')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'События (click, updateValue, window)',
  render: () => ({
    components: { D1MenuCountry },
    setup() {
      const eventsMenuRef = ref<MenuCountryExpose | null>(null)
      const selectedCountry = ref<ListSelectedList>('US')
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
        eventsMenuRef,
        selectedCountry,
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
          <D1MenuCountry
            ref="eventsMenuRef"
            v-model:selected="selectedCountry"
            :list="['US', 'VN']"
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
          </D1MenuCountry>
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="events-next"
            @click="eventsMenuRef?.next()"
          >
            Next
          </button>
          <span class="wiki-storybook-card" data-testid="events-log">{{ lastClick }} | {{ lastUpdateValue }} | open={{ lastWindowOpen }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="events-trigger"]')
    const nextButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="events-next"]')
    const log = canvasElement.querySelector<HTMLElement>('[data-testid="events-log"]')
    await userEvent.click(trigger!)

    await waitFor(async () => {
      await expect(log).toHaveTextContent('open=true')
      await expect(document.querySelector('[role="option"][data-value="VN"]')).not.toBeNull()
    })

    const vietnamOption = document.querySelector<HTMLElement>('[role="option"][data-value="VN"]')
    await userEvent.click(vietnamOption!)

    await waitFor(async () => {
      await expect(log).toHaveTextContent('click:VN')
    })

    await userEvent.click(nextButton!)
    await waitFor(async () => {
      await expect(log).toHaveTextContent('updateValue:US')
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Программное управление через expose',
  render: () => ({
    components: { D1MenuCountry },
    setup() {
      const menuCountryRef = ref<MenuCountryExpose | null>(null)
      const selectedCountry = ref<ListSelectedList>('US')
      const exposeInfo = ref('')

      const readExpose = () => {
        if (menuCountryRef.value) {
          exposeInfo.value = 'open=' + String(menuCountryRef.value.getOpen()) + ', values=' + JSON.stringify(menuCountryRef.value.getSelectedValues())
        }
      }

      return {
        menuCountryRef,
        selectedCountry,
        exposeInfo,
        readExpose
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuCountry
            ref="menuCountryRef"
            v-model:selected="selectedCountry"
            :list="['US', 'VN']"
            is-selected-by-value
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="expose-trigger">
                Expose Menu
              </button>
            </template>
          </D1MenuCountry>
          <button
            class="wiki-storybook-button"
            type="button"
            data-testid="expose-next"
            @click="menuCountryRef?.next(); readExpose()"
          >
            Next & Read
          </button>
          <span class="wiki-storybook-card" data-testid="expose-output">{{ exposeInfo }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const nextButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="expose-next"]')
    const output = canvasElement.querySelector<HTMLElement>('[data-testid="expose-output"]')
    await userEvent.click(nextButton!)

    await waitFor(async () => {
      await expect(output).toHaveTextContent('values=["VN"]')
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключённое состояние, встроенный поиск и массив выбора',
  render: () => ({
    components: { D1MenuCountry },
    setup() {
      return {
        selectedDisabled: ref<ListSelectedList>('US'),
        selectedEmbedded: ref<ListSelectedList>(['US', 'VN'])
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1MenuCountry
            v-model:selected="selectedDisabled"
            :list="['US', 'VN']"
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
          </D1MenuCountry>

          <D1MenuCountry
            v-model:selected="selectedEmbedded"
            :list="['US', 'VN']"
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
      const embeddedMenu = canvasElement.querySelector<HTMLElement>('.d1-menuCountry')
      await expect(embeddedMenu).toBeInTheDocument()
      const options = Array.from(canvasElement.querySelectorAll<HTMLElement>('[role="option"]'))
      await expect(options.length).toBe(2)
    })
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Группы альтернативных кодов, свойства поиска, modelSelected и disableFocusReturn',
  render: () => ({
    components: { D1MenuCountry },
    setup() {
      return {
        selectedModel: ref<ListSelectedList>('GB'),
        selectedGroup: ref<ListSelectedList>('VN')
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-align-center">
          <D1MenuCountry
            v-model:model-selected="selectedModel"
            :list="['US', 'GB', 'VN']"
            :show-search="false"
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
          </D1MenuCountry>

          <D1MenuCountry
            v-model:selected="selectedGroup"
            :list="['VN', 'DO']"
            :highlight-length-start="2"
            show-phone-code
            show-search
            filter-mode
          >
            <template #control="{ binds }">
              <button
                class="wiki-storybook-button"
                type="button"
                v-bind="binds"
                data-testid="test-group-search-trigger"
              >
                Dial Group: {{ selectedGroup }}
              </button>
            </template>
          </D1MenuCountry>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const modelTrigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="test-model-nosearch-trigger"]')
    await expect(modelTrigger).toHaveTextContent('United Kingdom')

    await userEvent.click(modelTrigger!)
    await waitFor(async () => {
      await expect(document.querySelector('[role="option"][data-value="VN"]')).not.toBeNull()
    })
    const vietnamOption = document.querySelector<HTMLElement>('[role="option"][data-value="VN"]')
    await userEvent.click(vietnamOption!)
    await waitFor(async () => {
      await expect(modelTrigger).toHaveTextContent('Vietnam')
    })

    const groupTrigger = canvasElement.querySelector<HTMLButtonElement>('[data-testid="test-group-search-trigger"]')
    await userEvent.click(groupTrigger!)
    await waitFor(async () => {
      const searchInput = document.querySelector<HTMLInputElement>('[data-status="open"] input')
      await expect(searchInput).not.toBeNull()
    })

    const searchInput = document.querySelector<HTMLInputElement>('[data-status="open"] input')
    await userEvent.type(searchInput!, '1829')
    await waitFor(async () => {
      const matchedOption = document.querySelector<HTMLElement>('[role="option"][data-value="DO-1-829"]')
      await expect(matchedOption).not.toBeNull()
    })
    const matchedOption = document.querySelector<HTMLElement>('[role="option"][data-value="DO-1-829"]')
    await userEvent.click(matchedOption!)
    await waitFor(async () => {
      await expect(groupTrigger).toHaveTextContent('Dial Group: DO-1-829')
    })
  }
}`,...L.parameters?.docs?.source}}}})))()}export{A as a,N as c,C as d,F as i,z as l,k as n,M as o,P as r,j as s,w as t,S as u};