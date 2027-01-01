import{n as X,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$n as E,Er as r,I,Pr as a,Qn as o,S,Ur as ee,Vn as c,Vr as l,Wt as u,Xn as d,Yn as te,Zn as f,b,dn as ne,dr as re,gr as g,it as h,j as ie,k as ae,m,mr as oe,mt as se,nr as _,rr as v,vi as ce,yi as le,yr as ue,zt as y}from"./iframe-iCmjGDZ9.js";import{B,G,U,V,W,i as de,n as et,r as tt,t as nt,z}from"./cmsComponentList-BDZQR1gD.js";import{n,t as rt}from"./translate-en-BIDVasFo.js";import{n as it,t as at}from"./CmsAuthorization-CE2Rrg0J.js";var D,O;function k(){return(k=X((()=>{c(),b(),y(),U(),G(),D=ae(()=>{let e=h.get(W.authorizationBackground,V[W.authorizationBackground]),t=a(se(e)?``:e),E=a(`day`);return oe(async()=>{E.value=I.getTimeOfDay(),se(e)&&(t.value=await e())}),{authorizationBackgroundImage:t,authorizationBackgroundTimeOfDay:E}}),O=()=>D()})))()}var A;function j(){return(j=X((()=>{A={}})))()}var M;function N(){return(N=X((()=>{c(),b(),y(),k(),U(),it(),j(),G(),M=v({name:`CmsAuthorizationPage`,__name:`CmsAuthorizationPage`,props:re({mode:{}},A),emits:[`update:mode`,`password-reset-success`],setup(e,{emit:t}){let E=t,I=h.get(W.title,V[W.title]),a=h.get(W.footer,V[W.footer]),{authorizationBackgroundImage:S,authorizationBackgroundTimeOfDay:c}=O();return(t,u)=>(g(),f(l(m),{name:`page-main`,class:ee([`cms-authorization-page`,`cms-authorization-page--${l(c)}`])},{default:r(()=>[l(S)?(g(),f(l(m),{key:0,name:`image-cover`,class:`cms-authorization-page__background`,"aria-hidden":`true`,props:{value:l(S)}},null,8,[`props`])):o(``,!0),l(I)?(g(),f(l(m),{key:1,name:`header`,class:`cms-authorization-page__header`,props:{label:l(I)}},null,8,[`props`])):o(``,!0),_(l(m),{name:`section`,class:`cms-authorization-page__content`},{default:r(()=>[_(l(m),{name:`surface-card`,class:`cms-authorization-page__card`},{default:r(()=>[_(at,{mode:e.mode,"onUpdate:mode":u[0]||=e=>E(`update:mode`,e),onPasswordResetSuccess:u[1]||=e=>E(`password-reset-success`)},null,8,[`mode`])]),_:1})]),_:1}),l(a)?(g(),f(l(m),{key:2,name:`text-description-sm`,class:`cms-authorization-page__footer`,props:{tag:`footer`,description:l(a)}},null,8,[`props`])):o(``,!0)]),_:1},8,[`class`]))}})})))()}var P;function F(){return(F=X((()=>{N(),P=M})))()}var i,L,R;function T(){return(T=X((()=>{c(),b(),i={class:`cms-layout-default`},L={class:`cms-layout-default__main`},R=v({name:`CmsLayoutDefault`,__name:`CmsLayoutDefault`,setup(e){return(e,t)=>(g(),E(`div`,i,[_(l(m),{name:`navigation`,class:`cms-layout-default__navigation`}),d(`div`,L,[ue(e.$slots,`default`)])]))}})})))()}var p;function ot(){return(ot=X((()=>{T(),p=R})))()}var C,H,s,w;function x(){return(x=X((()=>{c(),b(),y(),z(),U(),de(),ot(),G(),C={class:`cms-page`},H={class:`cms-page__header`},s={class:`cms-page__content`},w=v({name:`CmsPage`,__name:`CmsPage`,setup(e){let{userItem:t}=B(),E=ie([`cms-auth-already_authenticated`]),I=h.get(W.title,V[W.title]),a=te(()=>t.value.getFullName()||t.value.getEmail()||``);return(e,t)=>(g(),f(p,null,{default:r(()=>[d(`main`,C,[d(`header`,H,[l(I)?(g(),f(l(m),{key:0,name:`header`,class:`cms-page__title`,props:{label:l(I)}},null,8,[`props`])):o(``,!0),_(tt,{class:`cms-page__theme`})]),d(`section`,s,[_(l(m),{name:`surface-card`,class:`cms-page__card`},{default:r(()=>[_(l(m),{name:`alert-success`,class:`cms-page__status`,props:{label:l(E)[`cms-auth-already_authenticated`],description:a.value}},null,8,[`props`])]),_:1})])])]),_:1}))}})})))()}var K;function q(){return(q=X((()=>{x(),K=w})))()}var J,st;function ct(){return(ct=X((()=>{c(),z(),F(),q(),J={class:`cms-app`},st=v({name:`CmsApp`,__name:`CmsApp`,setup(e){let{isUserAuthenticated:t,userLoading:r,initUser:I}=B();return I(),(e,I)=>(g(),E(`div`,J,[l(t)?ue(e.$slots,`default`,{},()=>[_(K)],void 0,0):l(r)?o(``,!0):(g(),f(P,{key:1}))]))}})})))()}var Y;function lt(){return(lt=X((()=>{ct(),Y=st})))()}var t=e({Component:()=>Q,TestUnauthenticatedView:()=>$,__namedExportsOrder:()=>tn,default:()=>en}),Z,ut,dt,en,Q,$,tn;function nn(){return(nn=X((()=>{ce(),b(),y(),U(),et(),rt(),lt(),le(),{expect:Z,waitFor:ut,within:dt}=__STORYBOOK_MODULE_TEST__,S.addList(nt),ne.addSyncByLocation({[u]:n}),en={title:`@dxtmisha (components)/cms/CmsApp - Master CMS entry point`,component:Y,argTypes:{}},Q={render:e=>({components:{CmsApp:Y},setup(){return{args:e}},template:`<div class="wiki-storybook-item wiki-storybook-item--auto">
      <CmsApp v-bind="args" />
    </div>`}),play:async({canvasElement:e})=>{let t=e.querySelector(`.cms-app`);await Z(t).not.toBeNull()}},$={name:`Test: Renders authorization page when unauthenticated`,render:()=>({components:{CmsApp:Y},template:`<div class="wiki-storybook-item wiki-storybook-item--auto">
      <CmsApp />
    </div>`}),play:async({canvasElement:e})=>{let t=dt(e);await ut(async()=>{await Z(e.querySelector(`.cms-app`)).not.toBeNull(),await Z(e.querySelector(`.cms-authorization-page`)).not.toBeNull(),await Z(t.getByText(`CMS`)).toBeInTheDocument(),await Z(t.getByText(n[`cms-auth-title`])).toBeInTheDocument()})}},tn=[`Component`,`TestUnauthenticatedView`],Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: { CmsApp },
    setup() {
      return { args }
    },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--auto">
      <CmsApp v-bind="args" />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.cms-app')
    await expect(root).not.toBeNull()
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Test: Renders authorization page when unauthenticated',
  render: () => ({
    components: { CmsApp },
    template: \`<div class="wiki-storybook-item wiki-storybook-item--auto">
      <CmsApp />
    </div>\`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await waitFor(async () => {
      await expect(canvasElement.querySelector('.cms-app')).not.toBeNull()
      await expect(canvasElement.querySelector('.cms-authorization-page')).not.toBeNull()
      await expect(canvas.getByText(CMS_DEFAULT_TITLE)).toBeInTheDocument()
      await expect(canvas.getByText(translateEn['cms-auth-title'])).toBeInTheDocument()
    })
  }
}`,...$.parameters?.docs?.source}}}})))()}export{Q as n,nn as r,t};