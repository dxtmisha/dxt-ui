import{n as F,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{O as n,Pr as r,Vn as i,Yn as a,b,dr as s,fr as c,i as ee,or as l,rr as te,tn as ne,v as re,vi as ie,wr as ae,yi as u,yn as d}from"./iframe-iCmjGDZ9.js";import{t as oe}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n as f,t as se}from"./AriaStaticInclude-BETaxNx0-CArOb73m.js";import{n as ce,t as le}from"./TextInclude-BohJ98qL-BY9XCQfV.js";import{n as ue,t as p}from"./SkeletonInclude-Dwxu1AHn-D-M0vedI.js";import{i as de,r as et}from"./button-hpbF030r.js";import{d as tt,f as nt,n as rt,o as it,s as at,t as ot}from"./wiki-DYkaeY2K.js";import{n as m,t as st}from"./Button-DAdgroZg.js";var h,g,_,v,y,o;function x(){return(x=F((()=>{i(),b(),se(),et(),ue(),le(),h=class{props;naming;skeleton;text;slots;constructor(e,t,n,r,i){this.props=e,this.naming=t,this.skeleton=n,this.text=r,this.slots=i}render(){let e={key:`content`,class:{[this.naming.getSubClass(`content`)]:!0,...this.skeleton()?.classes}};return this.props.code?[l(`pre`,{...e,...f.role(`group`),...f.label(this.text().codeSample),dir:`ltr`,tabindex:`0`,translate:`no`},[l(`code`,this.renderValue())])]:[l(`div`,{...e,dir:`auto`},this.renderValue())]}renderValue(){return this.slots?.default?[this.slots.default({code:!!this.props.code,value:this.props.value})]:d(this.props.value)?[String(this.props.value)]:[]}},g=class extends re{props;emits;copied=r();count=r(0);unmounted=!1;constructor(e,t){super(),this.props=e,this.emits=t}isCopied(){return this.copied.value!==void 0&&this.copied.value===this.getValue()}getCount(){return this.count.value}copy=async()=>{let e=this.getValue();this.unmounted||e===void 0||await ne(e)&&!this.unmounted&&this.toCopied(e)};onMounted=()=>{this.unmounted=!1};onUnmounted=()=>{this.unmounted=!0};getValue(){return d(this.props.value)?String(this.props.value):void 0}toCopied(e){this.copied.value=e,this.count.value++,this.emits?.(`copy`,e),this.startTimeout(()=>{this.copied.value=void 0},this.props.delayHide)}},_=class{naming;event;text;constructor(e,t,n){this.naming=e,this.event=t,this.text=n}render(){return[l(`span`,{key:`status`,class:this.naming.getSubClass(`status`),...f.role(`status`),...f.live(`polite`),...f.atomic(!0)},this.event().isCopied()?[l(`span`,{key:this.event().getCount()},this.text().copiedClipboard)]:[])]}},v=class extends ee{constructorItems={button:{item:de,canCreate:()=>this.isCopyable(),parameters:()=>[this.props,this.naming,this.components,()=>({type:`button`,icon:this.i(`event`).isCopied()?this.props.iconCopied:this.props.iconCopy,...this.props.isSkeleton?{isSkeleton:!0}:{},onClick:this.i(`event`).copy,...f.label(this.i(`text`).copy)})]},content:{item:h,parameters:()=>[this.props,this.naming,()=>this.callInstance(`skeleton`,e=>e),()=>this.i(`text`),this.slots]},event:{item:g,parameters:()=>[this.props,this.emits]},skeleton:p.getConstrItem(this.props,this.naming,[`classTextVariant`]),skeletonBackground:p.getConstrItem(this.props,this.naming,[`classBackground`]),status:{item:_,parameters:()=>[this.naming,()=>this.i(`event`),()=>this.i(`text`)]},text:ce.getConstrItem(this.props)};isCopyable(){return d(this.props.value)}},y={delayHide:2048,iconCopied:`check`,iconCopy:`content_copy`},o=class extends n{item;constructor(e,t,n,r=v){super(e,t,n),this.item=this.createLogic(r)}initExpose(){return{copy:()=>this.item.i(`event`).copy()}}initClasses(){return{main:{},content:this.naming.getSubClass(`content`),button:this.naming.getSubClass(`button`),status:this.naming.getSubClass(`status`)}}initRender(){return l(`div`,c(this.getAttrs(),{ref:this.element,class:[this.classes?.value.main,this.item.callInstance(`skeletonBackground`,e=>e.classes,{})],style:this.styles?.value}),[...this.item.i(`content`).render(),...this.item.callInstance(`button`,e=>e.render(void 0,void 0,()=>this.item.isCopyable()),[]),...this.item.i(`status`).render()])}}})))()}var S;function C(){return(C=F((()=>{x(),S={...y}})))()}var w;function T(){return(T=F((()=>{i(),x(),m(),C(),w=te({name:`D1Snippet`,inheritAttrs:!1,__name:`D1Snippet`,props:s({buttonAttrs:{},isSkeleton:{type:Boolean},textCodeSample:{type:[String,Function]},textCopiedClipboard:{type:[String,Function]},textCopy:{type:[String,Function]},value:{},iconCopied:{},iconCopy:{},delayHide:{},code:{type:Boolean}},S),emits:[`copy`],setup(e,{expose:t,emit:n}){let r=e,i=a(()=>({main:{"d1-snippet":!0,"d1-snippet--code":r.code}})),b=a(()=>({})),s=new o(`d1.snippet`,r,{emits:n,classes:i,styles:b,components:{button:st},compMod:{button:{text:!0,roundedFull:!0,size:`xs`,palette:`neutral`}}}),c=s.render();return t(s.expose()),c}})})))()}var E;function D(){return(D=F((()=>{T(),E=w})))()}var O,k,A,j;function M(){return(M=F((()=>{ot(),C(),O=[{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`code`,type:`boolean`},{name:`delayHide`,type:`number`},{name:`iconCopied`,type:`IconValue<IconProps>`},{name:`iconCopy`,type:`IconValue<IconProps>`},{name:`isSkeleton`,type:`boolean`},{name:`textCodeSample`,type:`TextValue`},{name:`textCopiedClipboard`,type:`TextValue`},{name:`textCopy`,type:`TextValue`},{name:`value`,type:`NumberOrString`}],k=[{name:`default`,description:`Custom presentation of the value, for example highlighted code / Своё представление значения, например подсвеченный код`,properties:[{name:`props`,type:`(SnippetSlotData) | undefined`}]}],A=[{name:`copy`,description:`Event triggered after the value is copied to the clipboard / Событие после копирования значения в буфер обмена`,properties:[{name:`value`,type:`string`}]}],j={component:`Snippet`,props:O,slots:k,events:A,defaults:S,wikiDesign:rt}})))()}var N;function P(){return(P=F((()=>{nt(),it(),M(),N=new tt(j.component,j.props,j.defaults,j.wikiDesign,at,oe)})))()}var t=e({Snippet:()=>H,SnippetCode:()=>U,SnippetEventCopy:()=>q,SnippetExpose:()=>J,SnippetFeedback:()=>G,SnippetMultiline:()=>W,SnippetSlot:()=>K,SnippetTestData:()=>Y,SnippetTestSkeleton:()=>X,SnippetTestState:()=>Z,__namedExportsOrder:()=>Q,default:()=>V}),I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=F((()=>{ie(),D(),P(),i(),u(),{expect:I,within:L,userEvent:R,waitFor:z,spyOn:B}=__STORYBOOK_MODULE_TEST__,V={title:`Ui/Snippet`,component:E,parameters:{design:`d1`,docs:{description:{component:N.getDescription()}}},argTypes:N.getWiki(),args:N.getValues()},H={render:e=>({components:{D1Snippet:E},setup:()=>({args:e}),template:`
      <D1Snippet v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-snippet`);await I(t).toBeInTheDocument(),await I(t?.querySelector(`.d1-snippet__content`)).toBeInTheDocument()}},U={name:`Вид кода`,render:()=>({components:{D1Snippet:E},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet value="npm install @dxtmisha/constructor"/>
          <D1Snippet code value="npm install @dxtmisha/constructor"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-snippet`);await I(t.length).toBe(2),await I(t[0]).not.toHaveClass(`d1-snippet--code`),await I(t[0]?.querySelector(`.d1-snippet__content`)?.tagName).toBe(`DIV`),await I(t[0]?.querySelector(`.d1-snippet__content`)).toHaveAttribute(`dir`,`auto`),await I(t[1]).toHaveClass(`d1-snippet--code`);let n=t[1]?.querySelector(`.d1-snippet__content`);await I(n?.tagName).toBe(`PRE`),await I(n).toHaveAttribute(`dir`,`ltr`),await I(n).toHaveAttribute(`tabindex`,`0`),await I(n).toHaveAttribute(`translate`,`no`),await I(n).toHaveAttribute(`role`,`group`),await I(n).toHaveAttribute(`aria-label`,`Code sample`)}},W={name:`Многострочные и длинные значения`,render:()=>({components:{D1Snippet:E},setup(){return{value:`const message = "Hello"
console.log(message) // https://example.com/a-very-long-address-without-any-spaces/0123456789-abcdefghijklmnopqrstuvwxyz`}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet :value="value"/>
          <D1Snippet code :value="value"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-snippet__content`);await I(t.length).toBe(2),await I(t[0]?.textContent?.split(`
`).length).toBe(2),await I(t[0]?.tagName).toBe(`DIV`),await I(t[1]?.querySelector(`code`)?.textContent).toBe(t[0]?.textContent)}},G={name:`Обратная связь при копировании`,render:()=>({components:{D1Snippet:E},template:`
        
        <D1Snippet
          value="TOKEN-42"
          icon-copy="assignment"
          icon-copied="done_all"
          text-copy="Copy token"
          text-copied-clipboard="Token copied"
          :delay-hide="1000"
        />
      
    `}),play:async({canvasElement:e})=>{let t=!!navigator.clipboard;t||Object.defineProperty(navigator,"clipboard",{value:{writeText:async()=>{}},configurable:!0});let n=B(navigator.clipboard,`writeText`).mockResolvedValue(void 0);try{let t=e.querySelector(`.d1-snippet__button`),n=e.querySelector(`[role="status"]`);await I(t).toHaveAttribute(`aria-label`,`Copy token`),await I(n).toHaveTextContent(``),await R.click(t),await z(()=>I(n).toHaveTextContent(`Token copied`)),await z(()=>I(n.textContent).toBe(``),{timeout:3e3})}finally{n.mockRestore(),t||Reflect.deleteProperty(navigator,`clipboard`)}}},K={name:`Слот по умолчанию`,render:()=>({components:{D1Snippet:E},setup(){let e=r(``);return{copied:e,onCopy:t=>{e.value=t}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet code value="npm run dev" @copy="onCopy">
            <template #default="{ value }"><span aria-hidden="true">$ </span>{{ value }}</template>
          </D1Snippet>
          <div class="wiki-storybook-card">Copied: <span data-testid="copied">{{ copied }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=!!navigator.clipboard;t||Object.defineProperty(navigator,"clipboard",{value:{writeText:async()=>{}},configurable:!0});let n=B(navigator.clipboard,`writeText`).mockResolvedValue(void 0);try{await I(e.querySelector(`.d1-snippet__content`)).toHaveTextContent(`$ npm run dev`),await R.click(e.querySelector(`.d1-snippet__button`)),await z(()=>I(e.querySelector(`[data-testid="copied"]`)?.textContent).toBe(`npm run dev`))}finally{n.mockRestore(),t||Reflect.deleteProperty(navigator,`clipboard`)}}},q={name:`Событие: copy`,render:()=>({components:{D1Snippet:E},setup(){let e=r(``);return{copied:e,onCopy:t=>{e.value=t}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet value="https://example.com/invite" @copy="onCopy"/>
          <div class="wiki-storybook-card">Copied: <span data-testid="copied">{{ copied }}</span></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=!!navigator.clipboard;t||Object.defineProperty(navigator,"clipboard",{value:{writeText:async()=>{}},configurable:!0});let n=B(navigator.clipboard,`writeText`).mockResolvedValue(void 0);try{await R.click(e.querySelector(`.d1-snippet__button`)),await z(()=>I(e.querySelector(`[data-testid="copied"]`)).toHaveTextContent(`https://example.com/invite`))}finally{n.mockRestore(),t||Reflect.deleteProperty(navigator,`clipboard`)}}},J={name:`Метод: copy()`,render:()=>({components:{D1Snippet:E},setup(){let e=ae(`snippet`);return{copy:()=>{e.value?.copy()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="copy">copy()</button>
          <D1Snippet ref="snippet" value="ID-1024"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=!!navigator.clipboard;t||Object.defineProperty(navigator,"clipboard",{value:{writeText:async()=>{}},configurable:!0});let n=B(navigator.clipboard,`writeText`).mockResolvedValue(void 0);try{await R.click(L(e).getByText(`copy()`)),await z(()=>I(e.querySelector(`[role="status"]`)).toHaveTextContent(`Copied to the clipboard`))}finally{n.mockRestore(),t||Reflect.deleteProperty(navigator,`clipboard`)}}},Y={name:`Тест: Число, ноль, пустое значение и разметка`,render:()=>({components:{D1Snippet:E},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet :value="1234.5"/>
          <D1Snippet code :value="0"/>
          <D1Snippet value=""/>
          <D1Snippet code value="<img src=x onerror=alert(1)>"/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-snippet`);await I(t.length).toBe(4),await I(t[0]?.querySelector(`.d1-snippet__content`)).toHaveTextContent(`1234.5`),await I(t[1]?.querySelector(`.d1-snippet__content`)).toHaveTextContent(`0`),await I(t[1]?.querySelector(`.d1-snippet__button`)).toBeInTheDocument(),await I(t[2]?.querySelector(`.d1-snippet__button`)).not.toBeInTheDocument(),await I(t[3]?.querySelector(`img`)).not.toBeInTheDocument(),await I(t[3]?.querySelector(`.d1-snippet__content`)).toHaveTextContent(`<img src=x onerror=alert(1)>`)}},X={name:`Тест: Состояние скелетона`,render:()=>({components:{D1Snippet:E},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet value="npm run dev" is-skeleton/>
          <D1Snippet code value="npm run dev" is-skeleton/>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-snippet`);await I(t.length).toBe(2);for(let e of Array.from(t))await I(e.className).toContain(`skeleton__background`),await I(e.querySelector(`.d1-snippet__content`)?.className).toContain(`skeleton__textVariant`)}},Z={name:`Тест: Смена значения после копирования, атрибуты кнопки и имя блока кода`,render:()=>({components:{D1Snippet:E},setup(){let e=r(`first`);return{value:e,change:()=>{e.value=`second`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="change">change</button>
          <D1Snippet
            code
            :value="value"
            text-code-sample="Terminal command"
            :button-attrs="{ 'data-testid': 'copy' }"
            :delay-hide="10000"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=!!navigator.clipboard;t||Object.defineProperty(navigator,"clipboard",{value:{writeText:async()=>{}},configurable:!0});let n=B(navigator.clipboard,`writeText`).mockResolvedValue(void 0);try{let t=L(e),r=e.querySelector(`[role="status"]`);await I(e.querySelector(`.d1-snippet__content`)).toHaveAttribute(`aria-label`,`Terminal command`),await R.click(t.getByTestId(`copy`)),await z(()=>I(r).toHaveTextContent(`Copied to the clipboard`)),await I(n).toHaveBeenLastCalledWith(`first`),await R.click(t.getByText(`change`)),await z(()=>I(r.textContent).toBe(``)),await I(e.querySelector(`.d1-snippet__content`)).toHaveTextContent(`second`)}finally{n.mockRestore(),t||Reflect.deleteProperty(navigator,`clipboard`)}}},Q=[`Snippet`,`SnippetCode`,`SnippetMultiline`,`SnippetFeedback`,`SnippetSlot`,`SnippetEventCopy`,`SnippetExpose`,`SnippetTestData`,`SnippetTestSkeleton`,`SnippetTestState`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Snippet },
    setup: () => ({ args }),
    template: \`
      <D1Snippet v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-snippet')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-snippet__content')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Вид кода',
  render: () => ({
    components: { D1Snippet },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet value="npm install @dxtmisha/constructor"/>
          <D1Snippet code value="npm install @dxtmisha/constructor"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-snippet')
    await expect(items.length).toBe(2)
    await expect(items[0]).not.toHaveClass('d1-snippet--code')
    await expect(items[0]?.querySelector('.d1-snippet__content')?.tagName).toBe('DIV')
    await expect(items[0]?.querySelector('.d1-snippet__content')).toHaveAttribute('dir', 'auto')
    await expect(items[1]).toHaveClass('d1-snippet--code')

    const content = items[1]?.querySelector('.d1-snippet__content')
    await expect(content?.tagName).toBe('PRE')
    await expect(content).toHaveAttribute('dir', 'ltr')
    await expect(content).toHaveAttribute('tabindex', '0')
    await expect(content).toHaveAttribute('translate', 'no')
    await expect(content).toHaveAttribute('role', 'group')
    await expect(content).toHaveAttribute('aria-label', 'Code sample')
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Многострочные и длинные значения',
  render: () => ({
    components: { D1Snippet },
    setup() {
      const value = [
        'const message = "Hello"',
        'console.log(message) // https://example.com/a-very-long-address-without-any-spaces/0123456789-abcdefghijklmnopqrstuvwxyz'
      ].join(String.fromCharCode(10))

      return { value }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet :value="value"/>
          <D1Snippet code :value="value"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const contents = canvasElement.querySelectorAll('.d1-snippet__content')
    await expect(contents.length).toBe(2)
    await expect(contents[0]?.textContent?.split(String.fromCharCode(10)).length).toBe(2)
    await expect(contents[0]?.tagName).toBe('DIV')
    await expect(contents[1]?.querySelector('code')?.textContent).toBe(contents[0]?.textContent)
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Обратная связь при копировании',
  render: () => ({
    components: { D1Snippet },
    template: \`
        
        <D1Snippet
          value="TOKEN-42"
          icon-copy="assignment"
          icon-copied="done_all"
          text-copy="Copy token"
          text-copied-clipboard="Token copied"
          :delay-hide="1000"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hasClipboard = Boolean(navigator.clipboard)
    if (!hasClipboard) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
    const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)

    try {
      const button = canvasElement.querySelector('.d1-snippet__button') as HTMLElement
      const status = canvasElement.querySelector('[role="status"]') as HTMLElement

      await expect(button).toHaveAttribute('aria-label', 'Copy token')
      await expect(status).toHaveTextContent('')

      await userEvent.click(button)
      await waitFor(() => expect(status).toHaveTextContent('Token copied'))
      await waitFor(() => expect(status.textContent).toBe(''), { timeout: 3000 })
    } finally {
      writeText.mockRestore()
      if (!hasClipboard) Reflect.deleteProperty(navigator, 'clipboard')
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Слот по умолчанию',
  render: () => ({
    components: { D1Snippet },
    setup() {
      const copied = ref('')
      const onCopy = (value: string) => {
        copied.value = value
      }

      return { copied, onCopy }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet code value="npm run dev" @copy="onCopy">
            <template #default="{ value }"><span aria-hidden="true">$ </span>{{ value }}</template>
          </D1Snippet>
          <div class="wiki-storybook-card">Copied: <span data-testid="copied">{{ copied }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hasClipboard = Boolean(navigator.clipboard)
    if (!hasClipboard) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
    const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)

    try {
      await expect(canvasElement.querySelector('.d1-snippet__content')).toHaveTextContent('$ npm run dev')
      await userEvent.click(canvasElement.querySelector('.d1-snippet__button') as HTMLElement)
      await waitFor(() => expect(canvasElement.querySelector('[data-testid="copied"]')?.textContent).toBe('npm run dev'))
    } finally {
      writeText.mockRestore()
      if (!hasClipboard) Reflect.deleteProperty(navigator, 'clipboard')
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Событие: copy',
  render: () => ({
    components: { D1Snippet },
    setup() {
      const copied = ref('')
      const onCopy = (value: string) => {
        copied.value = value
      }

      return { copied, onCopy }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet value="https://example.com/invite" @copy="onCopy"/>
          <div class="wiki-storybook-card">Copied: <span data-testid="copied">{{ copied }}</span></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hasClipboard = Boolean(navigator.clipboard)
    if (!hasClipboard) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
    const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)

    try {
      await userEvent.click(canvasElement.querySelector('.d1-snippet__button') as HTMLElement)
      await waitFor(() => expect(canvasElement.querySelector('[data-testid="copied"]')).toHaveTextContent('https://example.com/invite'))
    } finally {
      writeText.mockRestore()
      if (!hasClipboard) Reflect.deleteProperty(navigator, 'clipboard')
    }
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Метод: copy()',
  render: () => ({
    components: { D1Snippet },
    setup() {
      const snippet = useTemplateRef<{ copy(): Promise<void> }>('snippet')
      const copy = () => {
        snippet.value?.copy()
      }

      return { copy }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="copy">copy()</button>
          <D1Snippet ref="snippet" value="ID-1024"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hasClipboard = Boolean(navigator.clipboard)
    if (!hasClipboard) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
    const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)

    try {
      await userEvent.click(within(canvasElement).getByText('copy()'))
      await waitFor(() => expect(canvasElement.querySelector('[role="status"]')).toHaveTextContent('Copied to the clipboard'))
    } finally {
      writeText.mockRestore()
      if (!hasClipboard) Reflect.deleteProperty(navigator, 'clipboard')
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Число, ноль, пустое значение и разметка',
  render: () => ({
    components: { D1Snippet },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet :value="1234.5"/>
          <D1Snippet code :value="0"/>
          <D1Snippet value=""/>
          <D1Snippet code value="<img src=x onerror=alert(1)>"/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-snippet')
    await expect(items.length).toBe(4)
    await expect(items[0]?.querySelector('.d1-snippet__content')).toHaveTextContent('1234.5')
    await expect(items[1]?.querySelector('.d1-snippet__content')).toHaveTextContent('0')
    await expect(items[1]?.querySelector('.d1-snippet__button')).toBeInTheDocument()
    await expect(items[2]?.querySelector('.d1-snippet__button')).not.toBeInTheDocument()
    await expect(items[3]?.querySelector('img')).not.toBeInTheDocument()
    await expect(items[3]?.querySelector('.d1-snippet__content')).toHaveTextContent('<img src=x onerror=alert(1)>')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояние скелетона',
  render: () => ({
    components: { D1Snippet },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Snippet value="npm run dev" is-skeleton/>
          <D1Snippet code value="npm run dev" is-skeleton/>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-snippet')
    await expect(items.length).toBe(2)

    for (const item of Array.from(items)) {
      await expect(item.className).toContain('skeleton__background')
      await expect(item.querySelector('.d1-snippet__content')?.className).toContain('skeleton__textVariant')
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Смена значения после копирования, атрибуты кнопки и имя блока кода',
  render: () => ({
    components: { D1Snippet },
    setup() {
      const value = ref('first')
      const change = () => {
        value.value = 'second'
      }

      return { value, change }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="change">change</button>
          <D1Snippet
            code
            :value="value"
            text-code-sample="Terminal command"
            :button-attrs="{ 'data-testid': 'copy' }"
            :delay-hide="10000"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hasClipboard = Boolean(navigator.clipboard)
    if (!hasClipboard) Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
    const writeText = spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined)

    try {
      const canvas = within(canvasElement)
      const status = canvasElement.querySelector('[role="status"]') as HTMLElement

      await expect(canvasElement.querySelector('.d1-snippet__content')).toHaveAttribute('aria-label', 'Terminal command')

      await userEvent.click(canvas.getByTestId('copy'))
      await waitFor(() => expect(status).toHaveTextContent('Copied to the clipboard'))
      await expect(writeText).toHaveBeenLastCalledWith('first')

      await userEvent.click(canvas.getByText('change'))
      await waitFor(() => expect(status.textContent).toBe(''))
      await expect(canvasElement.querySelector('.d1-snippet__content')).toHaveTextContent('second')
    } finally {
      writeText.mockRestore()
      if (!hasClipboard) Reflect.deleteProperty(navigator, 'clipboard')
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{J as a,K as c,P as d,q as i,$ as l,H as n,G as o,U as r,W as s,t,N as u};