import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{n as p,t as m}from"./D1Skeleton-F1XB6x8C.js";import{i as h,n as g,r as _,t as v}from"./D1NavigationItem-4XbNZtdI.js";var y,b,x,S;function C(){return(C=e((()=>{f(),h(),y=[{name:`badge`,type:`string | number | ConstrBind<BadgeProps>`},{name:`badgeAttrs`,type:`ConstrBind<BadgeProps>`},{name:`badgeDot`,type:`boolean`},{name:`caption`,type:`string | number`},{name:`captionDecorative`,type:`boolean`},{name:`checkboxAttrs`,type:`ConstrBind<CheckboxProps>`},{name:`controlPosition`,type:`string`,option:[`start`,`end`,`autoSm`,`autoMd`,`autoLg`,`autoXl`,`auto2xl`]},{name:`dense`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`divider`,type:`boolean`},{name:`fill`,type:`string`,option:[`custom`]},{name:`filterMode`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`highlight`,type:`string`},{name:`highlightLengthStart`,type:`number`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAlign`,type:`string`,option:[`center`,`edge`]},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconCheckbox`,type:`IconValue<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTop`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`lazy`,type:`boolean`},{name:`lazyCacheHeight`,type:`boolean`},{name:`lazyMargin`,type:`string`},{name:`listId`,type:`number`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`open`,type:`boolean`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`parent`,type:`string`},{name:`prefix`,type:`string | number`},{name:`prefixId`,type:`string`},{name:`radioAttrs`,type:`ConstrBind<RadioProps>`},{name:`readonly`,type:`boolean`},{name:`role`,type:`string`},{name:`search`,type:`string`},{name:`selected`,type:`boolean`},{name:`selectedChild`,type:`boolean`},{name:`selectionStyle`,type:`string`,option:[`checkbox`,`none`,`radio`,`checkmark`]},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`suffix`,type:`string | number`},{name:`suffixId`,type:`string`},{name:`tabindex`,type:`string | number`},{name:`tag`,type:`string`,option:[`button`,`a`,`span`,`li`,`div`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`type`,type:`string`},{name:`value`,type:`any`}],b=[{name:`body`,description:`Slot for the list item body/ Слот для содержимого элемента списка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`caption`,description:`Caption slot/ Слот заголовка`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`leading`,description:`Slot for the leading element/ Слот для ведущего элемента`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`prefix`,description:`Prefix slot/ Слот префикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`suffix`,description:`Suffix slot/ Слот суффикса`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for the trailing element/ Слот для замыкающего элемента`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]}],S={component:`NavigationItem`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=e((()=>{c(),u(),C(),w=new s(S.component,S.props,S.defaults,S.wikiDesign,d,o)})))()}var E=t({NavigationItem:()=>j,NavigationItemBasic:()=>M,NavigationItemEvents:()=>L,NavigationItemExpose:()=>R,NavigationItemFill:()=>P,NavigationItemHighlight:()=>N,NavigationItemSkeleton:()=>F,NavigationItemSlots:()=>I,NavigationItemTestIconsBadgesAndNumericZero:()=>B,NavigationItemTestLazy:()=>H,NavigationItemTestStatesAndSelection:()=>z,NavigationItemTestTagsAriaFilterAndKeyboard:()=>V,__namedExportsOrder:()=>U,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{i(),g(),T(),p(),r(),a(),{expect:D,userEvent:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/NavigationItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:e=>({components:{D1NavigationItem:v},setup:()=>({args:e}),template:`
      <D1NavigationItem v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-navigationItem`);await D(t).toBeInTheDocument()}},M={name:`Базовые`,render:()=>({components:{D1NavigationItem:v},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1NavigationItem>Simple Item</D1NavigationItem>
            <D1NavigationItem icon="home">Home</D1NavigationItem>
            <D1NavigationItem description="Additional information">Item with Description</D1NavigationItem>
            <D1NavigationItem focus>Focus</D1NavigationItem>
            <D1NavigationItem open>Open</D1NavigationItem>
            <D1NavigationItem selected>Selected</D1NavigationItem>
            <D1NavigationItem selectedChild>Selected Child</D1NavigationItem>
            <D1NavigationItem disabled>Disabled</D1NavigationItem>
            <D1NavigationItem readonly>Readonly</D1NavigationItem>
            <D1NavigationItem prefix="01" suffix="Info">With Prefix & Suffix</D1NavigationItem>
            <D1NavigationItem caption="Caption" description="Description text here">Full Content</D1NavigationItem>
            <D1NavigationItem icon="star" badge="new">Icon with Badge</D1NavigationItem>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-navigationItem`);await D(t.length).toBe(12),await D(t[0].tagName).toBe(`A`),await D(t[0].querySelector(`.d1-navigationItem__label`)).toHaveTextContent(`Simple Item`),await D(t[2]).toHaveClass(`d1-navigationItem--description`),await D(t[3]).toHaveClass(`d1-navigationItem--focus`),await D(t[4]).toHaveClass(`d1-navigationItem--open`),await D(t[5]).toHaveClass(`d1-navigationItem--selected`),await D(t[6]).toHaveClass(`d1-navigationItem--selectedChild`),await D(t[7]).toHaveAttribute(`aria-disabled`,`true`),await D(t[8]).toHaveClass(`d1-navigationItem--readonly`),await D(t[9].querySelector(`.d1-navigationItem__prefix`)).toHaveTextContent(`01`),await D(t[9].querySelector(`.d1-navigationItem__suffix`)).toHaveTextContent(`Info`),await D(t[10].querySelector(`.d1-navigationItem__caption`)).toHaveTextContent(`Caption`),await D(t[11].querySelector(`.d1-navigationItem__badge`)).toHaveTextContent(`new`)}},N={name:`Выделение`,render:()=>({components:{D1NavigationItem:v},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1NavigationItem highlight="nav" label="Navigation link item"/>
            <D1NavigationItem highlight="set" :highlightLengthStart="3" label="Settings panel"/>
            <D1NavigationItem highlight="se" :highlightLengthStart="3" label="Settings without highlighting (too short)"/>
            <D1NavigationItem highlight="example" :highlightLengthStart="2" label="Example navigation label"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-navigationItem`);await D(t.length).toBe(4),await D(t[0].querySelector(`.d1-navigationItem__highlight`)).toHaveTextContent(`Nav`),await D(t[1].querySelector(`.d1-navigationItem__highlight`)).toHaveTextContent(`Set`),await D(t[2].querySelector(`.d1-navigationItem__highlight`)).toBeNull(),await D(t[3].querySelector(`.d1-navigationItem__highlight`)).toHaveTextContent(`Example`)}},P={name:`Заливка`,render:()=>({components:{D1NavigationItem:v},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1NavigationItem label="Default fill"/>
            <D1NavigationItem fill="#ff0000" label="Red fill"/>
            <D1NavigationItem fill="rgb(0, 128, 255)" label="Blue fill"/>
            <D1NavigationItem fill="rgba(255, 165, 0, 0.7)" label="Orange transparent fill"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-navigationItem`);await D(t.length).toBe(4),await D(t[0]).not.toHaveClass(`d1-navigationItem--fill--custom`),await D(t[1]).toHaveClass(`d1-navigationItem--fill--custom`),await D(t[2]).toHaveClass(`d1-navigationItem--fill--custom`),await D(t[3]).toHaveClass(`d1-navigationItem--fill--custom`)}},F={name:`Загрузка скелетона`,render:()=>({components:{D1NavigationItem:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <D1NavigationItem
            :isSkeleton="true"
            caption="Caption"
            description="Short desc."
          >Item A</D1NavigationItem>
          <D1NavigationItem
            :isSkeleton="true"
            caption="Caption"
            description="A bit longer description for the navigation item component."
          >Navigation Item Label Example</D1NavigationItem>
          <D1NavigationItem
            :isSkeleton="true"
            caption="Caption"
            description="This is a much longer description to demonstrate how the skeleton adapts to different content lengths in the navigation item."
          >Very Long Navigation Item Label Example for Skeleton</D1NavigationItem>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-navigationItem`);await D(t.length).toBe(3),await D(t[0].querySelector(`.d1-navigationItem__label`)).toBeInTheDocument(),await D(t[0].querySelector(`.d1-navigationItem__description`)).toBeInTheDocument(),await D(t[0].querySelector(`.d1-navigationItem__caption`)).toBeInTheDocument()}},I={name:`Слоты`,render:()=>({components:{D1NavigationItem:v},template:`
        
        <D1NavigationItem>
          <template #leading>
            <span data-testid="slot-leading">L</span>
          </template>
          <template #prefix>
            <span data-testid="slot-prefix">[PRE]</span>
          </template>
          <template #default>
            <span data-testid="slot-default">Default label slot</span>
          </template>
          <template #caption>
            <span data-testid="slot-caption">Caption</span>
          </template>
          <template #suffix>
            <span data-testid="slot-suffix">SUF</span>
          </template>
          <template #description>
            <span data-testid="slot-description">Description slot</span>
          </template>
          <template #body>
            <div data-testid="slot-body">Extra body slot</div>
          </template>
          <template #trailing>
            <span data-testid="slot-trailing">Trailing</span>
          </template>
        </D1NavigationItem>
      
    `}),play:async({canvasElement:e})=>{await D(e.querySelector(`[data-testid="slot-leading"]`)).toHaveTextContent(`L`),await D(e.querySelector(`.d1-navigationItem__prefix [data-testid="slot-prefix"]`)).toHaveTextContent(`[PRE]`),await D(e.querySelector(`.d1-navigationItem__label [data-testid="slot-default"]`)).toHaveTextContent(`Default label slot`),await D(e.querySelector(`.d1-navigationItem__caption [data-testid="slot-caption"]`)).toHaveTextContent(`Caption`),await D(e.querySelector(`.d1-navigationItem__suffix [data-testid="slot-suffix"]`)).toHaveTextContent(`SUF`),await D(e.querySelector(`.d1-navigationItem__description [data-testid="slot-description"]`)).toHaveTextContent(`Description slot`),await D(e.querySelector(`.d1-navigationItem__body [data-testid="slot-body"]`)).toHaveTextContent(`Extra body slot`),await D(e.querySelector(`.d1-navigationItem__trailing [data-testid="slot-trailing"]`)).toHaveTextContent(`Trailing`)}},L={name:`События (click и clickLite)`,render:()=>({components:{D1NavigationItem:v},setup(){let e=n(`none`),t=n(`none`);return{lastClickText:e,lastClickLiteText:t,onClickItem:(t,n)=>{e.value=`click:`+String(n.value)+`:`+String(n.type)},onClickLiteItem:e=>{t.value=`clickLite:`+String(e.value)+`:`+String(e.type)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NavigationItem
            label="Clickable Navigation Item"
            icon="home"
            iconTrailing="arrow_forward"
            value="nav-42"
            :detail="{ section: 'sidebar' }"
            @click="onClickItem"
            @click-lite="onClickLiteItem"
          />
          <div class="wiki-storybook-card" data-testid="event-click-output">{{ lastClickText }}</div>
          <div class="wiki-storybook-card" data-testid="event-click-lite-output">{{ lastClickLiteText }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-navigationItem`),n=e.querySelector(`[data-testid="event-click-output"]`),r=e.querySelector(`[data-testid="event-click-lite-output"]`);await O.click(t),await D(n).toHaveTextContent(`click:nav-42:click`),await D(r).toHaveTextContent(`clickLite:nav-42:click`);let i=e.querySelector(`[data-event-type="icon-trailing"]`);await D(i).toBeInTheDocument(),await O.click(i),await D(n).toHaveTextContent(`click:nav-42:icon-trailing`),await D(r).toHaveTextContent(`clickLite:nav-42:icon-trailing`)}},R={name:`Экспонируемые методы (getValue и getDetail)`,render:()=>({components:{D1NavigationItem:v},setup(){let e=n(null),t=n(`not checked`);return{itemReference:e,exposedResult:t,readExposedData:()=>{t.value=JSON.stringify({value:e.value?.getValue?.(),detail:e.value?.getDetail?.()})}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="readExposedData">Inspect expose</button>
            <div class="wiki-storybook-card" data-testid="expose-output">{{ exposedResult }}</div>
          </div>
          <D1NavigationItem
            ref="itemReference"
            label="Exposed Navigation Item"
            value="nav-exposed"
            :detail="{ section: 'sidebar', role: 'editor' }"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`button`),n=e.querySelector(`[data-testid="expose-output"]`);await O.click(t),await D(n).toHaveTextContent(`"value":"nav-exposed"`),await D(n).toHaveTextContent(`"section":"sidebar"`),await D(n).toHaveTextContent(`"role":"editor"`)}},z={name:`Тест: Состояния, разделители, загрузка, блокировка кликов и стили выбора`,render:()=>({components:{D1NavigationItem:v},setup(){let e=n(0);return{blockedClickCount:e,onBlockedClick:(t,n)=>{e.value+=1},onBlockedClickLite:t=>{e.value+=1}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NavigationItem label="Open focus selectedChild" open focus selectedChild/>
          <D1NavigationItem
            data-testid="disabled-selected-item"
            label="Disabled selected"
            disabled
            selected
            @click="onBlockedClick"
            @click-lite="onBlockedClickLite"
          />
          <D1NavigationItem label="Readonly selected" readonly selected/>
          <D1NavigationItem
            data-testid="loading-selected-item"
            label="Loading selected"
            loading
            selected
            @click="onBlockedClick"
            @click-lite="onBlockedClickLite"
          />
          <D1NavigationItem label="Divider disabled" divider disabled/>
          <D1NavigationItem label="Checkbox start" selectionStyle="checkbox" controlPosition="start" selected :checkboxAttrs="{ name: 'navigation-checkbox-1' }"/>
          <D1NavigationItem label="Radio end" selectionStyle="radio" controlPosition="end" selected :radioAttrs="{ name: 'navigation-radio-1' }"/>
          <D1NavigationItem label="Checkmark selected" selectionStyle="checkmark" selected iconCheckbox="check"/>
          <D1NavigationItem label="Checkmark unselected" selectionStyle="checkmark" :selected="false" iconCheckbox="check"/>
          <div class="wiki-storybook-card" data-testid="blocked-click-count">{{ blockedClickCount }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-navigationItem`);await D(t.length).toBe(9),await D(t[0]).toHaveClass(`d1-navigationItem--open`),await D(t[0]).toHaveClass(`d1-navigationItem--focus`),await D(t[0]).toHaveClass(`d1-navigationItem--selectedChild`),await D(t[1]).toHaveClass(`d1-navigationItem--disabled`),await D(t[1]).toHaveClass(`d1-navigationItem--selected`),await D(t[1]).toHaveAttribute(`aria-disabled`,`true`),await D(t[1]).toHaveAttribute(`aria-selected`,`true`),await D(t[2]).toHaveClass(`d1-navigationItem--readonly`),await D(t[2]).toHaveClass(`d1-navigationItem--selected`),await D(t[3].querySelector(`.d1-navigationItem__loading`)).toBeInTheDocument(),await D(t[3]).toHaveAttribute(`aria-disabled`,`true`),await D(t[4]).toHaveAttribute(`data-divider`,`active`),await D(t[4]).toHaveAttribute(`aria-disabled`,`true`),await D(t[5]).toHaveClass(`d1-navigationItem--selectionStyle`),await D(t[5]).toHaveClass(`d1-navigationItem--selectionStyle--checkbox`),await D(t[5]).toHaveClass(`d1-navigationItem--controlPosition--start`),await D(t[5]).not.toHaveClass(`d1-navigationItem--selected`),await D(t[5].querySelector(`.d1-navigationItem__control`)).toBeInTheDocument(),await D(t[6]).toHaveClass(`d1-navigationItem--selectionStyle--radio`),await D(t[6]).toHaveClass(`d1-navigationItem--controlPosition--end`),await D(t[6].querySelector(`.d1-navigationItem__control`)).toBeInTheDocument(),await D(t[7]).toHaveClass(`d1-navigationItem--selectionStyle--checkmark`),await D(t[7].querySelector(`.d1-navigationItem__control`)).toBeInTheDocument(),await D(t[8]).toHaveClass(`d1-navigationItem--selectionStyle--checkmark`),await D(t[8].querySelector(`.d1-navigationItem__control`)).toBeNull();let n=e.querySelector(`[data-testid="blocked-click-count"]`);await O.click(t[1]),await O.click(t[3]),await D(n).toHaveTextContent(`0`)}},B={name:`Тест: Иконки, выравнивание, флаги, бейджи и числовой ноль`,render:()=>({components:{D1NavigationItem:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NavigationItem
            label="Aligned edge with top icon"
            description="Multi-line context alignment"
            icon="folder"
            iconTrailing="arrow_forward"
            iconAlign="edge"
            iconTop
            iconTurn
            iconDir
            iconPalette
            iconTrailingDirOnly
            iconTrailingTurnOnly
            iconTrailingPalette
            :iconAttrs="{ active: true }"
          />
          <D1NavigationItem
            label="Hidden icon and dot badge"
            icon="star"
            iconHide
            badgeDot
            :badgeAttrs="{ selected: true }"
          />
          <D1NavigationItem
            label="Center aligned icon"
            icon="home"
            iconAlign="center"
            :badge="5"
          />
          <D1NavigationItem
            :label="0"
            :caption="0"
            :description="0"
            :badge="0"
            :value="0"
            :listId="0"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-navigationItem`);await D(t.length).toBe(4),await D(t[0]).toHaveClass(`d1-navigationItem--iconAlign--edge`),await D(t[0]).toHaveClass(`d1-navigationItem--iconTop`),await D(t[0].querySelector(`.d1-navigationItem__icon`)).toBeInTheDocument(),await D(t[0].querySelector(`.d1-navigationItem__trailing`)).toBeInTheDocument(),await D(t[1].querySelector(`.d1-navigationItem__icon`)).toBeInTheDocument(),await D(t[1].querySelector(`.d1-navigationItem__icon`)?.className).toContain(`--hide`),await D(t[1].querySelector(`.d1-navigationItem__badge`)).toBeInTheDocument(),await D(t[2]).toHaveClass(`d1-navigationItem--iconAlign--center`),await D(t[2].querySelector(`.d1-navigationItem__badge`)).toHaveTextContent(`5`),await D(t[3]).toHaveAttribute(`data-value`,`0`),await D(t[3]).toHaveAttribute(`data-list-id`,`0`),await D(t[3].querySelector(`.d1-navigationItem__label`)).toHaveTextContent(`0`),await D(t[3].querySelector(`.d1-navigationItem__caption`)).toHaveTextContent(`0`),await D(t[3].querySelector(`.d1-navigationItem__description`)).toHaveTextContent(`0`),await D(t[3].querySelector(`.d1-navigationItem__badge`)).toHaveTextContent(`0`)}},V={name:`Тест: Теги, ссылки, ARIA-роли, filterMode, клавиатура и пользовательские ID`,render:()=>({components:{D1NavigationItem:v},setup(){let e=n(`none`);return{keyboardOutput:e,onKeyboardClickLite:t=>{e.value=`enter:`+String(t.value)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NavigationItem data-testid="default-anchor" label="Default anchor tag"/>
          <D1NavigationItem
            tag="button"
            label="Button tag"
            :index="0"
            :value="99"
            parent="group-1"
            :listId="7"
            tabindex="0"
            @click-lite="onKeyboardClickLite"
          />
          <D1NavigationItem href="#anchor-target" label="Anchor link"/>
          <D1NavigationItem to="/target-route" label="Router target"/>
          <D1NavigationItem role="option" selected data-testid="option-role" label="Option role"/>
          <D1NavigationItem role="menuitem" :selected="false" data-testid="menuitem-role" label="Menuitem role"/>
          <D1NavigationItem role="menuitemradio" selected label="Menuitem radio"/>
          <D1NavigationItem role="menuitemcheckbox" :selected="false" label="Menuitem checkbox"/>
          <D1NavigationItem
            label="Custom IDs item"
            labelId="custom-label-id"
            prefix="P"
            prefixId="custom-prefix-id"
            suffix="S"
            suffixId="custom-suffix-id"
            description="D"
            descriptionId="custom-desc-id"
            caption="Deco"
            captionDecorative
          />
          <D1NavigationItem label="Visible filtered" highlight="vis" filterMode/>
          <D1NavigationItem label="Hidden filtered" highlight="vis" filterMode/>
          <D1NavigationItem label="Search metadata match" search="Vietnam +84" highlight="+84" :highlightLengthStart="1" filterMode/>
          <D1NavigationItem label="Below threshold" highlight="b" :highlightLengthStart="3" filterMode/>
          <div class="wiki-storybook-card" data-testid="keyboard-output">{{ keyboardOutput }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="default-anchor"]`);await D(t?.tagName).toBe(`A`),await D(t).toHaveAttribute(`role`,`option`),await D(t).toHaveAttribute(`tabindex`,`-1`);let n=e.querySelector(`button.d1-navigationItem`);await D(n).toBeInTheDocument(),await D(n).toHaveAttribute(`data-value`,`0`),await D(n).toHaveAttribute(`data-parent`,`group-1`),await D(n).toHaveAttribute(`data-list-id`,`7`),await D(n).toHaveAttribute(`tabindex`,`0`),n.focus(),await O.keyboard(`{Enter}`),await D(e.querySelector(`[data-testid="keyboard-output"]`)).toHaveTextContent(`enter:99`);let r=e.querySelector(`a[href="#anchor-target"].d1-navigationItem`);await D(r).toBeInTheDocument();let i=e.querySelector(`[data-testid="option-role"]`);await D(i).toHaveAttribute(`aria-selected`,`true`);let a=e.querySelector(`[data-testid="menuitem-role"]`);await D(a).toHaveAttribute(`aria-selected`,`false`);let o=e.querySelector(`[role="menuitemradio"]`);await D(o).toHaveAttribute(`aria-checked`,`true`);let s=e.querySelector(`[role="menuitemcheckbox"]`);await D(s).toHaveAttribute(`aria-checked`,`false`),await D(e.querySelector(`#custom-label-id`)).toHaveTextContent(`Custom IDs item`),await D(e.querySelector(`#custom-prefix-id`)).toHaveTextContent(`P`),await D(e.querySelector(`#custom-suffix-id`)).toHaveTextContent(`S`),await D(e.querySelector(`#custom-desc-id`)).toHaveTextContent(`D`),await D(e.querySelector(`.d1-navigationItem__caption`)).toHaveAttribute(`aria-hidden`,`true`);let c=e.querySelectorAll(`.d1-navigationItem`);await D(c.length).toBe(12),await D(c[9]).toHaveAttribute(`data-highlight`,`vis`),await D(c[9].querySelector(`.d1-navigationItem__highlight`)).toHaveTextContent(`Vis`),await D(c[10]).toHaveAttribute(`data-highlight`,`+84`),await D(c[10].querySelector(`.d1-navigationItem__highlight`)).toHaveTextContent(`Search metadata match`),await D(c[11]).toHaveAttribute(`data-highlight`,`b`),await D(c[11].querySelector(`.d1-navigationItem__highlight`)).toBeNull()}},H={name:`Тест: Ленивый рендеринг с отступом и кэшированием высоты`,render:()=>({components:{D1NavigationItem:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1NavigationItem
            data-testid="navigation-item-lazy"
            label="Lazy navigation item"
            lazy
            lazy-margin="128px 0px"
          />
          <D1NavigationItem
            data-testid="navigation-item-lazy-no-cache"
            label="Lazy navigation item without height cache"
            lazy
            lazy-margin="64px 0px"
            :lazy-cache-height="false"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{await k(async()=>{let t=e.querySelector(`[data-testid="navigation-item-lazy"]`),n=e.querySelector(`[data-testid="navigation-item-lazy-no-cache"]`);await D(t).toHaveClass(`d1-navigationItem--lazy`),await D(n).toHaveClass(`d1-navigationItem--lazy`),await D(t).toHaveTextContent(`Lazy navigation item`),await D(n).toHaveTextContent(`Lazy navigation item without height cache`)})}},U=[`NavigationItem`,`NavigationItemBasic`,`NavigationItemHighlight`,`NavigationItemFill`,`NavigationItemSkeleton`,`NavigationItemSlots`,`NavigationItemEvents`,`NavigationItemExpose`,`NavigationItemTestStatesAndSelection`,`NavigationItemTestIconsBadgesAndNumericZero`,`NavigationItemTestTagsAriaFilterAndKeyboard`,`NavigationItemTestLazy`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1NavigationItem },
    setup: () => ({ args }),
    template: \`
      <D1NavigationItem v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const navigationItem = canvasElement.querySelector('.d1-navigationItem')
    await expect(navigationItem).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1NavigationItem },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1NavigationItem>Simple Item</D1NavigationItem>
            <D1NavigationItem icon="home">Home</D1NavigationItem>
            <D1NavigationItem description="Additional information">Item with Description</D1NavigationItem>
            <D1NavigationItem focus>Focus</D1NavigationItem>
            <D1NavigationItem open>Open</D1NavigationItem>
            <D1NavigationItem selected>Selected</D1NavigationItem>
            <D1NavigationItem selectedChild>Selected Child</D1NavigationItem>
            <D1NavigationItem disabled>Disabled</D1NavigationItem>
            <D1NavigationItem readonly>Readonly</D1NavigationItem>
            <D1NavigationItem prefix="01" suffix="Info">With Prefix & Suffix</D1NavigationItem>
            <D1NavigationItem caption="Caption" description="Description text here">Full Content</D1NavigationItem>
            <D1NavigationItem icon="star" badge="new">Icon with Badge</D1NavigationItem>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-navigationItem')
    await expect(items.length).toBe(12)
    await expect(items[0].tagName).toBe('A')
    await expect(items[0].querySelector('.d1-navigationItem__label')).toHaveTextContent('Simple Item')
    await expect(items[2]).toHaveClass('d1-navigationItem--description')
    await expect(items[3]).toHaveClass('d1-navigationItem--focus')
    await expect(items[4]).toHaveClass('d1-navigationItem--open')
    await expect(items[5]).toHaveClass('d1-navigationItem--selected')
    await expect(items[6]).toHaveClass('d1-navigationItem--selectedChild')
    await expect(items[7]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[8]).toHaveClass('d1-navigationItem--readonly')
    await expect(items[9].querySelector('.d1-navigationItem__prefix')).toHaveTextContent('01')
    await expect(items[9].querySelector('.d1-navigationItem__suffix')).toHaveTextContent('Info')
    await expect(items[10].querySelector('.d1-navigationItem__caption')).toHaveTextContent('Caption')
    await expect(items[11].querySelector('.d1-navigationItem__badge')).toHaveTextContent('new')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Выделение',
  render: () => ({
    components: { D1NavigationItem },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1NavigationItem highlight="nav" label="Navigation link item"/>
            <D1NavigationItem highlight="set" :highlightLengthStart="3" label="Settings panel"/>
            <D1NavigationItem highlight="se" :highlightLengthStart="3" label="Settings without highlighting (too short)"/>
            <D1NavigationItem highlight="example" :highlightLengthStart="2" label="Example navigation label"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-navigationItem')
    await expect(items.length).toBe(4)
    await expect(items[0].querySelector('.d1-navigationItem__highlight')).toHaveTextContent('Nav')
    await expect(items[1].querySelector('.d1-navigationItem__highlight')).toHaveTextContent('Set')
    await expect(items[2].querySelector('.d1-navigationItem__highlight')).toBeNull()
    await expect(items[3].querySelector('.d1-navigationItem__highlight')).toHaveTextContent('Example')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Заливка',
  render: () => ({
    components: { D1NavigationItem },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--md">
            <D1NavigationItem label="Default fill"/>
            <D1NavigationItem fill="#ff0000" label="Red fill"/>
            <D1NavigationItem fill="rgb(0, 128, 255)" label="Blue fill"/>
            <D1NavigationItem fill="rgba(255, 165, 0, 0.7)" label="Orange transparent fill"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-navigationItem')
    await expect(items.length).toBe(4)
    await expect(items[0]).not.toHaveClass('d1-navigationItem--fill--custom')
    await expect(items[1]).toHaveClass('d1-navigationItem--fill--custom')
    await expect(items[2]).toHaveClass('d1-navigationItem--fill--custom')
    await expect(items[3]).toHaveClass('d1-navigationItem--fill--custom')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка скелетона',
  render: () => ({
    components: { D1NavigationItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1NavigationItem
            :isSkeleton="true"
            caption="Caption"
            description="Short desc."
          >Item A</D1NavigationItem>
          <D1NavigationItem
            :isSkeleton="true"
            caption="Caption"
            description="A bit longer description for the navigation item component."
          >Navigation Item Label Example</D1NavigationItem>
          <D1NavigationItem
            :isSkeleton="true"
            caption="Caption"
            description="This is a much longer description to demonstrate how the skeleton adapts to different content lengths in the navigation item."
          >Very Long Navigation Item Label Example for Skeleton</D1NavigationItem>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-navigationItem')
    await expect(items.length).toBe(3)
    await expect(items[0].querySelector('.d1-navigationItem__label')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-navigationItem__description')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-navigationItem__caption')).toBeInTheDocument()
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Слоты',
  render: () => ({
    components: { D1NavigationItem },
    template: \`
        
        <D1NavigationItem>
          <template #leading>
            <span data-testid="slot-leading">L</span>
          </template>
          <template #prefix>
            <span data-testid="slot-prefix">[PRE]</span>
          </template>
          <template #default>
            <span data-testid="slot-default">Default label slot</span>
          </template>
          <template #caption>
            <span data-testid="slot-caption">Caption</span>
          </template>
          <template #suffix>
            <span data-testid="slot-suffix">SUF</span>
          </template>
          <template #description>
            <span data-testid="slot-description">Description slot</span>
          </template>
          <template #body>
            <div data-testid="slot-body">Extra body slot</div>
          </template>
          <template #trailing>
            <span data-testid="slot-trailing">Trailing</span>
          </template>
        </D1NavigationItem>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="slot-leading"]')).toHaveTextContent('L')
    await expect(canvasElement.querySelector('.d1-navigationItem__prefix [data-testid="slot-prefix"]')).toHaveTextContent('[PRE]')
    await expect(canvasElement.querySelector('.d1-navigationItem__label [data-testid="slot-default"]')).toHaveTextContent('Default label slot')
    await expect(canvasElement.querySelector('.d1-navigationItem__caption [data-testid="slot-caption"]')).toHaveTextContent('Caption')
    await expect(canvasElement.querySelector('.d1-navigationItem__suffix [data-testid="slot-suffix"]')).toHaveTextContent('SUF')
    await expect(canvasElement.querySelector('.d1-navigationItem__description [data-testid="slot-description"]')).toHaveTextContent('Description slot')
    await expect(canvasElement.querySelector('.d1-navigationItem__body [data-testid="slot-body"]')).toHaveTextContent('Extra body slot')
    await expect(canvasElement.querySelector('.d1-navigationItem__trailing [data-testid="slot-trailing"]')).toHaveTextContent('Trailing')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'События (click и clickLite)',
  render: () => ({
    components: { D1NavigationItem },
    setup() {
      const lastClickText = ref<string>('none')
      const lastClickLiteText = ref<string>('none')
      const onClickItem = (_event: MouseEvent, value: EventClickValue) => {
        lastClickText.value = 'click:' + String(value.value) + ':' + String(value.type)
      }
      const onClickLiteItem = (value: EventClickValue) => {
        lastClickLiteText.value = 'clickLite:' + String(value.value) + ':' + String(value.type)
      }
      return {
        lastClickText,
        lastClickLiteText,
        onClickItem,
        onClickLiteItem
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NavigationItem
            label="Clickable Navigation Item"
            icon="home"
            iconTrailing="arrow_forward"
            value="nav-42"
            :detail="{ section: 'sidebar' }"
            @click="onClickItem"
            @click-lite="onClickLiteItem"
          />
          <div class="wiki-storybook-card" data-testid="event-click-output">{{ lastClickText }}</div>
          <div class="wiki-storybook-card" data-testid="event-click-lite-output">{{ lastClickLiteText }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const itemElement = canvasElement.querySelector<HTMLElement>('.d1-navigationItem')
    const clickOutput = canvasElement.querySelector<HTMLElement>('[data-testid="event-click-output"]')
    const clickLiteOutput = canvasElement.querySelector<HTMLElement>('[data-testid="event-click-lite-output"]')

    await userEvent.click(itemElement!)
    await expect(clickOutput).toHaveTextContent('click:nav-42:click')
    await expect(clickLiteOutput).toHaveTextContent('clickLite:nav-42:click')

    const trailingIcon = canvasElement.querySelector<HTMLElement>('[data-event-type="icon-trailing"]')
    await expect(trailingIcon).toBeInTheDocument()
    await userEvent.click(trailingIcon!)
    await expect(clickOutput).toHaveTextContent('click:nav-42:icon-trailing')
    await expect(clickLiteOutput).toHaveTextContent('clickLite:nav-42:icon-trailing')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Экспонируемые методы (getValue и getDetail)',
  render: () => ({
    components: { D1NavigationItem },
    setup() {
      const itemReference = ref<NavigationItemExposeType | null>(null)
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
            <button class="wiki-storybook-button" type="button" @click="readExposedData">Inspect expose</button>
            <div class="wiki-storybook-card" data-testid="expose-output">{{ exposedResult }}</div>
          </div>
          <D1NavigationItem
            ref="itemReference"
            label="Exposed Navigation Item"
            value="nav-exposed"
            :detail="{ section: 'sidebar', role: 'editor' }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const inspectButton = canvasElement.querySelector<HTMLButtonElement>('button')
    const exposeOutput = canvasElement.querySelector<HTMLElement>('[data-testid="expose-output"]')
    await userEvent.click(inspectButton!)
    await expect(exposeOutput).toHaveTextContent('"value":"nav-exposed"')
    await expect(exposeOutput).toHaveTextContent('"section":"sidebar"')
    await expect(exposeOutput).toHaveTextContent('"role":"editor"')
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, разделители, загрузка, блокировка кликов и стили выбора',
  render: () => ({
    components: { D1NavigationItem },
    setup() {
      const blockedClickCount = ref<number>(0)
      const onBlockedClick = (_event: MouseEvent, _value: EventClickValue) => {
        blockedClickCount.value += 1
      }
      const onBlockedClickLite = (_value: EventClickValue) => {
        blockedClickCount.value += 1
      }
      return {
        blockedClickCount,
        onBlockedClick,
        onBlockedClickLite
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NavigationItem label="Open focus selectedChild" open focus selectedChild/>
          <D1NavigationItem
            data-testid="disabled-selected-item"
            label="Disabled selected"
            disabled
            selected
            @click="onBlockedClick"
            @click-lite="onBlockedClickLite"
          />
          <D1NavigationItem label="Readonly selected" readonly selected/>
          <D1NavigationItem
            data-testid="loading-selected-item"
            label="Loading selected"
            loading
            selected
            @click="onBlockedClick"
            @click-lite="onBlockedClickLite"
          />
          <D1NavigationItem label="Divider disabled" divider disabled/>
          <D1NavigationItem label="Checkbox start" selectionStyle="checkbox" controlPosition="start" selected :checkboxAttrs="{ name: 'navigation-checkbox-1' }"/>
          <D1NavigationItem label="Radio end" selectionStyle="radio" controlPosition="end" selected :radioAttrs="{ name: 'navigation-radio-1' }"/>
          <D1NavigationItem label="Checkmark selected" selectionStyle="checkmark" selected iconCheckbox="check"/>
          <D1NavigationItem label="Checkmark unselected" selectionStyle="checkmark" :selected="false" iconCheckbox="check"/>
          <div class="wiki-storybook-card" data-testid="blocked-click-count">{{ blockedClickCount }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-navigationItem')
    await expect(items.length).toBe(9)

    await expect(items[0]).toHaveClass('d1-navigationItem--open')
    await expect(items[0]).toHaveClass('d1-navigationItem--focus')
    await expect(items[0]).toHaveClass('d1-navigationItem--selectedChild')

    await expect(items[1]).toHaveClass('d1-navigationItem--disabled')
    await expect(items[1]).toHaveClass('d1-navigationItem--selected')
    await expect(items[1]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[1]).toHaveAttribute('aria-selected', 'true')

    await expect(items[2]).toHaveClass('d1-navigationItem--readonly')
    await expect(items[2]).toHaveClass('d1-navigationItem--selected')

    await expect(items[3].querySelector('.d1-navigationItem__loading')).toBeInTheDocument()
    await expect(items[3]).toHaveAttribute('aria-disabled', 'true')

    await expect(items[4]).toHaveAttribute('data-divider', 'active')
    await expect(items[4]).toHaveAttribute('aria-disabled', 'true')

    await expect(items[5]).toHaveClass('d1-navigationItem--selectionStyle')
    await expect(items[5]).toHaveClass('d1-navigationItem--selectionStyle--checkbox')
    await expect(items[5]).toHaveClass('d1-navigationItem--controlPosition--start')
    await expect(items[5]).not.toHaveClass('d1-navigationItem--selected')
    await expect(items[5].querySelector('.d1-navigationItem__control')).toBeInTheDocument()

    await expect(items[6]).toHaveClass('d1-navigationItem--selectionStyle--radio')
    await expect(items[6]).toHaveClass('d1-navigationItem--controlPosition--end')
    await expect(items[6].querySelector('.d1-navigationItem__control')).toBeInTheDocument()

    await expect(items[7]).toHaveClass('d1-navigationItem--selectionStyle--checkmark')
    await expect(items[7].querySelector('.d1-navigationItem__control')).toBeInTheDocument()

    await expect(items[8]).toHaveClass('d1-navigationItem--selectionStyle--checkmark')
    await expect(items[8].querySelector('.d1-navigationItem__control')).toBeNull()

    const blockedClickCounter = canvasElement.querySelector<HTMLElement>('[data-testid="blocked-click-count"]')
    await userEvent.click(items[1])
    await userEvent.click(items[3])
    await expect(blockedClickCounter).toHaveTextContent('0')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Иконки, выравнивание, флаги, бейджи и числовой ноль',
  render: () => ({
    components: { D1NavigationItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NavigationItem
            label="Aligned edge with top icon"
            description="Multi-line context alignment"
            icon="folder"
            iconTrailing="arrow_forward"
            iconAlign="edge"
            iconTop
            iconTurn
            iconDir
            iconPalette
            iconTrailingDirOnly
            iconTrailingTurnOnly
            iconTrailingPalette
            :iconAttrs="{ active: true }"
          />
          <D1NavigationItem
            label="Hidden icon and dot badge"
            icon="star"
            iconHide
            badgeDot
            :badgeAttrs="{ selected: true }"
          />
          <D1NavigationItem
            label="Center aligned icon"
            icon="home"
            iconAlign="center"
            :badge="5"
          />
          <D1NavigationItem
            :label="0"
            :caption="0"
            :description="0"
            :badge="0"
            :value="0"
            :listId="0"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-navigationItem')
    await expect(items.length).toBe(4)

    await expect(items[0]).toHaveClass('d1-navigationItem--iconAlign--edge')
    await expect(items[0]).toHaveClass('d1-navigationItem--iconTop')
    await expect(items[0].querySelector('.d1-navigationItem__icon')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-navigationItem__trailing')).toBeInTheDocument()

    await expect(items[1].querySelector('.d1-navigationItem__icon')).toBeInTheDocument()
    await expect(items[1].querySelector('.d1-navigationItem__icon')?.className).toContain('--hide')
    await expect(items[1].querySelector('.d1-navigationItem__badge')).toBeInTheDocument()

    await expect(items[2]).toHaveClass('d1-navigationItem--iconAlign--center')
    await expect(items[2].querySelector('.d1-navigationItem__badge')).toHaveTextContent('5')

    await expect(items[3]).toHaveAttribute('data-value', '0')
    await expect(items[3]).toHaveAttribute('data-list-id', '0')
    await expect(items[3].querySelector('.d1-navigationItem__label')).toHaveTextContent('0')
    await expect(items[3].querySelector('.d1-navigationItem__caption')).toHaveTextContent('0')
    await expect(items[3].querySelector('.d1-navigationItem__description')).toHaveTextContent('0')
    await expect(items[3].querySelector('.d1-navigationItem__badge')).toHaveTextContent('0')
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Теги, ссылки, ARIA-роли, filterMode, клавиатура и пользовательские ID',
  render: () => ({
    components: { D1NavigationItem },
    setup() {
      const keyboardOutput = ref<string>('none')
      const onKeyboardClickLite = (value: EventClickValue) => {
        keyboardOutput.value = 'enter:' + String(value.value)
      }
      return {
        keyboardOutput,
        onKeyboardClickLite
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NavigationItem data-testid="default-anchor" label="Default anchor tag"/>
          <D1NavigationItem
            tag="button"
            label="Button tag"
            :index="0"
            :value="99"
            parent="group-1"
            :listId="7"
            tabindex="0"
            @click-lite="onKeyboardClickLite"
          />
          <D1NavigationItem href="#anchor-target" label="Anchor link"/>
          <D1NavigationItem to="/target-route" label="Router target"/>
          <D1NavigationItem role="option" selected data-testid="option-role" label="Option role"/>
          <D1NavigationItem role="menuitem" :selected="false" data-testid="menuitem-role" label="Menuitem role"/>
          <D1NavigationItem role="menuitemradio" selected label="Menuitem radio"/>
          <D1NavigationItem role="menuitemcheckbox" :selected="false" label="Menuitem checkbox"/>
          <D1NavigationItem
            label="Custom IDs item"
            labelId="custom-label-id"
            prefix="P"
            prefixId="custom-prefix-id"
            suffix="S"
            suffixId="custom-suffix-id"
            description="D"
            descriptionId="custom-desc-id"
            caption="Deco"
            captionDecorative
          />
          <D1NavigationItem label="Visible filtered" highlight="vis" filterMode/>
          <D1NavigationItem label="Hidden filtered" highlight="vis" filterMode/>
          <D1NavigationItem label="Search metadata match" search="Vietnam +84" highlight="+84" :highlightLengthStart="1" filterMode/>
          <D1NavigationItem label="Below threshold" highlight="b" :highlightLengthStart="3" filterMode/>
          <div class="wiki-storybook-card" data-testid="keyboard-output">{{ keyboardOutput }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const defaultAnchor = canvasElement.querySelector<HTMLElement>('[data-testid="default-anchor"]')
    await expect(defaultAnchor?.tagName).toBe('A')
    await expect(defaultAnchor).toHaveAttribute('role', 'option')
    await expect(defaultAnchor).toHaveAttribute('tabindex', '-1')

    const buttonItem = canvasElement.querySelector<HTMLElement>('button.d1-navigationItem')
    await expect(buttonItem).toBeInTheDocument()
    await expect(buttonItem).toHaveAttribute('data-value', '0')
    await expect(buttonItem).toHaveAttribute('data-parent', 'group-1')
    await expect(buttonItem).toHaveAttribute('data-list-id', '7')
    await expect(buttonItem).toHaveAttribute('tabindex', '0')

    buttonItem!.focus()
    await userEvent.keyboard('{Enter}')
    await expect(canvasElement.querySelector('[data-testid="keyboard-output"]')).toHaveTextContent('enter:99')

    const anchorItem = canvasElement.querySelector<HTMLElement>('a[href="#anchor-target"].d1-navigationItem')
    await expect(anchorItem).toBeInTheDocument()

    const optionItem = canvasElement.querySelector<HTMLElement>('[data-testid="option-role"]')
    await expect(optionItem).toHaveAttribute('aria-selected', 'true')

    const menuitemItem = canvasElement.querySelector<HTMLElement>('[data-testid="menuitem-role"]')
    await expect(menuitemItem).toHaveAttribute('aria-selected', 'false')

    const radioItem = canvasElement.querySelector<HTMLElement>('[role="menuitemradio"]')
    await expect(radioItem).toHaveAttribute('aria-checked', 'true')

    const checkboxItem = canvasElement.querySelector<HTMLElement>('[role="menuitemcheckbox"]')
    await expect(checkboxItem).toHaveAttribute('aria-checked', 'false')

    await expect(canvasElement.querySelector('#custom-label-id')).toHaveTextContent('Custom IDs item')
    await expect(canvasElement.querySelector('#custom-prefix-id')).toHaveTextContent('P')
    await expect(canvasElement.querySelector('#custom-suffix-id')).toHaveTextContent('S')
    await expect(canvasElement.querySelector('#custom-desc-id')).toHaveTextContent('D')
    await expect(canvasElement.querySelector('.d1-navigationItem__caption')).toHaveAttribute('aria-hidden', 'true')

    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-navigationItem')
    await expect(items.length).toBe(12)
    await expect(items[9]).toHaveAttribute('data-highlight', 'vis')
    await expect(items[9].querySelector('.d1-navigationItem__highlight')).toHaveTextContent('Vis')
    await expect(items[10]).toHaveAttribute('data-highlight', '+84')
    await expect(items[10].querySelector('.d1-navigationItem__highlight')).toHaveTextContent('Search metadata match')
    await expect(items[11]).toHaveAttribute('data-highlight', 'b')
    await expect(items[11].querySelector('.d1-navigationItem__highlight')).toBeNull()
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Ленивый рендеринг с отступом и кэшированием высоты',
  render: () => ({
    components: { D1NavigationItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1NavigationItem
            data-testid="navigation-item-lazy"
            label="Lazy navigation item"
            lazy
            lazy-margin="128px 0px"
          />
          <D1NavigationItem
            data-testid="navigation-item-lazy-no-cache"
            label="Lazy navigation item without height cache"
            lazy
            lazy-margin="64px 0px"
            :lazy-cache-height="false"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const lazyItem = canvasElement.querySelector('[data-testid="navigation-item-lazy"]')
      const lazyNoCacheItem = canvasElement.querySelector('[data-testid="navigation-item-lazy-no-cache"]')

      await expect(lazyItem).toHaveClass('d1-navigationItem--lazy')
      await expect(lazyNoCacheItem).toHaveClass('d1-navigationItem--lazy')
      await expect(lazyItem).toHaveTextContent('Lazy navigation item')
      await expect(lazyNoCacheItem).toHaveTextContent('Lazy navigation item without height cache')
    })
  }
}`,...H.parameters?.docs?.source}}}})))()}export{R as a,F as c,w as d,T as f,L as i,I as l,j as n,P as o,M as r,N as s,E as t,W as u};