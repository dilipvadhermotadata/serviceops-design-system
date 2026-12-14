import{n as e,r as t}from"./rolldown-runtime-DAXXjFlN.js";import{n,t as r}from"./runtime-DMGRmVmg.js";import{At as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{l as s,o as c}from"./services-BLcrZRI6.js";import{a as l,i as u,l as d,n as f,o as p,r as m,s as h,t as g}from"./token-utils-BHmQTNhI.js";import{t as _}from"./foundations-B26BIlYt.js";var v=t({AllTokens:()=>L,Borders:()=>P,Brand:()=>O,ChartPalette:()=>j,KeyPairs:()=>R,Neutrals:()=>k,Severity:()=>F,StatusColors:()=>A,StatusTags:()=>I,Surfaces:()=>M,TextColors:()=>N,__namedExportsOrder:()=>z,default:()=>C}),y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B=e((()=>{r(),a(),c(),l(),_(),n(),{expect:y,userEvent:b,within:x,waitFor:S}=__STORYBOOK_MODULE_TEST__,C={title:`Foundation/Colors`,tags:[`!autodocs`],parameters:{layout:`padded`,controls:{disable:!0},actions:{disable:!0},docs:{description:{component:"Colour tokens, rendered LIVE from the CSS custom properties in\n`src/design/variable.less` (light `:root`, dark `[data-theme='dark-theme']`).\nSwitch the Theme toolbar to see the dark values. Click a token name to copy\n`var(--token)`."}}}},w={brand:[[`--primary`,`Brand colour. Primary buttons, selected states, focus. Near-black on the default theme.`],[`--primary-alt`,`Secondary brand shade: header titles, nav active background.`],[`--primary-button-bg`,`Primary button fill (follows a custom brand colour).`],[`--primary-button-text`,`Text on the primary button.`],[`--primary-faded-bg`,`12% primary — selected rows, active dropdown items.`],[`--primary-faded`,`6% primary — subtle highlight surfaces.`],[`--page-link-color`,`Hyperlinks and “info” text. Blue because --primary reads as body text.`],[`--ai-color-primary`,`AI features accent (kept separate from the brand).`]],neutrals:[[`--neutral-darkest`,`Pure black. Toast / modal text.`],[`--neutral-darker`,`Tooltip background, strong text.`],[`--neutral-dark`,`Default text in forms and lists.`],[`--neutral-regular`,`Secondary text, icons, captions.`],[`--neutral-light`,`Muted text, placeholders, disabled.`],[`--neutral-lighter`,`Borders, dividers, tags, neutral buttons.`],[`--neutral-lightest`,`Hover rows, input suffixes, grid headers.`],[`--secondary-text-color`,`Helper text (.text-helper / .text-soft).`]],status:[[`--secondary-green`,`Success, resolved, positive trend. (= --severity-clear)`],[`--secondary-yellow`,`Warning. (= --severity-warning)`],[`--secondary-orange`,`Attention / major. (= --severity-major)`],[`--secondary-red`,`Error, destructive actions. (= --severity-critical)`],[`--secondary-red-dark`,`Hover state of destructive buttons.`],[`--secondary-red-light`,`Soft error accents.`]],severity:[`down`,`critical`,`major`,`warning`,`clear`,`up`,`maintenance`,`stop`,`unreachable`,`disable`,`unknown`,`suspended`,`none`],chart:[`--chart-vivid-teal`,`--chart-tangerine`,`--chart-neon-purple`,`--chart-lime-green`,`--chart-hot-pink`,`--chart-aqua`,`--chart-golden-yellow`,`--chart-electric-coral`,`--chart-emerald-green`,`--chart-fuchsia`,`--chart-amber`,`--chart-indigo`,`--chart-sunset-orange`,`--chart-mint-green`,`--chart-rose-red`,`--chart-chartreuse`,`--chart-bright-violet`,`--chart-vibrant-magenta`].map(e=>[e,``]),surfaces:[[`--page-background-color`,`Page, cards, inputs, modals.`],[`--common-main-bg`,`App canvas behind widgets / list pages.`],[`--common-widget-bg`,`Widget / card body.`],[`--widget-header-bg`,`Card header band.`],[`--nav-panel-bg`,`Left navigation panel.`],[`--grid-header-bg`,`Table header row.`],[`--dropdown-background`,`Dropdown / popover menus.`],[`--tooltip-background-color`,`Tooltips (dark in both themes).`],[`--detail-surface`,`Detail page side panels.`],[`--dashboard-background`,`Dashboard canvas.`]],text:[[`--page-text-color`,`Body text — the default for everything.`],[`--text-color-common-primery`,`Primary text in dense lists.`],[`--text-color-common-secondary`,`Secondary text in dense lists.`],[`--secondary-text-color`,`Helper / meta text.`],[`--detail-text`,`Detail page values.`],[`--detail-text-secondary`,`Detail page labels.`],[`--detail-text-faint`,`Timestamps.`],[`--input-placeholder-color`,`Input placeholders.`],[`--tabs-text-color`,`Inactive tab labels.`]],borders:[[`--border-color`,`Default 1px border (.bordered, cards, dividers).`],[`--border-color-hover`,`Hover step for interactive surfaces.`],[`--field-border-color`,`Form field border.`],[`--widget-border-color`,`Dashboard widget border.`],[`--border-color-light`,`12% primary — subtle outlines (skeletons, chips).`],[`--grid-row-border-color`,`Table row separators.`],[`--detail-border`,`Detail page panels.`]],tags:[`danger`,`success`,`warning`,`info`,`neutral`]},T=async e=>{await m(`var(${e})`),s(`Copied var(${e})`)},E={name:`SwatchGrid`,props:{tokens:{type:Array,required:!0},small:Boolean},setup(e){let{tick:t}=d();return{items:o(()=>(t.value,e.tokens.map(([e,t])=>{let n=u(e),r=n.resolved&&p(n.resolved)<.4;return{...n,note:t,fg:r?`#fff`:`#07101f`}}))),copyToken:T}},template:`
    <div class="fd-grid" :style="small ? 'grid-template-columns:repeat(auto-fill,minmax(150px,1fr))' : ''">
      <div v-for="t in items" :key="t.name" class="fd-swatch" :data-token="t.name">
        <div class="fd-swatch__chip">
          <div class="fd-swatch__fill" :style="{ background: t.raw, color: t.fg }">
            <span v-if="t.missing">not defined</span>
          </div>
        </div>
        <div class="fd-swatch__meta">
          <button class="fd-token" :title="'Copy var(' + t.name + ')'" @click="copyToken(t.name)">{{ t.name }}</button>
          <span class="fd-value" :title="t.raw">{{ t.hex || t.raw }}</span>
          <span v-if="t.raw && t.hex && !/^#/.test(t.raw)" class="fd-value" :title="t.raw">{{ t.raw }}</span>
          <span v-if="t.note" class="fd-note">{{ t.note }}</span>
        </div>
      </div>
    </div>`},D=(e,t={})=>({render:()=>({components:{SwatchGrid:E},setup:()=>({tokens:w[e]}),template:`<SwatchGrid :tokens="tokens" />`}),tags:[`!dev`],...t}),O=D(`brand`),k=D(`neutrals`),A=D(`status`,{name:`Status (secondary)`}),j=D(`chart`,{render:()=>({components:{SwatchGrid:E},setup:()=>({tokens:w.chart}),template:`
      <div>
        <div style="display:flex;height:28px;border-radius:6px;overflow:hidden;margin-bottom:14px">
          <div v-for="t in tokens" :key="t[0]" :style="{ flex: 1, background: 'var(' + t[0] + ')' }" :title="t[0]" />
        </div>
        <SwatchGrid :tokens="tokens" small />
      </div>`})}),M=D(`surfaces`),N=D(`text`,{name:`Text`}),P=D(`borders`),F={tags:[`!dev`],render:()=>({setup(){let{tick:e}=d();return{rows:o(()=>(e.value,w.severity.map(e=>({key:e,base:u(`--severity-${e}`),lighter:u(`--severity-${e}-lighter`)})))),copyToken:T}},template:`
      <table class="fd-table">
        <thead><tr><th>State</th><th>Base</th><th>Lighter (tint)</th><th>Sample</th></tr></thead>
        <tbody>
          <tr v-for="r in rows" :key="r.key" :data-token="r.base.name">
            <td style="text-transform:capitalize;font-weight:500">{{ r.key }}</td>
            <td>
              <span class="fd-mini-chip" :style="{ background: r.base.raw }" />
              <button class="fd-token" style="margin-inline-start:8px" @click="copyToken(r.base.name)">{{ r.base.name }}</button>
              <span class="fd-value" style="margin-inline-start:8px">{{ r.base.hex }}</span>
            </td>
            <td>
              <span class="fd-mini-chip" :style="{ background: r.lighter.raw }" />
              <button class="fd-token" style="margin-inline-start:8px" @click="copyToken(r.lighter.name)">{{ r.lighter.name }}</button>
              <span class="fd-value" style="margin-inline-start:8px">{{ r.lighter.hex }}</span>
            </td>
            <td>
              <span class="fd-pill" :style="{ background: r.lighter.raw, color: r.base.raw }">
                <span :style="{ width: '6px', height: '6px', borderRadius: '50%', background: r.base.raw, display: 'inline-block' }" />
                {{ r.key }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>`})},I={tags:[`!dev`],render:()=>({setup(){let{tick:e}=d();return{rows:o(()=>(e.value,w.tags.map(e=>{let t=u(`--detail-tag-${e}-bg`),n=u(`--detail-tag-${e}-text`);return{k:e,bg:t,fg:n,ratio:f(t.resolved,n.resolved).toFixed(1)}})))}},template:`
      <table class="fd-table">
        <thead><tr><th>Tag</th><th>Background</th><th>Text</th><th>Contrast</th></tr></thead>
        <tbody>
          <tr v-for="r in rows" :key="r.k">
            <td><span :style="{ background: r.bg.raw, color: r.fg.raw, padding: '2px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 500, textTransform: 'capitalize' }">{{ r.k }}</span></td>
            <td><code class="fd-value">{{ r.bg.name }}</code> <span class="fd-value">{{ r.bg.hex }}</span></td>
            <td><code class="fd-value">{{ r.fg.name }}</code> <span class="fd-value">{{ r.fg.hex }}</span></td>
            <td><span class="fd-pill" :style="r.ratio >= 4.5 ? 'color:var(--secondary-green)' : 'color:var(--secondary-orange)'">{{ r.ratio }} : 1 {{ r.ratio >= 4.5 ? 'AA' : 'AA large' }}</span></td>
          </tr>
        </tbody>
      </table>`})},L={name:`All colour tokens`,render:()=>({setup(){let{tick:e,theme:t}=d(),n=i(``),r=g(),a=o(()=>(e.value,r.map(e=>({...u(e.name),dark:e.scopes.has(`dark`)})).filter(e=>e.isColor||e.isGradient)));return{rows:o(()=>{let e=n.value.trim().toLowerCase();return e?a.value.filter(t=>t.name.includes(e)||t.hex.toLowerCase().includes(e)||t.raw.toLowerCase().includes(e)):a.value}),all:a,query:n,theme:t,copyToken:T}},template:`
      <div>
        <div class="fd-toolbar">
          <MInput v-model="query" placeholder="Search tokens — e.g. severity, #ec5b5b, button" style="max-width:340px" allow-clear data-testid="token-search" />
          <span class="fd-pill" data-testid="token-count">{{ rows.length }} / {{ all.length }} tokens</span>
          <span class="fd-pill">Theme: {{ theme === 'dark-theme' ? 'Dark' : 'Light' }}</span>
        </div>
        <div style="max-height:560px;overflow:auto;border:1px solid var(--border-color);border-radius:8px">
          <table class="fd-table">
            <thead style="position:sticky;top:0;z-index:1"><tr><th style="width:60px"></th><th>Token</th><th>Resolved</th><th>Computed value</th><th>Dark override</th></tr></thead>
            <tbody>
              <tr v-for="t in rows" :key="t.name">
                <td><span class="fd-mini-chip" :style="{ background: t.raw }" /></td>
                <td><button class="fd-token" @click="copyToken(t.name)">{{ t.name }}</button></td>
                <td><span class="fd-value">{{ t.isGradient ? 'gradient' : t.hex }}</span></td>
                <td style="max-width:320px"><span class="fd-value" style="display:block" :title="t.raw">{{ t.raw }}</span></td>
                <td><span v-if="t.dark" class="fd-pill">dark</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>`}),play:async({canvasElement:e})=>{let t=x(e),n=await t.findByTestId(`token-count`);await S(()=>y(n.textContent).toMatch(/^\d+ \/ \d+/));let r=Number(n.textContent.split(`/`)[1].trim().split(` `)[0]);await y(r).toBeGreaterThan(100);let i=e.querySelector(`[data-testid="token-search"] input, input[data-testid="token-search"]`)||e.querySelector(`input`);await b.type(i,`severity-critical`),await S(()=>y(Number(n.textContent.split(`/`)[0])).toBeLessThan(r)),await y(t.getAllByText(`--severity-critical`).length).toBeGreaterThan(0)}},R={tags:[`!dev`],render:()=>({setup(){let{tick:e}=d();return{pairs:o(()=>{e.value;let t=h(`--page-background-color`);return[[`--page-text-color`,`Body text`],[`--neutral-regular`,`Secondary text`],[`--neutral-light`,`Muted / placeholder`],[`--page-link-color`,`Links`],[`--secondary-red`,`Error text`],[`--secondary-green`,`Success text`]].map(([e,n])=>{let r=u(e),i=f(r.resolved,u(`--page-background-color`).resolved);return{...r,label:n,bg:t,ratio:i.toFixed(1)}})})}},template:`
      <div class="fd-grid" style="grid-template-columns:repeat(auto-fill,minmax(210px,1fr))">
        <div v-for="p in pairs" :key="p.name" class="fd-card" style="padding:12px 14px">
          <div :style="{ color: p.raw, fontSize: '15px', fontWeight: 500 }">{{ p.label }}</div>
          <div class="fd-value">{{ p.name }}</div>
          <div class="fd-caption" style="margin-top:4px">{{ p.ratio }} : 1 on page background
            <b :style="{ color: p.ratio >= 4.5 ? 'var(--secondary-green)' : p.ratio >= 3 ? 'var(--secondary-orange)' : 'var(--secondary-red)' }">
              {{ p.ratio >= 4.5 ? 'AA' : p.ratio >= 3 ? 'AA large only' : 'decorative only' }}
            </b>
          </div>
        </div>
      </div>`})},z=[`Brand`,`Neutrals`,`StatusColors`,`ChartPalette`,`Surfaces`,`TextColors`,`Borders`,`Severity`,`StatusTags`,`AllTokens`,`KeyPairs`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`grid('brand')`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`grid('neutrals')`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`grid('status', { name: 'Status (secondary)' })`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`grid('chart', {
  render: () => ({
    components: { SwatchGrid },
    setup: () => ({ tokens: GROUPS.chart }),
    template: \`
      <div>
        <div style="display:flex;height:28px;border-radius:6px;overflow:hidden;margin-bottom:14px">
          <div v-for="t in tokens" :key="t[0]" :style="{ flex: 1, background: 'var(' + t[0] + ')' }" :title="t[0]" />
        </div>
        <SwatchGrid :tokens="tokens" small />
      </div>\`,
  }),
})`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`grid('surfaces')`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`grid('text', { name: 'Text' })`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`grid('borders')`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  tags: ['!dev'],
  render: () => ({
    setup() {
      const { tick } = useThemeTick()
      const rows = computed(() => {
        tick.value
        return GROUPS.severity.map((s) => ({
          key: s,
          base: describeToken(\`--severity-\${s}\`),
          lighter: describeToken(\`--severity-\${s}-lighter\`),
        }))
      })
      return { rows, copyToken }
    },
    template: \`
      <table class="fd-table">
        <thead><tr><th>State</th><th>Base</th><th>Lighter (tint)</th><th>Sample</th></tr></thead>
        <tbody>
          <tr v-for="r in rows" :key="r.key" :data-token="r.base.name">
            <td style="text-transform:capitalize;font-weight:500">{{ r.key }}</td>
            <td>
              <span class="fd-mini-chip" :style="{ background: r.base.raw }" />
              <button class="fd-token" style="margin-inline-start:8px" @click="copyToken(r.base.name)">{{ r.base.name }}</button>
              <span class="fd-value" style="margin-inline-start:8px">{{ r.base.hex }}</span>
            </td>
            <td>
              <span class="fd-mini-chip" :style="{ background: r.lighter.raw }" />
              <button class="fd-token" style="margin-inline-start:8px" @click="copyToken(r.lighter.name)">{{ r.lighter.name }}</button>
              <span class="fd-value" style="margin-inline-start:8px">{{ r.lighter.hex }}</span>
            </td>
            <td>
              <span class="fd-pill" :style="{ background: r.lighter.raw, color: r.base.raw }">
                <span :style="{ width: '6px', height: '6px', borderRadius: '50%', background: r.base.raw, display: 'inline-block' }" />
                {{ r.key }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>\`,
  }),
}`,...F.parameters?.docs?.source},description:{story:`Severity ramp: base colour + its tint. Monitoring states, SLA, health.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: ['!dev'],
  render: () => ({
    setup() {
      const { tick } = useThemeTick()
      const rows = computed(() => {
        tick.value
        return GROUPS.tags.map((k) => {
          const bg = describeToken(\`--detail-tag-\${k}-bg\`)
          const fg = describeToken(\`--detail-tag-\${k}-text\`)
          return { k, bg, fg, ratio: contrastRatio(bg.resolved, fg.resolved).toFixed(1) }
        })
      })
      return { rows }
    },
    template: \`
      <table class="fd-table">
        <thead><tr><th>Tag</th><th>Background</th><th>Text</th><th>Contrast</th></tr></thead>
        <tbody>
          <tr v-for="r in rows" :key="r.k">
            <td><span :style="{ background: r.bg.raw, color: r.fg.raw, padding: '2px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 500, textTransform: 'capitalize' }">{{ r.k }}</span></td>
            <td><code class="fd-value">{{ r.bg.name }}</code> <span class="fd-value">{{ r.bg.hex }}</span></td>
            <td><code class="fd-value">{{ r.fg.name }}</code> <span class="fd-value">{{ r.fg.hex }}</span></td>
            <td><span class="fd-pill" :style="r.ratio >= 4.5 ? 'color:var(--secondary-green)' : 'color:var(--secondary-orange)'">{{ r.ratio }} : 1 {{ r.ratio >= 4.5 ? 'AA' : 'AA large' }}</span></td>
          </tr>
        </tbody>
      </table>\`,
  }),
}`,...I.parameters?.docs?.source},description:{story:`Detail-page status tag pairs (background + text) with their measured contrast.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'All colour tokens',
  render: () => ({
    setup() {
      const { tick, theme } = useThemeTick()
      const query = ref('')
      const declared = collectDeclaredTokens()
      const all = computed(() => {
        tick.value
        return declared
          .map((d) => ({ ...describeToken(d.name), dark: d.scopes.has('dark') }))
          .filter((t) => t.isColor || t.isGradient)
      })
      const rows = computed(() => {
        const q = query.value.trim().toLowerCase()
        return q ? all.value.filter((t) => t.name.includes(q) || t.hex.toLowerCase().includes(q) || t.raw.toLowerCase().includes(q)) : all.value
      })
      return { rows, all, query, theme, copyToken }
    },
    template: \`
      <div>
        <div class="fd-toolbar">
          <MInput v-model="query" placeholder="Search tokens — e.g. severity, #ec5b5b, button" style="max-width:340px" allow-clear data-testid="token-search" />
          <span class="fd-pill" data-testid="token-count">{{ rows.length }} / {{ all.length }} tokens</span>
          <span class="fd-pill">Theme: {{ theme === 'dark-theme' ? 'Dark' : 'Light' }}</span>
        </div>
        <div style="max-height:560px;overflow:auto;border:1px solid var(--border-color);border-radius:8px">
          <table class="fd-table">
            <thead style="position:sticky;top:0;z-index:1"><tr><th style="width:60px"></th><th>Token</th><th>Resolved</th><th>Computed value</th><th>Dark override</th></tr></thead>
            <tbody>
              <tr v-for="t in rows" :key="t.name">
                <td><span class="fd-mini-chip" :style="{ background: t.raw }" /></td>
                <td><button class="fd-token" @click="copyToken(t.name)">{{ t.name }}</button></td>
                <td><span class="fd-value">{{ t.isGradient ? 'gradient' : t.hex }}</span></td>
                <td style="max-width:320px"><span class="fd-value" style="display:block" :title="t.raw">{{ t.raw }}</span></td>
                <td><span v-if="t.dark" class="fd-pill">dark</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const count = await canvas.findByTestId('token-count')
    await waitFor(() => expect(count.textContent).toMatch(/^\\d+ \\/ \\d+/))
    const total = Number(count.textContent.split('/')[1].trim().split(' ')[0])
    await expect(total).toBeGreaterThan(100)
    const input = canvasElement.querySelector('[data-testid="token-search"] input, input[data-testid="token-search"]') || canvasElement.querySelector('input')
    await userEvent.type(input, 'severity-critical')
    await waitFor(() => expect(Number(count.textContent.split('/')[0])).toBeLessThan(total))
    await expect(canvas.getAllByText('--severity-critical').length).toBeGreaterThan(0)
  },
}`,...L.parameters?.docs?.source},description:{story:`Every colour custom property the app declares, read from the loaded
stylesheets. Search by name or value. "Dark" marks tokens restated in the
\`[data-theme='dark-theme']\` block — tokens without it keep their light value.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  tags: ['!dev'],
  render: () => ({
    setup() {
      const { tick } = useThemeTick()
      const pairs = computed(() => {
        tick.value
        const bg = readVar('--page-background-color')
        return [
          ['--page-text-color', 'Body text'],
          ['--neutral-regular', 'Secondary text'],
          ['--neutral-light', 'Muted / placeholder'],
          ['--page-link-color', 'Links'],
          ['--secondary-red', 'Error text'],
          ['--secondary-green', 'Success text'],
        ].map(([n, label]) => {
          const t = describeToken(n)
          const ratio = contrastRatio(t.resolved, describeToken('--page-background-color').resolved)
          return { ...t, label, bg, ratio: ratio.toFixed(1) }
        })
      })
      return { pairs }
    },
    template: \`
      <div class="fd-grid" style="grid-template-columns:repeat(auto-fill,minmax(210px,1fr))">
        <div v-for="p in pairs" :key="p.name" class="fd-card" style="padding:12px 14px">
          <div :style="{ color: p.raw, fontSize: '15px', fontWeight: 500 }">{{ p.label }}</div>
          <div class="fd-value">{{ p.name }}</div>
          <div class="fd-caption" style="margin-top:4px">{{ p.ratio }} : 1 on page background
            <b :style="{ color: p.ratio >= 4.5 ? 'var(--secondary-green)' : p.ratio >= 3 ? 'var(--secondary-orange)' : 'var(--secondary-red)' }">
              {{ p.ratio >= 4.5 ? 'AA' : p.ratio >= 3 ? 'AA large only' : 'decorative only' }}
            </b>
          </div>
        </div>
      </div>\`,
  }),
}`,...R.parameters?.docs?.source},description:{story:`Quick reference used on the Colors page intro: current theme's key pairs.`,...R.parameters?.docs?.description}}}}));B();export{L as AllTokens,P as Borders,O as Brand,j as ChartPalette,R as KeyPairs,k as Neutrals,F as Severity,A as StatusColors,I as StatusTags,M as Surfaces,N as TextColors,z as __namedExportsOrder,C as default,B as n,v as t};