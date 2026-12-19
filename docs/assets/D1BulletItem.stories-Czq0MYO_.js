import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{vr as n,yr as r}from"./iframe-DVSrIVEG.js";import{t as i}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as a,f as o,n as s,o as c,s as l,t as u}from"./wiki-DjMatuzr.js";import{n as d,t as f}from"./D1Skeleton-F1XB6x8C.js";import{i as p,n as m,r as h,t as g}from"./D1BulletItem-DTRX6KRX.js";var _,v,y,b;function x(){return(x=e((()=>{u(),p(),_=[{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]}],v=[{name:`default`,description:`Default slot for custom inline bullet content / Слот по умолчанию для произвольного содержимого пункта списка`,properties:[{name:`props`,type:`((props: ConstrItem) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[],b={component:`BulletItem`,props:_,slots:v,events:y,defaults:h,wikiDesign:s}})))()}var S;function C(){return(C=e((()=>{o(),c(),x(),S=new a(b.component,b.props,b.defaults,b.wikiDesign,l,i)})))()}var w=t({BulletItem:()=>D,BulletItemBasic:()=>O,BulletItemSkeleton:()=>k,BulletItemTestBoundaries:()=>A,__namedExportsOrder:()=>j,default:()=>E}),T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),m(),C(),d(),r(),{expect:T}=__STORYBOOK_MODULE_TEST__,E={title:`Ui/BulletItem`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},D={render:e=>({components:{D1BulletItem:g},setup:()=>({args:e}),template:`
      <ul style="margin: 0; padding: 0; list-style: none">
      <D1BulletItem v-bind="args"/>
      <D1BulletItem v-bind="args"/>
      <D1BulletItem v-bind="args"/>
    </ul>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-bulletItem`);await T(t).toBeInTheDocument(),await T(t?.tagName).toBe(`LI`)}},O={name:`Базовое использование и слоты`,render:()=>({components:{D1BulletItem:g},template:`
        
        <ul style="margin: 0; padding: 0; list-style: none">
          <D1BulletItem data-testid="bi-prop" description="Bullet item from description prop" />
          <D1BulletItem data-testid="bi-desc-slot">
            <template #description>Bullet item from description slot</template>
          </D1BulletItem>
          <D1BulletItem data-testid="bi-default-slot">
            <span>Bullet item from default slot</span>
          </D1BulletItem>
          <D1BulletItem data-testid="bi-combined" description="Description">
            <template #description><strong> and named slot</strong></template>
            <span> and default slot</span>
          </D1BulletItem>
        </ul>
      
    `}),play:async({canvasElement:e})=>{await T(e.querySelector(`[data-testid="bi-prop"]`)).toHaveTextContent(`Bullet item from description prop`),await T(e.querySelector(`[data-testid="bi-desc-slot"]`)).toHaveTextContent(`Bullet item from description slot`),await T(e.querySelector(`[data-testid="bi-default-slot"]`)).toHaveTextContent(`Bullet item from default slot`);let t=e.querySelector(`[data-testid="bi-combined"]`);await T(t).toHaveTextContent(`Description and named slot and default slot`),await T(t?.querySelector(`.d1-bulletItem__description strong`)).toHaveTextContent(`and named slot`)}},k={name:`Скелетон`,render:()=>({components:{D1BulletItem:g,D1Skeleton:f},template:`
        
        <D1Skeleton :active="true">
          <ul style="margin: 0; padding: 0; list-style: none">
            <D1BulletItem data-testid="bi-skeleton" isSkeleton description="Loading bullet item" />
            <D1BulletItem data-testid="bi-no-skeleton" :is-skeleton="false" description="Regular bullet item" />
          </ul>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="bi-skeleton"]`),n=t?.querySelector(`.d1-bulletItem__description`),r=e.querySelector(`[data-testid="bi-no-skeleton"] .d1-bulletItem__description`);await T(t?.closest(`[aria-busy]`)).toHaveAttribute(`aria-busy`,`true`),await T(n).toHaveTextContent(`Loading bullet item`),await T(n?.className).toMatch(/skeleton__textVariant/),await T(r).toHaveTextContent(`Regular bullet item`),await T(r?.className).not.toMatch(/skeleton__textVariant/)}},A={name:`Тест: Явный descriptionId, числовой ноль и пустой элемент`,render:()=>({components:{D1BulletItem:g},template:`
        
        <ul style="margin: 0; padding: 0; list-style: none">
          <D1BulletItem
            data-testid="bi-id"
            description="Identified bullet"
            description-id="wiki-bullet-desc-id"
          />
          <D1BulletItem
            data-testid="bi-zero"
            :description="0"
          />
          <D1BulletItem data-testid="bi-string-zero" description="0" />
          <D1BulletItem data-testid="bi-decimal" :description="-12.34" />
          <D1BulletItem data-testid="bi-whitespace" description="   " />
          <D1BulletItem data-testid="bi-empty" />
        </ul>
      
    `}),play:async({canvasElement:e})=>{await T(e.querySelector(`#wiki-bullet-desc-id`)).toHaveTextContent(`Identified bullet`),await T(e.querySelector(`[data-testid="bi-zero"]`)).toHaveTextContent(`0`),await T(e.querySelector(`[data-testid="bi-string-zero"]`)).toHaveTextContent(`0`),await T(e.querySelector(`[data-testid="bi-decimal"]`)).toHaveTextContent(`-12.34`),await T(e.querySelector(`[data-testid="bi-whitespace"] .d1-bulletItem__description`)).toBeNull(),await T(e.querySelector(`[data-testid="bi-empty"] .d1-bulletItem__description`)).toBeNull()}},j=[`BulletItem`,`BulletItemBasic`,`BulletItemSkeleton`,`BulletItemTestBoundaries`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1BulletItem },
    setup: () => ({ args }),
    template: \`
      <ul style="margin: 0; padding: 0; list-style: none">
      <D1BulletItem v-bind="args"/>
      <D1BulletItem v-bind="args"/>
      <D1BulletItem v-bind="args"/>
    </ul>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-bulletItem')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('LI')
  }
  // :story-main [!] System label / Системная метка
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование и слоты',
  render: () => ({
    components: { D1BulletItem },
    template: \`
        
        <ul style="margin: 0; padding: 0; list-style: none">
          <D1BulletItem data-testid="bi-prop" description="Bullet item from description prop" />
          <D1BulletItem data-testid="bi-desc-slot">
            <template #description>Bullet item from description slot</template>
          </D1BulletItem>
          <D1BulletItem data-testid="bi-default-slot">
            <span>Bullet item from default slot</span>
          </D1BulletItem>
          <D1BulletItem data-testid="bi-combined" description="Description">
            <template #description><strong> and named slot</strong></template>
            <span> and default slot</span>
          </D1BulletItem>
        </ul>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="bi-prop"]')).toHaveTextContent('Bullet item from description prop')
    await expect(canvasElement.querySelector('[data-testid="bi-desc-slot"]')).toHaveTextContent('Bullet item from description slot')
    await expect(canvasElement.querySelector('[data-testid="bi-default-slot"]')).toHaveTextContent('Bullet item from default slot')
    const combined = canvasElement.querySelector('[data-testid="bi-combined"]')
    await expect(combined).toHaveTextContent('Description and named slot and default slot')
    await expect(combined?.querySelector('.d1-bulletItem__description strong')).toHaveTextContent('and named slot')
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1BulletItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <ul style="margin: 0; padding: 0; list-style: none">
            <D1BulletItem data-testid="bi-skeleton" isSkeleton description="Loading bullet item" />
            <D1BulletItem data-testid="bi-no-skeleton" :is-skeleton="false" description="Regular bullet item" />
          </ul>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const item = canvasElement.querySelector('[data-testid="bi-skeleton"]')
    const description = item?.querySelector('.d1-bulletItem__description')
    const regular = canvasElement.querySelector('[data-testid="bi-no-skeleton"] .d1-bulletItem__description')
    await expect(item?.closest('[aria-busy]')).toHaveAttribute('aria-busy', 'true')
    await expect(description).toHaveTextContent('Loading bullet item')
    await expect(description?.className).toMatch(/skeleton__textVariant/)
    await expect(regular).toHaveTextContent('Regular bullet item')
    await expect(regular?.className).not.toMatch(/skeleton__textVariant/)
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Явный descriptionId, числовой ноль и пустой элемент',
  render: () => ({
    components: { D1BulletItem },
    template: \`
        
        <ul style="margin: 0; padding: 0; list-style: none">
          <D1BulletItem
            data-testid="bi-id"
            description="Identified bullet"
            description-id="wiki-bullet-desc-id"
          />
          <D1BulletItem
            data-testid="bi-zero"
            :description="0"
          />
          <D1BulletItem data-testid="bi-string-zero" description="0" />
          <D1BulletItem data-testid="bi-decimal" :description="-12.34" />
          <D1BulletItem data-testid="bi-whitespace" description="   " />
          <D1BulletItem data-testid="bi-empty" />
        </ul>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('#wiki-bullet-desc-id')).toHaveTextContent('Identified bullet')
    await expect(canvasElement.querySelector('[data-testid="bi-zero"]')).toHaveTextContent('0')
    await expect(canvasElement.querySelector('[data-testid="bi-string-zero"]')).toHaveTextContent('0')
    await expect(canvasElement.querySelector('[data-testid="bi-decimal"]')).toHaveTextContent('-12.34')
    await expect(canvasElement.querySelector('[data-testid="bi-whitespace"] .d1-bulletItem__description')).toBeNull()
    await expect(canvasElement.querySelector('[data-testid="bi-empty"] .d1-bulletItem__description')).toBeNull()
  }
}`,...A.parameters?.docs?.source}}}})))()}export{M as a,w as i,O as n,S as o,k as r,C as s,D as t};