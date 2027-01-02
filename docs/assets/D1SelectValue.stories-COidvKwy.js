import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1SelectValue-CLKeFgG8.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`chipAttrs`,type:`ConstrBind<ChipProps>`},{name:`disabled`,type:`boolean`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconCancel`,type:`IconValue<IconProps>`},{name:`iconShow`,type:`boolean`},{name:`multiple`,type:`boolean`},{name:`placeholder`,type:`string`},{name:`readonly`,type:`boolean`},{name:`textCancel`,type:`TextValue`},{name:`value`,type:`ListList | ChipGroupList<ChipProps>`}],v=[],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],b={component:`SelectValue`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=r({SelectValue:()=>k,SelectValueTestFalsyClickAndDisabled:()=>A,__namedExportsOrder:()=>j,default:()=>O}),T,E,D,O,k,A,j;function M(){return(M=n((()=>{a(),m(),C(),c(),p(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/SelectValue`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={},A={name:`Тест: Нулевое значение 0, событие click, iconShow и disabled`,render:()=>({components:{D1SelectValue:g},setup(){let n=e(``);return{lastClicked:n,items:e([{label:0,value:0,index:`0`,type:`item`},{label:`Beta`,value:`beta`,index:`beta`,type:`item`}]),onClick:(r,e)=>{n.value=String(e?.value??``)}}},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{let r=E(n);await T(r.getByTestId(`sv-test-zero-single`)).toHaveTextContent(`0`);let e=r.getByTestId(`sv-test-multiple`).querySelector(`span[aria-hidden="true"], button, [class*="trailing"]`);e&&await D.click(e)}},j=[`SelectValue`,`SelectValueTestFalsyClickAndDisabled`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}}})))()}export{C as a,S as i,k as n,M as r,w as t};