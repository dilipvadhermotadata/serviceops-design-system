import{n as e,r as t}from"./rolldown-runtime-DAXXjFlN.js";import{n,t as r}from"./runtime-DMGRmVmg.js";import{t as i,y as a}from"./vue.esm-bundler-DNBgFaE9.js";import{n as o,nt as s}from"./es-BnmhhsE2.js";import{a as c,c as l,l as u,s as d}from"./token-utils-BHmQTNhI.js";import{t as f}from"./foundations-B26BIlYt.js";var p=t({AntTokenBridge:()=>b,RtlPreview:()=>x,ThemeScopes:()=>v,__namedExportsOrder:()=>S,default:()=>g}),m,h,g,_,v,y,b,x,S,C=e((()=>{r(),i(),o(),c(),f(),n(),{expect:m,within:h}=__STORYBOOK_MODULE_TEST__,g={title:`Foundation/Theming`,tags:[`!autodocs`],parameters:{layout:`padded`,controls:{disable:!0},actions:{disable:!0},docs:{description:{component:"How Light / Dark and RTL work. Panels below render real components inside\nscoped `data-theme` / `dir` wrappers."}}}},_=`
  <div style="background:var(--page-background-color);color:var(--page-text-color);border:1px solid var(--border-color);border-radius:8px;padding:16px">
    <div class="flex items-center justify-between" style="margin-bottom:12px">
      <div>
        <div class="font-600" style="font-size:var(--text-title)">INC-1042 · VPN drops every hour</div>
        <div class="text-neutral-light" style="font-size:var(--text-caption)">Created by Priya Nair · 2h ago</div>
      </div>
      <span class="fd-pill" style="background:var(--severity-major-lighter);color:var(--severity-major)">High</span>
    </div>
    <MInput placeholder="Add a quick note…" style="margin-bottom:12px" />
    <div class="flex gap-2">
      <MButton>Resolve</MButton>
      <MButton variant="default">Assign</MButton>
      <MButton variant="text"><MIcon name="ellipsis-v" /></MButton>
    </div>
    <div class="flex gap-4" style="margin-top:12px;font-size:12px">
      <span class="text-success flex items-center gap-1"><MIcon name="check" />SLA met</span>
      <span class="text-error flex items-center gap-1"><MIcon name="exclamation-circle" />2 failed jobs</span>
      <a class="text-page-link" href="#" @click.prevent>View history</a>
    </div>
  </div>`,v={name:`Light & dark side by side`,tags:[`!dev`],render:()=>({setup(){let{theme:e}=u();return{theme:e}},template:`
      <div class="fd-grid" style="grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:20px">
        <div>
          <div class="sb-label">Current toolbar theme · {{ theme === 'dark-theme' ? 'Dark' : 'Light' }}</div>
          ${_}
        </div>
        <div data-theme="dark-theme" style="background:var(--page-background-color);border-radius:10px;padding:0">
          <div class="sb-label" style="padding:0">Scoped &lt;div data-theme="dark-theme"&gt;</div>
          ${_}
        </div>
      </div>`}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-theme="dark-theme"]`),n=getComputedStyle(t).getPropertyValue(`--page-background-color`).trim();await m(n).not.toBe(``),await m(h(e).getAllByText(`Resolve`).length).toBe(2)}},y=[[`colorText`,`--page-text-color`],[`colorTextSecondary`,`--neutral-regular`],[`colorTextDisabled`,`--neutral-light`],[`colorTextPlaceholder`,`--neutral-light`],[`colorTextHeading`,`--page-text-color`],[`colorTextDescription`,`--neutral-regular`],[`colorTextLabel`,`--page-text-color`],[`colorTextBase`,`--page-text-color`]],b={name:`Ant Design token bridge`,tags:[`!dev`],render:()=>({setup(){let{tick:e,theme:t}=u();return{rows:a(()=>(e.value,y.map(([e,t])=>({token:e,cssVar:t,value:l(d(t))})))),theme:t}},template:`
      <table class="fd-table">
        <thead><tr><th>ConfigProvider token</th><th>Mapped to</th><th>Value now ({{ theme === 'dark-theme' ? 'Dark' : 'Light' }})</th></tr></thead>
        <tbody>
          <tr v-for="r in rows" :key="r.token">
            <td><code class="fd-value">{{ r.token }}</code></td>
            <td><code class="fd-value">var({{ r.cssVar }})</code></td>
            <td><span class="fd-mini-chip" :style="{ background: 'var(' + r.cssVar + ')' }" /> <span class="fd-value" style="margin-inline-start:6px">{{ r.value }}</span></td>
          </tr>
        </tbody>
      </table>`})},x={name:`RTL preview`,tags:[`!dev`],render:()=>({components:{ConfigProvider:s},template:`
      <div class="fd-grid" style="grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:20px">
        <div v-for="d in ['ltr','rtl']" :key="d">
          <div class="sb-label">dir="{{ d }}"</div>
          <ConfigProvider :direction="d">
            <div :dir="d" class="fd-card">
              <div class="flex items-center gap-2" style="margin-bottom:12px">
                <MIcon name="arrow-left" :flip="d === 'rtl' ? 'horizontal' : undefined" class="text-neutral-light" />
                <span class="font-600" style="font-size:var(--text-title)">{{ d === 'rtl' ? 'طلب جديد' : 'New request' }}</span>
                <span style="flex:1" />
                <MButton size="small"><MIcon name="plus" class="me-1" />{{ d === 'rtl' ? 'إنشاء' : 'Create' }}</MButton>
              </div>
              <MInput :placeholder="d === 'rtl' ? 'الموضوع' : 'Subject'" style="margin-bottom:8px" />
              <MInput type="textarea" :rows="2" :placeholder="d === 'rtl' ? 'الوصف' : 'Description'" />
              <div class="text-neutral-light ps-2" style="font-size:var(--text-caption);margin-top:8px;border-inline-start:2px solid var(--border-color)">
                {{ d === 'rtl' ? 'تستخدم الحدود والهوامش خصائص منطقية' : 'Borders and padding use logical properties (ps-2, border-inline-start)' }}
              </div>
            </div>
          </ConfigProvider>
        </div>
      </div>`})},S=[`ThemeScopes`,`AntTokenBridge`,`RtlPreview`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Light & dark side by side',
  tags: ['!dev'],
  render: () => ({
    setup() {
      const { theme } = useThemeTick()
      return { theme }
    },
    template: \`
      <div class="fd-grid" style="grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:20px">
        <div>
          <div class="sb-label">Current toolbar theme · {{ theme === 'dark-theme' ? 'Dark' : 'Light' }}</div>
          \${SAMPLE}
        </div>
        <div data-theme="dark-theme" style="background:var(--page-background-color);border-radius:10px;padding:0">
          <div class="sb-label" style="padding:0">Scoped &lt;div data-theme="dark-theme"&gt;</div>
          \${SAMPLE}
        </div>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const scoped = canvasElement.querySelector('[data-theme="dark-theme"]')
    const bg = getComputedStyle(scoped).getPropertyValue('--page-background-color').trim()
    await expect(bg).not.toBe('')
    await expect(within(canvasElement).getAllByText('Resolve').length).toBe(2)
  },
}`,...v.parameters?.docs?.source},description:{story:'Current toolbar theme next to a wrapper forced to `data-theme="dark-theme"`.',...v.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Ant Design token bridge',
  tags: ['!dev'],
  render: () => ({
    setup() {
      const { tick, theme } = useThemeTick()
      const rows = computed(() => {
        tick.value
        return BRIDGE.map(([token, cssVar]) => ({ token, cssVar, value: toHex(readVar(cssVar)) }))
      })
      return { rows, theme }
    },
    template: \`
      <table class="fd-table">
        <thead><tr><th>ConfigProvider token</th><th>Mapped to</th><th>Value now ({{ theme === 'dark-theme' ? 'Dark' : 'Light' }})</th></tr></thead>
        <tbody>
          <tr v-for="r in rows" :key="r.token">
            <td><code class="fd-value">{{ r.token }}</code></td>
            <td><code class="fd-value">var({{ r.cssVar }})</code></td>
            <td><span class="fd-mini-chip" :style="{ background: 'var(' + r.cssVar + ')' }" /> <span class="fd-value" style="margin-inline-start:6px">{{ r.value }}</span></td>
          </tr>
        </tbody>
      </table>\`,
  }),
}`,...b.parameters?.docs?.source},description:{story:`Ant Design tokens that App.vue (and this Storybook) map onto CSS variables.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'RTL preview',
  tags: ['!dev'],
  render: () => ({
    components: { ConfigProvider },
    template: \`
      <div class="fd-grid" style="grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:20px">
        <div v-for="d in ['ltr','rtl']" :key="d">
          <div class="sb-label">dir="{{ d }}"</div>
          <ConfigProvider :direction="d">
            <div :dir="d" class="fd-card">
              <div class="flex items-center gap-2" style="margin-bottom:12px">
                <MIcon name="arrow-left" :flip="d === 'rtl' ? 'horizontal' : undefined" class="text-neutral-light" />
                <span class="font-600" style="font-size:var(--text-title)">{{ d === 'rtl' ? 'طلب جديد' : 'New request' }}</span>
                <span style="flex:1" />
                <MButton size="small"><MIcon name="plus" class="me-1" />{{ d === 'rtl' ? 'إنشاء' : 'Create' }}</MButton>
              </div>
              <MInput :placeholder="d === 'rtl' ? 'الموضوع' : 'Subject'" style="margin-bottom:8px" />
              <MInput type="textarea" :rows="2" :placeholder="d === 'rtl' ? 'الوصف' : 'Description'" />
              <div class="text-neutral-light ps-2" style="font-size:var(--text-caption);margin-top:8px;border-inline-start:2px solid var(--border-color)">
                {{ d === 'rtl' ? 'تستخدم الحدود والهوامش خصائص منطقية' : 'Borders and padding use logical properties (ps-2, border-inline-start)' }}
              </div>
            </div>
          </ConfigProvider>
        </div>
      </div>\`,
  }),
}`,...x.parameters?.docs?.source},description:{story:'A form header and fields inside `dir="rtl"` + Ant ConfigProvider direction.',...x.parameters?.docs?.description}}}}));C();export{b as AntTokenBridge,x as RtlPreview,v as ThemeScopes,S as __namedExportsOrder,g as default,C as n,p as t};