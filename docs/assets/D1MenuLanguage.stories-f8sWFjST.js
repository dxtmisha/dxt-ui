import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Hn as n,Rn as r,Tn as i,gn as a,mn as o,vn as s,vr as c,yr as l}from"./iframe-DVSrIVEG.js";import{t as u}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d,f,n as p,o as m,s as h,t as g}from"./wiki-DjMatuzr.js";import{a as _,i as ee,n as te,r as v,t as y}from"./props-yOCMt7zY-D4l8YNsU.js";import{n as b,t as ne}from"./Menu-JtaMIx1Z.js";var x,S,C,w;function T(){return(T=e((()=>{o(),v(),x=class extends y{initFlagList(){return this.flag().getNationalLanguage(n(this.props,`list`))}},S=class extends _{constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,{list:x,...o})}},C=class extends ee{constructor(e,t,n,r=S){super(e,t,n,r)}},w={...te}})))()}var E;function D(){return(D=e((()=>{T(),E={...w}})))()}var O;function k(){return(k=e((()=>{o(),T(),b(),D(),O=s({name:`D1MenuLanguage`,inheritAttrs:!1,__name:`D1MenuLanguage`,props:i({disabled:{type:Boolean},disableFocusReturn:{type:Boolean},menuAttrs:{},modelSelected:{type:[Number,String,Boolean,Array]},"onUpdate:selected":{type:Function},"onUpdate:modelSelected":{type:Function},selected:{type:[Number,String,Boolean,Array]},list:{},showPhoneCode:{type:Boolean},highlightLengthStart:{},showSearch:{type:Boolean},filterMode:{type:Boolean},isSelectedByValue:{type:Boolean},language:{}},E),emits:[`update:selected`,`update:modelSelected`,`click`,`clickLite`,`window`,`updateValue`],setup(e,{expose:t,emit:n}){let r=n,i=e,o=a(()=>({main:{"d1-menuLanguage":!0}})),s=a(()=>({})),c=new C(`d1.menuLanguage`,i,{emits:r,classes:o,styles:s,components:{menu:ne},compMod:{menu:{itemAttrs:{iconAttrs:{rect:!0,size:`xl`}}}}}),l=c.render();return t(c.expose()),l}})})))()}var A;function j(){return(j=e((()=>{k(),A=O})))()}var M,N,P,F;function I(){return(I=e((()=>{g(),D(),M=[{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`filterMode`,type:`boolean`},{name:`highlightLengthStart`,type:`number`},{name:`isSelectedByValue`,type:`boolean`},{name:`language`,type:`string`},{name:`list`,type:`string[]`},{name:`menuAttrs`,type:`ConstrBind<MenuProps>`},{name:`modelSelected`,type:`ListSelectedList`},{name:`onUpdate:modelSelected`,type:`((value: ListSelectedList) => void)`},{name:`onUpdate:selected`,type:`((value: ListSelectedList) => void)`},{name:`selected`,type:`ListSelectedList`},{name:`showPhoneCode`,type:`boolean`},{name:`showSearch`,type:`boolean`}],N=[{name:`contextBottom`,description:`Context slot for bottom area / Слот контекстной области снизу`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`contextTop`,description:`Context slot for top area / Слот контекстной области сверху`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`control`,description:`Control slot for window management / Слот управления для управления окном`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`footer`,description:`Footer slot for window bottom/ Слот подвала для низа окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`title`,description:`Title slot for window title/ Слот заголовка для заголовка окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]}],P=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]},{name:`updateValue`,description:`Event for updating the value / Событие обновления значения`,properties:[{name:`value?`,type:`NumberOrStringOrBoolean | undefined`}]},{name:`window`,description:`Window event triggered on state change/ Событие окна при изменении состояния`,properties:[{name:`options`,type:`WindowEmitOptions`}]}],F={component:`MenuLanguage`,props:M,slots:N,events:P,defaults:E,wikiDesign:p}})))()}var L;function R(){return(R=e((()=>{f(),m(),I(),L=new d(F.component,F.props,F.defaults,F.wikiDesign,h,u)})))()}var re=t({MenuLanguage:()=>U,MenuLanguageEvents:()=>J,MenuLanguageExposeApi:()=>Y,MenuLanguageFilter:()=>W,MenuLanguageLanguage:()=>K,MenuLanguagePhoneCode:()=>G,MenuLanguageSlots:()=>q,MenuLanguageTestSearchAndModels:()=>Z,MenuLanguageTestStates:()=>X,__namedExportsOrder:()=>Q,default:()=>H}),z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{c(),j(),R(),o(),l(),{expect:z,userEvent:B,waitFor:V}=__STORYBOOK_MODULE_TEST__,H={title:`Ui/MenuLanguage`,component:A,parameters:{design:`d1`,docs:{description:{component:L.getDescription()}}},argTypes:L.getWiki(),args:L.getValues()},U={render:e=>({components:{D1MenuLanguage:A},setup:()=>({args:e}),template:`
      <D1MenuLanguage v-bind="args">
      <template #control="{ binds }">
        <button class="wiki-storybook-button" type="button" v-bind="binds" data-testid="menu-language-main-trigger">
          Select Language
        </button>
      </template>
    </D1MenuLanguage>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="menu-language-main-trigger"]`);await z(t).toBeInTheDocument(),await z(t).toHaveAttribute(`aria-haspopup`,`listbox`)}},W={name:`Фильтрация языков`,render:()=>({components:{D1MenuLanguage:A},setup(){return{selectedLanguage:r(`en`),languageCodes:[`en`,`vi`]}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="filter-trigger"]`),n=e.querySelector(`[data-testid="filter-value"]`);await z(t).toBeInTheDocument(),await z(n).toHaveTextContent(`en`),await B.click(t),await V(async()=>{let e=Array.from(document.querySelectorAll(`[role="option"]`));await z(e.length).toBe(2),await z(document.querySelector(`[role="option"][data-value="vi"]`)).not.toBeNull()});let r=document.querySelector(`[role="option"][data-value="vi"]`);await B.click(r),await V(async()=>{await z(n).toHaveTextContent(`vi`)})}},G={name:`Телефонные коды (showPhoneCode)`,render:()=>({components:{D1MenuLanguage:A},setup(){return{selectedLanguage:r(`vi`),languageCodes:[`en`,`vi`]}},template:`
        
        <D1MenuLanguage
          v-model:selected="selectedLanguage"
          :list="languageCodes"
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
              Language: {{ selectedNames.value[0] || 'None' }}
            </button>
          </template>
        </D1MenuLanguage>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="phone-code-trigger"]`);await z(t).toBeInTheDocument(),await B.click(t),await V(async()=>{let e=document.querySelector(`[role="listbox"]`);await z(e).toBeInTheDocument(),await z(e).toHaveTextContent(`+1`),await z(e).toHaveTextContent(`+84`)}),await B.keyboard(`{Escape}`)}},K={name:`Языковая локализация (language)`,render:()=>({components:{D1MenuLanguage:A},setup(){return{selectedLanguage:r(`vi`),currentLanguage:r(`ru`),languageCodes:[`en`,`vi`]}},template:`
        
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
          <D1MenuLanguage
            v-model:selected="selectedLanguage"
            :list="languageCodes"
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
          </D1MenuLanguage>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="language-trigger"]`),n=e.querySelector(`[data-testid="switch-en"]`);await z(t).toHaveTextContent(`вьетнамский`),await B.click(n),await V(async()=>{await z(t).toHaveTextContent(`Vietnamese`)})}},q={name:`Пользовательские слоты`,render:()=>({components:{D1MenuLanguage:A},setup(){return{selectedLanguage:r(`en`),languageCodes:[`en`,`vi`]}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="slots-trigger"]`);await B.click(t),await V(async()=>{await z(document.querySelector(`[data-testid="slot-title"]`)).toHaveTextContent(`Title Slot`),await z(document.querySelector(`[data-testid="slot-top"]`)).toHaveTextContent(`Top Context`),await z(document.querySelector(`[data-testid="slot-bottom"]`)).toHaveTextContent(`Bottom Context`),await z(document.querySelector(`[data-testid="slot-footer"]`)).toHaveTextContent(`Footer Slot`)}),await B.keyboard(`{Escape}`)}},J={name:`События (click, updateValue, window)`,render:()=>({components:{D1MenuLanguage:A},setup(){let e=r(null),t=r(`en`),n=r(`none`),i=r(`none`),a=r(!1);return{eventsMenuReference:e,selectedLanguage:t,lastClick:n,lastUpdateValue:i,lastWindowOpen:a,onClick:(e,t)=>{n.value=`click:`+String(t?.value??``)},onUpdateValue:e=>{i.value=`updateValue:`+String(e??``)},onWindow:e=>{a.value=e.open}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="events-trigger"]`),n=e.querySelector(`[data-testid="events-next"]`),r=e.querySelector(`[data-testid="events-log"]`);await B.click(t),await V(async()=>{await z(r).toHaveTextContent(`open=true`),await z(document.querySelector(`[role="option"][data-value="vi"]`)).not.toBeNull()});let i=document.querySelector(`[role="option"][data-value="vi"]`);await B.click(i),await V(async()=>{await z(r).toHaveTextContent(`click:vi`)}),await B.click(n),await V(async()=>{await z(r).toHaveTextContent(`updateValue:en`)})}},Y={name:`Программное управление через expose`,render:()=>({components:{D1MenuLanguage:A},setup(){let e=r(null),t=r(`en`),n=r(``);return{menuLanguageReference:e,selectedLanguage:t,exposeInfo:n,readExpose:()=>{e.value&&(n.value=`open=`+String(e.value.getOpen())+`, values=`+JSON.stringify(e.value.getSelectedValues()))}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="expose-next"]`),n=e.querySelector(`[data-testid="expose-output"]`);await B.click(t),await V(async()=>{await z(n).toHaveTextContent(`values=["vi"]`)})}},X={name:`Тест: Отключённое состояние, встроенный поиск и массив выбора`,render:()=>({components:{D1MenuLanguage:A},setup(){return{selectedDisabled:r(`en`),selectedEmbedded:r([`en`,`vi`])}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="test-disabled-trigger"]`);await z(t).toBeDisabled(),await V(async()=>{let t=e.querySelector(`.d1-menuLanguage`);await z(t).toBeInTheDocument();let n=Array.from(e.querySelectorAll(`[role="option"]`));await z(n.length).toBe(2)})}},Z={name:`Тест: Свойства поиска, highlightLengthStart, modelSelected и disableFocusReturn`,render:()=>({components:{D1MenuLanguage:A},setup(){return{selectedModel:r(`en`),selectedSearch:r(`en`)}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="test-model-nosearch-trigger"]`);await z(t).toHaveTextContent(`English`),await B.click(t),await V(async()=>{await z(document.querySelector(`[data-menu-group="model"] [role="option"][data-value="vi"]`)).not.toBeNull()});let n=document.querySelector(`[data-menu-group="model"] [role="option"][data-value="vi"]`);await B.click(n),await V(async()=>{await z(t).toHaveTextContent(`Vietnamese`)});let r=e.querySelector(`[data-testid="test-search-trigger"]`);await B.click(r),await V(async()=>{let e=document.querySelector(`[data-menu-group="search"] input`);await z(e).not.toBeNull()});let i=document.querySelector(`[data-menu-group="search"] input`);await B.type(i,`Viet`),await V(async()=>{let e=document.querySelector(`[data-menu-group="search"] [role="option"][data-value="vi"]`);await z(e).not.toBeNull()});let a=document.querySelector(`[data-menu-group="search"] [role="option"][data-value="vi"]`);await B.click(a),await V(async()=>{await z(r).toHaveTextContent(`Search Language: vi`)})}},Q=[`MenuLanguage`,`MenuLanguageFilter`,`MenuLanguagePhoneCode`,`MenuLanguageLanguage`,`MenuLanguageSlots`,`MenuLanguageEvents`,`MenuLanguageExposeApi`,`MenuLanguageTestStates`,`MenuLanguageTestSearchAndModels`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Телефонные коды (showPhoneCode)',
  render: () => ({
    components: { D1MenuLanguage },
    setup() {
      return {
        selectedLanguage: ref<ListSelectedList>('vi'),
        languageCodes: ['en', 'vi']
      }
    },
    template: \`
        
        <D1MenuLanguage
          v-model:selected="selectedLanguage"
          :list="languageCodes"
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
              Language: {{ selectedNames.value[0] || 'None' }}
            </button>
          </template>
        </D1MenuLanguage>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="phone-code-trigger"]')
    await expect(triggerButton).toBeInTheDocument()
    await userEvent.click(triggerButton!)

    await waitFor(async () => {
      const listbox = document.querySelector('[role="listbox"]')
      await expect(listbox).toBeInTheDocument()
      await expect(listbox).toHaveTextContent('+1')
      await expect(listbox).toHaveTextContent('+84')
    })

    await userEvent.keyboard('{Escape}')
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Языковая локализация (language)',
  render: () => ({
    components: { D1MenuLanguage },
    setup() {
      return {
        selectedLanguage: ref<ListSelectedList>('vi'),
        currentLanguage: ref('ru'),
        languageCodes: ['en', 'vi']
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
          <D1MenuLanguage
            v-model:selected="selectedLanguage"
            :list="languageCodes"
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
          </D1MenuLanguage>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="language-trigger"]')
    const switchEnglishButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="switch-en"]')
    await expect(triggerButton).toHaveTextContent('вьетнамский')

    await userEvent.click(switchEnglishButton!)
    await waitFor(async () => {
      await expect(triggerButton).toHaveTextContent('Vietnamese')
    })
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{W as a,q as c,R as d,Y as i,$ as l,U as n,K as o,J as r,G as s,re as t,L as u};