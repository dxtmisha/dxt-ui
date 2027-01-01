import{n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O,P,Pr as f,Rr as a,Vn as S,Yn as C,at as c,b,dr as u,fr as d,i,or as p,rr as m,vi as h,yi as g}from"./iframe-iCmjGDZ9.js";import{t as _}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n,t as y}from"./EventClickInclude-CZDKsV-9-DaRn3ij0.js";import{n as l,t as ee}from"./ModelValueInclude-1tvOZe2t-Xx6245vv.js";import{d as te,f as ne,n as x,o,s,t as w}from"./wiki-DYkaeY2K.js";import{n as T,t as re}from"./D1Chip-dpMKzODZ.js";import{n as ie,t as E}from"./Chip-B8SXNq-x.js";var D,v,k;function A(){return(A=W((()=>{S(),b(),n(),ee(),D=class extends i{constructorItems={data:{item:P,parameters:()=>[a(this.props,`list`),void 0,void 0,void 0,void 0,C(()=>this.i(`model`).value.value),a(this.props,`keyValue`),a(this.props,`keyLabel`)]},event:{item:y,parameters:()=>[void 0,void 0,this.emits]},model:{item:l,parameters:()=>[`selected`,this.emits,void 0,C(()=>this.props.modelSelected??this.props.selected),()=>this.props.readonly,()=>this.props.multiple]}};onClick=(e,t)=>{this.i(`model`).onClick(e,t),this.i(`event`).onClick(e,t)}},v=class extends O{item;constructor(e,t,O,P=D){super(e,t,O),this.item=this.createLogic(P)}renderList=()=>{let e=[];for(let t of this.item.i(`data`).fullData.value){let O=this.renderItem(t);O&&e.push(O)}return e};renderItem=e=>this.components?.renderOne(`chip`,d(c({class:this.classes?.value.item,iconHide:this.props.iconWhenSelected?!e.selected:void 0,onClick:this.item.onClick,onClickTo:this.item.i(`event`).onClickTo}),c(this.props.chipAttrs??{}),c(e)),void 0,String(e.index));initClasses(){return{main:{},item:this.naming.getSubClass(`item`)}}initRender(){let e=this.renderList();return this.initSlot(`default`,e),p(`div`,d(this.getAttrs(),this.getRootBindings()),e)}},k={modelSelected:void 0,selected:void 0,readonly:!0}})))()}var j;function M(){return(M=W((()=>{A(),j={...k}})))()}var N;function r(){return(r=W((()=>{S(),A(),ie(),M(),N=m({name:`D1ChipGroup`,inheritAttrs:!1,__name:`D1ChipGroup`,props:u({modelSelected:{type:[Number,String,Boolean,Array]},"onUpdate:selected":{type:[Function,Array]},"onUpdate:modelSelected":{type:[Function,Array]},readonly:{type:Boolean},selected:{type:[Number,String,Boolean,Array]},list:{},iconWhenSelected:{type:Boolean},multiple:{type:Boolean},keyLabel:{},keyValue:{},chipAttrs:{}},j),emits:[`click`,`clickLite`,`clickTo`,`update:selected`,`update:modelSelected`],setup(e,{expose:t,emit:O}){let P=C(()=>({main:{"d1-chipGroup":!0}})),f=C(()=>({})),a=new v(`d1.chipGroup`,e,{emits:O,classes:P,styles:f,components:{chip:E}}),S=a.render();return t(a.expose()),S}})})))()}var F;function I(){return(I=W((()=>{r(),F=N})))()}var L,R,z,B;function V(){return(V=W((()=>{w(),M(),L=[{name:`chipAttrs`,type:`ConstrBind<ChipProps>`},{name:`iconWhenSelected`,type:`boolean`},{name:`keyLabel`,type:`string`},{name:`keyValue`,type:`string`},{name:`list`,type:`ChipGroupData`},{name:`modelSelected`,type:`ListSelectedList`},{name:`multiple`,type:`boolean`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<ListSelectedList>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<ListSelectedList>`},{name:`readonly`,type:`boolean`},{name:`selected`,type:`ListSelectedList`}],R=[{name:`default`,description:`Slot for displaying a custom list of chips / Слот для отображения пользовательского списка чипов`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],z=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`ListSelectedList`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`ListSelectedList`}]}],B={component:`ChipGroup`,props:L,slots:R,events:z,defaults:j,wikiDesign:x}})))()}var H;function U(){return(U=W((()=>{ne(),o(),V(),H=new te(B.component,B.props,B.defaults,B.wikiDesign,s,_)})))()}var t=e({ChipGroup:()=>J,ChipGroupSelection:()=>Y,ChipGroupTestPropsAndSlots:()=>Z,ChipGroupVModel:()=>X,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=W((()=>{h(),I(),U(),T(),S(),g(),{expect:G,userEvent:K}=__STORYBOOK_MODULE_TEST__,q={title:`Ui/ChipGroup`,component:F,parameters:{design:`d1`,docs:{description:{component:H.getDescription()}}},argTypes:H.getWiki(),args:H.getValues()},J={render:e=>({components:{D1ChipGroup:F},setup:()=>({args:e}),template:`
      <D1ChipGroup v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chipGroup`);await G(t).toBeInTheDocument()}},Y={name:`Состояния выбора`,render:()=>({components:{D1ChipGroup:F},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChipGroup data-testid="cg-single" :list="['Option 1', 'Option 2', 'Option 3']" selected="2"/>
          <D1ChipGroup data-testid="cg-multi" :list="['Option 1', 'Option 2', 'Option 3', 'Option 4']" :selected="['2', '3']"/>
          <D1ChipGroup
            data-testid="cg-icon-selected"
            :list="[
              { label: 'Option 1', icon: 'check', value: 'option1' },
              { label: 'Option 2', icon: 'check', value: 'option2' },
              { label: 'Option 3', icon: 'check', value: 'option3' }
            ]"
            :selected="['option2']"
            :icon-when-selected="true"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{await G(e.querySelectorAll(`[data-testid="cg-single"] .d1-chipGroup__item`).length).toBe(3),await G(e.querySelectorAll(`[data-testid="cg-multi"] .d1-chipGroup__item`).length).toBe(4),await G(e.querySelectorAll(`[data-testid="cg-icon-selected"] .d1-chipGroup__item`).length).toBe(3)}},X={name:`Двусторонняя привязка (v-model)`,render:()=>({components:{D1ChipGroup:F},setup(){return{multipleSelected:f([`option1`,`option3`])}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="cg-vmodel-value">Current value: {{ multipleSelected }}</span>
            <button data-testid="cg-btn-12" class="wiki-storybook-button" @click="multipleSelected = ['option1', 'option2']">Select 1,2</button>
            <button data-testid="cg-btn-123" class="wiki-storybook-button" @click="multipleSelected = ['option1', 'option2', 'option3']">Add 3</button>
            <button data-testid="cg-btn-clear" class="wiki-storybook-button wiki-storybook-button--warning" @click="multipleSelected = []">Clear all</button>
          </div>
          <D1ChipGroup
            data-testid="cg-vmodel"
            v-model:selected="multipleSelected"
            :list="[
              { label: 'Option 1', value: 'option1', icon: 'check' },
              { label: 'Option 2', value: 'option2', icon: 'check' },
              { label: 'Option 3', value: 'option3', icon: 'check' }
            ]"
            :readonly="false"
            multiple
            :icon-when-selected="true"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-testid="cg-vmodel"] .d1-chipGroup__item`)[1];t&&await K.click(t),await G(e.querySelector(`[data-testid="cg-vmodel-value"]`)).toHaveTextContent(`option2`);let O=e.querySelector(`[data-testid="cg-btn-clear"]`);O&&await K.click(O),await G(e.querySelector(`[data-testid="cg-vmodel-value"]`)).toHaveTextContent(`[]`)}},Z={name:`Тест: Кастомные ключи, числовой ноль, readonly, chipAttrs, события и слот default`,render:()=>({components:{D1ChipGroup:F,D1Chip:re},setup(){let e=f(0),t=f(`none`);return{selected:e,lastClicked:t,onClickLite:e=>{t.value=e?.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1ChipGroup
            data-testid="cg-custom"
            v-model:selected="selected"
            :list="[
              { title: 'Zero Choice', code: 0 },
              { title: 'Second Choice', code: 'two' }
            ]"
            key-label="title"
            key-value="code"
            :readonly="false"
            :chip-attrs="{ inverse: true }"
            @click-lite="onClickLite"
          >
            <template #default>
              <D1Chip data-testid="cg-slot-chip" label="Slot Chip" />
            </template>
          </D1ChipGroup>
          <D1ChipGroup
            data-testid="cg-readonly"
            :list="[
              { label: 'Locked 1', value: 'l1' },
              { label: 'Locked 2', value: 'l2' }
            ]"
            selected="l1"
            readonly
          />
          <output data-testid="cg-test-output">{{ String(selected) }}:{{ String(lastClicked) }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-testid="cg-custom"] .d1-chipGroup__item`);await G(t.length).toBe(2),await G(t[0]).toHaveTextContent(`Zero Choice`),await G(e.querySelector(`[data-testid="cg-slot-chip"]`)).toHaveTextContent(`Slot Chip`),t[1]&&await K.click(t[1]),await G(e.querySelector(`[data-testid="cg-test-output"]`)).toHaveTextContent(`two:two`),t[0]&&await K.click(t[0]),await G(e.querySelector(`[data-testid="cg-test-output"]`)).toHaveTextContent(`0:0`)}},Q=[`ChipGroup`,`ChipGroupSelection`,`ChipGroupVModel`,`ChipGroupTestPropsAndSlots`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChipGroup },
    setup: () => ({ args }),
    template: \`
      <D1ChipGroup v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const groupElement = canvasElement.querySelector('.d1-chipGroup')
    await expect(groupElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Состояния выбора',
  render: () => ({
    components: { D1ChipGroup },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChipGroup data-testid="cg-single" :list="['Option 1', 'Option 2', 'Option 3']" selected="2"/>
          <D1ChipGroup data-testid="cg-multi" :list="['Option 1', 'Option 2', 'Option 3', 'Option 4']" :selected="['2', '3']"/>
          <D1ChipGroup
            data-testid="cg-icon-selected"
            :list="[
              { label: 'Option 1', icon: 'check', value: 'option1' },
              { label: 'Option 2', icon: 'check', value: 'option2' },
              { label: 'Option 3', icon: 'check', value: 'option3' }
            ]"
            :selected="['option2']"
            :icon-when-selected="true"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-testid="cg-single"] .d1-chipGroup__item').length).toBe(3)
    await expect(canvasElement.querySelectorAll('[data-testid="cg-multi"] .d1-chipGroup__item').length).toBe(4)
    await expect(canvasElement.querySelectorAll('[data-testid="cg-icon-selected"] .d1-chipGroup__item').length).toBe(3)
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1ChipGroup },
    setup() {
      const multipleSelected = ref<string[]>(['option1', 'option3'])
      return {
        multipleSelected
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="cg-vmodel-value">Current value: {{ multipleSelected }}</span>
            <button data-testid="cg-btn-12" class="wiki-storybook-button" @click="multipleSelected = ['option1', 'option2']">Select 1,2</button>
            <button data-testid="cg-btn-123" class="wiki-storybook-button" @click="multipleSelected = ['option1', 'option2', 'option3']">Add 3</button>
            <button data-testid="cg-btn-clear" class="wiki-storybook-button wiki-storybook-button--warning" @click="multipleSelected = []">Clear all</button>
          </div>
          <D1ChipGroup
            data-testid="cg-vmodel"
            v-model:selected="multipleSelected"
            :list="[
              { label: 'Option 1', value: 'option1', icon: 'check' },
              { label: 'Option 2', value: 'option2', icon: 'check' },
              { label: 'Option 3', value: 'option3', icon: 'check' }
            ]"
            :readonly="false"
            multiple
            :icon-when-selected="true"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const secondChip = canvasElement.querySelectorAll('[data-testid="cg-vmodel"] .d1-chipGroup__item')[1]
    if (secondChip) {
      await userEvent.click(secondChip)
    }
    await expect(canvasElement.querySelector('[data-testid="cg-vmodel-value"]')).toHaveTextContent('option2')

    const clearButton = canvasElement.querySelector('[data-testid="cg-btn-clear"]')
    if (clearButton) {
      await userEvent.click(clearButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cg-vmodel-value"]')).toHaveTextContent('[]')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Кастомные ключи, числовой ноль, readonly, chipAttrs, события и слот default',
  render: () => ({
    components: { D1ChipGroup, D1Chip },
    setup() {
      const selected = ref<number | string>(0)
      const lastClicked = ref<unknown>('none')
      const onClickLite = (payload: { value?: unknown }) => {
        lastClicked.value = payload?.value
      }
      return { selected, lastClicked, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1ChipGroup
            data-testid="cg-custom"
            v-model:selected="selected"
            :list="[
              { title: 'Zero Choice', code: 0 },
              { title: 'Second Choice', code: 'two' }
            ]"
            key-label="title"
            key-value="code"
            :readonly="false"
            :chip-attrs="{ inverse: true }"
            @click-lite="onClickLite"
          >
            <template #default>
              <D1Chip data-testid="cg-slot-chip" label="Slot Chip" />
            </template>
          </D1ChipGroup>
          <D1ChipGroup
            data-testid="cg-readonly"
            :list="[
              { label: 'Locked 1', value: 'l1' },
              { label: 'Locked 2', value: 'l2' }
            ]"
            selected="l1"
            readonly
          />
          <output data-testid="cg-test-output">{{ String(selected) }}:{{ String(lastClicked) }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const customItems = canvasElement.querySelectorAll('[data-testid="cg-custom"] .d1-chipGroup__item')
    await expect(customItems.length).toBe(2)
    await expect(customItems[0]).toHaveTextContent('Zero Choice')
    await expect(canvasElement.querySelector('[data-testid="cg-slot-chip"]')).toHaveTextContent('Slot Chip')

    if (customItems[1]) {
      await userEvent.click(customItems[1])
    }
    await expect(canvasElement.querySelector('[data-testid="cg-test-output"]')).toHaveTextContent('two:two')

    if (customItems[0]) {
      await userEvent.click(customItems[0])
    }
    await expect(canvasElement.querySelector('[data-testid="cg-test-output"]')).toHaveTextContent('0:0')
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,t as i,Y as n,H as o,X as r,U as s,J as t};