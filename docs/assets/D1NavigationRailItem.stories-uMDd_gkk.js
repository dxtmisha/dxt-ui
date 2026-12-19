import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{n as p,t as m}from"./D1Skeleton-F1XB6x8C.js";import{i as h,n as g,r as _,t as v}from"./D1NavigationRailItem-DrWb-XA8.js";var y,b,x,S;function C(){return(C=e((()=>{f(),h(),y=[{name:`badge`,type:`string | number | ConstrBind<BadgeProps>`},{name:`badgeAttrs`,type:`ConstrBind<BadgeProps>`},{name:`badgeDot`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`listId`,type:`number`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`open`,type:`boolean`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`parent`,type:`string`},{name:`readonly`,type:`boolean`},{name:`role`,type:`string`},{name:`selected`,type:`boolean`},{name:`selectedChild`,type:`boolean`},{name:`selectionStyle`,type:`string`,option:[`checkbox`,`none`,`radio`,`checkmark`]},{name:`tabindex`,type:`string | number`},{name:`tag`,type:`string`,option:[`button`,`a`,`span`,`li`,`div`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`type`,type:`string`},{name:`value`,type:`EventClickValue['value']`}],b=[{name:`body`,description:`Slot for the list item body / Слот для содержимого элемента списка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for the leading element / Слот для ведущего элемента`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]}],S={component:`NavigationRailItem`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{c(),u(),C(),w=new s(S.component,S.props,S.defaults,S.wikiDesign,d,o)})))()}var E=t({NavigationRailItem:()=>A,NavigationRailItemBasic:()=>j,NavigationRailItemEvents:()=>N,NavigationRailItemExpose:()=>P,NavigationRailItemSkeleton:()=>M,NavigationRailItemSlots:()=>F,NavigationRailItemTestEventsAndGuards:()=>z,NavigationRailItemTestIconsAndBadges:()=>L,NavigationRailItemTestStatesAndCombinations:()=>I,NavigationRailItemTestTagsLinksAndAria:()=>R,__namedExportsOrder:()=>B,default:()=>k}),D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{i(),g(),T(),p(),r(),a(),{expect:D,userEvent:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/NavigationRailItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},A={args:{badge:``,icon:``,badgeDot:!0}},j={name:`Базовые`,render:()=>({components:{D1NavigationRailItem:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem icon="home" label="Home"/>
            <D1NavigationRailItem icon="explore" label="Explore" selected/>
            <D1NavigationRailItem icon="notifications" label="Alerts" :badge="5"/>
            <D1NavigationRailItem label="Updates" badge="New"/>
            <D1NavigationRailItem icon="mail" label="Inbox" badge-dot/>
            <D1NavigationRailItem icon="sync" label="Sync" loading/>
            <D1NavigationRailItem icon="lock" label="Locked" disabled/>
            <D1NavigationRailItem icon="settings" label="Settings" divider/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-navigationRailItem`);await D(t.length).toBe(8),await D(t[0].querySelector(`.d1-navigationRailItem__icon`)).toBeInTheDocument(),await D(t[0].querySelector(`.d1-navigationRailItem__label`)).toHaveTextContent(`Home`),await D(t[1]).toHaveClass(`d1-navigationRailItem--selected`),await D(t[1]).toHaveAttribute(`aria-selected`,`true`),await D(t[2].querySelector(`.d1-navigationRailItem__context`)).toBeInTheDocument(),await D(t[2].querySelector(`.d1-navigationRailItem__context .d1-navigationRailItem__badge`)).toHaveTextContent(`5`),await D(t[3].querySelector(`.d1-navigationRailItem__contextLine`)).toBeInTheDocument(),await D(t[3].querySelector(`.d1-navigationRailItem__contextLine .d1-navigationRailItem__badge`)).toHaveTextContent(`New`),await D(t[4].querySelector(`.d1-navigationRailItem__context .d1-navigationRailItem__badge`)).toBeInTheDocument(),await D(t[5].querySelector(`.d1-navigationRailItem__loading`)).toBeInTheDocument(),await D(t[5]).toHaveAttribute(`aria-disabled`,`true`),await D(t[6]).toHaveAttribute(`aria-disabled`,`true`),await D(t[7]).toHaveAttribute(`data-divider`,`active`)}},M={name:`Загрузка скелетона`,render:()=>({components:{D1NavigationRailItem:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem
              :is-skeleton="true"
              icon="home"
              badge="5"
            >Home</D1NavigationRailItem>
            <D1NavigationRailItem
              :is-skeleton="true"
              icon="settings"
            >Navigation Rail Item Label Example</D1NavigationRailItem>
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-navigationRailItem`);await D(t.length).toBe(2),await D(t[0].querySelector(`.d1-navigationRailItem__label`)).toBeInTheDocument(),await D(t[0].querySelector(`.d1-navigationRailItem__label`)?.className).toContain(`skeleton__textVariant`),await D(t[0].querySelector(`.d1-navigationRailItem__icon`)).toBeInTheDocument(),await D(t[1].querySelector(`.d1-navigationRailItem__label`)?.className).toContain(`skeleton__textVariant`)}},N={name:`События (click и clickLite)`,render:()=>({components:{D1NavigationRailItem:v},setup(){let e=n(0),t=n(0),r=n(`none`);return{clickCount:e,clickLiteCount:t,lastEventSummary:r,onClickItem:(t,n)=>{e.value++,r.value=`click:`+String(n.value)+`:`+String(n.type)+`:`+JSON.stringify(n.detail)},onClickLiteItem:e=>{t.value++,r.value===`none`&&(r.value=`clickLite:`+String(e.value))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem
              data-testid="rail-event-item"
              icon="home"
              label="Dashboard"
              value="dashboard"
              :detail="{ section: 'overview' }"
              @click="onClickItem"
              @click-lite="onClickLiteItem"
            />
          </div>
          <div class="wiki-storybook-card">
            <div>Clicks: <span data-testid="event-click-count">{{ clickCount }}</span></div>
            <div>Lite clicks: <span data-testid="event-click-lite-count">{{ clickLiteCount }}</span></div>
            <div>Payload: <span data-testid="event-output">{{ lastEventSummary }}</span></div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="rail-event-item"]`),r=e.querySelector(`[data-testid="event-click-count"]`),i=e.querySelector(`[data-testid="event-click-lite-count"]`),a=e.querySelector(`[data-testid="event-output"]`);await D(r).toHaveTextContent(`0`),await D(i).toHaveTextContent(`0`),await t(`Click navigation rail item`,async()=>{await O.click(n)}),await D(r).toHaveTextContent(`1`),await D(i).toHaveTextContent(`1`),await D(a).toHaveTextContent(`click:dashboard:`),await D(a).toHaveTextContent(`"section":"overview"`)}},P={name:`Экспонируемые методы (getValue и getDetail)`,render:()=>({components:{D1NavigationRailItem:v},setup(){let e=n(null),t=n(`not checked`);return{itemReference:e,exposedResult:t,readExposedData:()=>{t.value=JSON.stringify({value:e.value?.getValue?.(),detail:e.value?.getDetail?.()})}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem
              ref="itemReference"
              icon="folder"
              label="Projects"
              value="rail-projects"
              :detail="{ section: 'workspace', priority: 1 }"
            />
            <button
              class="wiki-storybook-button"
              type="button"
              data-testid="inspect-expose-button"
              @click="readExposedData"
            >
              Inspect expose
            </button>
          </div>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ exposedResult }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="inspect-expose-button"]`),r=e.querySelector(`[data-testid="expose-output"]`);await t(`Inspect exposed getValue and getDetail`,async()=>{await O.click(n)}),await D(r).toHaveTextContent(`"value":"rail-projects"`),await D(r).toHaveTextContent(`"section":"workspace"`),await D(r).toHaveTextContent(`"priority":1`)}},F={name:`Использование слотов`,render:()=>({components:{D1NavigationRailItem:v},template:`
        
        <D1NavigationRailItem data-testid="rail-slots-item">
          <template #leading>
            <span data-testid="slot-leading">Leading slot</span>
          </template>
          <template #default>
            <span data-testid="slot-default">Default slot</span>
          </template>
          <template #body>
            <span data-testid="slot-body">Body slot</span>
          </template>
        </D1NavigationRailItem>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="rail-slots-item"]`),n=e.querySelector(`[data-testid="slot-leading"]`),r=e.querySelector(`.d1-navigationRailItem__label [data-testid="slot-default"]`),i=e.querySelector(`[data-testid="slot-body"]`);await D(t).toBeInTheDocument(),await D(n).toHaveTextContent(`Leading slot`),await D(r).toHaveTextContent(`Default slot`),await D(i).toHaveTextContent(`Body slot`)}},I={name:`Тест: Состояния, загрузка, разделитель и комбинации свойств`,render:()=>({components:{D1NavigationRailItem:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem data-testid="state-focus" label="Focus" focus/>
            <D1NavigationRailItem data-testid="state-open" label="Open" open/>
            <D1NavigationRailItem data-testid="state-selected-child" label="Selected child" selected-child/>
            <D1NavigationRailItem data-testid="state-selected" label="Selected" selected/>
            <D1NavigationRailItem data-testid="state-disabled" label="Disabled" disabled/>
            <D1NavigationRailItem data-testid="state-readonly" label="Readonly" readonly/>
            <D1NavigationRailItem data-testid="state-divider" label="Divider" divider/>
            <D1NavigationRailItem data-testid="state-loading-boolean" label="Loading boolean" loading/>
            <D1NavigationRailItem data-testid="state-loading-object" label="Loading object" :loading="{ visible: true }"/>
            <D1NavigationRailItem data-testid="state-disabled-selected" label="Disabled selected" disabled selected/>
            <D1NavigationRailItem data-testid="state-readonly-selected" label="Readonly selected" readonly selected/>
            <D1NavigationRailItem data-testid="state-loading-disabled" label="Loading disabled" loading disabled/>
            <D1NavigationRailItem data-testid="state-focus-open-child" label="Focus open child" focus open selected-child/>
            <D1NavigationRailItem data-testid="state-divider-disabled-selected" label="Divider disabled selected" divider disabled selected/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="state-focus"]`),n=e.querySelector(`[data-testid="state-open"]`),r=e.querySelector(`[data-testid="state-selected-child"]`),i=e.querySelector(`[data-testid="state-selected"]`),a=e.querySelector(`[data-testid="state-disabled"]`),o=e.querySelector(`[data-testid="state-readonly"]`),s=e.querySelector(`[data-testid="state-divider"]`),c=e.querySelector(`[data-testid="state-loading-boolean"]`),l=e.querySelector(`[data-testid="state-loading-object"]`),u=e.querySelector(`[data-testid="state-disabled-selected"]`),d=e.querySelector(`[data-testid="state-readonly-selected"]`),f=e.querySelector(`[data-testid="state-loading-disabled"]`),p=e.querySelector(`[data-testid="state-focus-open-child"]`),m=e.querySelector(`[data-testid="state-divider-disabled-selected"]`);await D(t).toHaveClass(`d1-navigationRailItem--focus`),await D(n).toHaveClass(`d1-navigationRailItem--open`),await D(r).toHaveClass(`d1-navigationRailItem--selectedChild`),await D(i).toHaveClass(`d1-navigationRailItem--selected`),await D(i).toHaveAttribute(`aria-selected`,`true`),await D(a).toHaveClass(`d1-navigationRailItem--disabled`),await D(a).toHaveAttribute(`aria-disabled`,`true`),await D(o).toHaveClass(`d1-navigationRailItem--readonly`),await D(o).not.toHaveAttribute(`aria-disabled`),await D(s).toHaveClass(`d1-navigationRailItem--divider`),await D(s).toHaveAttribute(`data-divider`,`active`),await D(c?.querySelector(`.d1-navigationRailItem__loading`)).toBeInTheDocument(),await D(c).toHaveAttribute(`aria-disabled`,`true`),await D(l?.querySelector(`.d1-navigationRailItem__loading`)).toBeInTheDocument(),await D(l).toHaveAttribute(`aria-disabled`,`true`),await D(u).toHaveClass(`d1-navigationRailItem--disabled`),await D(u).toHaveClass(`d1-navigationRailItem--selected`),await D(u).toHaveAttribute(`aria-selected`,`true`),await D(u).toHaveAttribute(`aria-disabled`,`true`),await D(d).toHaveClass(`d1-navigationRailItem--readonly`),await D(d).toHaveClass(`d1-navigationRailItem--selected`),await D(d).toHaveAttribute(`aria-selected`,`true`),await D(d).not.toHaveAttribute(`aria-disabled`),await D(f?.querySelector(`.d1-navigationRailItem__loading`)).toBeInTheDocument(),await D(f).toHaveClass(`d1-navigationRailItem--disabled`),await D(f).toHaveAttribute(`aria-disabled`,`true`),await D(p).toHaveClass(`d1-navigationRailItem--focus`),await D(p).toHaveClass(`d1-navigationRailItem--open`),await D(p).toHaveClass(`d1-navigationRailItem--selectedChild`),await D(m).toHaveClass(`d1-navigationRailItem--divider`),await D(m).toHaveClass(`d1-navigationRailItem--disabled`),await D(m).toHaveClass(`d1-navigationRailItem--selected`),await D(m).toHaveAttribute(`data-divider`,`active`),await D(m).toHaveAttribute(`aria-disabled`,`true`),await D(m).toHaveAttribute(`aria-selected`,`true`)}},L={name:`Тест: Иконки, бейджи, обёртки контекста, ID и нулевые значения`,render:()=>({components:{D1NavigationRailItem:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem data-testid="icon-only" icon="home" label="Home"/>
            <D1NavigationRailItem data-testid="icon-and-badge" icon="notifications" :badge="9" label="Notifications"/>
            <D1NavigationRailItem data-testid="badge-only" badge="NEW" label="Updates"/>
            <D1NavigationRailItem data-testid="icon-and-dot" icon="mail" badge-dot label="Inbox"/>
            <D1NavigationRailItem data-testid="dot-only" badge-dot label="News"/>
            <D1NavigationRailItem
              data-testid="icon-modifiers"
              icon="arrow_forward"
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-custom-icon': 'icon-value' }"
              badge="1"
              :badge-attrs="{ 'data-custom-badge': 'badge-value' }"
              label="Icon modifiers"
              label-id="custom-rail-label"
            />
            <D1NavigationRailItem
              data-testid="zero-values"
              :label="0"
              :badge="0"
              :index="0"
              value="fallback-value"
              :list-id="0"
              :tabindex="0"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="icon-only"]`),n=e.querySelector(`[data-testid="icon-and-badge"]`),r=e.querySelector(`[data-testid="badge-only"]`),i=e.querySelector(`[data-testid="icon-and-dot"]`),a=e.querySelector(`[data-testid="dot-only"]`),o=e.querySelector(`[data-testid="icon-modifiers"]`),s=e.querySelector(`[data-testid="zero-values"]`);await D(t?.querySelector(`.d1-navigationRailItem__context`)).toBeNull(),await D(t?.querySelector(`.d1-navigationRailItem__contextLine`)).toBeNull(),await D(t?.querySelector(`.d1-navigationRailItem__icon`)).toBeInTheDocument(),await D(t?.querySelector(`.d1-navigationRailItem__label`)).toHaveTextContent(`Home`),await D(n?.querySelector(`.d1-navigationRailItem__context .d1-navigationRailItem__icon`)).toBeInTheDocument(),await D(n?.querySelector(`.d1-navigationRailItem__context .d1-navigationRailItem__badge`)).toHaveTextContent(`9`),await D(n?.querySelector(`.d1-navigationRailItem__contextLine`)).toBeNull(),await D(r?.querySelector(`.d1-navigationRailItem__context`)).toBeNull(),await D(r?.querySelector(`.d1-navigationRailItem__contextLine .d1-navigationRailItem__label`)).toHaveTextContent(`Updates`),await D(r?.querySelector(`.d1-navigationRailItem__contextLine .d1-navigationRailItem__badge`)).toHaveTextContent(`NEW`),await D(i?.querySelector(`.d1-navigationRailItem__context .d1-navigationRailItem__badge`)).toBeInTheDocument(),await D(a?.querySelector(`.d1-navigationRailItem__contextLine .d1-navigationRailItem__badge`)).toBeInTheDocument();let c=o?.querySelector(`.d1-navigationRailItem__icon`),l=o?.querySelector(`.d1-navigationRailItem__badge`),u=o?.querySelector(`#custom-rail-label`);await D(c).toHaveAttribute(`data-custom-icon`,`icon-value`),await D(c?.className).toContain(`--turn`),await D(c?.className).toContain(`--hide`),await D(l).toHaveAttribute(`data-custom-badge`,`badge-value`),await D(u).toHaveTextContent(`Icon modifiers`),await D(s).toHaveAttribute(`data-value`,`0`),await D(s).toHaveAttribute(`data-list-id`,`0`),await D(s).toHaveAttribute(`tabindex`,`0`),await D(s?.querySelector(`.d1-navigationRailItem__label`)).toHaveTextContent(`0`),await D(s?.querySelector(`.d1-navigationRailItem__badge`)).toHaveTextContent(`0`)}},R={name:`Тест: Теги, ссылки, ARIA-роли и метаданные`,render:()=>({components:{D1NavigationRailItem:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem data-testid="tag-default" label="Default div"/>
            <D1NavigationRailItem data-testid="tag-button" tag="button" label="Button tag" value="btn-val" parent="rail-group" :list-id="7"/>
            <D1NavigationRailItem data-testid="tag-href" href="#rail-section" label="Href link"/>
            <D1NavigationRailItem data-testid="tag-to" to="/rail-route" label="Router link"/>
            <D1NavigationRailItem data-testid="tag-override" tag="li" href="#ignored-tag" label="Tag override"/>
            <D1NavigationRailItem data-testid="aria-custom" role="menuitem" tabindex="0" selected index="idx-1" value="val-1" label="Menuitem role"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="tag-default"]`),n=e.querySelector(`[data-testid="tag-button"]`),r=e.querySelector(`[data-testid="tag-href"]`),i=e.querySelector(`[data-testid="tag-to"]`),a=e.querySelector(`[data-testid="tag-override"]`),o=e.querySelector(`[data-testid="aria-custom"]`);await D(t?.tagName.toLowerCase()).toBe(`div`),await D(t).toHaveAttribute(`role`,`option`),await D(t).toHaveAttribute(`tabindex`,`-1`),await D(t).toHaveAttribute(`aria-selected`,`false`),await D(n?.tagName.toLowerCase()).toBe(`button`),await D(n).toHaveAttribute(`data-value`,`btn-val`),await D(n).toHaveAttribute(`data-parent`,`rail-group`),await D(n).toHaveAttribute(`data-list-id`,`7`),await D(r?.tagName.toLowerCase()).toBe(`a`),await D(r).toHaveAttribute(`href`,`#rail-section`),await D(i?.tagName.toLowerCase()).toBe(`a`),await D(a?.tagName.toLowerCase()).toBe(`li`),await D(a).toHaveAttribute(`href`,`#ignored-tag`),await D(o).toHaveAttribute(`role`,`menuitem`),await D(o).toHaveAttribute(`tabindex`,`0`),await D(o).toHaveAttribute(`aria-selected`,`true`),await D(o).toHaveAttribute(`data-value`,`idx-1`)}},z={name:`Тест: События клика, Enter, приоритет value и защита состояний`,render:()=>({components:{D1NavigationRailItem:v},setup(){let e=n([]);return{eventLog:e,onClickItem:(t,n)=>{e.value.push(`click:`+String(n.type)+`:`+String(n.value))},onClickLiteItem:t=>{e.value.push(`clickLite:`+String(t.type)+`:`+String(t.value))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem
              data-testid="guard-active"
              icon="home"
              label="Active"
              :index="0"
              value="fallback"
              :detail="{ source: 'rail' }"
              tabindex="0"
              @click="onClickItem"
              @click-lite="onClickLiteItem"
            />
            <D1NavigationRailItem
              data-testid="guard-disabled"
              label="Disabled"
              value="blocked-disabled"
              disabled
              @click="onClickItem"
              @click-lite="onClickLiteItem"
            />
            <D1NavigationRailItem
              data-testid="guard-readonly"
              label="Readonly"
              value="blocked-readonly"
              readonly
              @click="onClickItem"
              @click-lite="onClickLiteItem"
            />
            <D1NavigationRailItem
              data-testid="guard-loading"
              label="Loading"
              value="blocked-loading"
              loading
              @click="onClickItem"
              @click-lite="onClickLiteItem"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="guard-event-log">{{ eventLog.join('|') }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=e.querySelector(`[data-testid="guard-active"]`),r=n?.querySelector(`.d1-navigationRailItem__icon`),i=e.querySelector(`[data-testid="guard-disabled"]`),a=e.querySelector(`[data-testid="guard-readonly"]`),o=e.querySelector(`[data-testid="guard-loading"]`),s=e.querySelector(`[data-testid="guard-event-log"]`);await t(`Click disabled, readonly and loading items (suppressed)`,async()=>{await O.click(i),await O.click(a),await O.click(o)}),await D(s).toHaveTextContent(``),await t(`Click active item icon and verify value=fallback precedence`,async()=>{await O.click(r??n)}),await D(s).toHaveTextContent(`click:icon:fallback|clickLite:icon:fallback`),await t(`Activate active item via Enter key`,async()=>{n?.focus(),await O.keyboard(`{Enter}`)}),await D(s).toHaveTextContent(`click:icon:fallback|clickLite:icon:fallback|click:click:fallback|clickLite:click:fallback`)}},B=[`NavigationRailItem`,`NavigationRailItemBasic`,`NavigationRailItemSkeleton`,`NavigationRailItemEvents`,`NavigationRailItemExpose`,`NavigationRailItemSlots`,`NavigationRailItemTestStatesAndCombinations`,`NavigationRailItemTestIconsAndBadges`,`NavigationRailItemTestTagsLinksAndAria`,`NavigationRailItemTestEventsAndGuards`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    badge: '',
    icon: '',
    badgeDot: true
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1NavigationRailItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem icon="home" label="Home"/>
            <D1NavigationRailItem icon="explore" label="Explore" selected/>
            <D1NavigationRailItem icon="notifications" label="Alerts" :badge="5"/>
            <D1NavigationRailItem label="Updates" badge="New"/>
            <D1NavigationRailItem icon="mail" label="Inbox" badge-dot/>
            <D1NavigationRailItem icon="sync" label="Sync" loading/>
            <D1NavigationRailItem icon="lock" label="Locked" disabled/>
            <D1NavigationRailItem icon="settings" label="Settings" divider/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-navigationRailItem')
    await expect(items.length).toBe(8)

    await expect(items[0].querySelector('.d1-navigationRailItem__icon')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-navigationRailItem__label')).toHaveTextContent('Home')

    await expect(items[1]).toHaveClass('d1-navigationRailItem--selected')
    await expect(items[1]).toHaveAttribute('aria-selected', 'true')

    await expect(items[2].querySelector('.d1-navigationRailItem__context')).toBeInTheDocument()
    await expect(items[2].querySelector('.d1-navigationRailItem__context .d1-navigationRailItem__badge')).toHaveTextContent('5')

    await expect(items[3].querySelector('.d1-navigationRailItem__contextLine')).toBeInTheDocument()
    await expect(items[3].querySelector('.d1-navigationRailItem__contextLine .d1-navigationRailItem__badge')).toHaveTextContent('New')

    await expect(items[4].querySelector('.d1-navigationRailItem__context .d1-navigationRailItem__badge')).toBeInTheDocument()

    await expect(items[5].querySelector('.d1-navigationRailItem__loading')).toBeInTheDocument()
    await expect(items[5]).toHaveAttribute('aria-disabled', 'true')

    await expect(items[6]).toHaveAttribute('aria-disabled', 'true')

    await expect(items[7]).toHaveAttribute('data-divider', 'active')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка скелетона',
  render: () => ({
    components: { D1NavigationRailItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem
              :is-skeleton="true"
              icon="home"
              badge="5"
            >Home</D1NavigationRailItem>
            <D1NavigationRailItem
              :is-skeleton="true"
              icon="settings"
            >Navigation Rail Item Label Example</D1NavigationRailItem>
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-navigationRailItem')
    await expect(items.length).toBe(2)

    await expect(items[0].querySelector('.d1-navigationRailItem__label')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-navigationRailItem__label')?.className).toContain('skeleton__textVariant')
    await expect(items[0].querySelector('.d1-navigationRailItem__icon')).toBeInTheDocument()
    await expect(items[1].querySelector('.d1-navigationRailItem__label')?.className).toContain('skeleton__textVariant')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'События (click и clickLite)',
  render: () => ({
    components: { D1NavigationRailItem },
    setup() {
      const clickCount = ref<number>(0)
      const clickLiteCount = ref<number>(0)
      const lastEventSummary = ref<string>('none')

      const onClickItem = (_event: MouseEvent, payload: EventClickValue) => {
        clickCount.value++
        lastEventSummary.value = 'click:' + String(payload.value) + ':' + String(payload.type) + ':' + JSON.stringify(payload.detail)
      }

      const onClickLiteItem = (payload: EventClickValue) => {
        clickLiteCount.value++
        if (lastEventSummary.value === 'none') {
          lastEventSummary.value = 'clickLite:' + String(payload.value)
        }
      }

      return {
        clickCount,
        clickLiteCount,
        lastEventSummary,
        onClickItem,
        onClickLiteItem
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem
              data-testid="rail-event-item"
              icon="home"
              label="Dashboard"
              value="dashboard"
              :detail="{ section: 'overview' }"
              @click="onClickItem"
              @click-lite="onClickLiteItem"
            />
          </div>
          <div class="wiki-storybook-card">
            <div>Clicks: <span data-testid="event-click-count">{{ clickCount }}</span></div>
            <div>Lite clicks: <span data-testid="event-click-lite-count">{{ clickLiteCount }}</span></div>
            <div>Payload: <span data-testid="event-output">{{ lastEventSummary }}</span></div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const itemElement = canvasElement.querySelector<HTMLElement>('[data-testid="rail-event-item"]')
    const clickCountElement = canvasElement.querySelector<HTMLElement>('[data-testid="event-click-count"]')
    const clickLiteCountElement = canvasElement.querySelector<HTMLElement>('[data-testid="event-click-lite-count"]')
    const outputElement = canvasElement.querySelector<HTMLElement>('[data-testid="event-output"]')

    await expect(clickCountElement).toHaveTextContent('0')
    await expect(clickLiteCountElement).toHaveTextContent('0')

    await step('Click navigation rail item', async () => {
      await userEvent.click(itemElement!)
    })

    await expect(clickCountElement).toHaveTextContent('1')
    await expect(clickLiteCountElement).toHaveTextContent('1')
    await expect(outputElement).toHaveTextContent('click:dashboard:')
    await expect(outputElement).toHaveTextContent('"section":"overview"')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Экспонируемые методы (getValue и getDetail)',
  render: () => ({
    components: { D1NavigationRailItem },
    setup() {
      const itemReference = ref<NavigationRailItemExposeType | null>(null)
      const exposedResult = ref<string>('not checked')

      const readExposedData = () => {
        exposedResult.value = JSON.stringify({
          value: itemReference.value?.getValue?.(),
          detail: itemReference.value?.getDetail?.()
        })
      }

      return {
        itemReference,
        exposedResult,
        readExposedData
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem
              ref="itemReference"
              icon="folder"
              label="Projects"
              value="rail-projects"
              :detail="{ section: 'workspace', priority: 1 }"
            />
            <button
              class="wiki-storybook-button"
              type="button"
              data-testid="inspect-expose-button"
              @click="readExposedData"
            >
              Inspect expose
            </button>
          </div>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ exposedResult }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const inspectButton = canvasElement.querySelector<HTMLButtonElement>('[data-testid="inspect-expose-button"]')
    const outputElement = canvasElement.querySelector<HTMLElement>('[data-testid="expose-output"]')

    await step('Inspect exposed getValue and getDetail', async () => {
      await userEvent.click(inspectButton!)
    })

    await expect(outputElement).toHaveTextContent('"value":"rail-projects"')
    await expect(outputElement).toHaveTextContent('"section":"workspace"')
    await expect(outputElement).toHaveTextContent('"priority":1')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1NavigationRailItem },
    template: \`
        
        <D1NavigationRailItem data-testid="rail-slots-item">
          <template #leading>
            <span data-testid="slot-leading">Leading slot</span>
          </template>
          <template #default>
            <span data-testid="slot-default">Default slot</span>
          </template>
          <template #body>
            <span data-testid="slot-body">Body slot</span>
          </template>
        </D1NavigationRailItem>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector<HTMLElement>('[data-testid="rail-slots-item"]')
    const leadingElement = canvasElement.querySelector<HTMLElement>('[data-testid="slot-leading"]')
    const defaultElement = canvasElement.querySelector<HTMLElement>('.d1-navigationRailItem__label [data-testid="slot-default"]')
    const bodyElement = canvasElement.querySelector<HTMLElement>('[data-testid="slot-body"]')

    await expect(rootElement).toBeInTheDocument()
    await expect(leadingElement).toHaveTextContent('Leading slot')
    await expect(defaultElement).toHaveTextContent('Default slot')
    await expect(bodyElement).toHaveTextContent('Body slot')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, загрузка, разделитель и комбинации свойств',
  render: () => ({
    components: { D1NavigationRailItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem data-testid="state-focus" label="Focus" focus/>
            <D1NavigationRailItem data-testid="state-open" label="Open" open/>
            <D1NavigationRailItem data-testid="state-selected-child" label="Selected child" selected-child/>
            <D1NavigationRailItem data-testid="state-selected" label="Selected" selected/>
            <D1NavigationRailItem data-testid="state-disabled" label="Disabled" disabled/>
            <D1NavigationRailItem data-testid="state-readonly" label="Readonly" readonly/>
            <D1NavigationRailItem data-testid="state-divider" label="Divider" divider/>
            <D1NavigationRailItem data-testid="state-loading-boolean" label="Loading boolean" loading/>
            <D1NavigationRailItem data-testid="state-loading-object" label="Loading object" :loading="{ visible: true }"/>
            <D1NavigationRailItem data-testid="state-disabled-selected" label="Disabled selected" disabled selected/>
            <D1NavigationRailItem data-testid="state-readonly-selected" label="Readonly selected" readonly selected/>
            <D1NavigationRailItem data-testid="state-loading-disabled" label="Loading disabled" loading disabled/>
            <D1NavigationRailItem data-testid="state-focus-open-child" label="Focus open child" focus open selected-child/>
            <D1NavigationRailItem data-testid="state-divider-disabled-selected" label="Divider disabled selected" divider disabled selected/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const focusItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-focus"]')
    const openItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-open"]')
    const selectedChildItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-selected-child"]')
    const selectedItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-selected"]')
    const disabledItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-disabled"]')
    const readonlyItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-readonly"]')
    const dividerItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-divider"]')
    const loadingBooleanItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-loading-boolean"]')
    const loadingObjectItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-loading-object"]')
    const disabledSelectedItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-disabled-selected"]')
    const readonlySelectedItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-readonly-selected"]')
    const loadingDisabledItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-loading-disabled"]')
    const focusOpenChildItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-focus-open-child"]')
    const dividerDisabledSelectedItem = canvasElement.querySelector<HTMLElement>('[data-testid="state-divider-disabled-selected"]')

    await expect(focusItem).toHaveClass('d1-navigationRailItem--focus')
    await expect(openItem).toHaveClass('d1-navigationRailItem--open')
    await expect(selectedChildItem).toHaveClass('d1-navigationRailItem--selectedChild')
    await expect(selectedItem).toHaveClass('d1-navigationRailItem--selected')
    await expect(selectedItem).toHaveAttribute('aria-selected', 'true')

    await expect(disabledItem).toHaveClass('d1-navigationRailItem--disabled')
    await expect(disabledItem).toHaveAttribute('aria-disabled', 'true')

    await expect(readonlyItem).toHaveClass('d1-navigationRailItem--readonly')
    await expect(readonlyItem).not.toHaveAttribute('aria-disabled')

    await expect(dividerItem).toHaveClass('d1-navigationRailItem--divider')
    await expect(dividerItem).toHaveAttribute('data-divider', 'active')

    await expect(loadingBooleanItem?.querySelector('.d1-navigationRailItem__loading')).toBeInTheDocument()
    await expect(loadingBooleanItem).toHaveAttribute('aria-disabled', 'true')

    await expect(loadingObjectItem?.querySelector('.d1-navigationRailItem__loading')).toBeInTheDocument()
    await expect(loadingObjectItem).toHaveAttribute('aria-disabled', 'true')

    await expect(disabledSelectedItem).toHaveClass('d1-navigationRailItem--disabled')
    await expect(disabledSelectedItem).toHaveClass('d1-navigationRailItem--selected')
    await expect(disabledSelectedItem).toHaveAttribute('aria-selected', 'true')
    await expect(disabledSelectedItem).toHaveAttribute('aria-disabled', 'true')

    await expect(readonlySelectedItem).toHaveClass('d1-navigationRailItem--readonly')
    await expect(readonlySelectedItem).toHaveClass('d1-navigationRailItem--selected')
    await expect(readonlySelectedItem).toHaveAttribute('aria-selected', 'true')
    await expect(readonlySelectedItem).not.toHaveAttribute('aria-disabled')

    await expect(loadingDisabledItem?.querySelector('.d1-navigationRailItem__loading')).toBeInTheDocument()
    await expect(loadingDisabledItem).toHaveClass('d1-navigationRailItem--disabled')
    await expect(loadingDisabledItem).toHaveAttribute('aria-disabled', 'true')

    await expect(focusOpenChildItem).toHaveClass('d1-navigationRailItem--focus')
    await expect(focusOpenChildItem).toHaveClass('d1-navigationRailItem--open')
    await expect(focusOpenChildItem).toHaveClass('d1-navigationRailItem--selectedChild')

    await expect(dividerDisabledSelectedItem).toHaveClass('d1-navigationRailItem--divider')
    await expect(dividerDisabledSelectedItem).toHaveClass('d1-navigationRailItem--disabled')
    await expect(dividerDisabledSelectedItem).toHaveClass('d1-navigationRailItem--selected')
    await expect(dividerDisabledSelectedItem).toHaveAttribute('data-divider', 'active')
    await expect(dividerDisabledSelectedItem).toHaveAttribute('aria-disabled', 'true')
    await expect(dividerDisabledSelectedItem).toHaveAttribute('aria-selected', 'true')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Иконки, бейджи, обёртки контекста, ID и нулевые значения',
  render: () => ({
    components: { D1NavigationRailItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem data-testid="icon-only" icon="home" label="Home"/>
            <D1NavigationRailItem data-testid="icon-and-badge" icon="notifications" :badge="9" label="Notifications"/>
            <D1NavigationRailItem data-testid="badge-only" badge="NEW" label="Updates"/>
            <D1NavigationRailItem data-testid="icon-and-dot" icon="mail" badge-dot label="Inbox"/>
            <D1NavigationRailItem data-testid="dot-only" badge-dot label="News"/>
            <D1NavigationRailItem
              data-testid="icon-modifiers"
              icon="arrow_forward"
              icon-turn
              icon-hide
              icon-dir
              icon-palette
              :icon-attrs="{ 'data-custom-icon': 'icon-value' }"
              badge="1"
              :badge-attrs="{ 'data-custom-badge': 'badge-value' }"
              label="Icon modifiers"
              label-id="custom-rail-label"
            />
            <D1NavigationRailItem
              data-testid="zero-values"
              :label="0"
              :badge="0"
              :index="0"
              value="fallback-value"
              :list-id="0"
              :tabindex="0"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const iconOnlyItem = canvasElement.querySelector<HTMLElement>('[data-testid="icon-only"]')
    const iconAndBadgeItem = canvasElement.querySelector<HTMLElement>('[data-testid="icon-and-badge"]')
    const badgeOnlyItem = canvasElement.querySelector<HTMLElement>('[data-testid="badge-only"]')
    const iconAndDotItem = canvasElement.querySelector<HTMLElement>('[data-testid="icon-and-dot"]')
    const dotOnlyItem = canvasElement.querySelector<HTMLElement>('[data-testid="dot-only"]')
    const iconModifiersItem = canvasElement.querySelector<HTMLElement>('[data-testid="icon-modifiers"]')
    const zeroValuesItem = canvasElement.querySelector<HTMLElement>('[data-testid="zero-values"]')

    await expect(iconOnlyItem?.querySelector('.d1-navigationRailItem__context')).toBeNull()
    await expect(iconOnlyItem?.querySelector('.d1-navigationRailItem__contextLine')).toBeNull()
    await expect(iconOnlyItem?.querySelector('.d1-navigationRailItem__icon')).toBeInTheDocument()
    await expect(iconOnlyItem?.querySelector('.d1-navigationRailItem__label')).toHaveTextContent('Home')

    await expect(iconAndBadgeItem?.querySelector('.d1-navigationRailItem__context .d1-navigationRailItem__icon')).toBeInTheDocument()
    await expect(iconAndBadgeItem?.querySelector('.d1-navigationRailItem__context .d1-navigationRailItem__badge')).toHaveTextContent('9')
    await expect(iconAndBadgeItem?.querySelector('.d1-navigationRailItem__contextLine')).toBeNull()

    await expect(badgeOnlyItem?.querySelector('.d1-navigationRailItem__context')).toBeNull()
    await expect(badgeOnlyItem?.querySelector('.d1-navigationRailItem__contextLine .d1-navigationRailItem__label')).toHaveTextContent('Updates')
    await expect(badgeOnlyItem?.querySelector('.d1-navigationRailItem__contextLine .d1-navigationRailItem__badge')).toHaveTextContent('NEW')

    await expect(iconAndDotItem?.querySelector('.d1-navigationRailItem__context .d1-navigationRailItem__badge')).toBeInTheDocument()
    await expect(dotOnlyItem?.querySelector('.d1-navigationRailItem__contextLine .d1-navigationRailItem__badge')).toBeInTheDocument()

    const modifiedIcon = iconModifiersItem?.querySelector<HTMLElement>('.d1-navigationRailItem__icon')
    const modifiedBadge = iconModifiersItem?.querySelector<HTMLElement>('.d1-navigationRailItem__badge')
    const customLabel = iconModifiersItem?.querySelector<HTMLElement>('#custom-rail-label')
    await expect(modifiedIcon).toHaveAttribute('data-custom-icon', 'icon-value')
    await expect(modifiedIcon?.className).toContain('--turn')
    await expect(modifiedIcon?.className).toContain('--hide')
    await expect(modifiedBadge).toHaveAttribute('data-custom-badge', 'badge-value')
    await expect(customLabel).toHaveTextContent('Icon modifiers')

    await expect(zeroValuesItem).toHaveAttribute('data-value', '0')
    await expect(zeroValuesItem).toHaveAttribute('data-list-id', '0')
    await expect(zeroValuesItem).toHaveAttribute('tabindex', '0')
    await expect(zeroValuesItem?.querySelector('.d1-navigationRailItem__label')).toHaveTextContent('0')
    await expect(zeroValuesItem?.querySelector('.d1-navigationRailItem__badge')).toHaveTextContent('0')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Теги, ссылки, ARIA-роли и метаданные',
  render: () => ({
    components: { D1NavigationRailItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem data-testid="tag-default" label="Default div"/>
            <D1NavigationRailItem data-testid="tag-button" tag="button" label="Button tag" value="btn-val" parent="rail-group" :list-id="7"/>
            <D1NavigationRailItem data-testid="tag-href" href="#rail-section" label="Href link"/>
            <D1NavigationRailItem data-testid="tag-to" to="/rail-route" label="Router link"/>
            <D1NavigationRailItem data-testid="tag-override" tag="li" href="#ignored-tag" label="Tag override"/>
            <D1NavigationRailItem data-testid="aria-custom" role="menuitem" tabindex="0" selected index="idx-1" value="val-1" label="Menuitem role"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const defaultItem = canvasElement.querySelector<HTMLElement>('[data-testid="tag-default"]')
    const buttonItem = canvasElement.querySelector<HTMLElement>('[data-testid="tag-button"]')
    const hrefItem = canvasElement.querySelector<HTMLElement>('[data-testid="tag-href"]')
    const toItem = canvasElement.querySelector<HTMLElement>('[data-testid="tag-to"]')
    const overrideItem = canvasElement.querySelector<HTMLElement>('[data-testid="tag-override"]')
    const ariaCustomItem = canvasElement.querySelector<HTMLElement>('[data-testid="aria-custom"]')

    await expect(defaultItem?.tagName.toLowerCase()).toBe('div')
    await expect(defaultItem).toHaveAttribute('role', 'option')
    await expect(defaultItem).toHaveAttribute('tabindex', '-1')
    await expect(defaultItem).toHaveAttribute('aria-selected', 'false')

    await expect(buttonItem?.tagName.toLowerCase()).toBe('button')
    await expect(buttonItem).toHaveAttribute('data-value', 'btn-val')
    await expect(buttonItem).toHaveAttribute('data-parent', 'rail-group')
    await expect(buttonItem).toHaveAttribute('data-list-id', '7')

    await expect(hrefItem?.tagName.toLowerCase()).toBe('a')
    await expect(hrefItem).toHaveAttribute('href', '#rail-section')

    await expect(toItem?.tagName.toLowerCase()).toBe('a')

    await expect(overrideItem?.tagName.toLowerCase()).toBe('li')
    await expect(overrideItem).toHaveAttribute('href', '#ignored-tag')

    await expect(ariaCustomItem).toHaveAttribute('role', 'menuitem')
    await expect(ariaCustomItem).toHaveAttribute('tabindex', '0')
    await expect(ariaCustomItem).toHaveAttribute('aria-selected', 'true')
    await expect(ariaCustomItem).toHaveAttribute('data-value', 'idx-1')
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События клика, Enter, приоритет value и защита состояний',
  render: () => ({
    components: { D1NavigationRailItem },
    setup() {
      const eventLog = ref<string[]>([])

      const onClickItem = (_event: MouseEvent, payload: EventClickValue) => {
        eventLog.value.push('click:' + String(payload.type) + ':' + String(payload.value))
      }

      const onClickLiteItem = (payload: EventClickValue) => {
        eventLog.value.push('clickLite:' + String(payload.type) + ':' + String(payload.value))
      }

      return {
        eventLog,
        onClickItem,
        onClickLiteItem
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1NavigationRailItem
              data-testid="guard-active"
              icon="home"
              label="Active"
              :index="0"
              value="fallback"
              :detail="{ source: 'rail' }"
              tabindex="0"
              @click="onClickItem"
              @click-lite="onClickLiteItem"
            />
            <D1NavigationRailItem
              data-testid="guard-disabled"
              label="Disabled"
              value="blocked-disabled"
              disabled
              @click="onClickItem"
              @click-lite="onClickLiteItem"
            />
            <D1NavigationRailItem
              data-testid="guard-readonly"
              label="Readonly"
              value="blocked-readonly"
              readonly
              @click="onClickItem"
              @click-lite="onClickLiteItem"
            />
            <D1NavigationRailItem
              data-testid="guard-loading"
              label="Loading"
              value="blocked-loading"
              loading
              @click="onClickItem"
              @click-lite="onClickLiteItem"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="guard-event-log">{{ eventLog.join('|') }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const activeItem = canvasElement.querySelector<HTMLElement>('[data-testid="guard-active"]')
    const activeIcon = activeItem?.querySelector<HTMLElement>('.d1-navigationRailItem__icon')
    const disabledItem = canvasElement.querySelector<HTMLElement>('[data-testid="guard-disabled"]')
    const readonlyItem = canvasElement.querySelector<HTMLElement>('[data-testid="guard-readonly"]')
    const loadingItem = canvasElement.querySelector<HTMLElement>('[data-testid="guard-loading"]')
    const logElement = canvasElement.querySelector<HTMLElement>('[data-testid="guard-event-log"]')

    await step('Click disabled, readonly and loading items (suppressed)', async () => {
      await userEvent.click(disabledItem!)
      await userEvent.click(readonlyItem!)
      await userEvent.click(loadingItem!)
    })
    await expect(logElement).toHaveTextContent('')

    await step('Click active item icon and verify value=fallback precedence', async () => {
      await userEvent.click(activeIcon ?? activeItem!)
    })
    await expect(logElement).toHaveTextContent('click:icon:fallback|clickLite:icon:fallback')

    await step('Activate active item via Enter key', async () => {
      activeItem?.focus()
      await userEvent.keyboard('{Enter}')
    })
    await expect(logElement).toHaveTextContent('click:icon:fallback|clickLite:icon:fallback|click:click:fallback|clickLite:click:fallback')
  }
}`,...z.parameters?.docs?.source}}}})))()}export{P as a,V as c,N as i,w as l,A as n,M as o,j as r,F as s,E as t,T as u};