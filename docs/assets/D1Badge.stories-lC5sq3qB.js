import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{vr as n,yr as r}from"./iframe-DVSrIVEG.js";import{t as i}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as a,f as o,n as s,o as c,s as l,t as u}from"./wiki-DjMatuzr.js";import{i as d,n as f,r as p,t as m}from"./D1Badge-CaqK-7Ic.js";var h,g,_,v;function y(){return(y=e((()=>{u(),d(),h=[{name:`ariaLabel`,type:`string`},{name:`dot`,type:`boolean`},{name:`formatting`,type:`boolean`},{name:`hide`,type:`boolean`},{name:`horizontal`,type:`string`,option:[`center`,`right`,`left`]},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`labelMax`,type:`NumberOrString`},{name:`language`,type:`string`},{name:`outline`,type:`boolean`},{name:`overlap`,type:`string`,option:[`rectangular`,`circular`,`static`]},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`primary`,type:`boolean`},{name:`secondary`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`,`none`]},{name:`vertical`,type:`string`,option:[`top`,`center`,`bottom`]}],g=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],_=[],v={component:`Badge`,props:h,slots:g,events:_,defaults:p,wikiDesign:s}})))()}var b;function x(){return(x=e((()=>{o(),c(),y(),b=new a(v.component,v.props,v.defaults,v.wikiDesign,l,i)})))()}var S=t({Badge:()=>T,BadgeBasic:()=>E,BadgeDot:()=>D,BadgeOutline:()=>j,BadgeOverlap:()=>O,BadgePrimary:()=>k,BadgeSecondary:()=>A,BadgeTestIconsAndSlots:()=>N,BadgeTestNumbersAndFormatting:()=>M,BadgeTestPositions:()=>F,BadgeTestStatesAndA11y:()=>P,__namedExportsOrder:()=>I,default:()=>w}),C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{n(),f(),x(),r(),{expect:C}=__STORYBOOK_MODULE_TEST__,w={title:`Ui/Badge`,component:m,parameters:{design:`d1`,docs:{description:{component:b.getDescription()}}},argTypes:b.getWiki(),args:b.getValues()},T={render:e=>({components:{D1Badge:m},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-group">
        <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
          <D1Badge v-bind="args"/>
        </div>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-badge`);await C(t).toBeInTheDocument()}},E={name:`Базовые`,render:()=>({components:{D1Badge:m},template:`
        
        <div class="wiki-storybook-flex">
          <D1Badge overlap="static">Badge</D1Badge>
          <D1Badge overlap="static" icon="home">Badge</D1Badge>
          <D1Badge overlap="static">99</D1Badge>
          <D1Badge overlap="static" label="999" label-max="99"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-badge`);await C(t.length).toBe(4),await C(t[0]).toHaveTextContent(`Badge`),await C(t[0]).toHaveClass(`d1-badge--overlap--static`),await C(t[1].querySelector(`.d1-badge__icon`)).toBeInTheDocument(),await C(t[2]).toHaveTextContent(`99`),await C(t[3]).toHaveTextContent(`99+`)}},D={name:`Точечные (dot)`,render:()=>({components:{D1Badge:m},template:`
        
        <div class="wiki-storybook-flex">
          <D1Badge dot overlap="static"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-badge`);await C(t).toBeInTheDocument(),await C(t).toHaveClass(`d1-badge--dot`),await C(t).not.toHaveClass(`d1-badge--hideAuto`),await C(t?.querySelector(`.d1-badge__label`)).toBeNull()}},O={name:`Перекрытие и позиционирование`,render:()=>({components:{D1Badge:m},template:`
        
        <div class="wiki-storybook-flex">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge label="1" overlap="rectangular" vertical="top" horizontal="right"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge label="2" overlap="circular" vertical="bottom" horizontal="left"/>
          </div>
          <D1Badge label="Static" overlap="static"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-badge`);await C(t.length).toBe(3),await C(t[0]).toHaveClass(`d1-badge--overlap--rectangular`),await C(t[0]).toHaveClass(`d1-badge--vertical--top`),await C(t[0]).toHaveClass(`d1-badge--horizontal--right`),await C(t[1]).toHaveClass(`d1-badge--overlap--circular`),await C(t[1]).toHaveClass(`d1-badge--vertical--bottom`),await C(t[1]).toHaveClass(`d1-badge--horizontal--left`),await C(t[2]).toHaveClass(`d1-badge--overlap--static`)}},k={name:`Основные (primary)`,render:()=>({components:{D1Badge:m},template:`
        
        <div class="wiki-storybook-flex">
          <D1Badge primary overlap="static" icon="home"/>
          <D1Badge primary overlap="static">Badge</D1Badge>
        </div>
      
    `})},A={name:`Второстепенные (secondary)`,render:()=>({components:{D1Badge:m},template:`
        
        <div class="wiki-storybook-flex">
          <D1Badge secondary overlap="static" icon="home"/>
          <D1Badge secondary overlap="static">Badge</D1Badge>
        </div>
      
    `})},j={name:`Контурные (outline)`,render:()=>({components:{D1Badge:m},template:`
        
        <div class="wiki-storybook-flex">
          <D1Badge outline overlap="static" icon="home"/>
          <D1Badge outline overlap="static">Badge</D1Badge>
        </div>
      
    `})},M={name:`Тест: Ноль, labelMax, форматирование и язык`,render:()=>({components:{D1Badge:m},template:`
        
        <div class="wiki-storybook-flex">
          <D1Badge overlap="static" :label="0"/>
          <D1Badge overlap="static" label="0"/>
          <D1Badge overlap="static" :label="12500" :label-max="9999" formatting language="en-US"/>
          <D1Badge overlap="static" label="12500" formatting language="ru-RU"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-badge`);await C(t.length).toBe(4),await C(t[0]).not.toHaveClass(`d1-badge--hideAuto`),await C(t[0]).toHaveTextContent(`0`),await C(t[1]).not.toHaveClass(`d1-badge--hideAuto`),await C(t[1]).toHaveTextContent(`0`),await C(t[2]).toHaveTextContent(`9,999+`),await C(t[3].textContent?.replace(/\s/g,` `)).toContain(`12 500`)}},N={name:`Тест: Конфигурация иконок и слот default`,render:()=>({components:{D1Badge:m},template:`
        
        <div class="wiki-storybook-flex">
          <D1Badge overlap="static" icon="home"/>
          <D1Badge overlap="static" :icon="{ icon: 'star' }"/>
          <D1Badge overlap="static" icon="expand_more" icon-turn label="Turn"/>
          <D1Badge overlap="static" icon="mail" icon-hide label="Hidden Icon"/>
          <D1Badge overlap="static" icon="mail" icon-palette icon-dir :icon-attrs="{ 'data-icon-custom': 'yes' }"/>
          <D1Badge overlap="static" icon="mail">Custom Slot</D1Badge>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-badge`);await C(t.length).toBe(6),await C(t[0].querySelector(`.d1-badge__icon`)).toBeInTheDocument(),await C(t[1].querySelector(`.d1-badge__icon`)).toBeInTheDocument(),await C(t[2]).toHaveTextContent(`Turn`),await C(t[2].querySelector(`.d1-badge__icon`)).toBeInTheDocument(),await C(t[3]).toHaveTextContent(`Hidden Icon`),await C(t[4].querySelector(`[data-icon-custom="yes"]`)).toBeInTheDocument(),await C(t[5]).toHaveTextContent(`Custom Slot`),await C(t[5].querySelector(`.d1-badge__icon`)).toBeInTheDocument()}},P={name:`Тест: Состояния (selected, hide, autoHide) и ARIA-атрибуты`,render:()=>({components:{D1Badge:m},template:`
        
        <div class="wiki-storybook-flex">
          <D1Badge overlap="static" selected label="Selected"/>
          <D1Badge overlap="static" hide label="Hidden"/>
          <D1Badge overlap="static" selected hide label="Selected Hidden"/>
          <D1Badge overlap="static" dot selected hide label="Ignored" icon="home"/>
          <D1Badge overlap="static" label=""/>
          <D1Badge overlap="static" label="3" label-id="wiki-badge-label-id" aria-label="3 unread notifications"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-badge`);await C(t.length).toBe(6),await C(t[0]).toHaveClass(`d1-badge--selected`),await C(t[0]).not.toHaveClass(`d1-badge--hideAuto`),await C(t[1]).toHaveClass(`d1-badge--hide`),await C(t[2]).toHaveClass(`d1-badge--selected`),await C(t[2]).toHaveClass(`d1-badge--hide`),await C(t[3]).toHaveClass(`d1-badge--dot`),await C(t[3]).toHaveClass(`d1-badge--selected`),await C(t[3]).toHaveClass(`d1-badge--hide`),await C(t[3].querySelector(`.d1-badge__label`)).toBeNull(),await C(t[3].querySelector(`.d1-badge__icon`)).toBeNull(),await C(t[4]).toHaveClass(`d1-badge--hideAuto`),await C(t[5]).toHaveAttribute(`aria-label`,`3 unread notifications`);let n=t[5].querySelector(`.d1-badge__label`);await C(n).toHaveAttribute(`id`,`wiki-badge-label-id`),await C(n).toHaveAttribute(`aria-hidden`,`true`)}},F={name:`Тест: Варианты вертикального и горизонтального выравнивания`,render:()=>({components:{D1Badge:m},template:`
        
        <div class="wiki-storybook-flex">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge dot vertical="top" horizontal="left"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge dot vertical="top" horizontal="center"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge dot vertical="center" horizontal="center"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge dot vertical="bottom" horizontal="center"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge dot vertical="bottom" horizontal="right"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-badge`);await C(t.length).toBe(5),await C(t[0]).toHaveClass(`d1-badge--vertical--top`),await C(t[0]).toHaveClass(`d1-badge--horizontal--left`),await C(t[1]).toHaveClass(`d1-badge--vertical--top`),await C(t[1]).toHaveClass(`d1-badge--horizontal--center`),await C(t[2]).toHaveClass(`d1-badge--vertical--center`),await C(t[2]).toHaveClass(`d1-badge--horizontal--center`),await C(t[3]).toHaveClass(`d1-badge--vertical--bottom`),await C(t[3]).toHaveClass(`d1-badge--horizontal--center`),await C(t[4]).toHaveClass(`d1-badge--vertical--bottom`),await C(t[4]).toHaveClass(`d1-badge--horizontal--right`)}},I=[`Badge`,`BadgeBasic`,`BadgeDot`,`BadgeOverlap`,`BadgePrimary`,`BadgeSecondary`,`BadgeOutline`,`BadgeTestNumbersAndFormatting`,`BadgeTestIconsAndSlots`,`BadgeTestStatesAndA11y`,`BadgeTestPositions`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Badge },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-group">
        <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--squared--md wiki-storybook-item--overflowVisible">
          <D1Badge v-bind="args"/>
        </div>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-badge')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1Badge },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Badge overlap="static">Badge</D1Badge>
          <D1Badge overlap="static" icon="home">Badge</D1Badge>
          <D1Badge overlap="static">99</D1Badge>
          <D1Badge overlap="static" label="999" label-max="99"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-badge')
    await expect(items.length).toBe(4)

    await expect(items[0]).toHaveTextContent('Badge')
    await expect(items[0]).toHaveClass('d1-badge--overlap--static')
    await expect(items[1].querySelector('.d1-badge__icon')).toBeInTheDocument()
    await expect(items[2]).toHaveTextContent('99')
    await expect(items[3]).toHaveTextContent('99+')
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Точечные (dot)',
  render: () => ({
    components: { D1Badge },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Badge dot overlap="static"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const item = canvasElement.querySelector<HTMLElement>('.d1-badge')
    await expect(item).toBeInTheDocument()
    await expect(item).toHaveClass('d1-badge--dot')
    await expect(item).not.toHaveClass('d1-badge--hideAuto')
    await expect(item?.querySelector('.d1-badge__label')).toBeNull()
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Перекрытие и позиционирование',
  render: () => ({
    components: { D1Badge },
    template: \`
        
        <div class="wiki-storybook-flex">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge label="1" overlap="rectangular" vertical="top" horizontal="right"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge label="2" overlap="circular" vertical="bottom" horizontal="left"/>
          </div>
          <D1Badge label="Static" overlap="static"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-badge')
    await expect(items.length).toBe(3)

    await expect(items[0]).toHaveClass('d1-badge--overlap--rectangular')
    await expect(items[0]).toHaveClass('d1-badge--vertical--top')
    await expect(items[0]).toHaveClass('d1-badge--horizontal--right')

    await expect(items[1]).toHaveClass('d1-badge--overlap--circular')
    await expect(items[1]).toHaveClass('d1-badge--vertical--bottom')
    await expect(items[1]).toHaveClass('d1-badge--horizontal--left')

    await expect(items[2]).toHaveClass('d1-badge--overlap--static')
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Основные (primary)',
  render: () => ({
    components: { D1Badge },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Badge primary overlap="static" icon="home"/>
          <D1Badge primary overlap="static">Badge</D1Badge>
        </div>
      
    \`
  })
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Второстепенные (secondary)',
  render: () => ({
    components: { D1Badge },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Badge secondary overlap="static" icon="home"/>
          <D1Badge secondary overlap="static">Badge</D1Badge>
        </div>
      
    \`
  })
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Контурные (outline)',
  render: () => ({
    components: { D1Badge },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Badge outline overlap="static" icon="home"/>
          <D1Badge outline overlap="static">Badge</D1Badge>
        </div>
      
    \`
  })
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Ноль, labelMax, форматирование и язык',
  render: () => ({
    components: { D1Badge },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Badge overlap="static" :label="0"/>
          <D1Badge overlap="static" label="0"/>
          <D1Badge overlap="static" :label="12500" :label-max="9999" formatting language="en-US"/>
          <D1Badge overlap="static" label="12500" formatting language="ru-RU"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-badge')
    await expect(items.length).toBe(4)

    await expect(items[0]).not.toHaveClass('d1-badge--hideAuto')
    await expect(items[0]).toHaveTextContent('0')

    await expect(items[1]).not.toHaveClass('d1-badge--hideAuto')
    await expect(items[1]).toHaveTextContent('0')

    await expect(items[2]).toHaveTextContent('9,999+')
    await expect(items[3].textContent?.replace(/\\s/g, ' ')).toContain('12 500')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Конфигурация иконок и слот default',
  render: () => ({
    components: { D1Badge },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Badge overlap="static" icon="home"/>
          <D1Badge overlap="static" :icon="{ icon: 'star' }"/>
          <D1Badge overlap="static" icon="expand_more" icon-turn label="Turn"/>
          <D1Badge overlap="static" icon="mail" icon-hide label="Hidden Icon"/>
          <D1Badge overlap="static" icon="mail" icon-palette icon-dir :icon-attrs="{ 'data-icon-custom': 'yes' }"/>
          <D1Badge overlap="static" icon="mail">Custom Slot</D1Badge>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-badge')
    await expect(items.length).toBe(6)

    await expect(items[0].querySelector('.d1-badge__icon')).toBeInTheDocument()
    await expect(items[1].querySelector('.d1-badge__icon')).toBeInTheDocument()
    await expect(items[2]).toHaveTextContent('Turn')
    await expect(items[2].querySelector('.d1-badge__icon')).toBeInTheDocument()
    await expect(items[3]).toHaveTextContent('Hidden Icon')
    await expect(items[4].querySelector('[data-icon-custom="yes"]')).toBeInTheDocument()
    await expect(items[5]).toHaveTextContent('Custom Slot')
    await expect(items[5].querySelector('.d1-badge__icon')).toBeInTheDocument()
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния (selected, hide, autoHide) и ARIA-атрибуты',
  render: () => ({
    components: { D1Badge },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Badge overlap="static" selected label="Selected"/>
          <D1Badge overlap="static" hide label="Hidden"/>
          <D1Badge overlap="static" selected hide label="Selected Hidden"/>
          <D1Badge overlap="static" dot selected hide label="Ignored" icon="home"/>
          <D1Badge overlap="static" label=""/>
          <D1Badge overlap="static" label="3" label-id="wiki-badge-label-id" aria-label="3 unread notifications"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-badge')
    await expect(items.length).toBe(6)

    await expect(items[0]).toHaveClass('d1-badge--selected')
    await expect(items[0]).not.toHaveClass('d1-badge--hideAuto')

    await expect(items[1]).toHaveClass('d1-badge--hide')
    await expect(items[2]).toHaveClass('d1-badge--selected')
    await expect(items[2]).toHaveClass('d1-badge--hide')

    await expect(items[3]).toHaveClass('d1-badge--dot')
    await expect(items[3]).toHaveClass('d1-badge--selected')
    await expect(items[3]).toHaveClass('d1-badge--hide')
    await expect(items[3].querySelector('.d1-badge__label')).toBeNull()
    await expect(items[3].querySelector('.d1-badge__icon')).toBeNull()

    await expect(items[4]).toHaveClass('d1-badge--hideAuto')

    await expect(items[5]).toHaveAttribute('aria-label', '3 unread notifications')
    const innerLabel = items[5].querySelector('.d1-badge__label')
    await expect(innerLabel).toHaveAttribute('id', 'wiki-badge-label-id')
    await expect(innerLabel).toHaveAttribute('aria-hidden', 'true')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Варианты вертикального и горизонтального выравнивания',
  render: () => ({
    components: { D1Badge },
    template: \`
        
        <div class="wiki-storybook-flex">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge dot vertical="top" horizontal="left"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge dot vertical="top" horizontal="center"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge dot vertical="center" horizontal="center"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge dot vertical="bottom" horizontal="center"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--overflowVisible">
            <D1Badge dot vertical="bottom" horizontal="right"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-badge')
    await expect(items.length).toBe(5)

    await expect(items[0]).toHaveClass('d1-badge--vertical--top')
    await expect(items[0]).toHaveClass('d1-badge--horizontal--left')

    await expect(items[1]).toHaveClass('d1-badge--vertical--top')
    await expect(items[1]).toHaveClass('d1-badge--horizontal--center')

    await expect(items[2]).toHaveClass('d1-badge--vertical--center')
    await expect(items[2]).toHaveClass('d1-badge--horizontal--center')

    await expect(items[3]).toHaveClass('d1-badge--vertical--bottom')
    await expect(items[3]).toHaveClass('d1-badge--horizontal--center')

    await expect(items[4]).toHaveClass('d1-badge--vertical--bottom')
    await expect(items[4]).toHaveClass('d1-badge--horizontal--right')
  }
}`,...F.parameters?.docs?.source}}}})))()}export{O as a,S as c,x as d,j as i,L as l,E as n,k as o,D as r,A as s,T as t,b as u};