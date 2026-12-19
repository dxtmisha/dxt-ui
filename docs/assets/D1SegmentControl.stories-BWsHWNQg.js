import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,Tn as r,gn as i,mn as a,vn as o,vr as s,yr as c}from"./iframe-DVSrIVEG.js";import{t as l}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as u,f as d,n as f,o as p,s as m,t as h}from"./wiki-DjMatuzr.js";import{a as g,i as _,n as v,o as y,r as b,t as x}from"./HorizontalScroll-ATwDNX5K.js";import{n as S,t as C}from"./D1SegmentControlItem-BNIuLj5G.js";var w,T,E;function D(){return(D=e((()=>{g(),w=class extends b{},T={...y,horizontalScrollAlign:`block`,horizontalScrollBleed:!1},E=class extends _{itemComponent=`segmentControlItem`;constructor(e,t,n,r=w){super(e,t,n,r)}}})))()}var O;function k(){return(k=e((()=>{S(),O=C})))()}var A;function j(){return(j=e((()=>{D(),A={...T}})))()}var M;function N(){return(N=e((()=>{a(),D(),v(),k(),j(),M=o({name:`D1SegmentControl`,inheritAttrs:!1,__name:`D1SegmentControl`,props:r({horizontalScrollBleed:{type:Boolean},horizontalScrollAlign:{},horizontalScrollAttrs:{},modelSelected:{type:[Number,String,Boolean,Array]},"onUpdate:selected":{type:Function},"onUpdate:modelSelected":{type:Function},selected:{type:[Number,String,Boolean,Array]},list:{},tag:{},keyLabel:{},keyValue:{},itemAttrs:{},divider:{type:Boolean}},A),emits:[`click`,`clickLite`,`update:selected`,`update:modelSelected`],setup(e,{expose:t,emit:n}){let r=n,a=e,o=i(()=>({main:{"d1-segmentControl":!0,"d1-segmentControl--divider":a.divider}})),s=i(()=>({})),c=new E(`d1.segmentControl`,a,{emits:r,classes:o,styles:s,components:{horizontalScroll:x,segmentControlItem:O}}),l=c.render();return t(c.expose()),l}})})))()}var P;function F(){return(F=e((()=>{N(),P=M})))()}var I,L,R,z;function B(){return(B=e((()=>{h(),j(),I=[{name:`divider`,type:`boolean`},{name:`horizontalScrollAlign`,type:`string`,option:[`block`,`left`]},{name:`horizontalScrollAttrs`,type:`ConstrBind<HorizontalScrollProps>`},{name:`horizontalScrollBleed`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<SegmentControlItemProps>`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`list`,type:`ListRecord<SegmentControlItemProps>`},{name:`modelSelected`,type:`ListSelectedList`},{name:`onUpdate:modelSelected`,type:`((value: ListSelectedList) => void)`},{name:`onUpdate:selected`,type:`((value: ListSelectedList) => void)`},{name:`selected`,type:`ListSelectedList`},{name:`tag`,type:`string`}],L=[{name:`leading`,description:`Slot for content before the tabs / Слот для содержимого перед вкладками`,properties:[{name:`props`,type:`((props: ConstrItem) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]},{name:`trailing`,description:`Slot for content after the tabs / Слот для содержимого после вкладок`,properties:[{name:`props`,type:`((props: ConstrItem) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],R=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ListSelectedList`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ListSelectedList`}]}],z={component:`SegmentControl`,props:I,slots:L,events:R,defaults:A,wikiDesign:f}})))()}var V;function H(){return(H=e((()=>{d(),p(),B(),V=new u(z.component,z.props,z.defaults,z.wikiDesign,m,l)})))()}var U=t({SegmentControl:()=>J,SegmentControlTestSlotsKeysAndExpose:()=>X,SegmentControlVModel:()=>Y,__namedExportsOrder:()=>Z,default:()=>q}),W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{s(),F(),H(),a(),c(),{expect:W,within:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/SegmentControl`,component:P,parameters:{design:`d1`,docs:{description:{component:V.getDescription()}}},argTypes:V.getWiki(),args:V.getValues()},J={render:e=>({components:{D1SegmentControl:P},setup:()=>({args:e}),template:`
      <D1SegmentControl v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[role="tablist"]`);await W(t).toBeInTheDocument(),await W(t).toHaveAttribute(`aria-orientation`,`horizontal`)}},Y={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1SegmentControl:P},setup(){return{list:[{label:`Segment 1`,value:`1`},{label:`Segment 2`,value:`2`},{label:`Segment 3`,value:`3`}],selected:n(`1`)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="segment-control-value">Current value: {{ selected }}</span>
            <button class="wiki-storybook-button" @click="selected = '1'">Select Segment 1</button>
            <button class="wiki-storybook-button" @click="selected = '2'">Select Segment 2</button>
            <button class="wiki-storybook-button" @click="selected = '3'">Select Segment 3</button>
          </div>

          <D1SegmentControl :list="list" v-model:selected="selected"/>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=G(e);await W(n.getByTestId(`segment-control-value`)).toHaveTextContent(`1`),await t(`Select Segment 3 programmatically`,async()=>{await K.click(n.getByRole(`button`,{name:`Select Segment 3`})),await W(n.getByTestId(`segment-control-value`)).toHaveTextContent(`3`)})}},X={name:`Тест: Слоты, кастомные ключи, разделитель, itemAttrs и expose ids()`,render:()=>({components:{D1SegmentControl:P},setup(){let e=n(null),t=n(0),r=n(0);return{segmentControlReference:e,selectedKey:t,idsCount:r,customList:[{id:0,title:`Zero`},{id:1,title:`One`},{id:2,title:`Two`}],readIds:()=>{r.value=Object.keys(e.value?.ids()??{}).length}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=G(e);await W(n.getByTestId(`segment-leading`)).toHaveTextContent(`Lead`),await W(n.getByTestId(`segment-trailing`)).toHaveTextContent(`Trail`);let r=e.querySelectorAll(`[data-segment-custom="true"]`);await W(r.length).toBe(3),await W(r[0].tagName).toBe(`SPAN`),await W(r[0]).toHaveAttribute(`aria-selected`,`true`),await t(`Read expose ids() count`,async()=>{await K.click(n.getByRole(`button`,{name:`Read IDs`})),await W(n.getByTestId(`segment-control-ids-count`)).toHaveTextContent(`3`)})}},Z=[`SegmentControl`,`SegmentControlVModel`,`SegmentControlTestSlotsKeysAndExpose`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}}})))()}export{V as a,Q as i,J as n,H as o,Y as r,U as t};