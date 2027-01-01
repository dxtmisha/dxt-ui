import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{vi as e,yi as p}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as u}from"./wiki-DYkaeY2K.js";import{n as a,t as c}from"./D1Skeleton-Th4b0LdO.js";import{i,n as m,r as h,t as g}from"./D1BulletItem-CTQuDROY.js";var _,v,y,b;function x(){return(x=n((()=>{u(),i(),_=[{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]}],v=[{name:`default`,description:`Default slot for custom inline bullet content / Слот по умолчанию для произвольного содержимого пункта списка`,properties:[{name:`props`,type:`(ConstrItem) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[],b={component:`BulletItem`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,t)})))()}var w=r({BulletItem:()=>D,BulletItemSkeleton:()=>O,BulletItemTestBoundaries:()=>k,__namedExportsOrder:()=>A,default:()=>E}),T,E,D,O,k,A;function j(){return(j=n((()=>{e(),m(),C(),a(),p(),{expect:T}=__STORYBOOK_MODULE_TEST__,E={title:`Ui/BulletItem`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},D={render:n=>({components:{D1BulletItem:g},setup:()=>({args:n}),template:`
      <ul style="margin: 0; padding: 0; list-style: none">
      <D1BulletItem v-bind="args"/>
      <D1BulletItem v-bind="args"/>
      <D1BulletItem v-bind="args"/>
    </ul>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-bulletItem`);await T(r).toBeInTheDocument(),await T(r?.tagName).toBe(`LI`)}},O={name:`Скелетон`,render:()=>({components:{D1BulletItem:g,D1Skeleton:c},template:`
        
        <D1Skeleton :active="true">
          <ul style="margin: 0; padding: 0; list-style: none">
            <D1BulletItem data-testid="bi-skeleton" isSkeleton description="Loading bullet item" />
            <D1BulletItem data-testid="bi-no-skeleton" :is-skeleton="false" description="Regular bullet item" />
          </ul>
        </D1Skeleton>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[data-testid="bi-skeleton"]`),e=r?.querySelector(`.d1-bulletItem__description`),p=n.querySelector(`[data-testid="bi-no-skeleton"] .d1-bulletItem__description`);await T(r?.closest(`[aria-busy]`)).toHaveAttribute(`aria-busy`,`true`),await T(e).toHaveTextContent(`Loading bullet item`),await T(e?.className).toMatch(/skeleton__textVariant/),await T(p).toHaveTextContent(`Regular bullet item`),await T(p?.className).not.toMatch(/skeleton__textVariant/)}},k={name:`Тест: Явный descriptionId, числовой ноль и пустой элемент`,render:()=>({components:{D1BulletItem:g},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{await T(n.querySelector(`#wiki-bullet-desc-id`)).toHaveTextContent(`Identified bullet`),await T(n.querySelector(`[data-testid="bi-zero"]`)).toHaveTextContent(`0`),await T(n.querySelector(`[data-testid="bi-string-zero"]`)).toHaveTextContent(`0`),await T(n.querySelector(`[data-testid="bi-decimal"]`)).toHaveTextContent(`-12.34`),await T(n.querySelector(`[data-testid="bi-whitespace"] .d1-bulletItem__description`)).toBeNull(),await T(n.querySelector(`[data-testid="bi-empty"] .d1-bulletItem__description`)).toBeNull()}},A=[`BulletItem`,`BulletItemSkeleton`,`BulletItemTestBoundaries`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}}})))()}export{S as a,j as i,O as n,C as o,w as r,D as t};