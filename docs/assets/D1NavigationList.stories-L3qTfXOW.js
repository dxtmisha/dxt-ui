import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Rn as i,Tn as a,bn as o,f as s,gn as c,mn as l,vn as u,vr as ee,yr as te}from"./iframe-DVSrIVEG.js";import{t as ne}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as d,t as re}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{d as ie,f,n as ae,o as oe,s as se,t as p}from"./wiki-DjMatuzr.js";import{n as m,t as h}from"./ListMenu-BOzN9q8Z.js";import{a as g,c as ce,i as _,n as le,o as ue,r as de,s as et,t as v}from"./Input-CEA7brz5.js";import{n as tt,t as nt}from"./NavigationItem-DdrggGgY.js";var y,b,x;function S(){return(S=e((()=>{l(),re(),ce(),y=class extends et{constructor(e,t,n,r,i,a,o){super(e,t,n,r,i,a,o)}get aria(){return{...d.role(this.props.role),...this.props.ariaMultiselectable===void 0?{}:d.multiselectable(this.props.ariaMultiselectable),...d.disabled(!!this.props.disabled)}}get binds(){return{...this.aria,tabindex:this.props.disabled||this.props.control?void 0:this.props.tabindex,onFocus:()=>{this.props.control&&!this.props.disabled&&this.i(`control`).onFocus()},onBlur:()=>{this.props.control&&!this.props.disabled&&this.i(`control`).onBlur()}}}getItem(e){return this.withDisabled(super.getItem(e))}getItemDisabled(e){return!!(this.props.disabled||e.disabled)}getItemGroup(e){return this.withDisabled(super.getItemGroup(e))}getItemMenu(e){return this.withDisabled(super.getItemMenu(e))}withDisabled(e){return this.props.disabled?r(e,{disabled:!0}):e}},b={...g,tag:`a`,axis:`y`},x=class extends ue{constructor(e,t,n,r=y){super(e,t,n,r)}initRender(){return o(`div`,r(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),[...this.renderFilterInput(),...this.renderData()])}}})))()}var C,w;function T(){return(T=e((()=>{S(),C={axis:[`x`,`y`]},w={...b,iconArrowDown:`keyboard_arrow_down`,iconArrowRight:`keyboard_arrow_right`,iconSearch:`search`,inputSearchAttrs:{fieldAttrs:{size:`sm`}},axis:`y`}})))()}var E;function D(){return(D=e((()=>{l(),s(),S(),tt(),_(),m(),le(),T(),E=u({name:`D1NavigationList`,inheritAttrs:!1,__name:`D1NavigationList`,props:a({role:{},ariaMultiselectable:{type:Boolean},textNotFound:{type:[String,Function]},lazy:{type:Boolean},lazyMargin:{},lazyCacheHeight:{type:Boolean},focus:{type:[Number,String,Boolean]},selected:{type:[Number,String,Boolean,Array]},disabled:{type:Boolean},lite:{type:Boolean},list:{},liteThreshold:{},highlight:{},highlightLengthStart:{},showSearch:{type:Boolean},filterMode:{type:Boolean},keyLabel:{},keyValue:{},max:{},tag:{},axis:{},divider:{type:Boolean},selectionStyle:{},itemAttrs:{},itemManagementAttrs:{},itemGroupAttrs:{},itemMenuAttrs:{},inputSearchAttrs:{},iconArrowDown:{},iconArrowRight:{},iconSearch:{},roleItem:{},tabindex:{},control:{type:Boolean}},w),emits:[`click`,`clickLite`,`close`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=c(()=>({main:{"d1-navigationList":!0,[`d1-navigationList--axis--${a.axis}`]:n(C.axis,a.axis),"d1-navigationList--divider":a.divider}})),s=c(()=>({})),l=new x(`d1.navigationList`,a,{emits:i,classes:o,styles:s,components:{listItem:nt,listGroup:de,listMenu:h,input:v}}),u=l.render();return t(l.expose()),u}})})))()}var O;function k(){return(k=e((()=>{D(),O=E})))()}var A,j,M,N;function P(){return(P=e((()=>{p(),T(),A=[{name:`ariaMultiselectable`,type:`boolean`},{name:`axis`,type:`string`,option:[`x`,`y`]},{name:`control`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`filterMode`,type:`boolean`},{name:`focus`,type:`NumberOrStringOrBoolean`},{name:`highlight`,type:`string`},{name:`highlightLengthStart`,type:`number`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`iconArrowRight`,type:`IconValue<IconProps>`},{name:`iconSearch`,type:`IconValue<IconProps>`},{name:`inputSearchAttrs`,type:`ConstrBind<InputProps>`},{name:`itemAttrs`,type:`ConstrBind<NavigationItemProps>`},{name:`itemGroupAttrs`,type:`ConstrBind<NavigationItemProps>`},{name:`itemManagementAttrs`,type:`ConstrBind<NavigationItemProps>`},{name:`itemMenuAttrs`,type:`ConstrBind<NavigationItemProps>`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`lazy`,type:`boolean`},{name:`lazyCacheHeight`,type:`boolean`},{name:`lazyMargin`,type:`string`},{name:`list`,type:`ListRecord<NavigationItemProps>`},{name:`lite`,type:`boolean`},{name:`liteThreshold`,type:`number`},{name:`max`,type:`string | number`},{name:`role`,type:`string`},{name:`roleItem`,type:`string`},{name:`selected`,type:`ListSelectedList`},{name:`selectionStyle`,type:`string`,option:[`checkbox`,`none`,`radio`,`checkmark`]},{name:`showSearch`,type:`boolean`},{name:`tabindex`,type:`string | number`},{name:`tag`,type:`string`,option:[`div`,`button`,`a`,`span`]},{name:`textNotFound`,type:`TextValue`}],j=[],M=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`close`,description:`Event for closing the list / Событие закрытия списка`}],N={component:`NavigationList`,props:A,slots:j,events:M,defaults:w,wikiDesign:ae}})))()}var F;function I(){return(I=e((()=>{f(),oe(),P(),F=new ie(N.component,N.props,N.defaults,N.wikiDesign,se,ne)})))()}var L=t({NavigationList:()=>H,NavigationListEvents:()=>K,NavigationListExposeApi:()=>q,NavigationListHierarchyAndSlots:()=>G,NavigationListHighlight:()=>U,NavigationListLiteMode:()=>W,NavigationListTestLazy:()=>Z,NavigationListTestRecordAndControl:()=>Y,NavigationListTestSearchAndKeys:()=>X,NavigationListTestStatesAndSelection:()=>J,__namedExportsOrder:()=>Q,default:()=>V}),R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ee(),k(),I(),l(),te(),{expect:R,userEvent:z,waitFor:B}=__STORYBOOK_MODULE_TEST__,V={title:`Ui/NavigationList`,component:O,parameters:{design:`d1`,docs:{description:{component:F.getDescription()}}},argTypes:F.getWiki(),args:F.getValues()},H={render:e=>({components:{D1NavigationList:O},setup:()=>({args:e}),template:`
      <D1NavigationList v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-navigationList`);await R(t).toBeInTheDocument(),await R(t).toHaveAttribute(`role`,`listbox`)}},U={name:`Выделение`,render:()=>({components:{D1NavigationList:O},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-highlight"]`);await R(t).toBeInTheDocument(),await R(t?.textContent).toContain(`User Management`),await R(t?.textContent).toContain(`System Logs`)}},W={name:`Облегчённый режим`,render:()=>({components:{D1NavigationList:O},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-full"]`),n=e.querySelector(`[data-testid="nav-list-lite"]`);await R(t).toBeInTheDocument(),await R(n).toBeInTheDocument(),await R(t?.querySelectorAll(`[data-item="true"]`).length).toBe(5),await R(n?.querySelectorAll(`[data-item="true"]`).length).toBe(5)}},G={name:`Иерархия и пользовательский HTML-слот`,render:()=>({components:{D1NavigationList:O},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-hierarchy"]`);await R(t).toBeInTheDocument(),await R(t?.querySelector(`.d1-navigationList__subtitle`)?.textContent).toContain(`Workspace`),await R(t?.querySelector(`.d1-navigationList__line`)).toBeInTheDocument(),await R(t?.querySelector(`.d1-navigationList__space`)).toBeInTheDocument(),await R(t?.querySelector(`[data-testid="nav-custom-html-slot"]`)).toHaveTextContent(`Custom Navigation Slot`),await R(t?.querySelector(`.d1-navigationList__html strong`)).toHaveTextContent(`Raw HTML`)}},K={name:`События клика и закрытия`,render:()=>({components:{D1NavigationList:O},setup(){let e=i(`none`);return{lastEvent:e,onClickLite:t=>{e.value=`clickLite:`+String(t?.value??``)},onClose:()=>{e.value=`close`}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-event-output"]`),n=e.querySelector(`[data-testid="nav-list-events"] [data-value="dashboard"]`);await R(t).toHaveTextContent(`Event: none`),await z.click(n),await R(t).toHaveTextContent(`Event: clickLite:dashboard`)}},q={name:`Программный API (expose)`,render:()=>({components:{D1NavigationList:O},setup(){let e=i(null),t=i(`pending`);return{listRef:e,exposeResult:t,readExpose:()=>{e.value&&(t.value=String(e.value.isSelected())+`:`+e.value.getSelectedValues().join(`,`))}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-read-expose-button"]`),n=e.querySelector(`[data-testid="nav-expose-output"]`);await R(n).toHaveTextContent(`pending`),await z.click(t),await R(n).toHaveTextContent(`true:dashboard`)}},J={name:`Тест: Состояния, оси, разделители и параметры выбора`,render:()=>({components:{D1NavigationList:O},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-axis-x"]`),n=e.querySelector(`[data-testid="nav-list-radio"]`);await R(t).toHaveClass(`d1-navigationList--axis--x`),await R(t).toHaveClass(`d1-navigationList--divider`),await R(t).toHaveAttribute(`aria-multiselectable`,`true`),await R(t?.querySelectorAll(`[aria-selected="true"]`).length).toBe(2),await R(n).toHaveAttribute(`aria-disabled`,`true`),await R(n?.querySelector(`[data-value="y"]`)).toHaveAttribute(`aria-disabled`,`true`)}},Y={name:`Тест: Record-список, защита от клика и клавиатурное управление`,render:()=>({components:{D1NavigationList:O},setup(){let e=i(0),t=i(`none`);return{blockedCount:e,keyboardLog:t,onBlockedClick:()=>{e.value+=1},onControlClick:e=>{t.value=`click:`+String(e?.value??``)},onControlClose:()=>{t.value=`close`}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-disabled-count"]`),n=e.querySelector(`[data-testid="nav-list-record-disabled"]`),r=n?.querySelector(`[data-value="docs"]`);await R(n).toHaveAttribute(`aria-disabled`,`true`),await z.click(r),await R(t).toHaveTextContent(`0`);let i=e.querySelector(`[data-testid="nav-list-control-log"]`);await z.keyboard(`{ArrowDown}{Enter}`),await R(i).toHaveTextContent(`click:alpha`),await z.keyboard(`{Escape}`),await R(i).toHaveTextContent(`close`)}},X={name:`Тест: Поиск, filterMode, кастомные ключи и роли`,render:()=>({components:{D1NavigationList:O},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="nav-list-search-filter"]`),n=e.querySelector(`[data-testid="nav-list-search-input"]`),r=e.querySelector(`[data-testid="nav-list-record-keys"]`);await R(r).toHaveAttribute(`role`,`menu`),await R(r).toHaveAttribute(`tabindex`,`-1`),await R(r?.querySelector(`[data-value="r1"]`)).toHaveAttribute(`role`,`menuitem`),await z.type(n,`zzz`),await B(()=>{R(t).toHaveClass(`d1-navigationList--searchActive`),R(t?.querySelector(`.d1-navigationList__none`)).toHaveTextContent(`Empty navigation search`)})}},Z={name:`Тест: Ленивый рендеринг с отступом и кэшированием высоты`,render:()=>({components:{D1NavigationList:O},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{await B(async()=>{let t=e.querySelector(`[data-testid="nav-list-lazy"]`);await R(t).toBeInTheDocument();let n=t?.querySelectorAll(`[data-item="true"]`);await R(n?.length).toBe(2),await R(n?.[0]).toHaveTextContent(`Lazy Home`)})}},Q=[`NavigationList`,`NavigationListHighlight`,`NavigationListLiteMode`,`NavigationListHierarchyAndSlots`,`NavigationListEvents`,`NavigationListExposeApi`,`NavigationListTestStatesAndSelection`,`NavigationListTestRecordAndControl`,`NavigationListTestSearchAndKeys`,`NavigationListTestLazy`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{G as a,$ as c,q as i,F as l,H as n,U as o,K as r,W as s,L as t,I as u};