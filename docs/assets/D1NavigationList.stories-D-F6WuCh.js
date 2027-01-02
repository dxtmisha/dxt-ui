import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as h,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as c}from"./wiki-_4Is9OVk.js";import{i,n as m,r,t as g}from"./D1NavigationList-Dx_cPiTP.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`ariaMultiselectable`,type:`boolean`},{name:`axis`,type:`string`,option:[`x`,`y`]},{name:`control`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`filterMode`,type:`boolean`},{name:`focus`,type:`NumberOrStringOrBoolean`},{name:`highlight`,type:`string`},{name:`highlightLengthStart`,type:`number`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`iconArrowRight`,type:`IconValue<IconProps>`},{name:`iconSearch`,type:`IconValue<IconProps>`},{name:`inputSearchAttrs`,type:`ConstrBind<InputProps>`},{name:`itemAttrs`,type:`ConstrBind<NavigationItemProps>`},{name:`itemGroupAttrs`,type:`ConstrBind<NavigationItemProps>`},{name:`itemManagementAttrs`,type:`ConstrBind<NavigationItemProps>`},{name:`itemMenuAttrs`,type:`ConstrBind<NavigationItemProps>`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`lazy`,type:`boolean`},{name:`lazyCacheHeight`,type:`boolean`},{name:`lazyMargin`,type:`string`},{name:`list`,type:`ListRecord<NavigationItemProps>`},{name:`lite`,type:`boolean`},{name:`liteThreshold`,type:`number`},{name:`max`,type:`string | number`},{name:`role`,type:`string`},{name:`roleItem`,type:`string`},{name:`selected`,type:`ListSelectedList`},{name:`selectionStyle`,type:`string`,option:[`checkbox`,`none`,`radio`,`checkmark`]},{name:`showSearch`,type:`boolean`},{name:`tabindex`,type:`string | number`},{name:`tag`,type:`string`,option:[`div`,`button`,`a`,`span`]},{name:`textNotFound`,type:`TextValue`},{name:`textSearch`,type:`TextValue`}],v=[],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`close`,description:`Event for closing the list / Событие закрытия списка`}],b={component:`NavigationList`,props:_,slots:v,events:y,defaults:r,wikiDesign:u}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=t({NavigationList:()=>k,NavigationListEvents:()=>N,NavigationListExposeApi:()=>P,NavigationListHierarchyAndSlots:()=>M,NavigationListHighlight:()=>A,NavigationListLiteMode:()=>j,NavigationListTestLazy:()=>R,NavigationListTestRecordAndControl:()=>I,NavigationListTestSearchAndKeys:()=>L,NavigationListTestStatesAndSelection:()=>F,__namedExportsOrder:()=>z,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{a(),m(),C(),h(),p(),{expect:T,userEvent:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/NavigationList`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1NavigationList:g},setup:()=>({args:e}),template:`
      <D1NavigationList v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-navigationList`);await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`role`,`listbox`)}},A={name:`Выделение`,render:()=>({components:{D1NavigationList:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1NavigationList
              data-testid="nav-list-highlight"
              :list="[
                {label: 'User Management', value: 'users', icon: 'people'},
                {label: 'Role Permissions', value: 'roles', icon: 'security'},
                {label: 'System Logs', value: 'logs', icon: 'receipt_long'}
              ]"
              highlight="manag"
              :highlightLengthStart="4"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-highlight"]`);await T(t).toBeInTheDocument(),await T(t?.textContent).toContain(`User Management`),await T(t?.textContent).toContain(`System Logs`)}},j={name:`Облегчённый режим`,render:()=>({components:{D1NavigationList:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Without lite</div>
            <D1NavigationList
              data-testid="nav-list-full"
              :liteThreshold="3"
              :list="[
                {label: 'Dashboard', value: 'dashboard', icon: 'dashboard'},
                {label: 'Analytics', value: 'analytics', icon: 'analytics'},
                {label: 'Projects', value: 'projects', icon: 'folder'},
                {label: 'Team', value: 'team', icon: 'group'},
                {label: 'Settings', value: 'settings', icon: 'settings'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">With lite</div>
            <D1NavigationList
              data-testid="nav-list-lite"
              :lite="true"
              :liteThreshold="3"
              :list="[
                {label: 'Dashboard', value: 'dashboard', icon: 'dashboard'},
                {label: 'Analytics', value: 'analytics', icon: 'analytics'},
                {label: 'Projects', value: 'projects', icon: 'folder'},
                {label: 'Team', value: 'team', icon: 'group'},
                {label: 'Settings', value: 'settings', icon: 'settings'}
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-full"]`),n=e.querySelector(`[data-testid="nav-list-lite"]`);await T(t).toBeInTheDocument(),await T(n).toBeInTheDocument(),await T(t?.querySelectorAll(`[data-item="true"]`).length).toBe(5),await T(n?.querySelectorAll(`[data-item="true"]`).length).toBe(5)}},M={name:`Иерархия и пользовательский HTML-слот`,render:()=>({components:{D1NavigationList:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen">
            <D1NavigationList
              data-testid="nav-list-hierarchy"
              :list="[
                {type: 'subtitle', value: 'sub1', label: 'Workspace'},
                {label: 'Home', value: 'home', icon: 'home'},
                {type: 'line', value: 'ln1'},
                {
                  type: 'group',
                  index: 'grp1',
                  label: 'Team',
                  value: [
                    {label: 'Members', value: 'members'},
                    {label: 'Roles', value: 'roles'}
                  ]
                },
                {
                  type: 'menu',
                  index: 'mnu1',
                  label: 'More Menu',
                  value: [
                    {label: 'Webhooks', value: 'webhooks'}
                  ]
                },
                {type: 'space', value: 'sp1'},
                {type: 'html', value: 'customHtmlSlot', label: 'Fallback'},
                {type: 'html', value: 'rawHtml', label: '<strong>Raw HTML</strong>'}
              ]"
            >
              <template #customHtmlSlot>
                <span data-testid="nav-custom-html-slot">Custom Navigation Slot</span>
              </template>
            </D1NavigationList>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-hierarchy"]`);await T(t).toBeInTheDocument(),await T(t?.querySelector(`.d1-navigationList__subtitle`)?.textContent).toContain(`Workspace`),await T(t?.querySelector(`.d1-navigationList__line`)).toBeInTheDocument(),await T(t?.querySelector(`.d1-navigationList__space`)).toBeInTheDocument(),await T(t?.querySelector(`[data-testid="nav-custom-html-slot"]`)).toHaveTextContent(`Custom Navigation Slot`),await T(t?.querySelector(`.d1-navigationList__html strong`)).toHaveTextContent(`Raw HTML`)}},N={name:`События клика и закрытия`,render:()=>({components:{D1NavigationList:g},setup(){let e=n(`none`);return{lastEvent:e,onClickLite:t=>{e.value=`clickLite:`+String(t?.value??``)},onClose:()=>{e.value=`close`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="nav-list-event-output">
            Event: {{ lastEvent }}
          </div>
          <D1NavigationList
            data-testid="nav-list-events"
            :list="[
              {label: 'Dashboard', value: 'dashboard'},
              {label: 'Settings', value: 'settings'}
            ]"
            @click-lite="onClickLite"
            @close="onClose"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-event-output"]`),n=e.querySelector(`[data-testid="nav-list-events"] [data-value="dashboard"]`);await T(t).toHaveTextContent(`Event: none`),await E.click(n),await T(t).toHaveTextContent(`Event: clickLite:dashboard`)}},P={name:`Программный API (expose)`,render:()=>({components:{D1NavigationList:g},setup(){let e=n(null),t=n(`pending`);return{listRef:e,exposeResult:t,readExpose:()=>{e.value&&(t.value=String(e.value.isSelected())+`:`+e.value.getSelectedValues().join(`,`))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="nav-read-expose-button" @click="readExpose">
              Read Expose
            </button>
            <div class="wiki-storybook-card" data-testid="nav-expose-output">
              {{ exposeResult }}
            </div>
          </div>
          <D1NavigationList
            ref="listRef"
            selected="dashboard"
            :list="[
              {label: 'Dashboard', value: 'dashboard'},
              {label: 'Settings', value: 'settings'}
            ]"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-read-expose-button"]`),n=e.querySelector(`[data-testid="nav-expose-output"]`);await T(n).toHaveTextContent(`pending`),await E.click(t),await T(n).toHaveTextContent(`true:dashboard`)}},F={name:`Тест: Состояния, оси, разделители и параметры выбора`,render:()=>({components:{D1NavigationList:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">axis=x + divider + tag=button</div>
            <D1NavigationList
              data-testid="nav-list-axis-x"
              axis="x"
              divider
              tag="button"
              selection-style="checkbox"
              :aria-multiselectable="true"
              :selected="['a', 'b']"
              :max="2"
              focus="b"
              :list="[
                {label: 'A', value: 'a'},
                {label: 'B', value: 'b'},
                {label: 'C', value: 'c'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">selectionStyle=radio + disabled</div>
            <D1NavigationList
              data-testid="nav-list-radio"
              disabled
              selection-style="radio"
              selected="x"
              :list="[
                {label: 'X', value: 'x'},
                {label: 'Y', value: 'y'}
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-axis-x"]`),n=e.querySelector(`[data-testid="nav-list-radio"]`);await T(t).toHaveClass(`d1-navigationList--axis--x`),await T(t).toHaveClass(`d1-navigationList--divider`),await T(t).toHaveAttribute(`aria-multiselectable`,`true`),await T(t?.querySelectorAll(`[aria-selected="true"]`).length).toBe(2),await T(n).toHaveAttribute(`aria-disabled`,`true`),await T(n?.querySelector(`[data-value="y"]`)).toHaveAttribute(`aria-disabled`,`true`)}},I={name:`Тест: Record-список, защита от клика и клавиатурное управление`,render:()=>({components:{D1NavigationList:g},setup(){let e=n(0),t=n(`none`);return{blockedCount:e,keyboardLog:t,onBlockedClick:()=>{e.value+=1},onControlClick:e=>{t.value=`click:`+String(e?.value??``)},onControlClose:()=>{t.value=`close`}}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Record dataset + disabled guard</div>
            <div class="wiki-storybook-card" data-testid="nav-list-disabled-count">{{ blockedCount }}</div>
            <D1NavigationList
              data-testid="nav-list-record-disabled"
              disabled
              :list="{
                feed: { label: 'Feed', value: 'feed' },
                docs: { label: 'Docs', value: 'docs' }
              }"
              selected="feed"
              @click-lite="onBlockedClick"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">control=true keyboard flow</div>
            <div class="wiki-storybook-card" data-testid="nav-list-control-log">{{ keyboardLog }}</div>
            <D1NavigationList
              data-testid="nav-list-control"
              control
              :list="[
                { label: 'Alpha', value: 'alpha' },
                { label: 'Beta', value: 'beta' }
              ]"
              @click-lite="onControlClick"
              @close="onControlClose"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-disabled-count"]`),n=e.querySelector(`[data-testid="nav-list-record-disabled"]`),h=n?.querySelector(`[data-value="docs"]`);await T(n).toHaveAttribute(`aria-disabled`,`true`),await E.click(h),await T(t).toHaveTextContent(`0`);let p=e.querySelector(`[data-testid="nav-list-control-log"]`);await E.keyboard(`{ArrowDown}{Enter}`),await T(p).toHaveTextContent(`click:alpha`),await E.keyboard(`{Escape}`),await T(p).toHaveTextContent(`close`)}},L={name:`Тест: Поиск, filterMode, кастомные ключи и роли`,render:()=>({components:{D1NavigationList:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">showSearch + filterMode</div>
            <D1NavigationList
              data-testid="nav-list-search-filter"
              show-search
              filter-mode
              icon-search="search"
              icon-arrow-down="keyboard_arrow_down"
              icon-arrow-right="keyboard_arrow_right"
              text-not-found="Empty navigation search"
              :input-search-attrs="{ inputAttrs: { 'data-testid': 'nav-list-search-input' } }"
              :list="[
                {label: 'Overview', value: 'overview'},
                {label: 'Settings', value: 'settings'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">custom keys + roles + itemAttrs</div>
            <D1NavigationList
              data-testid="nav-list-record-keys"
              role="menu"
              role-item="menuitem"
              :tabindex="-1"
              key-label="title"
              key-value="code"
              :item-attrs="{ 'data-custom': 'yes' }"
              :item-group-attrs="{ 'data-group-custom': '1' }"
              :item-menu-attrs="{ 'data-menu-custom': '1' }"
              :item-management-attrs="{ 'data-mgmt-custom': '1' }"
              :list="[
                {title: 'First Route', code: 'r1'},
                {title: 'Second Route', code: 'r2'}
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-search-filter"]`),n=e.querySelector(`[data-testid="nav-list-search-input"]`),h=e.querySelector(`[data-testid="nav-list-record-keys"]`);await T(h).toHaveAttribute(`role`,`menu`),await T(h).toHaveAttribute(`tabindex`,`-1`),await T(h?.querySelector(`[data-value="r1"]`)).toHaveAttribute(`role`,`menuitem`),await E.type(n,`zzz`),await D(()=>{T(t).toHaveClass(`d1-navigationList--searchActive`),T(t?.querySelector(`.d1-navigationList__none`)).toHaveTextContent(`Empty navigation search`)})}},R={name:`Тест: Ленивый рендеринг с отступом и кэшированием высоты`,render:()=>({components:{D1NavigationList:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">lazy + lazyMargin + lazyCacheHeight</div>
            <D1NavigationList
              data-testid="nav-list-lazy"
              lazy
              lazy-margin="128px 0px"
              :lazy-cache-height="false"
              :list="[
                {label: 'Lazy Home', value: 'home'},
                {label: 'Lazy Profile', value: 'profile'}
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await D(async()=>{let t=e.querySelector(`[data-testid="nav-list-lazy"]`);await T(t).toBeInTheDocument();let n=t?.querySelectorAll(`[data-item="true"]`);await T(n?.length).toBe(2),await T(n?.[0]).toHaveTextContent(`Lazy Home`)})}},z=[`NavigationList`,`NavigationListHighlight`,`NavigationListLiteMode`,`NavigationListHierarchyAndSlots`,`NavigationListEvents`,`NavigationListExposeApi`,`NavigationListTestStatesAndSelection`,`NavigationListTestRecordAndControl`,`NavigationListTestSearchAndKeys`,`NavigationListTestLazy`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1NavigationList },
    setup: () => ({ args }),
    template: \`
      <D1NavigationList v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const navigationList = canvasElement.querySelector('.d1-navigationList')
    await expect(navigationList).toBeInTheDocument()
    await expect(navigationList).toHaveAttribute('role', 'listbox')
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Выделение',
  render: () => ({
    components: { D1NavigationList },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1NavigationList
              data-testid="nav-list-highlight"
              :list="[
                {label: 'User Management', value: 'users', icon: 'people'},
                {label: 'Role Permissions', value: 'roles', icon: 'security'},
                {label: 'System Logs', value: 'logs', icon: 'receipt_long'}
              ]"
              highlight="manag"
              :highlightLengthStart="4"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const highlightList = canvasElement.querySelector('[data-testid="nav-list-highlight"]')
    await expect(highlightList).toBeInTheDocument()
    await expect(highlightList?.textContent).toContain('User Management')
    await expect(highlightList?.textContent).toContain('System Logs')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Облегчённый режим',
  render: () => ({
    components: { D1NavigationList },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Without lite</div>
            <D1NavigationList
              data-testid="nav-list-full"
              :liteThreshold="3"
              :list="[
                {label: 'Dashboard', value: 'dashboard', icon: 'dashboard'},
                {label: 'Analytics', value: 'analytics', icon: 'analytics'},
                {label: 'Projects', value: 'projects', icon: 'folder'},
                {label: 'Team', value: 'team', icon: 'group'},
                {label: 'Settings', value: 'settings', icon: 'settings'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">With lite</div>
            <D1NavigationList
              data-testid="nav-list-lite"
              :lite="true"
              :liteThreshold="3"
              :list="[
                {label: 'Dashboard', value: 'dashboard', icon: 'dashboard'},
                {label: 'Analytics', value: 'analytics', icon: 'analytics'},
                {label: 'Projects', value: 'projects', icon: 'folder'},
                {label: 'Team', value: 'team', icon: 'group'},
                {label: 'Settings', value: 'settings', icon: 'settings'}
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const fullList = canvasElement.querySelector('[data-testid="nav-list-full"]')
    const liteList = canvasElement.querySelector('[data-testid="nav-list-lite"]')
    await expect(fullList).toBeInTheDocument()
    await expect(liteList).toBeInTheDocument()
    await expect(fullList?.querySelectorAll('[data-item="true"]').length).toBe(5)
    await expect(liteList?.querySelectorAll('[data-item="true"]').length).toBe(5)
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Иерархия и пользовательский HTML-слот',
  render: () => ({
    components: { D1NavigationList },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen">
            <D1NavigationList
              data-testid="nav-list-hierarchy"
              :list="[
                {type: 'subtitle', value: 'sub1', label: 'Workspace'},
                {label: 'Home', value: 'home', icon: 'home'},
                {type: 'line', value: 'ln1'},
                {
                  type: 'group',
                  index: 'grp1',
                  label: 'Team',
                  value: [
                    {label: 'Members', value: 'members'},
                    {label: 'Roles', value: 'roles'}
                  ]
                },
                {
                  type: 'menu',
                  index: 'mnu1',
                  label: 'More Menu',
                  value: [
                    {label: 'Webhooks', value: 'webhooks'}
                  ]
                },
                {type: 'space', value: 'sp1'},
                {type: 'html', value: 'customHtmlSlot', label: 'Fallback'},
                {type: 'html', value: 'rawHtml', label: '<strong>Raw HTML</strong>'}
              ]"
            >
              <template #customHtmlSlot>
                <span data-testid="nav-custom-html-slot">Custom Navigation Slot</span>
              </template>
            </D1NavigationList>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hierarchyList = canvasElement.querySelector('[data-testid="nav-list-hierarchy"]')
    await expect(hierarchyList).toBeInTheDocument()
    await expect(hierarchyList?.querySelector('.d1-navigationList__subtitle')?.textContent).toContain('Workspace')
    await expect(hierarchyList?.querySelector('.d1-navigationList__line')).toBeInTheDocument()
    await expect(hierarchyList?.querySelector('.d1-navigationList__space')).toBeInTheDocument()
    await expect(hierarchyList?.querySelector('[data-testid="nav-custom-html-slot"]')).toHaveTextContent('Custom Navigation Slot')
    await expect(hierarchyList?.querySelector('.d1-navigationList__html strong')).toHaveTextContent('Raw HTML')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'События клика и закрытия',
  render: () => ({
    components: { D1NavigationList },
    setup() {
      const lastEvent = ref('none')
      const onClickLite = (options: EventClickValue) => {
        lastEvent.value = 'clickLite:' + String(options?.value ?? '')
      }
      const onClose = () => {
        lastEvent.value = 'close'
      }
      return { lastEvent, onClickLite, onClose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="nav-list-event-output">
            Event: {{ lastEvent }}
          </div>
          <D1NavigationList
            data-testid="nav-list-events"
            :list="[
              {label: 'Dashboard', value: 'dashboard'},
              {label: 'Settings', value: 'settings'}
            ]"
            @click-lite="onClickLite"
            @close="onClose"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const output = canvasElement.querySelector('[data-testid="nav-list-event-output"]')
    const dashboardItem = canvasElement.querySelector('[data-testid="nav-list-events"] [data-value="dashboard"]')
    await expect(output).toHaveTextContent('Event: none')
    await userEvent.click(dashboardItem!)
    await expect(output).toHaveTextContent('Event: clickLite:dashboard')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Программный API (expose)',
  render: () => ({
    components: { D1NavigationList },
    setup() {
      const listRef = ref<NavigationListExposeType | null>(null)
      const exposeResult = ref('pending')
      const readExpose = () => {
        if (listRef.value) {
          exposeResult.value = String(listRef.value.isSelected()) + ':' + listRef.value.getSelectedValues().join(',')
        }
      }
      return { listRef, exposeResult, readExpose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="nav-read-expose-button" @click="readExpose">
              Read Expose
            </button>
            <div class="wiki-storybook-card" data-testid="nav-expose-output">
              {{ exposeResult }}
            </div>
          </div>
          <D1NavigationList
            ref="listRef"
            selected="dashboard"
            :list="[
              {label: 'Dashboard', value: 'dashboard'},
              {label: 'Settings', value: 'settings'}
            ]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const readButton = canvasElement.querySelector('[data-testid="nav-read-expose-button"]')
    const exposeOutput = canvasElement.querySelector('[data-testid="nav-expose-output"]')
    await expect(exposeOutput).toHaveTextContent('pending')
    await userEvent.click(readButton!)
    await expect(exposeOutput).toHaveTextContent('true:dashboard')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, оси, разделители и параметры выбора',
  render: () => ({
    components: { D1NavigationList },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">axis=x + divider + tag=button</div>
            <D1NavigationList
              data-testid="nav-list-axis-x"
              axis="x"
              divider
              tag="button"
              selection-style="checkbox"
              :aria-multiselectable="true"
              :selected="['a', 'b']"
              :max="2"
              focus="b"
              :list="[
                {label: 'A', value: 'a'},
                {label: 'B', value: 'b'},
                {label: 'C', value: 'c'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">selectionStyle=radio + disabled</div>
            <D1NavigationList
              data-testid="nav-list-radio"
              disabled
              selection-style="radio"
              selected="x"
              :list="[
                {label: 'X', value: 'x'},
                {label: 'Y', value: 'y'}
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const axisList = canvasElement.querySelector('[data-testid="nav-list-axis-x"]')
    const radioList = canvasElement.querySelector('[data-testid="nav-list-radio"]')
    await expect(axisList).toHaveClass('d1-navigationList--axis--x')
    await expect(axisList).toHaveClass('d1-navigationList--divider')
    await expect(axisList).toHaveAttribute('aria-multiselectable', 'true')
    await expect(axisList?.querySelectorAll('[aria-selected="true"]').length).toBe(2)
    await expect(radioList).toHaveAttribute('aria-disabled', 'true')
    await expect(radioList?.querySelector('[data-value="y"]')).toHaveAttribute('aria-disabled', 'true')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Record-список, защита от клика и клавиатурное управление',
  render: () => ({
    components: { D1NavigationList },
    setup() {
      const blockedCount = ref(0)
      const keyboardLog = ref('none')
      const onBlockedClick = () => {
        blockedCount.value += 1
      }
      const onControlClick = (options: EventClickValue) => {
        keyboardLog.value = 'click:' + String(options?.value ?? '')
      }
      const onControlClose = () => {
        keyboardLog.value = 'close'
      }
      return { blockedCount, keyboardLog, onBlockedClick, onControlClick, onControlClose }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Record dataset + disabled guard</div>
            <div class="wiki-storybook-card" data-testid="nav-list-disabled-count">{{ blockedCount }}</div>
            <D1NavigationList
              data-testid="nav-list-record-disabled"
              disabled
              :list="{
                feed: { label: 'Feed', value: 'feed' },
                docs: { label: 'Docs', value: 'docs' }
              }"
              selected="feed"
              @click-lite="onBlockedClick"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">control=true keyboard flow</div>
            <div class="wiki-storybook-card" data-testid="nav-list-control-log">{{ keyboardLog }}</div>
            <D1NavigationList
              data-testid="nav-list-control"
              control
              :list="[
                { label: 'Alpha', value: 'alpha' },
                { label: 'Beta', value: 'beta' }
              ]"
              @click-lite="onControlClick"
              @close="onControlClose"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const blockedCount = canvasElement.querySelector('[data-testid="nav-list-disabled-count"]')
    const disabledRecordList = canvasElement.querySelector('[data-testid="nav-list-record-disabled"]')
    const disabledDocsItem = disabledRecordList?.querySelector('[data-value="docs"]')
    await expect(disabledRecordList).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(disabledDocsItem!)
    await expect(blockedCount).toHaveTextContent('0')

    const controlLog = canvasElement.querySelector('[data-testid="nav-list-control-log"]')
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(controlLog).toHaveTextContent('click:alpha')
    await userEvent.keyboard('{Escape}')
    await expect(controlLog).toHaveTextContent('close')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Поиск, filterMode, кастомные ключи и роли',
  render: () => ({
    components: { D1NavigationList },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">showSearch + filterMode</div>
            <D1NavigationList
              data-testid="nav-list-search-filter"
              show-search
              filter-mode
              icon-search="search"
              icon-arrow-down="keyboard_arrow_down"
              icon-arrow-right="keyboard_arrow_right"
              text-not-found="Empty navigation search"
              :input-search-attrs="{ inputAttrs: { 'data-testid': 'nav-list-search-input' } }"
              :list="[
                {label: 'Overview', value: 'overview'},
                {label: 'Settings', value: 'settings'}
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">custom keys + roles + itemAttrs</div>
            <D1NavigationList
              data-testid="nav-list-record-keys"
              role="menu"
              role-item="menuitem"
              :tabindex="-1"
              key-label="title"
              key-value="code"
              :item-attrs="{ 'data-custom': 'yes' }"
              :item-group-attrs="{ 'data-group-custom': '1' }"
              :item-menu-attrs="{ 'data-menu-custom': '1' }"
              :item-management-attrs="{ 'data-mgmt-custom': '1' }"
              :list="[
                {title: 'First Route', code: 'r1'},
                {title: 'Second Route', code: 'r2'}
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const searchList = canvasElement.querySelector('[data-testid="nav-list-search-filter"]')
    const searchInput = canvasElement.querySelector('[data-testid="nav-list-search-input"]')
    const recordList = canvasElement.querySelector('[data-testid="nav-list-record-keys"]')

    await expect(recordList).toHaveAttribute('role', 'menu')
    await expect(recordList).toHaveAttribute('tabindex', '-1')
    await expect(recordList?.querySelector('[data-value="r1"]')).toHaveAttribute('role', 'menuitem')

    await userEvent.type(searchInput!, 'zzz')
    await waitFor(() => {
      expect(searchList).toHaveClass('d1-navigationList--searchActive')
      expect(searchList?.querySelector('.d1-navigationList__none')).toHaveTextContent('Empty navigation search')
    })
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Ленивый рендеринг с отступом и кэшированием высоты',
  render: () => ({
    components: { D1NavigationList },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">lazy + lazyMargin + lazyCacheHeight</div>
            <D1NavigationList
              data-testid="nav-list-lazy"
              lazy
              lazy-margin="128px 0px"
              :lazy-cache-height="false"
              :list="[
                {label: 'Lazy Home', value: 'home'},
                {label: 'Lazy Profile', value: 'profile'}
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const lazyList = canvasElement.querySelector('[data-testid="nav-list-lazy"]')
      await expect(lazyList).toBeInTheDocument()
      const items = lazyList?.querySelectorAll('[data-item="true"]')
      await expect(items?.length).toBe(2)
      await expect(items?.[0]).toHaveTextContent('Lazy Home')
    })
  }
}`,...R.parameters?.docs?.source}}}})))()}export{M as a,B as c,P as i,S as l,k as n,A as o,N as r,j as s,w as t,C as u};