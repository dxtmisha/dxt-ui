import{n as B,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O,Pr as r,V,Vn as g,Yn as v,b,bi as c,dr as l,fr as ee,i as te,mt as u,or as d,rr as ne,yi as f,yn as re}from"./iframe-DcaNqZNv.js";import{n as ie}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n,t as ae}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{a as oe,i}from"./actions-CuaJhJ1b.js";import{n as se,t as ce}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{n as le,t as h}from"./LabelInclude-DVJTFCyu-xZj2OvAP.js";import{a,i as ue}from"./image-AM05rasv.js";import{n as de,t as et}from"./DescriptionInclude-Blo8ql52-CEJC6WAP.js";import{n as tt,t as nt}from"./Image-CFohzWCQ.js";import{a as _,d as rt,f as it,l as at,n as ot,o,t as y}from"./wiki-_4Is9OVk.js";import{n as s,t as x}from"./Actions-DjYgcVtT.js";import{n as st,t as ct}from"./D1Skeleton-D8JGZ40E.js";var S,C,w;function T(){return(T=B((()=>{b(),ae(),et(),le(),oe(),ue(),se(),g(),S=class extends te{constructorItems={actions:{item:i,canCreate:()=>i.is(this.props),parameters:()=>[()=>this.getActionsProps(),this.naming,this.components,()=>({align:this.getActionsAlign(),wrap:!0}),void 0,this.emits]},description:de.getConstrItem(this.props,this.naming,this.slots,()=>this.callInstance(`skeleton`,e=>e)),image:{item:a,canCreate:()=>a.is(this.props),parameters:()=>[this.props,this.naming,this.components,this.emits,()=>({tagImg:!0})]},label:{item:h,canCreate:()=>h.is(this.props,this.getLabelSlots()),parameters:()=>[this.props,this.naming,void 0,this.slots,void 0,void 0,!0,()=>this.callInstance(`skeleton`,e=>e),()=>this.getHeadingTag()]},skeleton:ce.getConstrItem(this.props,this.naming,[`classText`])};get aria(){let e=this.tag===`div`?void 0:this.callInstance(`label`,e=>e.is?e.id:void 0),t=this.callInstance(`description`,e=>e.is?e.id:void 0);return{...n.labelledby(e),...n.describedby(t)}}get binds(){return{...this.aria}}get classes(){return{[this.naming.getStatusClass(`media`)]:this.hasMedia()}}get tag(){return this.props.tag?.trim()||`section`}isMediaFirst(){return this.props.mediaPosition===`start`||this.props.mediaPosition===`top`}isHeadline(){return u(this.slots?.headline)||re(this.props.headline)}hasMedia(){return a.is(this.props)||u(this.slots?.media)}getSkeletonClass(e){return this.callInstance(`skeleton`,t=>this.props.isSkeleton?{[t.classesSkeleton[e]]:!0}:{},{})}getActionsAlign(){return this.props.align===`end`?`right`:this.props.align===`center`&&!i.isSecondary(this.props)?`center`:`left`}getActionsProps(){return this.props.isSkeleton?i.getSkeletonProps(this.props):this.props}getHeadingTag(){return this.props.tagHeader?.trim()||`h1`}getLabelSlots(){return u(this.slots?.label)?{label:this.slots.label}:void 0}},C={tag:`section`,tagHeader:`h1`,mediaPosition:`end`,align:`start`},w=class extends O{item;constructor(e,t,O,r=S){super(e,t,O),this.item=this.createLogic(r)}renderActions=()=>u(this.slots?.actions)?[d(`div`,this.getKeyClass(`actions`),this.initSlot(`actions`))]:this.item.callInstanceArray(`actions`,e=>e.render());renderBody=()=>{let e=[...this.renderHeadline(),...this.item.callInstanceArray(`label`,e=>e.render()),...this.item.callInstanceArray(`description`,e=>e.render()),...this.renderExtra(),...this.renderActions()];return e.length===0?[]:[d(`div`,this.getKeyClass(`body`),e)]};renderExtra=()=>u(this.slots?.default)?[d(`div`,this.getKeyClass(`extra`),this.initSlot(`default`))]:[];renderHeadline=()=>this.item.isHeadline()?[d(`div`,{key:`headline`,class:[this.classes?.value.headline,this.item.getSkeletonClass(`classTextVariant`)]},u(this.slots?.headline)?this.initSlot(`headline`):String(this.props.headline))]:[];renderMedia=()=>this.item.hasMedia()?[d(`div`,{key:`media`,class:[this.classes?.value.media,this.item.getSkeletonClass(`classBackground`)]},u(this.slots?.media)?this.initSlot(`media`):this.item.callInstanceArray(`image`,e=>e.render()))]:[];initClasses(){return{main:this.item.classes,body:this.naming.getSubClass(`body`),headline:this.naming.getSubClass(`headline`),label:this.naming.getSubClass(`label`),description:this.naming.getSubClass(`description`),extra:this.naming.getSubClass(`extra`),actions:this.naming.getSubClass(`actions`),media:this.naming.getSubClass(`media`)}}initRender(){let e=this.renderBody(),t=this.renderMedia();return d(this.item.tag,ee(this.getAttrs(),this.item.binds,this.getRootBindings()),this.item.isMediaFirst()?[...t,...e]:[...e,...t])}}})))()}var E,D;function p(){return(p=B((()=>{T(),E={mediaPosition:[`background`,`start`,`end`,`top`,`bottom`],align:[`start`,`center`,`end`]},D={...C,mediaPosition:`end`,align:`start`}})))()}var k;function A(){return(A=B((()=>{g(),b(),T(),s(),tt(),p(),k=ne({name:`D1Hero`,inheritAttrs:!1,__name:`D1Hero`,props:l({actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},description:{},descriptionId:{},image:{},imageAttrs:{},label:{},labelId:{},isSkeleton:{type:Boolean},headline:{},tag:{},tagHeader:{},mediaPosition:{},align:{}},D),emits:[`actions`,`actionsLite`,`actionsTo`,`load`],setup(e,{expose:t,emit:O}){let r=e,g=v(()=>({main:{"d1-hero":!0,[`d1-hero--mediaPosition--${r.mediaPosition}`]:V(E.mediaPosition,r.mediaPosition),[`d1-hero--align--${r.align}`]:V(E.align,r.align)}})),b=v(()=>({})),c=new w(`d1.hero`,r,{emits:O,classes:g,styles:b,components:{actions:x,image:nt},compMod:{actions:{paddingByIndent:!1}}}),l=c.render();return t(c.expose()),l}})})))()}var j;function M(){return(M=B((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=B((()=>{y(),p(),N=[{name:`actionsAttrs`,type:`ConstrBind<ActionsPropsBasic>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonPropsBasic>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonPropsBasic>[]`},{name:`align`,type:`string`,option:[`start`,`end`,`center`]},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`headline`,type:`NumberOrString`},{name:`image`,type:`string | ConstrBind<ImagePropsBasic>`},{name:`imageAttrs`,type:`ConstrBind<ImagePropsBasic>`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`mediaPosition`,type:`string`,option:[`background`,`start`,`end`,`top`,`bottom`]},{name:`tag`,type:`string`},{name:`tagHeader`,type:`string`}],P=[{name:`actions`,description:`Custom action buttons / Пользовательские кнопки действий`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`default`,description:`Extra content between the description and the buttons / Доп. содержимое между описанием и кнопками`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`headline`,description:`Short text above the title / Короткий текст над заголовком`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`media`,description:`Custom media: video, carousel or illustration / Своё медиа: видео, карусель или иллюстрация`,properties:[{name:`props`,type:`(() => any) | undefined`}]}],F=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],I={component:`Hero`,props:N,slots:P,events:F,defaults:D,wikiDesign:ot}})))()}var R;function z(){return(z=B((()=>{it(),o(),L(),R=new rt(I.component,I.props,I.defaults,I.wikiDesign,at,ie)})))()}var t=e({Hero:()=>G,HeroAlign:()=>q,HeroMediaPosition:()=>K,HeroTestActions:()=>X,HeroTestContent:()=>J,HeroTestSkeleton:()=>Z,HeroTestSlots:()=>Y,__namedExportsOrder:()=>Q,default:()=>W}),m,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=B((()=>{f(),M(),z(),st(),g(),o(),c(),{expect:m,within:H,userEvent:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/Hero`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},G={render:e=>({components:{D1Hero:j},setup:()=>({args:e}),template:`
      <D1Hero
      v-bind="args"
      label="Interfaces in days, not months"
      description="A component library with one architecture for every design system."
      :actions-list="[{ label: 'Get started', value: 'start' }]"
      :image="image1"
    />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-hero`);await m(t?.tagName).toBe(`SECTION`),await m(t?.querySelector(`h1`)).toHaveTextContent(`Interfaces in days, not months`),await m(t).toHaveAttribute(`aria-labelledby`),await m(t).toHaveTextContent(`Get started`)}},K={name:`Положение медиа`,render:()=>({components:{D1Hero:j},setup(){return{image1:_}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Hero data-testid="end" media-position="end" tag-header="h2" label="end" :image="image1"/>
          <D1Hero data-testid="start" media-position="start" tag-header="h2" label="start" :image="image1"/>
          <D1Hero data-testid="top" media-position="top" tag-header="h2" label="top" :image="image1"/>
          <D1Hero data-testid="bottom" media-position="bottom" tag-header="h2" label="bottom" :image="image1"/>
          <D1Hero data-testid="background" media-position="background" tag-header="h2" label="background" :image="image1"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);for(let[e,O]of Object.entries({end:!1,start:!0,top:!0,bottom:!1,background:!1})){let r=t.getByTestId(e);await m(r).toHaveClass(`d1-hero--mediaPosition--`+e),await m(r).toHaveClass(`d1-hero--media`),await m(r.firstElementChild?.classList.contains(`d1-hero__media`)).toBe(O)}}},q={name:`Выравнивание`,render:()=>({components:{D1Hero:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Hero align="start" tag-header="h2" label="start" description="Content at the start" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
          <D1Hero align="center" tag-header="h2" label="center" description="Content at the center" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
          <D1Hero align="end" tag-header="h2" label="end" description="Content at the end" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-hero`);await m(t.length).toBe(3),await m(t[0]).toHaveClass(`d1-hero--align--start`),await m(t[1]).toHaveClass(`d1-hero--align--center`),await m(t[2]).toHaveClass(`d1-hero--align--end`)}},J={name:`Тест: теги, идентификаторы, ноль и пустое содержимое`,render:()=>({components:{D1Hero:j},setup(){return{image1:_}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Hero
            data-testid="custom"
            tag="div"
            tag-header="h3"
            :headline="0"
            label="Title"
            label-id="hero-title"
            description="Text"
            description-id="hero-text"
            :image="image1"
            :image-attrs="{ alt: 'Landscape' }"
            :actions-list="[{ label: 'Hidden', value: 'hidden' }]"
            actions-hide
          />
          <D1Hero data-testid="empty"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e),O=t.getByTestId(`custom`);await m(O.tagName).toBe(`DIV`),await m(O).not.toHaveAttribute(`aria-labelledby`),await m(O).toHaveAttribute(`aria-describedby`,`hero-text`),await m(O.querySelector(`h3`)).toHaveTextContent(`Title`),await m(O.querySelector(`.d1-hero__headline`)).toHaveTextContent(`0`),await m(O.querySelector(`img`)).toHaveAttribute(`alt`,`Landscape`),await m(O).not.toHaveTextContent(`Hidden`),await m(t.getByTestId(`empty`).children.length).toBe(0)}},Y={name:`Тест: слоты заменяют свойства`,render:()=>({components:{D1Hero:j},template:`
        
        <D1Hero data-testid="slots" headline="Prop headline" :actions-list="[{ label: 'Prop button', value: 'prop' }]">
          <template #headline>Slot headline</template>
          <template #label>Slot title</template>
          <template #description>Slot text</template>
          <template #default><div class="wiki-storybook-card">Extra content</div></template>
          <template #actions><button class="wiki-storybook-button">Slot button</button></template>
          <template #media><div class="wiki-storybook-card">Slot media</div></template>
        </D1Hero>
      
    `}),play:async({canvasElement:e})=>{let t=H(e).getByTestId(`slots`);await m(t.querySelector(`.d1-hero__headline`)).toHaveTextContent(`Slot headline`),await m(t.querySelector(`h1`)).toHaveTextContent(`Slot title`),await m(t.querySelector(`.d1-hero__description`)).toHaveTextContent(`Slot text`),await m(t.querySelector(`.d1-hero__extra`)).toHaveTextContent(`Extra content`),await m(t.querySelector(`.d1-hero__actions`)).toHaveTextContent(`Slot button`),await m(t.querySelector(`.d1-hero__media`)).toHaveTextContent(`Slot media`),await m(t).not.toHaveTextContent(`Prop headline`),await m(t).not.toHaveTextContent(`Prop button`)}},X={name:`Тест: кнопки испускают событие actions`,render:()=>({components:{D1Hero:j},setup(){let e=r(0);return{count:e,onActions:()=>{e.value++}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Hero
            label="Buttons"
            :actions-list="[{ label: 'Primary', value: 'primary' }]"
            :actions-secondary="[{ label: 'Secondary', value: 'secondary' }]"
            @actions="onActions"
          />
          <div class="wiki-storybook-card" data-testid="count">{{ count }}</div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await U.click(t.getByRole(`button`,{name:`Primary`})),await U.click(t.getByRole(`button`,{name:`Secondary`})),await m(t.getByTestId(`count`)).toHaveTextContent(`2`)}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1Hero:j,D1Skeleton:ct},setup(){return{image1:_}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <D1Hero data-testid="skeleton" is-skeleton headline="New" label="Loading" :image="image1"/>
          </D1Skeleton>
          <D1Hero data-testid="ready" label="Ready"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await m(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await m(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},Q=[`Hero`,`HeroMediaPosition`,`HeroAlign`,`HeroTestContent`,`HeroTestSlots`,`HeroTestActions`,`HeroTestSkeleton`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Hero },
    setup: () => ({ args }),
    template: \`
      <D1Hero
      v-bind="args"
      label="Interfaces in days, not months"
      description="A component library with one architecture for every design system."
      :actions-list="[{ label: 'Get started', value: 'start' }]"
      :image="image1"
    />
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-hero')
    await expect(root?.tagName).toBe('SECTION')
    await expect(root?.querySelector('h1')).toHaveTextContent('Interfaces in days, not months')
    await expect(root).toHaveAttribute('aria-labelledby')
    await expect(root).toHaveTextContent('Get started')
  }
  // :story-main [!] System label / Системная метка
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Положение медиа',
  render: () => ({
    components: { D1Hero },
    setup() {
      return { image1 }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Hero data-testid="end" media-position="end" tag-header="h2" label="end" :image="image1"/>
          <D1Hero data-testid="start" media-position="start" tag-header="h2" label="start" :image="image1"/>
          <D1Hero data-testid="top" media-position="top" tag-header="h2" label="top" :image="image1"/>
          <D1Hero data-testid="bottom" media-position="bottom" tag-header="h2" label="bottom" :image="image1"/>
          <D1Hero data-testid="background" media-position="background" tag-header="h2" label="background" :image="image1"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const mediaFirst = { end: false, start: true, top: true, bottom: false, background: false }

    for (const [position, isFirst] of Object.entries(mediaFirst)) {
      const root = canvas.getByTestId(position)
      await expect(root).toHaveClass('d1-hero--mediaPosition--' + position)
      await expect(root).toHaveClass('d1-hero--media')
      await expect(root.firstElementChild?.classList.contains('d1-hero__media')).toBe(isFirst)
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Выравнивание',
  render: () => ({
    components: { D1Hero },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Hero align="start" tag-header="h2" label="start" description="Content at the start" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
          <D1Hero align="center" tag-header="h2" label="center" description="Content at the center" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
          <D1Hero align="end" tag-header="h2" label="end" description="Content at the end" :actions-list="[{ label: 'Get started', value: 'start' }]"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-hero')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveClass('d1-hero--align--start')
    await expect(items[1]).toHaveClass('d1-hero--align--center')
    await expect(items[2]).toHaveClass('d1-hero--align--end')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: теги, идентификаторы, ноль и пустое содержимое',
  render: () => ({
    components: { D1Hero },
    setup() {
      return { image1 }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Hero
            data-testid="custom"
            tag="div"
            tag-header="h3"
            :headline="0"
            label="Title"
            label-id="hero-title"
            description="Text"
            description-id="hero-text"
            :image="image1"
            :image-attrs="{ alt: 'Landscape' }"
            :actions-list="[{ label: 'Hidden', value: 'hidden' }]"
            actions-hide
          />
          <D1Hero data-testid="empty"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByTestId('custom')
    await expect(root.tagName).toBe('DIV')
    // A div root is not named: ARIA forbids aria-labelledby on it
    await expect(root).not.toHaveAttribute('aria-labelledby')
    await expect(root).toHaveAttribute('aria-describedby', 'hero-text')
    await expect(root.querySelector('h3')).toHaveTextContent('Title')
    await expect(root.querySelector('.d1-hero__headline')).toHaveTextContent('0')
    await expect(root.querySelector('img')).toHaveAttribute('alt', 'Landscape')
    await expect(root).not.toHaveTextContent('Hidden')
    await expect(canvas.getByTestId('empty').children.length).toBe(0)
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: слоты заменяют свойства',
  render: () => ({
    components: { D1Hero },
    template: \`
        
        <D1Hero data-testid="slots" headline="Prop headline" :actions-list="[{ label: 'Prop button', value: 'prop' }]">
          <template #headline>Slot headline</template>
          <template #label>Slot title</template>
          <template #description>Slot text</template>
          <template #default><div class="wiki-storybook-card">Extra content</div></template>
          <template #actions><button class="wiki-storybook-button">Slot button</button></template>
          <template #media><div class="wiki-storybook-card">Slot media</div></template>
        </D1Hero>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const root = within(canvasElement).getByTestId('slots')
    await expect(root.querySelector('.d1-hero__headline')).toHaveTextContent('Slot headline')
    await expect(root.querySelector('h1')).toHaveTextContent('Slot title')
    await expect(root.querySelector('.d1-hero__description')).toHaveTextContent('Slot text')
    await expect(root.querySelector('.d1-hero__extra')).toHaveTextContent('Extra content')
    await expect(root.querySelector('.d1-hero__actions')).toHaveTextContent('Slot button')
    await expect(root.querySelector('.d1-hero__media')).toHaveTextContent('Slot media')
    await expect(root).not.toHaveTextContent('Prop headline')
    await expect(root).not.toHaveTextContent('Prop button')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: кнопки испускают событие actions',
  render: () => ({
    components: { D1Hero },
    setup() {
      const count = ref<number>(0)
      const onActions = () => {
        count.value++
      }

      return { count, onActions }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Hero
            label="Buttons"
            :actions-list="[{ label: 'Primary', value: 'primary' }]"
            :actions-secondary="[{ label: 'Secondary', value: 'secondary' }]"
            @actions="onActions"
          />
          <div class="wiki-storybook-card" data-testid="count">{{ count }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Primary' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Secondary' }))
    await expect(canvas.getByTestId('count')).toHaveTextContent('2')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Hero, D1Skeleton },
    setup() {
      return { image1 }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <D1Hero data-testid="skeleton" is-skeleton headline="New" label="Loading" :image="image1"/>
          </D1Skeleton>
          <D1Hero data-testid="ready" label="Ready"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,K as i,G as n,R as o,q as r,z as s,t};