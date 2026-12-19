import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1Menu-Hb1ssN3i.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`ajax`,type:`string | (() => NormalOrPromise<ListRecord<ListItemProps>>)`},{name:`autoClose`,type:`boolean`},{name:`barsAdaptive`,type:`string`,option:[`showAlways`,`showSm`,`showMd`,`showLg`,`showXl`,`show2xl`]},{name:`barsAttrs`,type:`ConstrBind<BarsProps>`},{name:`barsBackHide`,type:`boolean`},{name:`barsDescription`,type:`string`},{name:`barsHide`,type:`boolean`},{name:`barsLabel`,type:`string | number`},{name:`barsList`,type:`ConstrBind<ButtonProps>[]`},{name:`cache`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`embedded`,type:`boolean`},{name:`filterMode`,type:`boolean`},{name:`hideList`,type:`boolean`},{name:`highlight`,type:`string`},{name:`highlightLengthStart`,type:`number`},{name:`isSelectedByValue`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<ListItemProps>`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`lazy`,type:`boolean`},{name:`lazyCacheHeight`,type:`boolean`},{name:`lazyMargin`,type:`string`},{name:`list`,type:`ListRecord<ListItemProps>`},{name:`listAttrs`,type:`ConstrBind<ListProps>`},{name:`liteThreshold`,type:`number`},{name:`max`,type:`string | number`},{name:`modelSelected`,type:`string`},{name:`onUpdate:modelSelected`,type:`((value: string) => void)`},{name:`onUpdate:selected`,type:`((value: string) => void)`},{name:`request`,type:`ApiFetch`},{name:`roleItem`,type:`string`},{name:`roleList`,type:`string`},{name:`selected`,type:`ListSelectedList`},{name:`selectionStyle`,type:`string`,option:[`checkbox`,`none`,`radio`,`checkmark`]},{name:`showSearch`,type:`boolean`},{name:`step`,type:`string | number`},{name:`tag`,type:`string`},{name:`windowAttrs`,type:`ConstrBind<WindowProps>`}],v=[{name:`contextBottom`,description:`Context slot for bottom area / Слот контекстной области снизу`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`contextTop`,description:`Context slot for top area / Слот контекстной области сверху`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`control`,description:`Control slot for window management / Слот управления для управления окном`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`footer`,description:`Footer slot for window bottom/ Слот подвала для низа окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]},{name:`title`,description:`Title slot for window title/ Слот заголовка для заголовка окна`,properties:[{name:`props`,type:`(MenuControlItem) | undefined`}]}],y=[{name:`bars`,description:`Click event for bars/ Событие клика для панелей`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`barsBack`,description:`Back button click event for bars/ Событие клика кнопки назад для панелей`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`barsLite`,description:`Simple click event for bars/ Простое событие клика для панелей`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickSlot`,description:`Event for clicking on a slot/ Событие клика по слоту`,properties:[{name:`value?`,type:`string | undefined`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`string`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`string`}]},{name:`updateValue`,description:`Event for updating the value/ Событие обновления значения`,properties:[{name:`value?`,type:`NumberOrStringOrBoolean | undefined`}]},{name:`window`,description:`Window event triggered on state change/ Событие окна при изменении состояния`,properties:[{name:`options`,type:`WindowEmitOptions`}]}],b={component:`Menu`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({Menu:()=>k,MenuAjax:()=>j,MenuBarsAndSlots:()=>N,MenuExposeApi:()=>P,MenuNavigation:()=>A,MenuTestLazy:()=>L,MenuTestSearchHighlightAndStates:()=>I,MenuTestSelectionAndKeys:()=>F,MenuVModel:()=>M,__namedExportsOrder:()=>R,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{i(),m(),C(),r(),a(),{expect:T,userEvent:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/Menu`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1Menu:g},setup:()=>({args:e}),template:`
      <D1Menu v-bind="args">
      <template #control="{ binds }">
        <button class="wiki-storybook-button" type="button" data-testid="menu-main-trigger" v-bind="binds">
          Open Menu
        </button>
      </template>
    </D1Menu>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="menu-main-trigger"]`);await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`aria-haspopup`,`listbox`)}},A={name:`Навигация с previous/next`,render:()=>({components:{D1Menu:g},setup(){return{selectedValue:n(`color2`),colors:n([{label:`[1]Red`,value:`color1`,icon:`palette`},{label:`[2]Green`,value:`color2`,icon:`palette`},{label:`[3]Blue`,value:`color3`,icon:`palette`},{label:`[4]Yellow`,value:`color4`,icon:`palette`},{label:`[5]Purple`,value:`color5`,icon:`palette`},{label:`[6]Orange`,value:`color6`,icon:`palette`}]),stepSize:n(1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Step size:</div>
            <div class="wiki-storybook-flex">
              <button class="wiki-storybook-button" type="button" data-testid="step-1" @click="stepSize = 1">1 item</button>
              <button class="wiki-storybook-button" type="button" data-testid="step-2" @click="stepSize = 2">2 items</button>
              <button class="wiki-storybook-button" type="button" data-testid="step-3" @click="stepSize = 3">3 items</button>
            </div>
          </div>

          <D1Menu
            v-model:selected="selectedValue"
            :list="colors"
            :step="stepSize"
            is-selected-by-value
          >
            <template #control="{ previous, next, selectedNames }">
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                <div class="wiki-storybook-flex">
                  <button
                    class="wiki-storybook-button"
                    type="button"
                    data-testid="nav-previous"
                    @click="previous"
                  >
                    Previous
                  </button>
                  <div class="wiki-storybook-card" data-testid="nav-current">
                    {{ selectedNames.value[0] || 'None' }}
                  </div>
                  <button
                    class="wiki-storybook-button"
                    type="button"
                    data-testid="nav-next"
                    @click="next"
                  >
                    Next
                  </button>
                </div>
              </div>
            </template>
          </D1Menu>

          <div class="wiki-storybook-card" data-testid="nav-summary">
            Selected: {{ selectedValue }} | Step: {{ stepSize }}
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="nav-previous"]`),r=e.querySelector(`[data-testid="nav-next"]`),i=e.querySelector(`[data-testid="step-2"]`),a=e.querySelector(`[data-testid="nav-current"]`),o=e.querySelector(`[data-testid="nav-summary"]`);await t(`Verify initial selection and step=1 navigation`,async()=>{await T(a).toHaveTextContent(`[2]Green`),await E.click(r),await T(o).toHaveTextContent(`Selected: color3 | Step: 1`)}),await t(`Switch to step=2 and navigate next/previous`,async()=>{await E.click(i),await E.click(r),await T(o).toHaveTextContent(`Selected: color5 | Step: 2`),await E.click(n),await T(o).toHaveTextContent(`Selected: color3 | Step: 2`)})}},j={name:`AJAX Загрузка`,render:()=>({components:{D1Menu:g},setup(){let e=n(0);return{fetchCount:e,loadMenuData:()=>(e.value+=1,new Promise(e=>setTimeout(()=>e([{label:`Dashboard`,value:`dashboard`,icon:`dashboard`},{label:`Users`,value:`users`,icon:`people`},{label:`Settings`,value:`settings`,icon:`settings`},{label:`Reports`,value:`reports`,icon:`assessment`}]),100)))}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="ajax-count">Fetches: {{ fetchCount }}</div>
          <D1Menu
            :ajax="loadMenuData"
            :window-attrs="{ embedded: true, flash: true }"
            cache
            selected="settings"
          >
            <template #control="{ binds, loading }">
              <button class="wiki-storybook-button" type="button" data-testid="ajax-trigger" v-bind="binds">
                Open AJAX Menu (loading: {{ loading.value }})
              </button>
            </template>
          </D1Menu>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="ajax-trigger"]`),n=e.querySelector(`[data-testid="ajax-count"]`);await T(n).toHaveTextContent(`Fetches: 0`),await E.click(t),await D(async()=>{await T(n).toHaveTextContent(`Fetches: 1`),await T(e).toHaveTextContent(`Dashboard`),await T(e).toHaveTextContent(`Reports`)}),await new Promise(e=>setTimeout(e,60)),await E.click(t),await new Promise(e=>setTimeout(e,60)),await E.click(t),await D(async()=>{await T(n).toHaveTextContent(`Fetches: 1`)})}},M={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1Menu:g},setup(){return{selectedValue:n(`settings`),menuItems:n([{label:`Dashboard`,value:`dashboard`,icon:`dashboard`},{label:`Users`,value:`users`,icon:`people`},{label:`Settings`,value:`settings`,icon:`settings`},{label:`Reports`,value:`reports`,icon:`assessment`},{label:`Help`,value:`help`,icon:`help`}])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" data-testid="vmodel-dashboard" @click="selectedValue = 'dashboard'">Select Dashboard</button>
            <button class="wiki-storybook-button" type="button" data-testid="vmodel-reports" @click="selectedValue = 'reports'">Select Reports</button>
            <button class="wiki-storybook-button" type="button" data-testid="vmodel-clear" @click="selectedValue = ''">Clear</button>
          </div>
          <div class="wiki-storybook-flex">
            <D1Menu
              v-model:selected="selectedValue"
              :list="menuItems"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              is-selected-by-value
            >
              <template #control="{ binds }">
                <button class="wiki-storybook-button" type="button" v-bind="binds">
                  Open Menu
                </button>
              </template>
            </D1Menu>
          </div>
          <div class="wiki-storybook-card" data-testid="vmodel-output">Selected value: {{ selectedValue }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="vmodel-output"]`),n=e.querySelector(`[data-testid="vmodel-reports"]`),r=e.querySelector(`[data-testid="vmodel-clear"]`);await T(t).toHaveTextContent(`Selected value: settings`),await E.click(n),await T(t).toHaveTextContent(`Selected value: reports`),await D(async()=>{let t=e.querySelector(`[data-value="users"]`);await T(t).toBeInTheDocument(),await E.click(t)}),await T(t).toHaveTextContent(`Selected value: users`),await E.click(r),await T(t).toHaveTextContent(`Selected value:`)}},N={name:`Панель заголовка Bars и слоты`,render:()=>({components:{D1Menu:g},setup(){let e=n(`none`);return{lastEvent:e,items:n([{label:`Option One`,value:`one`},{label:`Option Two`,value:`two`}]),onSlotClick:t=>{e.value=`clickSlot:`+String(t??``)},onBarsBack:()=>{e.value=`barsBack`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="slots-event-log">Last event: {{ lastEvent }}</div>
          <D1Menu
            :list="items"
            :bars-hide="false"
            :bars-back-hide="false"
            bars-adaptive="showAlways"
            bars-label="Actions Header"
            bars-description="Manage available menu options"
            :bars-list="[{ icon: 'refresh', label: 'Reload' }]"
            :window-attrs="{ embedded: true, open: true, flash: true }"
            embedded
            @click-slot="onSlotClick"
            @bars-back="onBarsBack"
          >
            <template #title>
              <div data-testid="menu-slot-title">Custom Title</div>
            </template>
            <template #contextTop>
              <div data-testid="menu-slot-top">Context Top</div>
            </template>
            <template #contextBottom>
              <div data-testid="menu-slot-bottom">
                <button class="wiki-storybook-button" type="button" data-testid="slot-action-btn" data-value="slot-item">
                  Slot Action
                </button>
              </div>
            </template>
            <template #footer>
              <div data-testid="menu-slot-footer">Custom Footer</div>
            </template>
          </D1Menu>
        </div>
      
    `}),play:async({canvasElement:e})=>{await D(async()=>{await T(e.querySelector(`[data-testid="menu-slot-title"]`)).toHaveTextContent(`Custom Title`),await T(e.querySelector(`[data-testid="menu-slot-top"]`)).toHaveTextContent(`Context Top`),await T(e.querySelector(`[data-testid="menu-slot-bottom"]`)).toBeInTheDocument(),await T(e.querySelector(`[data-testid="menu-slot-footer"]`)).toHaveTextContent(`Custom Footer`),await T(e.querySelector(`.d1-menu__bars`)).toBeInTheDocument()});let t=e.querySelector(`[data-testid="slot-action-btn"]`),n=e.querySelector(`[data-testid="slots-event-log"]`);await E.click(t),await T(n).toHaveTextContent(`Last event: clickSlot:slot-item`)}},P={name:`Программный API (expose)`,render:()=>({components:{D1Menu:g},setup(){let e=n(null),t=n(`first`),r=n(`idle`);return{menuReference:e,selectedValue:t,exposeStatus:r,items:n([{label:`First`,value:`first`},{label:`Second`,value:`second`},{label:`Third`,value:`third`}]),readState:()=>{e.value&&(r.value=String(e.value.getOpen())+`|`+String(e.value.isSelected())+`|`+e.value.getSelectedValues().join(`,`)+`|`+String(e.value.loading()))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" data-testid="expose-open" @click="menuReference?.toOpen()">toOpen</button>
            <button class="wiki-storybook-button" type="button" data-testid="expose-next" @click="menuReference?.next()">next</button>
            <button class="wiki-storybook-button" type="button" data-testid="expose-prev" @click="menuReference?.previous()">previous</button>
            <button class="wiki-storybook-button" type="button" data-testid="expose-close" @click="menuReference?.toClose()">toClose</button>
            <button class="wiki-storybook-button" type="button" data-testid="expose-read" @click="readState">Read Expose</button>
          </div>
          <div class="wiki-storybook-card" data-testid="expose-status">{{ exposeStatus }}</div>
          <D1Menu
            ref="menuReference"
            v-model:selected="selectedValue"
            :list="items"
            :window-attrs="{ embedded: true, flash: true }"
            is-selected-by-value
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" type="button" v-bind="binds">Expose Trigger</button>
            </template>
          </D1Menu>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="expose-open"]`),n=e.querySelector(`[data-testid="expose-next"]`),r=e.querySelector(`[data-testid="expose-prev"]`),i=e.querySelector(`[data-testid="expose-close"]`),a=e.querySelector(`[data-testid="expose-read"]`),o=e.querySelector(`[data-testid="expose-status"]`);await E.click(t),await D(async()=>{await E.click(a),await T(o).toHaveTextContent(`true|true|first|false`)}),await E.click(n),await E.click(a),await T(o).toHaveTextContent(`true|true|second|false`),await E.click(r),await E.click(a),await T(o).toHaveTextContent(`true|true|first|false`),await new Promise(e=>setTimeout(e,60)),await E.click(i),await D(async()=>{await E.click(a),await T(o).toHaveTextContent(`false|true|first|false`)})}},F={name:`Тест: Стили выбора, Record-список, пользовательские ключи, max и роли`,render:()=>({components:{D1Menu:g},setup(){return{recordList:n({alpha:{label:`Alpha Record`,value:`alpha`},beta:{label:`Beta Record`,value:`beta`}}),customKeyItems:n([{title:`Key One`,code:`k1`},{title:`Key Two`,code:`k2`}]),selectedCustom:n(`k1`),selectedMulti:n([`m1`,`m2`]),multiItems:n([{label:`M1`,value:`m1`},{label:`M2`,value:`m2`},{label:`M3`,value:`m3`}])}},template:`
        
        <div class="wiki-storybook-flex">
          <div data-testid="menu-record-wrap">
            <D1Menu
              :list="recordList"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              selected="beta"
              tag="button"
              selection-style="radio"
            />
          </div>
          <div data-testid="menu-custom-wrap">
            <D1Menu
              v-model:selected="selectedCustom"
              :list="customKeyItems"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              key-label="title"
              key-value="code"
              is-selected-by-value
              selection-style="checkmark"
            />
            <div data-testid="custom-key-val">{{ selectedCustom }}</div>
          </div>
          <div data-testid="menu-multi-wrap">
            <D1Menu
              :list="multiItems"
              :selected="selectedMulti"
              :max="2"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              selection-style="checkbox"
              role-list="listbox"
              role-item="option"
              :list-attrs="{ 'data-list-attr': 'ok' }"
              :item-attrs="{ 'data-item-attr': 'yes' }"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await D(async()=>{let t=e.querySelector(`[data-testid="menu-record-wrap"]`),n=e.querySelector(`[data-testid="menu-custom-wrap"]`),r=e.querySelector(`[data-testid="menu-multi-wrap"]`);await T(t?.querySelector(`button[data-value="beta"]`)).toBeInTheDocument(),await T(n?.querySelector(`[data-value="k2"]`)).toHaveTextContent(`Key Two`),await T(r?.querySelector(`[data-list-attr="ok"]`)).toHaveAttribute(`role`,`listbox`),await T(r?.querySelector(`[data-value="m1"]`)).toHaveAttribute(`role`,`option`),await T(r?.querySelector(`[data-value="m1"]`)).toHaveAttribute(`data-item-attr`,`yes`)});let t=e.querySelector(`[data-testid="menu-custom-wrap"] [data-value="k2"]`);await E.click(t),await T(e.querySelector(`[data-testid="custom-key-val"]`)).toHaveTextContent(`k2`)}},I={name:`Тест: Поиск, подсветка, hideList, disabled, autoClose и updateValue`,render:()=>({components:{D1Menu:g},setup(){let e=n([{label:`Example One`,value:`one`},{label:`Examination Two`,value:`two`},{label:`Other Three`,value:`three`}]),t=n(`none`);return{items:e,updatedValue:t,onUpdateValue:e=>{t.value=String(e??``)},onItemClick:(e,n)=>{t.value=`click:`+String(n.value??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="states-output">{{ updatedValue }}</div>
          <div class="wiki-storybook-flex">
            <D1Menu
              :list="items"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              show-search
              filter-mode
              highlight="exam"
              :highlight-length-start="4"
              :lite-threshold="2"
              :auto-close="false"
              disable-focus-return
              is-selected-by-value
              selected="one"
              @click="onItemClick"
              @update-value="onUpdateValue"
            />
            <D1Menu
              :list="items"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              hide-list
            />
            <D1Menu
              :list="items"
              disabled
            >
              <template #control="{ binds }">
                <button class="wiki-storybook-button" type="button" data-testid="disabled-menu-btn" v-bind="binds">
                  Disabled
                </button>
              </template>
            </D1Menu>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await D(async()=>{let t=e.querySelectorAll(`.d1-menu`);await T(t.length).toBeGreaterThanOrEqual(2),await T(e.querySelector(`.d1-menu--hideList`)).toBeInTheDocument(),await T(e.querySelector(`.d1-menu--hideList .d1-menu__list`)).toBeNull()});let t=e.querySelector(`[data-testid="disabled-menu-btn"]`);await E.click(t),await T(t).toHaveAttribute(`aria-expanded`,`false`);let n=e.querySelector(`[data-value="two"]`);await E.click(n),await T(e.querySelector(`[data-testid="states-output"]`)).toHaveTextContent(`click:two`)}},L={name:`Тест: Ленивый рендеринг с отступом и кэшированием высоты`,render:()=>({components:{D1Menu:g},setup(){return{lazyMenuItems:n([{label:`Lazy Option One`,value:`lazy-one`},{label:`Lazy Option Two`,value:`lazy-two`}])}},template:`
        
        <div data-testid="menu-lazy-wrap">
          <D1Menu
            :list="lazyMenuItems"
            :window-attrs="{ embedded: true, open: true, flash: true }"
            embedded
            lazy
            lazy-margin="128px 0px"
            :lazy-cache-height="false"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{await D(async()=>{let t=e.querySelector(`[data-testid="menu-lazy-wrap"]`)?.querySelectorAll(`[data-item="true"]`)??[];await T(t.length).toBe(2),await T(t[0]?.className).toContain(`--lazy`),await T(t[0]).toHaveTextContent(`Lazy Option One`),await T(t[1]).toHaveTextContent(`Lazy Option Two`)})}},R=[`Menu`,`MenuNavigation`,`MenuAjax`,`MenuVModel`,`MenuBarsAndSlots`,`MenuExposeApi`,`MenuTestSelectionAndKeys`,`MenuTestSearchHighlightAndStates`,`MenuTestLazy`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Menu },
    setup: () => ({ args }),
    template: \`
      <D1Menu v-bind="args">
      <template #control="{ binds }">
        <button class="wiki-storybook-button" type="button" data-testid="menu-main-trigger" v-bind="binds">
          Open Menu
        </button>
      </template>
    </D1Menu>
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="menu-main-trigger"]')
    await expect(triggerButton).toBeInTheDocument()
    await expect(triggerButton).toHaveAttribute('aria-haspopup', 'listbox')
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Навигация с previous/next',
  render: () => ({
    components: { D1Menu },
    setup() {
      const selectedValue = ref<string>('color2')
      const colors = ref([
        { label: '[1]Red', value: 'color1', icon: 'palette' },
        { label: '[2]Green', value: 'color2', icon: 'palette' },
        { label: '[3]Blue', value: 'color3', icon: 'palette' },
        { label: '[4]Yellow', value: 'color4', icon: 'palette' },
        { label: '[5]Purple', value: 'color5', icon: 'palette' },
        { label: '[6]Orange', value: 'color6', icon: 'palette' }
      ])
      const stepSize = ref<number>(1)

      return {
        selectedValue,
        colors,
        stepSize
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Step size:</div>
            <div class="wiki-storybook-flex">
              <button class="wiki-storybook-button" type="button" data-testid="step-1" @click="stepSize = 1">1 item</button>
              <button class="wiki-storybook-button" type="button" data-testid="step-2" @click="stepSize = 2">2 items</button>
              <button class="wiki-storybook-button" type="button" data-testid="step-3" @click="stepSize = 3">3 items</button>
            </div>
          </div>

          <D1Menu
            v-model:selected="selectedValue"
            :list="colors"
            :step="stepSize"
            is-selected-by-value
          >
            <template #control="{ previous, next, selectedNames }">
              <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
                <div class="wiki-storybook-flex">
                  <button
                    class="wiki-storybook-button"
                    type="button"
                    data-testid="nav-previous"
                    @click="previous"
                  >
                    Previous
                  </button>
                  <div class="wiki-storybook-card" data-testid="nav-current">
                    {{ selectedNames.value[0] || 'None' }}
                  </div>
                  <button
                    class="wiki-storybook-button"
                    type="button"
                    data-testid="nav-next"
                    @click="next"
                  >
                    Next
                  </button>
                </div>
              </div>
            </template>
          </D1Menu>

          <div class="wiki-storybook-card" data-testid="nav-summary">
            Selected: {{ selectedValue }} | Step: {{ stepSize }}
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const previousButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="nav-previous"]')
    const nextButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="nav-next"]')
    const stepTwoButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="step-2"]')
    const currentCard = canvasElement.querySelector<HTMLElement>('[data-testid="nav-current"]')
    const summaryCard = canvasElement.querySelector<HTMLElement>('[data-testid="nav-summary"]')

    await step('Verify initial selection and step=1 navigation', async () => {
      await expect(currentCard).toHaveTextContent('[2]Green')
      await userEvent.click(nextButton!)
      await expect(summaryCard).toHaveTextContent('Selected: color3 | Step: 1')
    })

    await step('Switch to step=2 and navigate next/previous', async () => {
      await userEvent.click(stepTwoButton!)
      await userEvent.click(nextButton!)
      await expect(summaryCard).toHaveTextContent('Selected: color5 | Step: 2')

      await userEvent.click(previousButton!)
      await expect(summaryCard).toHaveTextContent('Selected: color3 | Step: 2')
    })
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'AJAX Загрузка',
  render: () => ({
    components: { D1Menu },
    setup() {
      const fetchCount = ref<number>(0)
      const loadMenuData = () => {
        fetchCount.value += 1
        return new Promise<Array<{ label: string, value: string, icon: string }>>(resolve => setTimeout(() => resolve([
          { label: 'Dashboard', value: 'dashboard', icon: 'dashboard' },
          { label: 'Users', value: 'users', icon: 'people' },
          { label: 'Settings', value: 'settings', icon: 'settings' },
          { label: 'Reports', value: 'reports', icon: 'assessment' }
        ]), 100))
      }

      return { fetchCount, loadMenuData }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="ajax-count">Fetches: {{ fetchCount }}</div>
          <D1Menu
            :ajax="loadMenuData"
            :window-attrs="{ embedded: true, flash: true }"
            cache
            selected="settings"
          >
            <template #control="{ binds, loading }">
              <button class="wiki-storybook-button" type="button" data-testid="ajax-trigger" v-bind="binds">
                Open AJAX Menu (loading: {{ loading.value }})
              </button>
            </template>
          </D1Menu>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="ajax-trigger"]')
    const countCard = canvasElement.querySelector<HTMLElement>('[data-testid="ajax-count"]')

    await expect(countCard).toHaveTextContent('Fetches: 0')
    await userEvent.click(triggerButton!)

    await waitFor(async () => {
      await expect(countCard).toHaveTextContent('Fetches: 1')
      await expect(canvasElement).toHaveTextContent('Dashboard')
      await expect(canvasElement).toHaveTextContent('Reports')
    })

    await new Promise(resolve => setTimeout(resolve, 60))
    await userEvent.click(triggerButton!)
    await new Promise(resolve => setTimeout(resolve, 60))
    await userEvent.click(triggerButton!)
    await waitFor(async () => {
      await expect(countCard).toHaveTextContent('Fetches: 1')
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Menu },
    setup() {
      const selectedValue = ref<string>('settings')
      const menuItems = ref([
        { label: 'Dashboard', value: 'dashboard', icon: 'dashboard' },
        { label: 'Users', value: 'users', icon: 'people' },
        { label: 'Settings', value: 'settings', icon: 'settings' },
        { label: 'Reports', value: 'reports', icon: 'assessment' },
        { label: 'Help', value: 'help', icon: 'help' }
      ])

      return {
        selectedValue,
        menuItems
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" data-testid="vmodel-dashboard" @click="selectedValue = 'dashboard'">Select Dashboard</button>
            <button class="wiki-storybook-button" type="button" data-testid="vmodel-reports" @click="selectedValue = 'reports'">Select Reports</button>
            <button class="wiki-storybook-button" type="button" data-testid="vmodel-clear" @click="selectedValue = ''">Clear</button>
          </div>
          <div class="wiki-storybook-flex">
            <D1Menu
              v-model:selected="selectedValue"
              :list="menuItems"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              is-selected-by-value
            >
              <template #control="{ binds }">
                <button class="wiki-storybook-button" type="button" v-bind="binds">
                  Open Menu
                </button>
              </template>
            </D1Menu>
          </div>
          <div class="wiki-storybook-card" data-testid="vmodel-output">Selected value: {{ selectedValue }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const outputCard = canvasElement.querySelector<HTMLElement>('[data-testid="vmodel-output"]')
    const reportsButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="vmodel-reports"]')
    const clearButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="vmodel-clear"]')

    await expect(outputCard).toHaveTextContent('Selected value: settings')
    await userEvent.click(reportsButton!)
    await expect(outputCard).toHaveTextContent('Selected value: reports')

    await waitFor(async () => {
      const usersItem = canvasElement.querySelector<HTMLElement>('[data-value="users"]')
      await expect(usersItem).toBeInTheDocument()
      await userEvent.click(usersItem!)
    })
    await expect(outputCard).toHaveTextContent('Selected value: users')

    await userEvent.click(clearButton!)
    await expect(outputCard).toHaveTextContent('Selected value:')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Панель заголовка Bars и слоты',
  render: () => ({
    components: { D1Menu },
    setup() {
      const lastEvent = ref<string>('none')
      const items = ref([
        { label: 'Option One', value: 'one' },
        { label: 'Option Two', value: 'two' }
      ])
      const onSlotClick = (value?: string) => {
        lastEvent.value = 'clickSlot:' + String(value ?? '')
      }
      const onBarsBack = () => {
        lastEvent.value = 'barsBack'
      }

      return {
        lastEvent,
        items,
        onSlotClick,
        onBarsBack
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="slots-event-log">Last event: {{ lastEvent }}</div>
          <D1Menu
            :list="items"
            :bars-hide="false"
            :bars-back-hide="false"
            bars-adaptive="showAlways"
            bars-label="Actions Header"
            bars-description="Manage available menu options"
            :bars-list="[{ icon: 'refresh', label: 'Reload' }]"
            :window-attrs="{ embedded: true, open: true, flash: true }"
            embedded
            @click-slot="onSlotClick"
            @bars-back="onBarsBack"
          >
            <template #title>
              <div data-testid="menu-slot-title">Custom Title</div>
            </template>
            <template #contextTop>
              <div data-testid="menu-slot-top">Context Top</div>
            </template>
            <template #contextBottom>
              <div data-testid="menu-slot-bottom">
                <button class="wiki-storybook-button" type="button" data-testid="slot-action-btn" data-value="slot-item">
                  Slot Action
                </button>
              </div>
            </template>
            <template #footer>
              <div data-testid="menu-slot-footer">Custom Footer</div>
            </template>
          </D1Menu>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      await expect(canvasElement.querySelector('[data-testid="menu-slot-title"]')).toHaveTextContent('Custom Title')
      await expect(canvasElement.querySelector('[data-testid="menu-slot-top"]')).toHaveTextContent('Context Top')
      await expect(canvasElement.querySelector('[data-testid="menu-slot-bottom"]')).toBeInTheDocument()
      await expect(canvasElement.querySelector('[data-testid="menu-slot-footer"]')).toHaveTextContent('Custom Footer')
      await expect(canvasElement.querySelector('.d1-menu__bars')).toBeInTheDocument()
    })

    const slotButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="slot-action-btn"]')
    const eventLog = canvasElement.querySelector<HTMLElement>('[data-testid="slots-event-log"]')
    await userEvent.click(slotButton!)
    await expect(eventLog).toHaveTextContent('Last event: clickSlot:slot-item')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Программный API (expose)',
  render: () => ({
    components: { D1Menu },
    setup() {
      const menuReference = ref<MenuExposeType | null>(null)
      const selectedValue = ref<string>('first')
      const exposeStatus = ref<string>('idle')
      const items = ref([
        { label: 'First', value: 'first' },
        { label: 'Second', value: 'second' },
        { label: 'Third', value: 'third' }
      ])
      const readState = () => {
        if (menuReference.value) {
          exposeStatus.value = String(menuReference.value.getOpen())
            + '|'
            + String(menuReference.value.isSelected())
            + '|'
            + menuReference.value.getSelectedValues().join(',')
            + '|'
            + String(menuReference.value.loading())
        }
      }

      return {
        menuReference,
        selectedValue,
        exposeStatus,
        items,
        readState
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" data-testid="expose-open" @click="menuReference?.toOpen()">toOpen</button>
            <button class="wiki-storybook-button" type="button" data-testid="expose-next" @click="menuReference?.next()">next</button>
            <button class="wiki-storybook-button" type="button" data-testid="expose-prev" @click="menuReference?.previous()">previous</button>
            <button class="wiki-storybook-button" type="button" data-testid="expose-close" @click="menuReference?.toClose()">toClose</button>
            <button class="wiki-storybook-button" type="button" data-testid="expose-read" @click="readState">Read Expose</button>
          </div>
          <div class="wiki-storybook-card" data-testid="expose-status">{{ exposeStatus }}</div>
          <D1Menu
            ref="menuReference"
            v-model:selected="selectedValue"
            :list="items"
            :window-attrs="{ embedded: true, flash: true }"
            is-selected-by-value
          >
            <template #control="{ binds }">
              <button class="wiki-storybook-button" type="button" v-bind="binds">Expose Trigger</button>
            </template>
          </D1Menu>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const openButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="expose-open"]')
    const nextButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="expose-next"]')
    const prevButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="expose-prev"]')
    const closeButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="expose-close"]')
    const readButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="expose-read"]')
    const statusCard = canvasElement.querySelector<HTMLElement>('[data-testid="expose-status"]')

    await userEvent.click(openButton!)
    await waitFor(async () => {
      await userEvent.click(readButton!)
      await expect(statusCard).toHaveTextContent('true|true|first|false')
    })

    await userEvent.click(nextButton!)
    await userEvent.click(readButton!)
    await expect(statusCard).toHaveTextContent('true|true|second|false')

    await userEvent.click(prevButton!)
    await userEvent.click(readButton!)
    await expect(statusCard).toHaveTextContent('true|true|first|false')

    await new Promise(resolve => setTimeout(resolve, 60))
    await userEvent.click(closeButton!)
    await waitFor(async () => {
      await userEvent.click(readButton!)
      await expect(statusCard).toHaveTextContent('false|true|first|false')
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Стили выбора, Record-список, пользовательские ключи, max и роли',
  render: () => ({
    components: { D1Menu },
    setup() {
      const recordList = ref({
        alpha: { label: 'Alpha Record', value: 'alpha' },
        beta: { label: 'Beta Record', value: 'beta' }
      })
      const customKeyItems = ref([
        { title: 'Key One', code: 'k1' },
        { title: 'Key Two', code: 'k2' }
      ])
      const selectedCustom = ref<string>('k1')
      const selectedMulti = ref<string[]>(['m1', 'm2'])
      const multiItems = ref([
        { label: 'M1', value: 'm1' },
        { label: 'M2', value: 'm2' },
        { label: 'M3', value: 'm3' }
      ])

      return {
        recordList,
        customKeyItems,
        selectedCustom,
        selectedMulti,
        multiItems
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex">
          <div data-testid="menu-record-wrap">
            <D1Menu
              :list="recordList"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              selected="beta"
              tag="button"
              selection-style="radio"
            />
          </div>
          <div data-testid="menu-custom-wrap">
            <D1Menu
              v-model:selected="selectedCustom"
              :list="customKeyItems"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              key-label="title"
              key-value="code"
              is-selected-by-value
              selection-style="checkmark"
            />
            <div data-testid="custom-key-val">{{ selectedCustom }}</div>
          </div>
          <div data-testid="menu-multi-wrap">
            <D1Menu
              :list="multiItems"
              :selected="selectedMulti"
              :max="2"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              selection-style="checkbox"
              role-list="listbox"
              role-item="option"
              :list-attrs="{ 'data-list-attr': 'ok' }"
              :item-attrs="{ 'data-item-attr': 'yes' }"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const recordWrap = canvasElement.querySelector('[data-testid="menu-record-wrap"]')
      const customWrap = canvasElement.querySelector('[data-testid="menu-custom-wrap"]')
      const multiWrap = canvasElement.querySelector('[data-testid="menu-multi-wrap"]')

      await expect(recordWrap?.querySelector('button[data-value="beta"]')).toBeInTheDocument()
      await expect(customWrap?.querySelector('[data-value="k2"]')).toHaveTextContent('Key Two')
      await expect(multiWrap?.querySelector('[data-list-attr="ok"]')).toHaveAttribute('role', 'listbox')
      await expect(multiWrap?.querySelector('[data-value="m1"]')).toHaveAttribute('role', 'option')
      await expect(multiWrap?.querySelector('[data-value="m1"]')).toHaveAttribute('data-item-attr', 'yes')
    })

    const customKeyTwo = canvasElement.querySelector<HTMLElement>('[data-testid="menu-custom-wrap"] [data-value="k2"]')
    await userEvent.click(customKeyTwo!)
    await expect(canvasElement.querySelector('[data-testid="custom-key-val"]')).toHaveTextContent('k2')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Поиск, подсветка, hideList, disabled, autoClose и updateValue',
  render: () => ({
    components: { D1Menu },
    setup() {
      const items = ref([
        { label: 'Example One', value: 'one' },
        { label: 'Examination Two', value: 'two' },
        { label: 'Other Three', value: 'three' }
      ])
      const updatedValue = ref<string>('none')
      const onUpdateValue = (value?: NumberOrStringOrBoolean) => {
        updatedValue.value = String(value ?? '')
      }
      const onItemClick = (_event: MouseEvent, payload: EventClickValue) => {
        updatedValue.value = 'click:' + String(payload.value ?? '')
      }

      return {
        items,
        updatedValue,
        onUpdateValue,
        onItemClick
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="states-output">{{ updatedValue }}</div>
          <div class="wiki-storybook-flex">
            <D1Menu
              :list="items"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              show-search
              filter-mode
              highlight="exam"
              :highlight-length-start="4"
              :lite-threshold="2"
              :auto-close="false"
              disable-focus-return
              is-selected-by-value
              selected="one"
              @click="onItemClick"
              @update-value="onUpdateValue"
            />
            <D1Menu
              :list="items"
              :window-attrs="{ embedded: true, open: true, flash: true }"
              embedded
              hide-list
            />
            <D1Menu
              :list="items"
              disabled
            >
              <template #control="{ binds }">
                <button class="wiki-storybook-button" type="button" data-testid="disabled-menu-btn" v-bind="binds">
                  Disabled
                </button>
              </template>
            </D1Menu>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const menus = canvasElement.querySelectorAll<HTMLElement>('.d1-menu')
      await expect(menus.length).toBeGreaterThanOrEqual(2)
      await expect(canvasElement.querySelector('.d1-menu--hideList')).toBeInTheDocument()
      await expect(canvasElement.querySelector('.d1-menu--hideList .d1-menu__list')).toBeNull()
    })

    const disabledButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="disabled-menu-btn"]')
    await userEvent.click(disabledButton!)
    await expect(disabledButton).toHaveAttribute('aria-expanded', 'false')

    const secondItem = canvasElement.querySelector<HTMLElement>('[data-value="two"]')
    await userEvent.click(secondItem!)
    await expect(canvasElement.querySelector('[data-testid="states-output"]')).toHaveTextContent('click:two')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Ленивый рендеринг с отступом и кэшированием высоты',
  render: () => ({
    components: { D1Menu },
    setup() {
      const lazyMenuItems = ref([
        { label: 'Lazy Option One', value: 'lazy-one' },
        { label: 'Lazy Option Two', value: 'lazy-two' }
      ])

      return { lazyMenuItems }
    },
    template: \`
        
        <div data-testid="menu-lazy-wrap">
          <D1Menu
            :list="lazyMenuItems"
            :window-attrs="{ embedded: true, open: true, flash: true }"
            embedded
            lazy
            lazy-margin="128px 0px"
            :lazy-cache-height="false"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const lazyWrap = canvasElement.querySelector('[data-testid="menu-lazy-wrap"]')
      const lazyItems = lazyWrap?.querySelectorAll('[data-item="true"]') ?? []

      await expect(lazyItems.length).toBe(2)
      await expect(lazyItems[0]?.className).toContain('--lazy')
      await expect(lazyItems[0]).toHaveTextContent('Lazy Option One')
      await expect(lazyItems[1]).toHaveTextContent('Lazy Option Two')
    })
  }
}`,...L.parameters?.docs?.source}}}})))()}export{P as a,z as c,N as i,S as l,k as n,A as o,j as r,M as s,w as t,C as u};