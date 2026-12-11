import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,X as i,Y as a,t as o,y as s}from"./vue.esm-bundler-DNBgFaE9.js";import{n as c,t as l}from"./Progress--BSkKqAI.js";import{n as u,t as d}from"./iframe-Be0r8N0f.js";import{H as f,U as p}from"./suggested-BHE8RDF5.js";import{n as m,t as h}from"./VariantSheet-D-YiejSQ.js";var g,_=e((()=>{c(),d(),c(),g=u(l)})),v,y,b,x,S,C,w,T,E,D,O,k,A;e((()=>{n(),o(),m(),p(),_(),t(),{expect:v,within:y,waitFor:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/Progress`,component:g,argTypes:{modelValue:{control:{type:`range`,min:0,max:100,step:1},description:`Percent complete.`},type:{control:`inline-radio`,options:[`line`,`circle`,`dashboard`]},size:{control:`object`,description:"Circle: px number. Line: `small` / `default` / `[width, height]`."},status:{control:`inline-radio`,options:[void 0,`normal`,`active`,`success`,`exception`],description:`Passed through to Ant.`},showInfo:{control:`boolean`,description:`Show the percentage (Ant prop).`},strokeColor:{control:`color`,description:`Ant prop.`},format:{control:!1,description:"`(percent) => text` — custom label."}},args:{modelValue:62,type:`line`,size:[360,8],showInfo:!0},render:e=>({components:{MProgress:g},setup:()=>({args:e}),template:`<div style="max-width:480px"><MProgress v-bind="args" /></div>`}),parameters:{docs:{description:{component:"Shows how far along something is: SLA time elapsed, import / upload progress,\nsurvey completion. The value is `modelValue` (0–100); any other Ant Progress\nprop (`status`, `strokeColor`, `showInfo`, `steps`, `gapDegree`…) passes\nthrough. Defaults to a **circle** with `size: 10` — always set a size (e.g.\n`80` for a circle, `[300, 8]` or `'small'` for a line). For indeterminate\nwaiting use a spinner or `MPlaceholder` instead."}}}},S={},C={render:()=>({components:{MProgress:g},template:`
      <div class="sb-col" style="max-width:480px">
        <MProgress type="line" :size="[400, 8]" :model-value="30" />
        <MProgress type="line" :size="[400, 8]" :model-value="55" status="active" />
        <MProgress type="line" :size="[400, 8]" :model-value="100" />
        <MProgress type="line" :size="[400, 8]" :model-value="70" status="exception" />
        <MProgress type="line" :size="[400, 8]" :model-value="45" :show-info="false" />
        <MProgress type="line" size="small" :model-value="80" />
      </div>`})},w={render:()=>({components:{MProgress:g},template:`
      <div class="sb-row">
        <MProgress type="circle" :size="80" :model-value="25" />
        <MProgress type="circle" :size="80" :model-value="75" />
        <MProgress type="circle" :size="80" :model-value="100" />
        <MProgress type="circle" :size="80" :model-value="60" status="exception" />
        <MProgress type="circle" :size="48" :model-value="40" />
      </div>`})},T={render:()=>({components:{MProgress:g},template:`
      <div class="sb-row">
        <MProgress type="dashboard" :size="100" :model-value="82" :format="(p) => p + '% CSAT'" />
        <MProgress type="dashboard" :size="100" :model-value="48" :gap-degree="90" />
      </div>`})},E={render:()=>({components:{MProgress:g},template:`
      <div class="sb-col" style="max-width:480px">
        <div class="sb-label">normal</div><MProgress type="line" :size="[400, 8]" :model-value="40" status="normal" />
        <div class="sb-label">active</div><MProgress type="line" :size="[400, 8]" :model-value="40" status="active" />
        <div class="sb-label">success</div><MProgress type="line" :size="[400, 8]" :model-value="100" status="success" />
        <div class="sb-label">exception</div><MProgress type="line" :size="[400, 8]" :model-value="40" status="exception" />
      </div>`})},D={render:()=>({components:{MProgress:g},setup(){return{rows:[{id:`INC-1038`,subject:`Printer on 3rd floor offline`,elapsed:20,target:`8h`},{id:`INC-1042`,subject:`VPN disconnects every 10 minutes`,elapsed:82,target:`8h`},{id:`INC-1047`,subject:`Payroll app returns HTTP 500`,elapsed:100,target:`4h`}],color:e=>e>=100?`var(--secondary-red, #f04e3e)`:e>=75?`var(--secondary-orange, #f5a623)`:`var(--secondary-green, #3ac279)`,label:e=>e>=100?`Breached`:`${e}% elapsed`}},template:`
      <div class="sb-col" style="max-width:560px">
        <div v-for="r in rows" :key="r.id" class="sb-frame" style="padding:12px">
          <div class="flex justify-between mb-1"><b>{{ r.id }}</b><span class="text-neutral-light">Resolve within {{ r.target }}</span></div>
          <div class="mb-1">{{ r.subject }}</div>
          <MProgress type="line" :size="[480, 6]" :model-value="r.elapsed" :stroke-color="color(r.elapsed)"
            :status="r.elapsed >= 100 ? 'exception' : 'normal'" :format="() => label(r.elapsed)" />
        </div>
      </div>`}),play:async({canvasElement:e})=>{await b(()=>v(y(e).getByText(`Breached`)).toBeVisible()),await b(()=>v(y(e).getByText(`82% elapsed`)).toBeVisible())}},O={render:()=>({components:{MProgress:g},setup(){let e=r(0),t;return a(()=>{t=setInterval(()=>{e.value=Math.min(100,e.value+20),e.value>=100&&clearInterval(t)},150)}),i(()=>clearInterval(t)),{p:e,text:s(()=>e.value>=100?`Imported 250 users`:`Importing users… ${e.value}%`)}},template:`
      <div style="max-width:480px">
        <div class="mb-1">{{ text }}</div>
        <MProgress type="line" :size="[400, 8]" :model-value="p" :status="p >= 100 ? 'success' : 'active'" />
      </div>`}),play:async({canvasElement:e})=>{await b(()=>v(y(e).getByText(`Imported 250 users`)).toBeVisible(),{timeout:3e3})}},k=h({component:g,name:`MProgress`,base:{modelValue:60},wrap:f(220),intro:`Used once in the product, with every prop bound dynamically.`,sections:[{prop:`type`,default:`circle`,values:[`circle`,`line`,`dashboard`],props:{size:80}},{prop:`status`,hint:`passed through to ant Progress`,values:[`normal`,`active`,`success`,`exception`],props:{type:`line`}},{title:`size (circle)`,items:[60,80,120].map(e=>({label:`size=${e}`,props:{size:e},count:0}))}]}),A=[`Playground`,`Line`,`Circle`,`Dashboard`,`Statuses`,`SlaTimer`,`LiveImport`,`AllVariants`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MProgress },
    template: \`
      <div class="sb-col" style="max-width:480px">
        <MProgress type="line" :size="[400, 8]" :model-value="30" />
        <MProgress type="line" :size="[400, 8]" :model-value="55" status="active" />
        <MProgress type="line" :size="[400, 8]" :model-value="100" />
        <MProgress type="line" :size="[400, 8]" :model-value="70" status="exception" />
        <MProgress type="line" :size="[400, 8]" :model-value="45" :show-info="false" />
        <MProgress type="line" size="small" :model-value="80" />
      </div>\`,
  }),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MProgress },
    template: \`
      <div class="sb-row">
        <MProgress type="circle" :size="80" :model-value="25" />
        <MProgress type="circle" :size="80" :model-value="75" />
        <MProgress type="circle" :size="80" :model-value="100" />
        <MProgress type="circle" :size="80" :model-value="60" status="exception" />
        <MProgress type="circle" :size="48" :model-value="40" />
      </div>\`,
  }),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MProgress },
    template: \`
      <div class="sb-row">
        <MProgress type="dashboard" :size="100" :model-value="82" :format="(p) => p + '% CSAT'" />
        <MProgress type="dashboard" :size="100" :model-value="48" :gap-degree="90" />
      </div>\`,
  }),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MProgress },
    template: \`
      <div class="sb-col" style="max-width:480px">
        <div class="sb-label">normal</div><MProgress type="line" :size="[400, 8]" :model-value="40" status="normal" />
        <div class="sb-label">active</div><MProgress type="line" :size="[400, 8]" :model-value="40" status="active" />
        <div class="sb-label">success</div><MProgress type="line" :size="[400, 8]" :model-value="100" status="success" />
        <div class="sb-label">exception</div><MProgress type="line" :size="[400, 8]" :model-value="40" status="exception" />
      </div>\`,
  }),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MProgress },
    setup() {
      const rows = [
        { id: 'INC-1038', subject: 'Printer on 3rd floor offline', elapsed: 20, target: '8h' },
        { id: 'INC-1042', subject: 'VPN disconnects every 10 minutes', elapsed: 82, target: '8h' },
        { id: 'INC-1047', subject: 'Payroll app returns HTTP 500', elapsed: 100, target: '4h' },
      ]
      const color = (p) => (p >= 100 ? 'var(--secondary-red, #f04e3e)' : p >= 75 ? 'var(--secondary-orange, #f5a623)' : 'var(--secondary-green, #3ac279)')
      const label = (p) => (p >= 100 ? 'Breached' : \`\${p}% elapsed\`)
      return { rows, color, label }
    },
    template: \`
      <div class="sb-col" style="max-width:560px">
        <div v-for="r in rows" :key="r.id" class="sb-frame" style="padding:12px">
          <div class="flex justify-between mb-1"><b>{{ r.id }}</b><span class="text-neutral-light">Resolve within {{ r.target }}</span></div>
          <div class="mb-1">{{ r.subject }}</div>
          <MProgress type="line" :size="[480, 6]" :model-value="r.elapsed" :stroke-color="color(r.elapsed)"
            :status="r.elapsed >= 100 ? 'exception' : 'normal'" :format="() => label(r.elapsed)" />
        </div>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(within(canvasElement).getByText('Breached')).toBeVisible())
    await waitFor(() => expect(within(canvasElement).getByText('82% elapsed')).toBeVisible())
  },
}`,...D.parameters?.docs?.source},description:{story:`SLA timer pattern: elapsed share of the resolution target, green → amber at
75% → red when breached, with a custom label.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MProgress },
    setup() {
      const p = ref(0)
      let t
      onMounted(() => {
        t = setInterval(() => {
          p.value = Math.min(100, p.value + 20)
          if (p.value >= 100) clearInterval(t)
        }, 150)
      })
      onUnmounted(() => clearInterval(t))
      const text = computed(() => (p.value >= 100 ? 'Imported 250 users' : \`Importing users… \${p.value}%\`))
      return { p, text }
    },
    template: \`
      <div style="max-width:480px">
        <div class="mb-1">{{ text }}</div>
        <MProgress type="line" :size="[400, 8]" :model-value="p" :status="p >= 100 ? 'success' : 'active'" />
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(within(canvasElement).getByText('Imported 250 users')).toBeVisible(), { timeout: 3000 })
  },
}`,...O.parameters?.docs?.source},description:{story:`Live update: an import job ticks up to 100% and turns green.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`allVariants({
  component: MProgress,
  name: 'MProgress',
  base: { modelValue: 60 },
  wrap: box(220),
  intro: 'Used once in the product, with every prop bound dynamically.',
  sections: [
    { prop: 'type', default: 'circle', values: ['circle', 'line', 'dashboard'], props: { size: 80 } },
    { prop: 'status', hint: 'passed through to ant Progress', values: ['normal', 'active', 'success', 'exception'], props: { type: 'line' } },
    { title: 'size (circle)', items: [60, 80, 120].map((s) => ({ label: \`size=\${s}\`, props: { size: s }, count: 0 })) },
  ],
})`,...k.parameters?.docs?.source},description:{story:`Types, statuses and sizes, with product usage.`,...k.parameters?.docs?.description}}}}))();export{k as AllVariants,w as Circle,T as Dashboard,C as Line,O as LiveImport,S as Playground,D as SlaTimer,E as Statuses,A as __namedExportsOrder,x as default};