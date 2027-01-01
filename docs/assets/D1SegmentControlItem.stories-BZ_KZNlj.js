import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as u,vi as h,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{n as p,t as m}from"./D1Skeleton-Th4b0LdO.js";import{i,n as g,r as _,t as v}from"./D1SegmentControlItem-C9E4tO71.js";var y,b,x,S;function C(){return(C=n((()=>{c(),i(),y=[{name:`adaptive`,type:`string`,option:[`iconAlways`,`auto`,`iconSm`,`iconMd`,`iconLg`,`iconXl`,`icon2xl`,`fullSm`,`fullMd`,`fullLg`,`fullXl`,`full2xl`]},{name:`badge`,type:`string | number | ConstrBind<BadgeProps>`},{name:`badgeAttrs`,type:`ConstrBind<BadgeProps>`},{name:`badgeDot`,type:`boolean`},{name:`container`,type:`string`,option:[`iconSm`,`iconMd`,`iconLg`,`iconXl`,`icon2xl`,`fullSm`,`fullMd`,`fullLg`,`fullXl`,`full2xl`]},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`open`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`role`,type:`string`},{name:`selected`,type:`boolean`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`tabindex`,type:`string | number`},{name:`tag`,type:`string`,option:[`button`,`a`,`span`,`li`,`div`]},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`}],b=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],S={component:`SegmentControlItem`,props:y,slots:b,events:x,defaults:_,wikiDesign:l}})))()}var w;function T(){return(T=n((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,t)})))()}var E=r({SegmentControlItem:()=>M,SegmentControlItemSkeleton:()=>N,SegmentControlItemTestStatesAndEvents:()=>P,__namedExportsOrder:()=>F,default:()=>j}),D,O,k,A,j,M,N,P,F;function I(){return(I=n((()=>{h(),g(),T(),p(),u(),a(),{expect:D,within:O,userEvent:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/SegmentControlItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},M={render:n=>({components:{D1SegmentControlItem:v},setup:()=>({args:n}),template:`
      <div class="wiki-storybook-flex">
      <D1SegmentControlItem v-bind="args"/>
      <D1SegmentControlItem v-bind="args"/>
      <D1SegmentControlItem v-bind="args"/>
    </div>
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-segmentControlItem`);await D(r.length).toBe(3),await D(r[0]).toHaveAttribute(`role`,`tab`)}},N={name:`Скелетон`,render:()=>({components:{D1SegmentControlItem:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <D1SegmentControlItem isSkeleton>Segment control item</D1SegmentControlItem>
        </D1Skeleton>
      
    `}),play:async({canvasElement:n})=>{await A(()=>{let r=n.querySelector(`.d1-segmentControlItem`);D(r).toBeInTheDocument(),D(r).toHaveTextContent(`Segment control item`)})}},P={name:`Тест: Состояния, ссылки, ARIA-атрибуты и события клика`,render:()=>({components:{D1SegmentControlItem:v},setup(){let n=e(``);return{clickedSegmentValue:n,onSegmentClick:(r,e)=>{n.value=String(e.value??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="segment-item-clicked">{{ clickedSegmentValue }}</div>
          <div class="wiki-storybook-flex">
            <D1SegmentControlItem label="Selected" value="seg-selected" selected @click="onSegmentClick"/>
            <D1SegmentControlItem label="Disabled" value="seg-disabled" disabled selected @click="onSegmentClick"/>
            <D1SegmentControlItem label="Readonly" value="seg-readonly" readonly focus open @click="onSegmentClick"/>
            <D1SegmentControlItem label="Link" href="#segment-link"/>
            <D1SegmentControlItem :label="0" tag="span" role="menuitem"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:n,step:r})=>{let e=O(n),u=n.querySelectorAll(`.d1-segmentControlItem`);await D(u.length).toBe(5),await D(u[0]).toHaveClass(`d1-segmentControlItem--selected`),await D(u[0]).toHaveAttribute(`aria-selected`,`true`),await D(u[1]).toHaveClass(`d1-segmentControlItem--disabled`),await D(u[1]).toHaveAttribute(`aria-disabled`,`true`),await D(u[2]).toHaveClass(`d1-segmentControlItem--readonly`),await D(u[3].tagName).toBe(`A`),await D(u[4].tagName).toBe(`SPAN`),await D(u[4]).toHaveTextContent(`0`),await r(`Click active segment item and verify blocked disabled item`,async()=>{await k.click(u[0]),await D(e.getByTestId(`segment-item-clicked`)).toHaveTextContent(`seg-selected`),await k.click(u[1]),await D(e.getByTestId(`segment-item-clicked`)).toHaveTextContent(`seg-selected`)})}},F=[`SegmentControlItem`,`SegmentControlItemSkeleton`,`SegmentControlItemTestStatesAndEvents`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1SegmentControlItem },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-flex">
      <D1SegmentControlItem v-bind="args"/>
      <D1SegmentControlItem v-bind="args"/>
      <D1SegmentControlItem v-bind="args"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-segmentControlItem')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveAttribute('role', 'tab')
  }
  // :story-main [!] System label / Системная метка
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1SegmentControlItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1SegmentControlItem isSkeleton>Segment control item</D1SegmentControlItem>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const item = canvasElement.querySelector('.d1-segmentControlItem')
      expect(item).toBeInTheDocument()
      expect(item).toHaveTextContent('Segment control item')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, ссылки, ARIA-атрибуты и события клика',
  render: () => ({
    components: { D1SegmentControlItem },
    setup() {
      const clickedSegmentValue = ref('')
      const onSegmentClick = (_event: MouseEvent, payload: EventClickValue) => {
        clickedSegmentValue.value = String(payload.value ?? '')
      }
      return { clickedSegmentValue, onSegmentClick }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card" data-testid="segment-item-clicked">{{ clickedSegmentValue }}</div>
          <div class="wiki-storybook-flex">
            <D1SegmentControlItem label="Selected" value="seg-selected" selected @click="onSegmentClick"/>
            <D1SegmentControlItem label="Disabled" value="seg-disabled" disabled selected @click="onSegmentClick"/>
            <D1SegmentControlItem label="Readonly" value="seg-readonly" readonly focus open @click="onSegmentClick"/>
            <D1SegmentControlItem label="Link" href="#segment-link"/>
            <D1SegmentControlItem :label="0" tag="span" role="menuitem"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const items = canvasElement.querySelectorAll('.d1-segmentControlItem')
    await expect(items.length).toBe(5)

    await expect(items[0]).toHaveClass('d1-segmentControlItem--selected')
    await expect(items[0]).toHaveAttribute('aria-selected', 'true')
    await expect(items[1]).toHaveClass('d1-segmentControlItem--disabled')
    await expect(items[1]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[2]).toHaveClass('d1-segmentControlItem--readonly')
    await expect(items[3].tagName).toBe('A')
    await expect(items[4].tagName).toBe('SPAN')
    await expect(items[4]).toHaveTextContent('0')

    await step('Click active segment item and verify blocked disabled item', async () => {
      await userEvent.click(items[0])
      await expect(canvas.getByTestId('segment-item-clicked')).toHaveTextContent('seg-selected')
      await userEvent.click(items[1])
      await expect(canvas.getByTestId('segment-item-clicked')).toHaveTextContent('seg-selected')
    })
  }
}`,...P.parameters?.docs?.source}}}})))()}export{w as a,I as i,M as n,T as o,N as r,E as t};