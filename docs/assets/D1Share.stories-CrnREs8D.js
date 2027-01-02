import{n as B,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Fn as p,In as v,O,Pr as a,Tn as h,Vn as s,Yn as c,b,bi as ee,dr as te,fr as ne,i,or as d,rr as re,yi as f}from"./iframe-DcaNqZNv.js";import{n as ie}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n,t as ae}from"./AriaStaticInclude-BETaxNx0-CbaHi6A6.js";import{n as m,t as oe}from"./TextInclude-CM-xnE9r-DAdbgQJp.js";import{n as se,t as ce}from"./SkeletonInclude-Dwxu1AHn-BI-dh04L.js";import{i as le,r as ue}from"./button-B8or4IEw.js";import{d as de,f as et,l as tt,n as nt,o,t as rt}from"./wiki-_4Is9OVk.js";import{n as g,t as _}from"./Button-vVoLmbHD.js";import{n as it,t as at}from"./D1Skeleton-D8JGZ40E.js";import{n as ot,r,t as y}from"./SnippetEvent-jq8E8t5g-BlwA2mHL.js";var l,x,S,C,w,T;function E(){return(E=B((()=>{y(),p(),b(),ae(),oe(),ue(),se(),s(),l=class extends r{getUrl;constructor(e,t,p){super(e,p),this.getUrl=t}getValue(){return this.getUrl()}},x={email:(e,t)=>`mailto:?subject=${t}&body=${e}`,facebook:e=>`https://www.facebook.com/sharer/sharer.php?u=${e}`,linkedin:e=>`https://www.linkedin.com/sharing/share-offsite/?url=${e}`,telegram:(e,t)=>`https://t.me/share/url?url=${e}&text=${t}`,vk:(e,t)=>`https://vk.com/share.php?url=${e}&title=${t}`,whatsapp:(e,t)=>`https://wa.me/?text=${t}%20${e}`,x:(e,t)=>`https://x.com/intent/post?url=${e}&text=${t}`},S=/^[a-z][a-z0-9+.-]*:/i,C=class extends i{constructorItems={button:{item:le,parameters:()=>[this.props,this.naming,this.components,()=>({type:`button`,...this.props.isSkeleton?{isSkeleton:!0}:{}})]},copy:{item:l,parameters:()=>[this.props,()=>this.getUrl(),this.emits]},skeleton:ce.getConstrItem(this.props,this.naming,[`classBackground`]),status:{item:ot,parameters:()=>[this.naming,()=>this.i(`copy`),()=>this.i(`text`)]},text:m.getConstrItem(this.props)};get binds(){return{...n.role(`group`),...n.label(this.i(`text`).share)}}getUrl(){let e=this.props.url,t=this.isMounted.value&&h();return e?t&&!S.test(e)?new URL(e,window.location.href).href:e:t?window.location.href:void 0}getNetworks(){return(this.props.networks??[]).filter(e=>Object.hasOwn(x,e))}isNative(){return!this.props.nativeHide&&this.isMounted.value&&h()&&typeof navigator.share==`function`}getNativeBinds(){return{icon:this.props.iconShare,onClick:this.onNative,...n.label(this.i(`text`).share)}}getCopyBinds(){return{icon:this.i(`copy`).isCopied()?this.props.iconCopied:this.props.iconCopy,onClick:this.i(`copy`).copy,...n.label(this.i(`text`).copyLink)}}getNetworkBinds(e){let t=e===`email`?void 0:v.get(e),p=e===`email`?this.i(`text`).email:t?.name??e,O=e===`email`?this.props.iconEmail:t?.icon,a=this.getUrl();return{...O?{icon:O}:{label:p},...n.label(p),...a?{tag:`a`,href:x[e](encodeURIComponent(a),encodeURIComponent(this.props.title??``)),...e===`email`?{}:{target:`_blank`,rel:`noopener noreferrer`}}:{}}}onNetworkClick(e,t){let p=this.getUrl();p&&e.target?.closest(`a[href]`)&&this.emits?.(`share`,t,p)}onNative=async()=>{let e=this.getUrl();if(e)try{await navigator.share({url:e,title:this.props.title}),this.emits?.(`share`,`native`,e)}catch{}}},w={networks:[`facebook`,`x`,`linkedin`,`telegram`,`whatsapp`,`email`],delayHide:2048,iconShare:`share`,iconCopy:`link`,iconCopied:`check`,iconEmail:`mail`},T=class extends O{item;constructor(e,t,p,v=C){super(e,t,p),this.item=this.createLogic(v)}renderButton=(e,t,p)=>d(`li`,{key:e,onClick:p},this.item.i(`button`).render(void 0,t,()=>!0));initClasses(){return{main:{},list:this.naming.getSubClass(`list`),button:this.naming.getSubClass(`button`),status:this.naming.getSubClass(`status`)}}initRender(){let e=[];this.item.isNative()&&e.push(this.renderButton(`native`,this.item.getNativeBinds())),this.item.getNetworks().forEach(t=>{e.push(this.renderButton(t,this.item.getNetworkBinds(t),e=>this.item.onNetworkClick(e,t)))}),this.props.copyHide||e.push(this.renderButton(`copy`,this.item.getCopyBinds()));let t=[d(`ul`,this.getKeyClass(`list`),e),...this.props.copyHide?[]:this.item.i(`status`).render()];return this.initSlot(`default`,t,{}),d(`div`,ne(this.getAttrs(),this.item.binds,this.getRootBindings()),t)}}})))()}var D;function u(){return(u=B((()=>{E(),D={...w}})))()}var k;function A(){return(A=B((()=>{s(),E(),g(),u(),k=re({name:`D1Share`,inheritAttrs:!1,__name:`D1Share`,props:te({buttonAttrs:{},isSkeleton:{type:Boolean},textCopiedClipboard:{type:[String,Function]},textCopyLink:{type:[String,Function]},textEmail:{type:[String,Function]},textShare:{type:[String,Function]},url:{},title:{},networks:{},nativeHide:{type:Boolean},copyHide:{type:Boolean},iconShare:{},iconCopy:{},iconCopied:{},iconEmail:{},delayHide:{},vertical:{type:Boolean}},D),emits:[`share`,`copy`],setup(e,{expose:t,emit:p}){let v=e,O=c(()=>({main:{"d1-share":!0,"d1-share--vertical":v.vertical}})),a=c(()=>({})),h=c(()=>({text:!0,roundedFull:!0,size:`sm`,palette:`neutral`})),s=new T(`d1.share`,v,{emits:p,classes:O,styles:a,components:{button:_},compMod:{button:h}}),b=s.render();return t(s.expose()),b}})})))()}var j;function M(){return(M=B((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=B((()=>{rt(),u(),N=[{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`copyHide`,type:`boolean`},{name:`delayHide`,type:`number`},{name:`iconCopied`,type:`IconValue`},{name:`iconCopy`,type:`IconValue`},{name:`iconEmail`,type:`IconValue`},{name:`iconShare`,type:`IconValue`},{name:`isSkeleton`,type:`boolean`},{name:`nativeHide`,type:`boolean`},{name:`networks`,type:`readonly ShareNetwork[]`},{name:`textCopiedClipboard`,type:`TextValue`},{name:`textCopyLink`,type:`TextValue`},{name:`textEmail`,type:`TextValue`},{name:`textShare`,type:`TextValue`},{name:`title`,type:`string`},{name:`url`,type:`string`},{name:`vertical`,type:`boolean`}],P=[{name:`default`,description:`Additional content after the buttons / Дополнительное содержимое после кнопок`,properties:[{name:`props`,type:`(Record<string, never>) | undefined`}]}],F=[{name:`copy`,description:`The link is copied to the clipboard / Ссылка скопирована в буфер обмена`,properties:[{name:`value`,type:`string`}]},{name:`share`,description:`The link is sent to a network or the system dialog / Ссылка отправлена в сеть или системное окно`,properties:[{name:`network`,type:`ShareNetwork | "native"`},{name:`url`,type:`string`}]}],I={component:`Share`,props:N,slots:P,events:F,defaults:D,wikiDesign:nt}})))()}var R;function z(){return(z=B((()=>{et(),o(),L(),R=new de(I.component,I.props,I.defaults,I.wikiDesign,tt,ie)})))()}var t=e({Share:()=>K,ShareEventCopy:()=>J,ShareEventShare:()=>Y,ShareSlots:()=>q,ShareTestSkeleton:()=>Z,ShareVertical:()=>X,__namedExportsOrder:()=>Q,default:()=>G}),V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=B((()=>{f(),M(),z(),it(),s(),ee(),{expect:V,within:H,userEvent:U,waitFor:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/Share`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},K={render:e=>({components:{D1Share:j},setup:()=>({args:e}),template:`
      <D1Share v-bind="args" url="https://example.com/news" title="News"/>
    `}),play:async({canvasElement:e})=>{await V(e.querySelector(`.d1-share`)).toHaveAttribute(`role`,`group`),await V(e.querySelectorAll(`.d1-share__list li`).length).toBeGreaterThanOrEqual(7)}},q={name:`Слот`,render:()=>({components:{D1Share:j},template:`
        
<div class="wiki-storybook-flex-column">
<D1Share url="https://example.com/">
  <span data-testid="counter">12</span>
</D1Share>
</div>
      
    `}),play:async({canvasElement:e})=>{await V(H(e).getByTestId(`counter`)).toHaveTextContent(`12`)}},J={name:`Событие copy`,render:()=>({components:{D1Share:j},setup(){let e=a(``);return Object.defineProperty(navigator,"clipboard",{configurable:!0,value:{writeText:async()=>void 0}}),{copied:e,onCopy:t=>{e.value=t}}},template:`
        
<div class="wiki-storybook-flex-column">
<D1Share url="https://example.com/news" :networks="[]" native-hide @copy="onCopy"/>
<div class="wiki-storybook-card" data-testid="result">{{ copied }}</div>
</div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await U.click(t.getByRole(`button`)),await W(()=>V(t.getByTestId(`result`)).toHaveTextContent(`https://example.com/news`))}},Y={name:`Событие share`,render:()=>({components:{D1Share:j},setup(){let e=a(``);return{shared:e,onShare:t=>{e.value=t},onLink:e=>e.preventDefault()}},template:`
        
<div class="wiki-storybook-flex-column">
<div @click="onLink"><D1Share url="https://example.com/news" :networks="['telegram']" native-hide copy-hide @share="onShare"/></div>
<div class="wiki-storybook-card" data-testid="result">{{ shared }}</div>
</div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await U.click(e.querySelector(`.d1-share a`)),await W(()=>V(t.getByTestId(`result`)).toHaveTextContent(`telegram`))}},X={name:`Вертикальная раскладка`,render:()=>({components:{D1Share:j},template:`
        
<div class="wiki-storybook-flex-column">
<D1Share vertical url="https://example.com/" :networks="['email']"/>
</div>
      
    `}),play:async({canvasElement:e})=>{await V(e.querySelector(`.d1-share`)).toHaveClass(`d1-share--vertical`),await V(e.querySelector(`.d1-share a`)?.getAttribute(`href`)).toContain(`mailto:`)}},Z={name:`Тест: состояние скелетона`,render:()=>({components:{D1Share:j,D1Skeleton:at},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Share url="https://example.com/" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Share url="https://example.com/"/></div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=H(e);await V(t.getByTestId(`skeleton`).querySelector(`[class*="skeleton"]`)).not.toBeNull(),await V(t.getByTestId(`ready`).querySelector(`[class*="skeleton"]`)).toBeNull()}},Q=[`Share`,`ShareSlots`,`ShareEventCopy`,`ShareEventShare`,`ShareVertical`,`ShareTestSkeleton`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Share },
    setup: () => ({ args }),
    template: \`
      <D1Share v-bind="args" url="https://example.com/news" title="News"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-share')).toHaveAttribute('role', 'group')
    await expect(canvasElement.querySelectorAll('.d1-share__list li').length).toBeGreaterThanOrEqual(7)
  }
  // :story-main [!] System label / Системная метка
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Слот',
  render: () => ({
    components: { D1Share },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1Share url="https://example.com/">
  <span data-testid="counter">12</span>
</D1Share>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId('counter')).toHaveTextContent('12')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Событие copy',
  render: () => ({
    components: { D1Share },
    setup() {
      const copied = ref('')
      const onCopy = (value: string) => {
        copied.value = value
      }
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => undefined } })
      return { copied, onCopy }
    },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1Share url="https://example.com/news" :networks="[]" native-hide @copy="onCopy"/>
<div class="wiki-storybook-card" data-testid="result">{{ copied }}</div>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button'))
    await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('https://example.com/news'))
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Событие share',
  render: () => ({
    components: { D1Share },
    setup() {
      const shared = ref('')
      const onShare = (network: string) => {
        shared.value = network
      }
      const onLink = (event: Event) => event.preventDefault()
      return { shared, onShare, onLink }
    },
    template: \`
        
<div class="wiki-storybook-flex-column">
<div @click="onLink"><D1Share url="https://example.com/news" :networks="['telegram']" native-hide copy-hide @share="onShare"/></div>
<div class="wiki-storybook-card" data-testid="result">{{ shared }}</div>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvasElement.querySelector('.d1-share a') as HTMLElement)
    await waitFor(() => expect(canvas.getByTestId('result')).toHaveTextContent('telegram'))
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Вертикальная раскладка',
  render: () => ({
    components: { D1Share },
    template: \`
        
<div class="wiki-storybook-flex-column">
<D1Share vertical url="https://example.com/" :networks="['email']"/>
</div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-share')).toHaveClass('d1-share--vertical')
    await expect(canvasElement.querySelector('.d1-share a')?.getAttribute('href')).toContain('mailto:')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: состояние скелетона',
  render: () => ({
    components: { D1Share, D1Skeleton },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Skeleton :active="true">
            <div data-testid="skeleton"><D1Share url="https://example.com/" is-skeleton/></div>
          </D1Skeleton>
          <div data-testid="ready"><D1Share url="https://example.com/"/></div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('skeleton').querySelector('[class*="skeleton"]')).not.toBeNull()
    await expect(canvas.getByTestId('ready').querySelector('[class*="skeleton"]')).toBeNull()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{q as a,R as c,Y as i,z as l,K as n,X as o,J as r,$ as s,t};