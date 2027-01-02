import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{bi as e,yi as u}from"./iframe-DcaNqZNv.js";import{n as a}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as c,o,t}from"./wiki-_4Is9OVk.js";import{i,n as s,r as p,t as m}from"./D1FormattedDate-dwlajyIb.js";import{n as h,t as g}from"./D1Skeleton-D8JGZ40E.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`format`,type:`string`,option:[`numeric`,`2-digit`,`long`,`short`,`narrow`]},{name:`formatting`,type:`boolean`},{name:`hour24`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`language`,type:`string`},{name:`relative`,type:`boolean`},{name:`relativeLimit`,type:`number`},{name:`type`,type:`string`,option:[`full`,`datetime`,`date`,`year-month`,`year`,`month`,`day`,`day-month`,`time`,`hour-minute`,`hour`,`minute`,`second`]},{name:`value`,type:`NumberOrStringOrDate`},{name:`valueInvalid`,type:`string`}],v=[],y=[],b={component:`FormattedDate`,props:_,slots:v,events:y,defaults:p,wikiDesign:c}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,a)})))()}var w=r({FormattedDate:()=>O,FormattedDateRelative:()=>k,FormattedDateTestCases:()=>A,FormattedDateTestSkeleton:()=>j,__namedExportsOrder:()=>M,default:()=>D}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{u(),s(),C(),h(),e(),{expect:T,within:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/FormattedDate`,component:m,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:n=>({components:{D1FormattedDate:m},setup:()=>({args:n}),template:`
      <D1FormattedDate v-bind="args" value="2026-01-05" language="en-US"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-formattedDate`);await T(r?.tagName).toBe(`TIME`),await T(r).toHaveAttribute(`datetime`,`2026-01-05`)}},k={name:`Относительное время`,render:()=>({components:{D1FormattedDate:m},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1FormattedDate :value="Date.now() - 172800000" language="en-US" relative data-testid="relative"/>
  <D1FormattedDate value="2020-03-01" language="en-US" relative :relative-limit="7" data-testid="limit"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`relative`)).toHaveTextContent(`2 days ago`),await T(r.getByTestId(`limit`)).toHaveTextContent(`Mar 01, 2020`)}},A={name:`Тест: Типы, форматы и неверные значения`,render:()=>({components:{D1FormattedDate:m},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1FormattedDate value="2026-01-05" language="en-US" format="long" data-testid="long"/>
  <D1FormattedDate value="2026-01-05T15:07:00" language="en-US" type="hour-minute" :hour24="true" data-testid="time"/>
  <D1FormattedDate value="2026-01-05" language="en-US" type="year-month" data-testid="month"/>
  <D1FormattedDate value="2026-01-05" :formatting="false" data-testid="raw"/>
  <D1FormattedDate value="" data-testid="empty"/>
  <D1FormattedDate value="abc" value-invalid="no date" data-testid="wrong"/>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`long`)).toHaveTextContent(`January 05, 2026`),await T(r.getByTestId(`time`)).toHaveTextContent(`15:07`),await T(r.getByTestId(`month`)).toHaveAttribute(`datetime`,`2026-01`),await T(r.getByTestId(`raw`)).toHaveTextContent(`2026-01-05`),await T(r.getByTestId(`empty`)).toHaveTextContent(`--`),await T(r.getByTestId(`wrong`)).toHaveTextContent(`no date`)}},j={name:`Тест: состояние скелетона`,render:()=>({components:{D1FormattedDate:m,D1Skeleton:g},template:`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1FormattedDate value="2026-01-05" language="en-US" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1FormattedDate value="2026-01-05" language="en-US"/></div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await T(r.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},M=[`FormattedDate`,`FormattedDateRelative`,`FormattedDateTestCases`,`FormattedDateTestSkeleton`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FormattedDate },
    setup: () => ({ args }),
    template: \`
      <D1FormattedDate v-bind="args" value="2026-01-05" language="en-US"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-formattedDate')
    await expect(component?.tagName).toBe('TIME')
    await expect(component).toHaveAttribute('datetime', '2026-01-05')
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Относительное время',
  render: () => ({
    components: { D1FormattedDate },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1FormattedDate :value="Date.now() - 172800000" language="en-US" relative data-testid="relative"/>
  <D1FormattedDate value="2020-03-01" language="en-US" relative :relative-limit="7" data-testid="limit"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('relative')).toHaveTextContent('2 days ago')
    await expect(canvas.getByTestId('limit')).toHaveTextContent('Mar 01, 2020')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Типы, форматы и неверные значения',
  render: () => ({
    components: { D1FormattedDate },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1FormattedDate value="2026-01-05" language="en-US" format="long" data-testid="long"/>
  <D1FormattedDate value="2026-01-05T15:07:00" language="en-US" type="hour-minute" :hour24="true" data-testid="time"/>
  <D1FormattedDate value="2026-01-05" language="en-US" type="year-month" data-testid="month"/>
  <D1FormattedDate value="2026-01-05" :formatting="false" data-testid="raw"/>
  <D1FormattedDate value="" data-testid="empty"/>
  <D1FormattedDate value="abc" value-invalid="no date" data-testid="wrong"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('long')).toHaveTextContent('January 05, 2026')
    await expect(canvas.getByTestId('time')).toHaveTextContent('15:07')
    await expect(canvas.getByTestId('month')).toHaveAttribute('datetime', '2026-01')
    await expect(canvas.getByTestId('raw')).toHaveTextContent('2026-01-05')
    await expect(canvas.getByTestId('empty')).toHaveTextContent('--')
    await expect(canvas.getByTestId('wrong')).toHaveTextContent('no date')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1FormattedDate, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
  <D1Skeleton :active="true">
    <div data-testid="skeleton"><D1FormattedDate value="2026-01-05" language="en-US" is-skeleton/></div>
  </D1Skeleton>
  <div data-testid="ready"><D1FormattedDate value="2026-01-05" language="en-US"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...j.parameters?.docs?.source}}}})))()}export{S as a,N as i,O as n,C as o,k as r,w as t};