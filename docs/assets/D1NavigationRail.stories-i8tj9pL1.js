import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,En as r,Hn as i,Ht as a,O as o,Rn as s,Tn as c,bn as l,c as ee,f as te,gn as u,mn as d,s as ne,vn as f,vr as re,y as p,yr as m}from"./iframe-DVSrIVEG.js";import{t as h}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as g,t as ie}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as ae,t as oe}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{n as se,t as ce}from"./EnabledInclude-nCwjOf_B-D8jy_00d.js";import{d as le,f as ue,n as _,o as de,s as et,t as v}from"./wiki-DjMatuzr.js";import{a as y,i as b,n as x,o as S,r as tt,t as nt}from"./ListMenu-BOzN9q8Z.js";import{n as rt,t as it}from"./NavigationItem-DdrggGgY.js";import{n as at,t as ot}from"./D1NavigationRailItem-DrWb-XA8.js";var C,w,T;function E(){return(E=e((()=>{d(),te(),ie(),ce(),ae(),S(),C=class extends p{id=++o.get(`__ui:navigation-rail-id__`,()=>({id:1})).id;isDestroyed=!1;constructorItems={control:{item:y,conditions:()=>!(!this.props.control||this.props.disabled),canCreate:()=>!(!this.props.control||this.props.disabled),parameters:()=>[this.props,this.element,()=>this.i(`data`),()=>this.i(`go`)]},data:{item:ee,parameters:()=>[i(this.props,`list`),this.i(`focus`).focus,void 0,void 0,void 0,i(this.props,`selected`),i(this.props,`keyValue`),i(this.props,`keyLabel`)]},enabled:{item:se,parameters:()=>[this.props]},event:{item:oe,parameters:()=>[void 0,()=>this.i(`enabled`),this.emits]},focus:{item:b,parameters:()=>[this.props,this.element,this.id]},go:{item:tt,parameters:()=>[this.props,this.element,()=>this.i(`data`),()=>this.i(`focus`),this.emits]}};get aria(){return{...g.role(this.props.role),...this.props.ariaMultiselectable===void 0?{}:g.multiselectable(this.props.ariaMultiselectable),...g.disabled(!!this.props.disabled)}}get binds(){return{...this.aria,tabindex:this.props.disabled||this.props.control?void 0:this.props.tabindex,onFocus:()=>this.callInstance(`control`,e=>e.onFocus()),onBlur:()=>this.callInstance(`control`,e=>e.onBlur())}}get list(){return this.i(`data`).fullData.value}itemBinds=u(()=>r({tag:this.props.tag,divider:this.props.divider,onClick:this.i(`event`).onClick},this.props.itemAttrs??{},{listId:this.id}));onMounted=async()=>{this.props.control&&!this.props.disabled&&(await n(),this.isDestroyed||this.i(`go`).preparationBySelected())};onUnmounted=()=>{this.isDestroyed=!0};isOpenGroup(e){let t=this.i(`data`).getSubList(e);return t.isSelected.value||t.isFocus()}getItem(e){let t={key:e.value,"data-item":!0};return this.props.roleItem!==void 0&&(t.role=this.props.roleItem),this.props.disabled&&(t.disabled=!0),r(this.itemBinds.value,e,t)}getItemMenu(e){let t={key:e.value,class:this.naming.getSubClass(`menu`)};return r(this.itemBinds.value,this.props.itemMenuAttrs??{},e,this.withDisabled(t))}getItemManagementFormMenu(e,t,n=!1){return this.getItemManagement(e,t,n?this.props.iconArrowRight:void 0)}getList(e){return this.i(`data`).getSubList(e).fullData.value}getItemManagement(e,t,n){let i={class:this.naming.getSubClass(`management`),focus:e.index===this.i(`focus`).focus.value,selectedChild:this.isOpenGroup(e),open:t,"data-status":t?`open`:`close`,selectionStyle:`none`};return n!==void 0&&(i.iconTrailing=n),r(this.itemBinds.value,this.props.itemManagementAttrs??{},e,this.withDisabled(i))}withDisabled(e){return this.props.disabled&&(e.disabled=!0),e}},w=class extends ne{item;constructor(e,t,n,r=C){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{isSelected:()=>this.item.i(`data`).isSelected.value,getSelectedList:()=>this.item.i(`data`).selectedList.value,getSelectedNames:()=>this.item.i(`data`).selectedNames.value,getSelectedValues:()=>this.item.i(`data`).selectedValues.value}}initClasses(){return{main:{},space:this.naming.getSubClass(`space`),line:this.naming.getSubClass(`line`),html:this.naming.getSubClass(`html`),management:this.naming.getSubClass(`management`),menu:this.naming.getSubClass(`menu`)}}initStyles(){return{}}initRender(){return l(`div`,r(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.renderData())}renderData=()=>this.renderDataByItem(`item`,this.item.list);renderItem=(e,t,n=!1)=>this.components?.renderOne(n?`navigationItem`:`navigationRailItem`,this.getItemAttrs(e,t));renderItemMenu=(e,t,n=!1)=>this.components?.renderOne(n?`navigationItem`:`navigationRailItem`,r(this.item.getItemManagementFormMenu(e,!!t.open.value,n),t.binds));renderSpace=e=>l(`div`,r(g.role(`separator`),{key:e.value,class:this.classes?.value.space}));renderLine=e=>l(`div`,r(g.role(`separator`),{key:e.value,class:this.classes?.value.line}));renderHtml=e=>{let t={key:e.label&&a(e.value)?e.label:e.value,class:this.classes?.value.html};return this.slots&&e.value in this.slots?l(`div`,t,this.initSlot(e.value)):l(`div`,r(t,{innerHTML:e.label}))};renderMenu=(e,t=!1)=>this.components?.renderOne(`listMenu`,{divider:this.props.divider,disabled:!!(this.props.disabled||e.disabled)},{head:n=>this.renderItemMenu(e,n,t),list:()=>this.renderDataByItem(`menu`,this.item.getList(e),!0)});renderDataByItem(e,t,n=!1){let r=[];return t.forEach(t=>{switch(t.type){case`space`:r.push(this.renderSpace(t));break;case`line`:r.push(this.renderLine(t));break;case`html`:r.push(this.renderHtml(t));break;case`menu`:{let e=this.renderMenu(t,n);e&&r.push(e);break}default:{let i=this.renderItem(e,t,n);i&&r.push(i)}}}),r.push(l(`div`)),r}getItemAttrs(e,t){return e===`menu`?this.item.getItemMenu(t):this.item.getItem(t)}},T={focus:void 0,selected:void 0,keyLabel:`label`,keyValue:`value`,tag:`div`,role:`listbox`,tabindex:0}})))()}var D;function O(){return(O=e((()=>{at(),D=ot})))()}var k;function A(){return(A=e((()=>{E(),k={...T,iconArrowRight:`keyboard_arrow_right`}})))()}var j;function M(){return(M=e((()=>{d(),E(),rt(),O(),x(),A(),j=f({name:`D1NavigationRail`,inheritAttrs:!1,__name:`D1NavigationRail`,props:c({role:{},ariaMultiselectable:{type:Boolean},focus:{type:[Number,String,Boolean]},selected:{type:[Number,String,Boolean,Array]},disabled:{type:Boolean},list:{},keyLabel:{},keyValue:{},tag:{},divider:{type:Boolean},itemAttrs:{},itemManagementAttrs:{},itemMenuAttrs:{},iconArrowRight:{},roleItem:{},tabindex:{},control:{type:Boolean}},k),emits:[`click`,`clickLite`,`close`],setup(e,{expose:t,emit:n}){let r=n,i=e,a=u(()=>({main:{"d1-navigationRail":!0,"d1-navigationRail--divider":i.divider}})),o=u(()=>({})),s=new w(`d1.navigationRail`,i,{emits:r,classes:a,styles:o,components:{navigationItem:it,navigationRailItem:D,listMenu:nt}}),c=s.render();return t(s.expose()),c}})})))()}var N;function P(){return(P=e((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=e((()=>{v(),A(),F=[{name:`ariaMultiselectable`,type:`boolean`},{name:`control`,type:`boolean`},{name:`disabled`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`focus`,type:`NumberOrStringOrBoolean`},{name:`iconArrowRight`,type:`IconValue<IconProps>`},{name:`itemAttrs`,type:`ConstrBind<NavigationItemProps | NavigationRailItemProps>`},{name:`itemManagementAttrs`,type:`ConstrBind<NavigationItemProps | NavigationRailItemProps>`},{name:`itemMenuAttrs`,type:`ConstrBind<NavigationItemProps | NavigationRailItemProps>`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`list`,type:`ListRecord<NavigationItemProps | NavigationRailItemProps>`},{name:`role`,type:`string`},{name:`roleItem`,type:`string`},{name:`selected`,type:`ListSelectedList`},{name:`tabindex`,type:`string | number`},{name:`tag`,type:`string`,option:[`div`,`button`,`a`,`span`]}],I=[],L=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`close`,description:`Event for closing the list / Событие закрытия списка`}],R={component:`NavigationRail`,props:F,slots:I,events:L,defaults:k,wikiDesign:_}})))()}var B;function V(){return(V=e((()=>{ue(),de(),z(),B=new le(R.component,R.props,R.defaults,R.wikiDesign,et,h)})))()}var st=t({NavigationRail:()=>G,NavigationRailBasic:()=>K,NavigationRailEvents:()=>J,NavigationRailExposeApi:()=>Y,NavigationRailHierarchyAndSlots:()=>q,NavigationRailTestDisabledRecordAndControl:()=>Z,NavigationRailTestStatesAndKeys:()=>X,__namedExportsOrder:()=>Q,default:()=>W}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{re(),P(),V(),d(),m(),{expect:H,userEvent:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/NavigationRail`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},G={render:e=>({components:{D1NavigationRail:N},setup:()=>({args:e}),template:`
      <D1NavigationRail v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-navigationRail`);await H(t).toBeInTheDocument(),await H(t).toHaveAttribute(`role`,`listbox`)}},K={name:`Базовая панель навигации`,render:()=>({components:{D1NavigationRail:N},template:`
        
        <D1NavigationRail
          data-testid="rail-basic"
          selected="home"
          :list="[
            { label: 'Home', value: 'home', icon: 'home' },
            { label: 'Search', value: 'search', icon: 'search', badge: '4' },
            { label: 'Settings', value: 'settings', icon: 'settings' }
          ]"
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-basic"]`);await H(t).toBeInTheDocument(),await H(t?.querySelectorAll(`[data-item="true"]`).length).toBe(3),await H(t?.querySelector(`[data-value="home"]`)).toHaveAttribute(`aria-selected`,`true`)}},q={name:`Вложенные меню, разделители и HTML-слоты`,render:()=>({components:{D1NavigationRail:N},template:`
        
        <D1NavigationRail
          data-testid="rail-hierarchy"
          divider
          icon-arrow-right="keyboard_arrow_right"
          :list="[
            { label: 'Home', value: 'home', icon: 'home' },
            { type: 'line', value: 'line-1' },
            {
              type: 'menu',
              index: 'menu-tools',
              label: 'Tools',
              icon: 'build',
              value: [
                { label: 'Console', value: 'console', icon: 'terminal' }
              ]
            },
            { type: 'space', value: 'space-1' },
            { type: 'html', value: 'railSlot', label: 'Slot Fallback' },
            { type: 'html', value: 'railInline', label: '<strong>Rail Footer</strong>' }
          ]"
        >
          <template #railSlot>
            <span data-testid="rail-custom-slot">Custom Rail Slot</span>
          </template>
        </D1NavigationRail>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-hierarchy"]`);await H(t).toHaveClass(`d1-navigationRail--divider`),await H(t?.querySelector(`.d1-navigationRail__line`)).toBeInTheDocument(),await H(t?.querySelector(`.d1-navigationRail__space`)).toBeInTheDocument(),await H(t?.querySelector(`[data-testid="rail-custom-slot"]`)).toHaveTextContent(`Custom Rail Slot`),await H(t?.querySelector(`.d1-navigationRail__html strong`)).toHaveTextContent(`Rail Footer`)}},J={name:`События клика и закрытия`,render:()=>({components:{D1NavigationRail:N},setup(){let e=s(`none`);return{lastEvent:e,onClickLite:t=>{e.value=`clickLite:`+String(t?.value??``)},onClose:()=>{e.value=`close`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="rail-event-output">
            Event: {{ lastEvent }}
          </div>
          <D1NavigationRail
            data-testid="rail-events"
            :list="[
              { label: 'Home', value: 'home', icon: 'home' },
              { label: 'Settings', value: 'settings', icon: 'settings' }
            ]"
            @click-lite="onClickLite"
            @close="onClose"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-event-output"]`),n=e.querySelector(`[data-testid="rail-events"] [data-value="home"]`);await H(t).toHaveTextContent(`Event: none`),await U.click(n),await H(t).toHaveTextContent(`Event: clickLite:home`)}},Y={name:`Программный API (expose)`,render:()=>({components:{D1NavigationRail:N},setup(){let e=s(null),t=s(`pending`);return{railRef:e,exposeResult:t,readExpose:()=>{e.value&&(t.value=String(e.value.isSelected())+`:`+e.value.getSelectedValues().join(`,`))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="rail-read-expose-button" @click="readExpose">
              Read Expose
            </button>
            <div class="wiki-storybook-card" data-testid="rail-expose-output">
              {{ exposeResult }}
            </div>
          </div>
          <D1NavigationRail
            ref="railRef"
            selected="inbox"
            :list="[
              { label: 'Home', value: 'home', icon: 'home' },
              { label: 'Inbox', value: 'inbox', icon: 'inbox' }
            ]"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-read-expose-button"]`),n=e.querySelector(`[data-testid="rail-expose-output"]`);await H(n).toHaveTextContent(`pending`),await U.click(t),await H(n).toHaveTextContent(`true:inbox`)}},X={name:`Тест: Выбор, фокус, кастомные ключи, роли и атрибуты`,render:()=>({components:{D1NavigationRail:N},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">multiselect + focus + divider</div>
            <D1NavigationRail
              data-testid="rail-multi"
              divider
              tag="nav"
              :aria-multiselectable="true"
              :selected="['home', 'inbox']"
              focus="inbox"
              :list="[
                { label: 'Home', value: 'home', icon: 'home' },
                { label: 'Inbox', value: 'inbox', icon: 'inbox' },
                { label: 'Explore', value: 'explore', icon: 'explore' }
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">custom keys + roles + itemAttrs</div>
            <D1NavigationRail
              data-testid="rail-custom-keys"
              role="menu"
              role-item="menuitem"
              :tabindex="-1"
              key-label="title"
              key-value="code"
              :control="false"
              :item-attrs="{ 'data-rail-item': 'yes' }"
              :item-menu-attrs="{ 'data-rail-menu': '1' }"
              :item-management-attrs="{ 'data-rail-mgmt': '1' }"
              :list="[
                { title: 'Board', code: 'board' },
                { title: 'Files', code: 'files' }
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-multi"]`),n=e.querySelector(`[data-testid="rail-custom-keys"]`);await H(t).toHaveAttribute(`aria-multiselectable`,`true`),await H(t?.querySelector(`[data-value="home"]`)?.tagName).toBe(`NAV`),await H(t).toHaveClass(`d1-navigationRail--divider`),await H(t?.querySelectorAll(`[aria-selected="true"]`).length).toBe(2),await H(t?.querySelector(`[data-value="inbox"]`)?.className).toContain(`--focus`),await H(n).toHaveAttribute(`role`,`menu`),await H(n).toHaveAttribute(`tabindex`,`-1`),await H(n?.querySelector(`[data-value="board"]`)).toHaveAttribute(`role`,`menuitem`),await H(n?.querySelector(`[data-value="board"]`)).toHaveAttribute(`data-rail-item`,`yes`)}},Z={name:`Тест: Блокировка disabled, Record-данные и клавиатурное управление`,render:()=>({components:{D1NavigationRail:N},setup(){let e=s(0),t=s(`none`);return{blockedClicks:e,controlResult:t,onBlocked:()=>{e.value+=1},onControlSelect:e=>{t.value=`click:`+String(e?.value??``)},onControlClose:()=>{t.value=`close`}}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + Record</div>
            <div class="wiki-storybook-card" data-testid="rail-disabled-clicks">{{ blockedClicks }}</div>
            <D1NavigationRail
              data-testid="rail-disabled"
              disabled
              :list="{
                feed: { label: 'Feed', value: 'feed', icon: 'dynamic_feed' },
                saved: { label: 'Saved', value: 'saved', icon: 'bookmark' }
              }"
              selected="feed"
              @click-lite="onBlocked"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">control=true keyboard</div>
            <div class="wiki-storybook-card" data-testid="rail-control-result">{{ controlResult }}</div>
            <D1NavigationRail
              data-testid="rail-control"
              control
              :list="[
                { label: 'One', value: 'one', icon: 'looks_one' },
                { label: 'Two', value: 'two', icon: 'looks_two' }
              ]"
              @click-lite="onControlSelect"
              @close="onControlClose"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-disabled-clicks"]`),n=e.querySelector(`[data-testid="rail-disabled"]`),r=n?.querySelector(`[data-value="saved"]`);await H(n).toHaveAttribute(`aria-disabled`,`true`),await U.click(r),await H(t).toHaveTextContent(`0`);let i=e.querySelector(`[data-testid="rail-control-result"]`);await U.keyboard(`{ArrowDown}{Enter}`),await H(i).toHaveTextContent(`click:one`),await U.keyboard(`{Escape}`),await H(i).toHaveTextContent(`close`)}},Q=[`NavigationRail`,`NavigationRailBasic`,`NavigationRailHierarchyAndSlots`,`NavigationRailEvents`,`NavigationRailExposeApi`,`NavigationRailTestStatesAndKeys`,`NavigationRailTestDisabledRecordAndControl`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1NavigationRail },
    setup: () => ({ args }),
    template: \`
      <D1NavigationRail v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const railElement = canvasElement.querySelector('.d1-navigationRail')
    await expect(railElement).toBeInTheDocument()
    await expect(railElement).toHaveAttribute('role', 'listbox')
  }
  // :story-main [!] System label / Системная метка
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Базовая панель навигации',
  render: () => ({
    components: { D1NavigationRail },
    template: \`
        
        <D1NavigationRail
          data-testid="rail-basic"
          selected="home"
          :list="[
            { label: 'Home', value: 'home', icon: 'home' },
            { label: 'Search', value: 'search', icon: 'search', badge: '4' },
            { label: 'Settings', value: 'settings', icon: 'settings' }
          ]"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const basicRail = canvasElement.querySelector('[data-testid="rail-basic"]')
    await expect(basicRail).toBeInTheDocument()
    await expect(basicRail?.querySelectorAll('[data-item="true"]').length).toBe(3)
    await expect(basicRail?.querySelector('[data-value="home"]')).toHaveAttribute('aria-selected', 'true')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Вложенные меню, разделители и HTML-слоты',
  render: () => ({
    components: { D1NavigationRail },
    template: \`
        
        <D1NavigationRail
          data-testid="rail-hierarchy"
          divider
          icon-arrow-right="keyboard_arrow_right"
          :list="[
            { label: 'Home', value: 'home', icon: 'home' },
            { type: 'line', value: 'line-1' },
            {
              type: 'menu',
              index: 'menu-tools',
              label: 'Tools',
              icon: 'build',
              value: [
                { label: 'Console', value: 'console', icon: 'terminal' }
              ]
            },
            { type: 'space', value: 'space-1' },
            { type: 'html', value: 'railSlot', label: 'Slot Fallback' },
            { type: 'html', value: 'railInline', label: '<strong>Rail Footer</strong>' }
          ]"
        >
          <template #railSlot>
            <span data-testid="rail-custom-slot">Custom Rail Slot</span>
          </template>
        </D1NavigationRail>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hierarchyRail = canvasElement.querySelector('[data-testid="rail-hierarchy"]')
    await expect(hierarchyRail).toHaveClass('d1-navigationRail--divider')
    await expect(hierarchyRail?.querySelector('.d1-navigationRail__line')).toBeInTheDocument()
    await expect(hierarchyRail?.querySelector('.d1-navigationRail__space')).toBeInTheDocument()
    await expect(hierarchyRail?.querySelector('[data-testid="rail-custom-slot"]')).toHaveTextContent('Custom Rail Slot')
    await expect(hierarchyRail?.querySelector('.d1-navigationRail__html strong')).toHaveTextContent('Rail Footer')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'События клика и закрытия',
  render: () => ({
    components: { D1NavigationRail },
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
          <div class="wiki-storybook-card" data-testid="rail-event-output">
            Event: {{ lastEvent }}
          </div>
          <D1NavigationRail
            data-testid="rail-events"
            :list="[
              { label: 'Home', value: 'home', icon: 'home' },
              { label: 'Settings', value: 'settings', icon: 'settings' }
            ]"
            @click-lite="onClickLite"
            @close="onClose"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const output = canvasElement.querySelector('[data-testid="rail-event-output"]')
    const homeItem = canvasElement.querySelector('[data-testid="rail-events"] [data-value="home"]')
    await expect(output).toHaveTextContent('Event: none')
    await userEvent.click(homeItem!)
    await expect(output).toHaveTextContent('Event: clickLite:home')
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Программный API (expose)',
  render: () => ({
    components: { D1NavigationRail },
    setup() {
      const railRef = ref<NavigationRailExposeType | null>(null)
      const exposeResult = ref('pending')
      const readExpose = () => {
        if (railRef.value) {
          exposeResult.value = String(railRef.value.isSelected()) + ':' + railRef.value.getSelectedValues().join(',')
        }
      }
      return { railRef, exposeResult, readExpose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="rail-read-expose-button" @click="readExpose">
              Read Expose
            </button>
            <div class="wiki-storybook-card" data-testid="rail-expose-output">
              {{ exposeResult }}
            </div>
          </div>
          <D1NavigationRail
            ref="railRef"
            selected="inbox"
            :list="[
              { label: 'Home', value: 'home', icon: 'home' },
              { label: 'Inbox', value: 'inbox', icon: 'inbox' }
            ]"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const readButton = canvasElement.querySelector('[data-testid="rail-read-expose-button"]')
    const exposeOutput = canvasElement.querySelector('[data-testid="rail-expose-output"]')
    await expect(exposeOutput).toHaveTextContent('pending')
    await userEvent.click(readButton!)
    await expect(exposeOutput).toHaveTextContent('true:inbox')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выбор, фокус, кастомные ключи, роли и атрибуты',
  render: () => ({
    components: { D1NavigationRail },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">multiselect + focus + divider</div>
            <D1NavigationRail
              data-testid="rail-multi"
              divider
              tag="nav"
              :aria-multiselectable="true"
              :selected="['home', 'inbox']"
              focus="inbox"
              :list="[
                { label: 'Home', value: 'home', icon: 'home' },
                { label: 'Inbox', value: 'inbox', icon: 'inbox' },
                { label: 'Explore', value: 'explore', icon: 'explore' }
              ]"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">custom keys + roles + itemAttrs</div>
            <D1NavigationRail
              data-testid="rail-custom-keys"
              role="menu"
              role-item="menuitem"
              :tabindex="-1"
              key-label="title"
              key-value="code"
              :control="false"
              :item-attrs="{ 'data-rail-item': 'yes' }"
              :item-menu-attrs="{ 'data-rail-menu': '1' }"
              :item-management-attrs="{ 'data-rail-mgmt': '1' }"
              :list="[
                { title: 'Board', code: 'board' },
                { title: 'Files', code: 'files' }
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const multiRail = canvasElement.querySelector('[data-testid="rail-multi"]')
    const customRail = canvasElement.querySelector('[data-testid="rail-custom-keys"]')

    await expect(multiRail).toHaveAttribute('aria-multiselectable', 'true')
    await expect(multiRail?.querySelector('[data-value="home"]')?.tagName).toBe('NAV')
    await expect(multiRail).toHaveClass('d1-navigationRail--divider')
    await expect(multiRail?.querySelectorAll('[aria-selected="true"]').length).toBe(2)
    await expect(multiRail?.querySelector('[data-value="inbox"]')?.className).toContain('--focus')

    await expect(customRail).toHaveAttribute('role', 'menu')
    await expect(customRail).toHaveAttribute('tabindex', '-1')
    await expect(customRail?.querySelector('[data-value="board"]')).toHaveAttribute('role', 'menuitem')
    await expect(customRail?.querySelector('[data-value="board"]')).toHaveAttribute('data-rail-item', 'yes')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Блокировка disabled, Record-данные и клавиатурное управление',
  render: () => ({
    components: { D1NavigationRail },
    setup() {
      const blockedClicks = ref(0)
      const controlResult = ref('none')
      const onBlocked = () => {
        blockedClicks.value += 1
      }
      const onControlSelect = (options: EventClickValue) => {
        controlResult.value = 'click:' + String(options?.value ?? '')
      }
      const onControlClose = () => {
        controlResult.value = 'close'
      }
      return { blockedClicks, controlResult, onBlocked, onControlSelect, onControlClose }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + Record</div>
            <div class="wiki-storybook-card" data-testid="rail-disabled-clicks">{{ blockedClicks }}</div>
            <D1NavigationRail
              data-testid="rail-disabled"
              disabled
              :list="{
                feed: { label: 'Feed', value: 'feed', icon: 'dynamic_feed' },
                saved: { label: 'Saved', value: 'saved', icon: 'bookmark' }
              }"
              selected="feed"
              @click-lite="onBlocked"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">control=true keyboard</div>
            <div class="wiki-storybook-card" data-testid="rail-control-result">{{ controlResult }}</div>
            <D1NavigationRail
              data-testid="rail-control"
              control
              :list="[
                { label: 'One', value: 'one', icon: 'looks_one' },
                { label: 'Two', value: 'two', icon: 'looks_two' }
              ]"
              @click-lite="onControlSelect"
              @close="onControlClose"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const blockedOutput = canvasElement.querySelector('[data-testid="rail-disabled-clicks"]')
    const disabledRail = canvasElement.querySelector('[data-testid="rail-disabled"]')
    const savedItem = disabledRail?.querySelector('[data-value="saved"]')

    await expect(disabledRail).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(savedItem!)
    await expect(blockedOutput).toHaveTextContent('0')

    const controlOutput = canvasElement.querySelector('[data-testid="rail-control-result"]')
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(controlOutput).toHaveTextContent('click:one')
    await userEvent.keyboard('{Escape}')
    await expect(controlOutput).toHaveTextContent('close')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{Y as a,B as c,J as i,V as l,G as n,q as o,K as r,$ as s,st as t};