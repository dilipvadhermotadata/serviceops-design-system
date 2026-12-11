import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{Ao as t,Ba as n,Bo as r,Fa as i,Ha as ee,Jo as te,Ka as ne,Ki as re,Ko as ie,Mo as ae,No as a,Pa as oe,Ua as o,Va as s,Vo as c,Yo as l,_o as u,bo as se,da as d,go as ce,gr as f,ho as p,hr as le,jo as ue,mo as de,n as m,qa as fe,qi as pe,qo as me,t as h,ua as he,va as ge,xo as _e,ya as ve}from"./iframe-Be0r8N0f.js";import{n as ye,r as be,t as xe}from"./VariantSheet-D-YiejSQ.js";import{a as Se,n as Ce,r as we}from"./AutoVariants-CdN6_Ohk.js";var g,Te=e((()=>{l(),h(),l(),g=m(te)})),_,Ee=e((()=>{me(),h(),me(),_=m(ie)})),v,De=e((()=>{c(),h(),c(),v=m(r)})),y,Oe=e((()=>{a(),h(),a(),y=m(ae)})),b,ke=e((()=>{ue(),h(),ue(),b=m(t)})),x,Ae=e((()=>{_e(),h(),_e(),x=m(se)})),S,je=e((()=>{u(),h(),u(),S=m(ce)})),C,Me=e((()=>{p(),h(),p(),C=m(de)})),w,Ne=e((()=>{fe(),h(),fe(),w=m(ne)})),T,Pe=e((()=>{o(),h(),o(),T=m(ee)})),E,Fe=e((()=>{s(),h(),s(),E=m(n)})),D,Ie=e((()=>{i(),h(),i(),D=m(oe)})),O,Le=e((()=>{ve(),h(),ve(),O=m(ge)})),k,Re=e((()=>{d(),h(),d(),k=m(he)})),A,ze=e((()=>{pe(),h(),pe(),A=m(re)})),j,Be=e((()=>{f(),h(),f(),j=m(le)}));function Ve(){let e=be(`FlotoContentLoader`).props.skeleton||{},t=[[`FlotoDefaultSkeleton`,`default`,null],[`FlotoAdminShellSkeleton`,`admin-shell`],[`FlotoAiSkeleton`,`ai`],[`FlotoAuditSkeleton`,`audit`],[`FlotoCardSkeleton`,`card`],[`FlotoChartSkeleton`,`chart`],[`FlotoDetailSkeleton`,`detail`],[`FlotoDetailV2Skeleton`,`detail-v2`],[`FlotoFormSkeleton`,`form`],[`FlotoGraphSkeleton`,`graph`],[`FlotoKpiSkeleton`,`kpi`],[`FlotoListSkeleton`,`list`],[`FlotoOverviewSkeleton`,`overview`],[`FlotoProfileFormSkeleton`,`profile-form`],[`FlotoTableSkeleton`,`table`],[`FlotoWorkflowSkeleton`,`workflow`]],n={FlotoDefaultSkeleton:x,FlotoAdminShellSkeleton:g,FlotoAiSkeleton:_,FlotoAuditSkeleton:v,FlotoCardSkeleton:y,FlotoChartSkeleton:b,FlotoDetailSkeleton:S,FlotoDetailV2Skeleton:C,FlotoFormSkeleton:w,FlotoGraphSkeleton:T,FlotoKpiSkeleton:E,FlotoListSkeleton:D,FlotoOverviewSkeleton:O,FlotoProfileFormSkeleton:k,FlotoTableSkeleton:A,FlotoWorkflowSkeleton:j};return xe({component:x,name:`FlotoDefaultSkeleton`,intro:`16 separate skeleton components. Count = direct uses + pages that request it through FlotoContentLoader skeleton="…".`,sections:[{title:`Skeletons`,items:t.map(([t,r])=>({label:r,component:n[t],props:{},count:Se(t)+(e[r]||0)})),wrap:Ce(`260px`)}]})}var He,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{Te(),Ee(),De(),Oe(),ke(),Ae(),je(),Me(),Ne(),Pe(),Fe(),Ie(),Le(),Re(),ze(),Be(),we(),ye(),He={title:`App Components/Feedback & Loading/Skeletons`,component:x,parameters:{layout:`padded`,docs:{description:{component:'Shimmer placeholders shown while a page or panel loads. Each one mirrors the\nlayout of the real content it stands in for, so nothing jumps when data lands.\n\nDo not render these directly in feature code: pass `skeleton="<name>"` to\n`FlotoContentLoader` (see *Product/Feedback/Content Loader*), which picks the\nright one and hides it once loading ends. For inline spinners use `MSpin`.'}}}},M=(e,t={},n=`auto`)=>({args:t,render:t=>({components:{Skel:e},setup:()=>({args:t,height:n}),template:`<div class="sb-frame" :style="{ height, display: 'flex', flexDirection: 'column' }"><Skel v-bind="args" /></div>`})}),N={...M(x,{rows:4}),argTypes:{rows:{control:{type:`number`,min:1,max:12}}}},P={name:`Admin shell`,...M(g,{},`520px`)},F={name:`AI`,...M(_,{bars:2}),argTypes:{bars:{control:{type:`number`,min:1,max:8}}}},I={...M(v,{rows:5}),argTypes:{rows:{control:{type:`number`,min:1,max:12}}}},L={...M(y,{cardCount:6,colSize:4}),argTypes:{cardCount:{control:{type:`number`,min:1,max:12}},colSize:{control:`select`,options:[3,4,6,12]}}},R={name:`Card (stacked list)`,...M(y,{cardCount:4,colSize:12})},z={...M(b,{bars:6},`320px`),argTypes:{bars:{control:{type:`number`,min:2,max:16}}}},B={...M(S,{tabs:7,fieldCount:6,sidebarFields:11,showSidebar:!0,tabContentItems:4}),argTypes:{tabs:{control:{type:`number`,min:0,max:10}},fieldCount:{control:{type:`number`,min:0,max:12}},sidebarFields:{control:{type:`number`,min:0,max:20}},tabContentItems:{control:{type:`number`,min:0,max:10}}}},V={name:`Detail v2`,...M(C,{tabs:7,headerActions:3,navigation:!0,statusButton:!0,metaEntries:6,description:!0,body:`conversation`,tabContentItems:3,sidebarCards:3,sidebarFields:8,railIcons:4,showSidebar:!0}),argTypes:{body:{control:`inline-radio`,options:[`cards`,`conversation`]}}},H={...M(w,{showLinkFields:!0,showRightPanel:!0})},U={...M(T,{variant:`tree`,sideCount:3},`420px`),argTypes:{variant:{control:`inline-radio`,options:[`tree`,`radial`]},sideCount:{control:{type:`number`,min:1,max:6}}}},W={name:`Graph (radial)`,...M(T,{variant:`radial`},`420px`)},G={name:`KPI`,...M(E)},K={...M(D,{rows:4}),argTypes:{rows:{control:{type:`number`,min:1,max:12}}}},q={...M(O,{sections:[{kind:`stat`,count:4},{kind:`card`,count:3},{kind:`text`,count:1},{kind:`fields`,count:1}]})},J={name:`Profile form`,...M(k,{fullWidthCount:2,twoColRows:4,bottomRows:2})},Y={...M(A,{rows:0,columns:6,rowHeight:42},`420px`),argTypes:{rows:{control:{type:`number`,min:0,max:20},description:`0 = fill the available height`},columns:{control:{type:`number`,min:1,max:12}}}},X={...M(j,{},`480px`)},Z={name:`All skeletons`,render:()=>({components:{FlotoAdminShellSkeleton:g,FlotoAiSkeleton:_,FlotoAuditSkeleton:v,FlotoCardSkeleton:y,FlotoChartSkeleton:b,FlotoDefaultSkeleton:x,FlotoDetailSkeleton:S,FlotoDetailV2Skeleton:C,FlotoFormSkeleton:w,FlotoGraphSkeleton:T,FlotoKpiSkeleton:E,FlotoListSkeleton:D,FlotoOverviewSkeleton:O,FlotoProfileFormSkeleton:k,FlotoTableSkeleton:A,FlotoWorkflowSkeleton:j},template:`
      <div class="sb-col">
        <div class="grid gap-4" style="grid-template-columns: repeat(2, minmax(0, 1fr))">
          <div><div class="sb-label">default</div><div class="sb-frame"><FlotoDefaultSkeleton /></div></div>
          <div><div class="sb-label">list</div><div class="sb-frame"><FlotoListSkeleton /></div></div>
          <div><div class="sb-label">ai</div><div class="sb-frame"><FlotoAiSkeleton /></div></div>
          <div><div class="sb-label">kpi</div><div class="sb-frame"><FlotoKpiSkeleton /></div></div>
          <div><div class="sb-label">chart</div><div class="sb-frame" style="height:280px;display:flex;flex-direction:column"><FlotoChartSkeleton /></div></div>
          <div><div class="sb-label">audit</div><div class="sb-frame"><FlotoAuditSkeleton :rows="3" /></div></div>
        </div>
        <div class="sb-label">table</div><div class="sb-frame" style="height:280px;display:flex;flex-direction:column"><FlotoTableSkeleton :rows="4" /></div>
        <div class="sb-label">card</div><div class="sb-frame"><FlotoCardSkeleton :card-count="3" /></div>
        <div class="sb-label">card-list</div><div class="sb-frame"><FlotoCardSkeleton :col-size="12" :card-count="2" /></div>
        <div class="sb-label">overview</div><div class="sb-frame"><FlotoOverviewSkeleton /></div>
        <div class="sb-label">form</div><div class="sb-frame"><FlotoFormSkeleton /></div>
        <div class="sb-label">profile-form</div><div class="sb-frame"><FlotoProfileFormSkeleton /></div>
        <div class="sb-label">detail</div><div class="sb-frame"><FlotoDetailSkeleton /></div>
        <div class="sb-label">detail-v2</div><div class="sb-frame"><FlotoDetailV2Skeleton /></div>
        <div class="sb-label">graph</div><div class="sb-frame" style="height:380px;display:flex;flex-direction:column"><FlotoGraphSkeleton /></div>
        <div class="sb-label">workflow</div><div class="sb-frame" style="height:420px;display:flex;flex-direction:column"><FlotoWorkflowSkeleton /></div>
        <div class="sb-label">admin-shell</div><div class="sb-frame" style="height:460px;display:flex;flex-direction:column"><FlotoAdminShellSkeleton /></div>
      </div>`})},Q=Ve(),$=[`Default`,`AdminShell`,`Ai`,`Audit`,`Card`,`CardList`,`Chart`,`Detail`,`DetailV2`,`Form`,`Graph`,`GraphRadial`,`Kpi`,`List`,`Overview`,`ProfileForm`,`Table`,`Workflow`,`AllSkeletons`,`AllVariants`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...frame(FlotoDefaultSkeleton, { rows: 4 }),
  argTypes: { rows: { control: { type: 'number', min: 1, max: 12 } } },
}`,...N.parameters?.docs?.source},description:{story:"Fallback used by `FlotoContentLoader` when no `skeleton` name is given. Prop: `rows` (4).",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{ name: 'Admin shell', ...frame(FlotoAdminShellSkeleton, {}, '520px') }`,...P.parameters?.docs?.source},description:{story:`Content pane of the Admin hub (title, description, grid of 9 tiles). No props.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'AI',
  ...frame(FlotoAiSkeleton, { bars: 2 }),
  argTypes: { bars: { control: { type: 'number', min: 1, max: 8 } } },
}`,...F.parameters?.docs?.source},description:{story:"AI assistant answer placeholder. Prop: `bars` (2).",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...frame(FlotoAuditSkeleton, { rows: 5 }),
  argTypes: { rows: { control: { type: 'number', min: 1, max: 12 } } },
}`,...I.parameters?.docs?.source},description:{story:"Audit trail / activity timeline. Prop: `rows` (5).",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...frame(FlotoCardSkeleton, { cardCount: 6, colSize: 4 }),
  argTypes: {
    cardCount: { control: { type: 'number', min: 1, max: 12 } },
    colSize: { control: 'select', options: [3, 4, 6, 12] },
  },
}`,...L.parameters?.docs?.source},description:{story:"Card grid (asset/endpoint cards). Props: `cardCount` (9), `colSize` (4 of 12).",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{ name: 'Card (stacked list)', ...frame(FlotoCardSkeleton, { cardCount: 4, colSize: 12 }) }`,...R.parameters?.docs?.source},description:{story:'Stacked full-width cards — what `skeleton="card-list"` renders.',...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...frame(FlotoChartSkeleton, { bars: 6 }, '320px'),
  argTypes: { bars: { control: { type: 'number', min: 2, max: 16 } } },
}`,...z.parameters?.docs?.source},description:{story:"Dashboard chart widget. Prop: `bars` (6).",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...frame(FlotoDetailSkeleton, { tabs: 7, fieldCount: 6, sidebarFields: 11, showSidebar: true, tabContentItems: 4 }),
  argTypes: {
    tabs: { control: { type: 'number', min: 0, max: 10 } },
    fieldCount: { control: { type: 'number', min: 0, max: 12 } },
    sidebarFields: { control: { type: 'number', min: 0, max: 20 } },
    tabContentItems: { control: { type: 'number', min: 0, max: 10 } },
  },
}`,...B.parameters?.docs?.source},description:{story:`Classic ticket detail page (header, tabs, fields, right sidebar).`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Detail v2',
  ...frame(FlotoDetailV2Skeleton, {
    tabs: 7,
    headerActions: 3,
    navigation: true,
    statusButton: true,
    metaEntries: 6,
    description: true,
    body: 'conversation',
    tabContentItems: 3,
    sidebarCards: 3,
    sidebarFields: 8,
    railIcons: 4,
    showSidebar: true,
  }),
  argTypes: { body: { control: 'inline-radio', options: ['cards', 'conversation'] } },
}`,...V.parameters?.docs?.source},description:{story:"Redesigned detail page. `body` is `'cards'` (overview tabs) or `'conversation'` (tickets).",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{ ...frame(FlotoFormSkeleton, { showLinkFields: true, showRightPanel: true }) }`,...H.parameters?.docs?.source},description:{story:"Create/edit form. Props: `showLinkFields`, `showRightPanel`.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...frame(FlotoGraphSkeleton, { variant: 'tree', sideCount: 3 }, '420px'),
  argTypes: {
    variant: { control: 'inline-radio', options: ['tree', 'radial'] },
    sideCount: { control: { type: 'number', min: 1, max: 6 } },
  },
}`,...U.parameters?.docs?.source},description:{story:"Relationship graph. `variant`: `'tree'` (superseded chain) or `'radial'` (CMDB relations).",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{ name: 'Graph (radial)', ...frame(FlotoGraphSkeleton, { variant: 'radial' }, '420px') }`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{ name: 'KPI', ...frame(FlotoKpiSkeleton) }`,...G.parameters?.docs?.source},description:{story:`KPI tile row on dashboards. No props.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...frame(FlotoListSkeleton, { rows: 4 }),
  argTypes: { rows: { control: { type: 'number', min: 1, max: 12 } } },
}`,...K.parameters?.docs?.source},description:{story:"Simple list rows. Prop: `rows` (4).",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...frame(FlotoOverviewSkeleton, {
    sections: [
      { kind: 'stat', count: 4 },
      { kind: 'card', count: 3 },
      { kind: 'text', count: 1 },
      { kind: 'fields', count: 1 },
    ],
  }),
}`,...q.parameters?.docs?.source},description:{story:"Overview tab: sections of `stat` / `card` / `text` / `fields` / `preview` / `deployment` tiles.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{ name: 'Profile form', ...frame(FlotoProfileFormSkeleton, { fullWidthCount: 2, twoColRows: 4, bottomRows: 2 }) }`,...J.parameters?.docs?.source},description:{story:"My Profile form. Props: `fullWidthCount` (2), `twoColRows` (4), `bottomRows` (2).",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  ...frame(FlotoTableSkeleton, { rows: 0, columns: 6, rowHeight: 42 }, '420px'),
  argTypes: {
    rows: { control: { type: 'number', min: 0, max: 20 }, description: '0 = fill the available height' },
    columns: { control: { type: 'number', min: 1, max: 12 } },
  },
}`,...Y.parameters?.docs?.source},description:{story:"List-page table. `rows: 0` measures the container and fills it.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{ ...frame(FlotoWorkflowSkeleton, {}, '480px') }`,...X.parameters?.docs?.source},description:{story:`Workflow / automation canvas. No props.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'All skeletons',
  render: () => ({
    components: {
      FlotoAdminShellSkeleton,
      FlotoAiSkeleton,
      FlotoAuditSkeleton,
      FlotoCardSkeleton,
      FlotoChartSkeleton,
      FlotoDefaultSkeleton,
      FlotoDetailSkeleton,
      FlotoDetailV2Skeleton,
      FlotoFormSkeleton,
      FlotoGraphSkeleton,
      FlotoKpiSkeleton,
      FlotoListSkeleton,
      FlotoOverviewSkeleton,
      FlotoProfileFormSkeleton,
      FlotoTableSkeleton,
      FlotoWorkflowSkeleton,
    },
    template: \`
      <div class="sb-col">
        <div class="grid gap-4" style="grid-template-columns: repeat(2, minmax(0, 1fr))">
          <div><div class="sb-label">default</div><div class="sb-frame"><FlotoDefaultSkeleton /></div></div>
          <div><div class="sb-label">list</div><div class="sb-frame"><FlotoListSkeleton /></div></div>
          <div><div class="sb-label">ai</div><div class="sb-frame"><FlotoAiSkeleton /></div></div>
          <div><div class="sb-label">kpi</div><div class="sb-frame"><FlotoKpiSkeleton /></div></div>
          <div><div class="sb-label">chart</div><div class="sb-frame" style="height:280px;display:flex;flex-direction:column"><FlotoChartSkeleton /></div></div>
          <div><div class="sb-label">audit</div><div class="sb-frame"><FlotoAuditSkeleton :rows="3" /></div></div>
        </div>
        <div class="sb-label">table</div><div class="sb-frame" style="height:280px;display:flex;flex-direction:column"><FlotoTableSkeleton :rows="4" /></div>
        <div class="sb-label">card</div><div class="sb-frame"><FlotoCardSkeleton :card-count="3" /></div>
        <div class="sb-label">card-list</div><div class="sb-frame"><FlotoCardSkeleton :col-size="12" :card-count="2" /></div>
        <div class="sb-label">overview</div><div class="sb-frame"><FlotoOverviewSkeleton /></div>
        <div class="sb-label">form</div><div class="sb-frame"><FlotoFormSkeleton /></div>
        <div class="sb-label">profile-form</div><div class="sb-frame"><FlotoProfileFormSkeleton /></div>
        <div class="sb-label">detail</div><div class="sb-frame"><FlotoDetailSkeleton /></div>
        <div class="sb-label">detail-v2</div><div class="sb-frame"><FlotoDetailV2Skeleton /></div>
        <div class="sb-label">graph</div><div class="sb-frame" style="height:380px;display:flex;flex-direction:column"><FlotoGraphSkeleton /></div>
        <div class="sb-label">workflow</div><div class="sb-frame" style="height:420px;display:flex;flex-direction:column"><FlotoWorkflowSkeleton /></div>
        <div class="sb-label">admin-shell</div><div class="sb-frame" style="height:460px;display:flex;flex-direction:column"><FlotoAdminShellSkeleton /></div>
      </div>\`,
  }),
}`,...Z.parameters?.docs?.source},description:{story:"Every skeleton side by side, labelled with the `skeleton` name used by `FlotoContentLoader`.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`allVariantsOfSkeletons()`,...Q.parameters?.docs?.source}}}}))();export{P as AdminShell,F as Ai,Z as AllSkeletons,Q as AllVariants,I as Audit,L as Card,R as CardList,z as Chart,N as Default,B as Detail,V as DetailV2,H as Form,U as Graph,W as GraphRadial,G as Kpi,K as List,q as Overview,J as ProfileForm,Y as Table,X as Workflow,$ as __namedExportsOrder,He as default};