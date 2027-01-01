import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as u,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r as h,t as g}from"./D1SegmentControl-CoSvDxvT.js";var _,v,y,b;function x(){return(x=n((()=>{c(),i(),_=[{name:`divider`,type:`boolean`},{name:`horizontalScrollAlign`,type:`string`,option:[`block`,`left`]},{name:`horizontalScrollAttrs`,type:`ConstrBind<HorizontalScrollProps>`},{name:`horizontalScrollBleed`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<SegmentControlItemProps>`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`list`,type:`ListRecord<SegmentControlItemProps>`},{name:`modelSelected`,type:`ListSelectedList`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<ListSelectedList>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<ListSelectedList>`},{name:`selected`,type:`ListSelectedList`},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`tag`,type:`string`}],v=[{name:`leading`,description:`Slot for content before the tabs / Слот для содержимого перед вкладками`,properties:[{name:`props`,type:`(ConstrItem) | undefined`}]},{name:`trailing`,description:`Slot for content after the tabs / Слот для содержимого после вкладок`,properties:[{name:`props`,type:`(ConstrItem) | undefined`}]}],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ListSelectedList`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ListSelectedList`}]}],b={component:`SegmentControl`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,t)})))()}var w=r({SegmentControl:()=>k,SegmentControlTestSlotsKeysAndExpose:()=>j,SegmentControlVModel:()=>A,__namedExportsOrder:()=>M,default:()=>O}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{p(),m(),C(),u(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/SegmentControl`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:n=>({components:{D1SegmentControl:g},setup:()=>({args:n}),template:`
      <D1SegmentControl v-bind="args"/>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`[role="tablist"]`);await T(r).toBeInTheDocument(),await T(r).toHaveAttribute(`aria-orientation`,`horizontal`)}},A={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1SegmentControl:g},setup(){return{list:[{label:`Segment 1`,value:`1`},{label:`Segment 2`,value:`2`},{label:`Segment 3`,value:`3`}],selected:e(`1`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="segment-control-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button" @click="selected = '1'">Select Segment 1</button>
            <button class="wiki-storybook-button" @click="selected = '2'">Select Segment 2</button>
            <button class="wiki-storybook-button" @click="selected = '3'">Select Segment 3</button>
          </div>

          <D1SegmentControl :list="list" v-model:selected="selected"/>
        </div>
      
    `}),play:async({canvasElement:n,step:r})=>{let e=E(n);await T(e.getByTestId(`segment-control-value`)).toHaveTextContent(`1`),await r(`Select Segment 3 programmatically`,async()=>{await D.click(e.getByRole(`button`,{name:`Select Segment 3`})),await T(e.getByTestId(`segment-control-value`)).toHaveTextContent(`3`)})}},j={name:`Тест: Слоты, кастомные ключи, разделитель, itemAttrs и expose ids()`,render:()=>({components:{D1SegmentControl:g},setup(){let n=e(null),r=e(0),u=e(0);return{segmentControlReference:n,selectedKey:r,idsCount:u,customList:[{id:0,title:`Zero`},{id:1,title:`One`},{id:2,title:`Two`}],readIds:()=>{u.value=Object.keys(n.value?.ids()??{}).length}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="readIds">Read IDs</button>
            <span data-testid="segment-control-ids-count">{{ idsCount }}</span>
          </div>
          <D1SegmentControl
            ref="segmentControlReference"
            v-model:selected="selectedKey"
            :list="customList"
            :divider="true"
            keyValue="id"
            keyLabel="title"
            tag="span"
            :itemAttrs="{ 'data-segment-custom': 'true' }"
          >
            <template #leading><span data-testid="segment-leading">Lead</span></template>
            <template #trailing><span data-testid="segment-trailing">Trail</span></template>
          </D1SegmentControl>
        </div>
      
    `}),play:async({canvasElement:n,step:r})=>{let e=E(n);await T(e.getByTestId(`segment-leading`)).toHaveTextContent(`Lead`),await T(e.getByTestId(`segment-trailing`)).toHaveTextContent(`Trail`);let u=n.querySelectorAll(`[data-segment-custom="true"]`);await T(u.length).toBe(3),await T(u[0].tagName).toBe(`SPAN`),await T(u[0]).toHaveAttribute(`aria-selected`,`true`),await r(`Read expose ids() count`,async()=>{await D.click(e.getByRole(`button`,{name:`Read IDs`})),await T(e.getByTestId(`segment-control-ids-count`)).toHaveTextContent(`3`)})}},M=[`SegmentControl`,`SegmentControlVModel`,`SegmentControlTestSlotsKeysAndExpose`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1SegmentControl },
    setup: () => ({ args }),
    template: \`
      <D1SegmentControl v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const tablist = canvasElement.querySelector('[role="tablist"]')
    await expect(tablist).toBeInTheDocument()
    await expect(tablist).toHaveAttribute('aria-orientation', 'horizontal')
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1SegmentControl },
    setup() {
      const list = [
        { label: 'Segment 1', value: '1' },
        { label: 'Segment 2', value: '2' },
        { label: 'Segment 3', value: '3' }
      ]
      const selected = ref('1')
      return { list, selected }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="segment-control-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button" @click="selected = '1'">Select Segment 1</button>
            <button class="wiki-storybook-button" @click="selected = '2'">Select Segment 2</button>
            <button class="wiki-storybook-button" @click="selected = '3'">Select Segment 3</button>
          </div>

          <D1SegmentControl :list="list" v-model:selected="selected"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('segment-control-value')).toHaveTextContent('1')
    await step('Select Segment 3 programmatically', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Select Segment 3' }))
      await expect(canvas.getByTestId('segment-control-value')).toHaveTextContent('3')
    })
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Слоты, кастомные ключи, разделитель, itemAttrs и expose ids()',
  render: () => ({
    components: { D1SegmentControl },
    setup() {
      const segmentControlReference = ref<SegmentControlExpose | null>(null)
      const selectedKey = ref<number>(0)
      const idsCount = ref<number>(0)
      const customList = [
        { id: 0, title: 'Zero' },
        { id: 1, title: 'One' },
        { id: 2, title: 'Two' }
      ]
      const readIds = () => {
        idsCount.value = Object.keys(segmentControlReference.value?.ids() ?? {}).length
      }
      return { segmentControlReference, selectedKey, idsCount, customList, readIds }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="readIds">Read IDs</button>
            <span data-testid="segment-control-ids-count">{{ idsCount }}</span>
          </div>
          <D1SegmentControl
            ref="segmentControlReference"
            v-model:selected="selectedKey"
            :list="customList"
            :divider="true"
            keyValue="id"
            keyLabel="title"
            tag="span"
            :itemAttrs="{ 'data-segment-custom': 'true' }"
          >
            <template #leading><span data-testid="segment-leading">Lead</span></template>
            <template #trailing><span data-testid="segment-trailing">Trail</span></template>
          </D1SegmentControl>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('segment-leading')).toHaveTextContent('Lead')
    await expect(canvas.getByTestId('segment-trailing')).toHaveTextContent('Trail')
    const customSegments = canvasElement.querySelectorAll('[data-segment-custom="true"]')
    await expect(customSegments.length).toBe(3)
    await expect(customSegments[0].tagName).toBe('SPAN')
    await expect(customSegments[0]).toHaveAttribute('aria-selected', 'true')

    await step('Read expose ids() count', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Read IDs' }))
      await expect(canvas.getByTestId('segment-control-ids-count')).toHaveTextContent('3')
    })
  }
}`,...j.parameters?.docs?.source}}}})))()}export{S as a,N as i,k as n,C as o,A as r,w as t};