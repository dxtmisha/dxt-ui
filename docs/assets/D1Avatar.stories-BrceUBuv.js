import{n,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,bi as g,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,r,t as p}from"./wiki-_4Is9OVk.js";import{n as m,t as h}from"./D1Skeleton-D8JGZ40E.js";import{i,n as _,r as v,t as y}from"./D1Avatar-BNR57MB7.js";var b,x,S,C;function w(){return(w=n((()=>{p(),i(),b=[{name:`ariaLabel`,type:`string`},{name:`badge`,type:`string | number | ConstrBind<BadgeProps>`},{name:`badgeAttrs`,type:`ConstrBind<BadgeProps>`},{name:`badgeDot`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`href`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`primary`,type:`boolean`},{name:`readonly`,type:`boolean`},{name:`reduction`,type:`boolean`},{name:`size`,type:`string`,option:[`xs`,`sm`,`md`,`lg`,`xl`]},{name:`tabindex`,type:`string | number`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`}],x=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],S=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],C={component:`Avatar`,props:b,slots:x,events:S,defaults:v,wikiDesign:u}})))()}var T;function E(){return(E=n((()=>{f(),o(),w(),T=new d(C.component,C.props,C.defaults,C.wikiDesign,l,s)})))()}var D=t({Avatar:()=>j,AvatarEvents:()=>P,AvatarReduction:()=>M,AvatarSkeleton:()=>N,AvatarTestStatesAndLinks:()=>F,__namedExportsOrder:()=>I,default:()=>A}),O,k,A,j,M,N,P,F,I;function L(){return(L=n((()=>{a(),_(),E(),m(),c(),o(),g(),{expect:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/Avatar`,component:y,parameters:{design:`d1`,docs:{description:{component:T.getDescription()}}},argTypes:T.getWiki(),args:T.getValues()},j={render:n=>({components:{D1Avatar:y},setup:()=>({args:n}),template:`
      <div class="wiki-storybook-flex">
      <D1Avatar v-bind="args"/>
    </div>
    `}),play:async({canvasElement:n})=>{let t=n.querySelector(`.d1-avatar`);await O(t).toBeInTheDocument()}},M={name:`Сокращение (reduction)`,render:()=>({components:{D1Avatar:y},template:`
        
        <div class="wiki-storybook-flex">
          <D1Avatar label="Иван Иванович" :reduction="true"/>
          <D1Avatar label="Иван Иванович" :reduction="false"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let t=n.querySelectorAll(`.d1-avatar`);await O(t.length).toBe(2),await O(t[0]).toHaveTextContent(`ИИ`),await O(t[1]).toHaveTextContent(`Иван Иванович`)}},N={name:`Загрузка скелетона`,render:()=>({components:{D1Avatar:y,D1Skeleton:h},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1Avatar :is-skeleton="true" label="John Doe"/>
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:n})=>{let t=n.querySelector(`.d1-avatar`);await O(t).toBeInTheDocument(),await O(t).toHaveTextContent(`JD`)}},P={name:`События и Expose API`,render:()=>({components:{D1Avatar:y},setup(){let n=e(null),t=e(`none`);return{avatarElement:n,clickedValue:t,onClickLite:n=>{t.value=String(n.value??`empty`)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Avatar
              ref="avatarElement"
              label="Alex Kim"
              value="user-99"
              :detail="{ role: 'admin' }"
              @click-lite="onClickLite"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="avatar-event-output">
            Clicked: {{ clickedValue }}
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let t=n.querySelector(`.d1-avatar`);await O(t).toBeInTheDocument(),await k.click(t),await O(n.querySelector(`[data-testid="avatar-event-output"]`)).toHaveTextContent(`Clicked: user-99`)}},F={name:`Тест: Состояния, ссылки, бейджи, ноль и Unicode`,render:()=>({components:{D1Avatar:y},setup(){return{image2:r}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled + readonly</div>
            <D1Avatar label="Disabled User" disabled/>
            <D1Avatar label="Readonly User" readonly/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">focus + link</div>
            <D1Avatar label="Focus User" focus/>
            <D1Avatar label="Anchor User" href="#avatar-link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">zero + unicode + badge</div>
            <D1Avatar :label="0" :badge="0"/>
            <D1Avatar label="Nguyễn Văn" :image="image2" aria-label="Vietnamese User" label-id="avatar-custom-id"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let t=n.querySelectorAll(`.d1-avatar`);await O(t.length).toBe(6),await O(t[0]).toHaveClass(`d1-avatar--disabled`),await O(t[0]).toHaveAttribute(`role`,`img`),await O(t[1]).toHaveClass(`d1-avatar--readonly`),await O(t[1]).toHaveAttribute(`role`,`img`),await O(t[2]).toHaveClass(`d1-avatar--focus`),await O(t[3].tagName).toBe(`A`),await O(t[3]).not.toHaveAttribute(`role`),await O(t[4]).toHaveTextContent(`0`),await O(t[5]).toHaveAttribute(`aria-label`,`Vietnamese User`),await O(n.querySelector(`#avatar-custom-id`)).toBeInTheDocument()}},I=[`Avatar`,`AvatarReduction`,`AvatarSkeleton`,`AvatarEvents`,`AvatarTestStatesAndLinks`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Avatar },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-flex">
      <D1Avatar v-bind="args"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-avatar')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Сокращение (reduction)',
  render: () => ({
    components: { D1Avatar },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Avatar label="Иван Иванович" :reduction="true"/>
          <D1Avatar label="Иван Иванович" :reduction="false"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-avatar')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveTextContent('ИИ')
    await expect(items[1]).toHaveTextContent('Иван Иванович')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Загрузка скелетона',
  render: () => ({
    components: { D1Avatar, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1Avatar :is-skeleton="true" label="John Doe"/>
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-avatar')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveTextContent('JD')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'События и Expose API',
  render: () => ({
    components: { D1Avatar },
    setup() {
      const avatarElement = ref<AvatarExposeType | null>(null)
      const clickedValue = ref<string>('none')
      const onClickLite = (payload: EventClickValue) => {
        clickedValue.value = String(payload.value ?? 'empty')
      }
      return { avatarElement, clickedValue, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Avatar
              ref="avatarElement"
              label="Alex Kim"
              value="user-99"
              :detail="{ role: 'admin' }"
              @click-lite="onClickLite"
            />
          </div>
          <div class="wiki-storybook-card" data-testid="avatar-event-output">
            Clicked: {{ clickedValue }}
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const avatar = canvasElement.querySelector<HTMLElement>('.d1-avatar')
    await expect(avatar).toBeInTheDocument()
    await userEvent.click(avatar!)
    await expect(canvasElement.querySelector('[data-testid="avatar-event-output"]')).toHaveTextContent('Clicked: user-99')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, ссылки, бейджи, ноль и Unicode',
  render: () => ({
    components: { D1Avatar },
    setup() {
      return { image2 }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled + readonly</div>
            <D1Avatar label="Disabled User" disabled/>
            <D1Avatar label="Readonly User" readonly/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">focus + link</div>
            <D1Avatar label="Focus User" focus/>
            <D1Avatar label="Anchor User" href="#avatar-link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">zero + unicode + badge</div>
            <D1Avatar :label="0" :badge="0"/>
            <D1Avatar label="Nguyễn Văn" :image="image2" aria-label="Vietnamese User" label-id="avatar-custom-id"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-avatar')
    await expect(items.length).toBe(6)

    await expect(items[0]).toHaveClass('d1-avatar--disabled')
    await expect(items[0]).toHaveAttribute('role', 'img')

    await expect(items[1]).toHaveClass('d1-avatar--readonly')
    await expect(items[1]).toHaveAttribute('role', 'img')

    await expect(items[2]).toHaveClass('d1-avatar--focus')
    await expect(items[3].tagName).toBe('A')
    await expect(items[3]).not.toHaveAttribute('role')

    await expect(items[4]).toHaveTextContent('0')
    await expect(items[5]).toHaveAttribute('aria-label', 'Vietnamese User')
    await expect(canvasElement.querySelector('#avatar-custom-id')).toBeInTheDocument()
  }
}`,...F.parameters?.docs?.source}}}})))()}export{D as a,E as c,N as i,P as n,L as o,M as r,T as s,j as t};