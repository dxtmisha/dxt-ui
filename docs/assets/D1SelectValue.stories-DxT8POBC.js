import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1SelectValue-C6N5IbC7.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`chipAttrs`,type:`ConstrBind<ChipProps>`},{name:`disabled`,type:`boolean`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconCancel`,type:`IconValue<IconProps>`},{name:`iconShow`,type:`boolean`},{name:`multiple`,type:`boolean`},{name:`placeholder`,type:`string`},{name:`readonly`,type:`boolean`},{name:`value`,type:`ListList`}],v=[],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]}],b={component:`SelectValue`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({SelectValue:()=>k,SelectValueBasic:()=>A,SelectValueTestFalsyClickAndDisabled:()=>j,__namedExportsOrder:()=>M,default:()=>O}),T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{i(),m(),C(),r(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/SelectValue`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={},A={name:`Базовые`,render:()=>({components:{D1SelectValue:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Placeholder</div>
            <D1SelectValue placeholder="Select option"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Single value</div>
            <D1SelectValue :value="[{ label: 'Option 1', value: '1' }]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Multiple values</div>
            <D1SelectValue
              :multiple="true"
              :value="[
                { label: 'Option 1', value: '1', index: '1' },
                { label: 'Option 2', value: '2', index: '2' },
                { label: 'Option 3', value: '3', index: '3' }
              ]"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e);await T(t.getByText(`Select option`)).toBeInTheDocument(),await T(t.getAllByText(`Option 1`).length).toBeGreaterThanOrEqual(2),await T(t.getByText(`Option 2`)).toBeInTheDocument(),await T(t.getByText(`Option 3`)).toBeInTheDocument()}},j={name:`Тест: Нулевое значение 0, событие click, iconShow и disabled`,render:()=>({components:{D1SelectValue:g},setup(){let e=n(``);return{lastClicked:e,items:n([{label:0,value:0,index:`0`,type:`item`},{label:`Beta`,value:`beta`,index:`beta`,type:`item`}]),onClick:(t,n)=>{e.value=String(n?.value??``)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="sv-test-clicked">{{ lastClicked || 'none' }}</span>
          <D1SelectValue data-testid="sv-test-zero-single" :value="[{ label: 0, value: 0 }]" />
          <D1SelectValue
            data-testid="sv-test-multiple"
            :multiple="true"
            :icon-show="true"
            icon-cancel="close"
            :value="items"
            @click="onClick"
          />
          <D1SelectValue
            data-testid="sv-test-disabled"
            :multiple="true"
            :disabled="true"
            icon-cancel="close"
            :value="[{ label: 'Locked', value: 'locked', index: 'locked', type: 'item' }]"
            @click="onClick"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=E(e);await T(t.getByTestId(`sv-test-zero-single`)).toHaveTextContent(`0`);let n=t.getByTestId(`sv-test-multiple`).querySelector(`span[aria-hidden="true"], button, [class*="trailing"]`);n&&await D.click(n)}},M=[`SelectValue`,`SelectValueBasic`,`SelectValueTestFalsyClickAndDisabled`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Базовые',
  render: () => ({
    components: { D1SelectValue },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Placeholder</div>
            <D1SelectValue placeholder="Select option"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Single value</div>
            <D1SelectValue :value="[{ label: 'Option 1', value: '1' }]"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Multiple values</div>
            <D1SelectValue
              :multiple="true"
              :value="[
                { label: 'Option 1', value: '1', index: '1' },
                { label: 'Option 2', value: '2', index: '2' },
                { label: 'Option 3', value: '3', index: '3' }
              ]"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('Select option')).toBeInTheDocument()
    await expect(canvas.getAllByText('Option 1').length).toBeGreaterThanOrEqual(2)
    await expect(canvas.getByText('Option 2')).toBeInTheDocument()
    await expect(canvas.getByText('Option 3')).toBeInTheDocument()
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Нулевое значение 0, событие click, iconShow и disabled',
  render: () => ({
    components: { D1SelectValue },
    setup() {
      const lastClicked = ref('')
      const items = ref([
        { label: 0, value: 0, index: '0', type: 'item' as const },
        { label: 'Beta', value: 'beta', index: 'beta', type: 'item' as const }
      ])
      const onClick = (_event: MouseEvent, value?: { value?: string | number }) => {
        lastClicked.value = String(value?.value ?? '')
      }
      return {
        lastClicked,
        items,
        onClick
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="sv-test-clicked">{{ lastClicked || 'none' }}</span>
          <D1SelectValue data-testid="sv-test-zero-single" :value="[{ label: 0, value: 0 }]" />
          <D1SelectValue
            data-testid="sv-test-multiple"
            :multiple="true"
            :icon-show="true"
            icon-cancel="close"
            :value="items"
            @click="onClick"
          />
          <D1SelectValue
            data-testid="sv-test-disabled"
            :multiple="true"
            :disabled="true"
            icon-cancel="close"
            :value="[{ label: 'Locked', value: 'locked', index: 'locked', type: 'item' }]"
            @click="onClick"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('sv-test-zero-single')).toHaveTextContent('0')

    const multipleRoot = canvas.getByTestId('sv-test-multiple')
    const cancelIcon = multipleRoot.querySelector('span[aria-hidden="true"], button, [class*="trailing"]')
    if (cancelIcon) {
      await userEvent.click(cancelIcon as HTMLElement)
    }
  }
}`,...j.parameters?.docs?.source}}}})))()}export{S as a,N as i,k as n,C as o,A as r,w as t};