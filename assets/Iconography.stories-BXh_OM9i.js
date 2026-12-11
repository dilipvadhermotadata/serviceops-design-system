import{n as e,r as t}from"./rolldown-runtime-DAXXjFlN.js";import{n,t as r}from"./runtime-DMGRmVmg.js";import{At as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{n as s,r as c,t as l}from"./Icon-DNNZRdde.js";import{r as u,t as d}from"./lucide-registry-CbIAbnWl.js";import{n as f,t as p}from"./iframe-Be0r8N0f.js";import{l as m,o as h}from"./services-BLcrZRI6.js";import{n as g,t as _}from"./Icon-CjAzJnJf.js";import{a as v,r as y}from"./token-utils-BHmQTNhI.js";import{t as b}from"./foundations-B26BIlYt.js";var x,S=e((()=>{c(),p(),c(),f(l),f(d),x=f(u),f(s)})),C=t({Explorer:()=>M,SizesAndStates:()=>N,__namedExportsOrder:()=>P,default:()=>k});function w(){let e=[],t=Object.keys(x);for(let n of t)e.push({name:n,set:`lucide`,type:`fal`,snippet:`<MIcon name="${n}" />`});let n=window.___FONT_AWESOME___?.styles||{},r=new Set;for(let t of[`fal`,`far`,`fas`,`fad`])for(let i of Object.keys(n[t]||{}).sort()){let n=`${t}:${i}`;r.has(n)||(r.add(n),!(t===`fal`&&x[i])&&e.push({name:i,set:t,type:t,snippet:t===`fal`?`<MIcon name="${i}" />`:`<MIcon type="${t}" name="${i}" />`}))}return e.sort((e,t)=>e.name.localeCompare(t.name)||e.set.localeCompare(t.set))}var T,E,D,O,k,A,j,M,N,P,F=e((()=>{r(),a(),g(),S(),h(),v(),b(),n(),{expect:T,userEvent:E,within:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Foundation/Iconography`,component:_,tags:[`!autodocs`],parameters:{layout:`padded`,controls:{disable:!0},actions:{disable:!0},docs:{description:{component:"Every icon name registered in the running app — read from the Lucide\nregistry (`MLucideLibrary`) and Font Awesome's library (`MIconLibrary`),\nexactly as `src/assets/icons/*.js` registered them. Click an icon to copy\nits `<MIcon>` snippet."}}}},A={lucide:`Lucide`,fal:`FA Light`,far:`FA Regular`,fas:`FA Solid`,fad:`FA Duotone`},j=240,M={render:()=>({components:{MIcon:_},setup(){let e=w(),t=i(``),n=i(`all`),r=i(`lg`),a=i(j),s=i(``),c=o(()=>e.reduce((e,t)=>(e[t.set]=(e[t.set]||0)+1,e),{all:e.length})),l=o(()=>{let r=t.value.trim().toLowerCase();return e.filter(e=>(n.value===`all`||e.set===n.value)&&(!r||e.name.includes(r)))});return{all:e,query:t,set:n,size:r,limit:a,filtered:l,visible:o(()=>l.value.slice(0,a.value)),counts:c,copy:async e=>{await y(e.snippet),s.value=e.set+e.name,m(`Copied ${e.snippet}`)},copied:s,sets:[`all`,`lucide`,`fal`,`far`,`fas`,`fad`],SET_LABEL:A,PAGE:j}},template:`
      <div>
        <div class="fd-toolbar">
          <MInput v-model="query" placeholder="Search icons — e.g. user, chevron, ticket" style="max-width:320px" allow-clear data-testid="icon-search" @update:model-value="limit = PAGE" />
          <div class="flex flex-wrap gap-1">
            <button v-for="s in sets" :key="s" type="button" class="fd-pill" :data-set="s"
                    :style="set === s ? 'background:var(--primary);color:var(--primary-contrast-text, var(--page-background-color));cursor:pointer;border:0' : 'cursor:pointer;border:0'"
                    @click="set = s; limit = PAGE">
              {{ s === 'all' ? 'All' : SET_LABEL[s] }} · {{ counts[s] || 0 }}
            </button>
          </div>
          <div class="flex flex-wrap gap-1 items-center">
            <span class="fd-caption">Size</span>
            <button v-for="s in ['sm','md','lg','xl','2x']" :key="s" type="button" class="fd-pill"
                    :style="size === s ? 'background:var(--neutral-lighter);color:var(--page-text-color);cursor:pointer;border:0;font-weight:600' : 'cursor:pointer;border:0'"
                    @click="size = s">{{ s }}</button>
          </div>
        </div>
        <p class="fd-caption" data-testid="icon-count" style="margin:-4px 0 12px">{{ filtered.length }} of {{ all.length }} icons · click to copy</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px">
          <button v-for="i in visible" :key="i.set + i.name" type="button" :title="i.snippet" :data-icon="i.name"
                  class="icon-tile"
                  :style="{
                    display:'flex',flexDirection:'column',alignItems:'center',gap:'8px',padding:'14px 6px 10px',cursor:'pointer',
                    border:'1px solid ' + (copied === i.set + i.name ? 'var(--secondary-green)' : 'var(--border-color)'),
                    borderRadius:'8px',background:'var(--page-background-color)',color:'var(--page-text-color)',minWidth:0
                  }"
                  @click="copy(i)">
            <MIcon :name="i.name" :type="i.type" :size="size" />
            <span style="font-size:11px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ i.name }}</span>
            <span style="font-size:9.6px;color:var(--neutral-regular);text-transform:uppercase;letter-spacing:.04em">{{ SET_LABEL[i.set] }}</span>
          </button>
        </div>
        <div v-if="filtered.length > visible.length" style="text-align:center;margin-top:16px">
          <MButton variant="default" @click="limit += PAGE * 2">Show more ({{ filtered.length - visible.length }} left)</MButton>
        </div>
        <FlotoNoData v-if="!filtered.length"><template #message>No icon matches “{{ query }}”</template></FlotoNoData>
      </div>`}),play:async({canvasElement:e})=>{let t=await D(e).findByTestId(`icon-count`),n=()=>Number(t.textContent.split(` of `)[1].split(` `)[0]),r=()=>Number(t.textContent.split(` of `)[0]);await O(()=>T(n()).toBeGreaterThan(200));let i=e.querySelector(`[data-testid="icon-search"] input, input[data-testid="icon-search"]`)||e.querySelector(`input`);await E.type(i,`chevron`),await O(()=>T(r()).toBeLessThan(n())),await T(r()).toBeGreaterThan(0),await T(e.querySelector(`[data-icon="chevron-down"]`)).toBeTruthy()}},N={name:`Sizes & props`,tags:[`!dev`],render:()=>({components:{MIcon:_},template:`
      <div class="sb-col">
        <div class="sb-label">size</div>
        <div class="sb-row" style="gap:24px;align-items:flex-end">
          <div v-for="s in ['xs','sm','md','lg','xl','2x','3x']" :key="s" style="display:flex;flex-direction:column;align-items:center;gap:6px">
            <MIcon name="bell" :size="s" />
            <code class="fd-value">{{ s }}</code>
          </div>
        </div>
        <div class="sb-label">type (Font Awesome weight)</div>
        <div class="sb-row" style="gap:24px">
          <span class="flex items-center gap-2"><MIcon name="star" size="lg" /> <code class="fd-value">fal (default)</code></span>
          <span class="flex items-center gap-2"><MIcon type="fas" name="star" size="lg" style="color:var(--secondary-yellow)" /> <code class="fd-value">type="fas"</code></span>
          <span class="flex items-center gap-2"><MIcon type="fas" name="check-circle" size="lg" style="color:var(--secondary-green)" /> <code class="fd-value">fas check-circle</code></span>
        </div>
        <div class="sb-label">rotate · flip · spin</div>
        <div class="sb-row" style="gap:24px">
          <span class="flex items-center gap-2"><MIcon name="chevron-right" rotate="90" size="lg" /><code class="fd-value">rotate="90"</code></span>
          <span class="flex items-center gap-2"><MIcon name="arrow-right" flip="horizontal" size="lg" /><code class="fd-value">flip="horizontal"</code></span>
          <span class="flex items-center gap-2"><MIcon name="spinner" spin size="lg" /><code class="fd-value">spin</code></span>
        </div>
        <div class="sb-label">colour follows text (currentColor)</div>
        <div class="sb-row" style="gap:24px">
          <span class="text-neutral-light flex items-center gap-1"><MIcon name="clock" /> 2h ago</span>
          <span class="text-error flex items-center gap-1"><MIcon name="exclamation-circle" /> SLA breached</span>
          <span class="text-success flex items-center gap-1"><MIcon name="check" /> Resolved</span>
          <span class="text-page-link flex items-center gap-1"><MIcon name="external-link" /> Open in new tab</span>
        </div>
      </div>`})},P=[`Explorer`,`SizesAndStates`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MIcon },
    setup() {
      const all = collectIcons()
      const query = ref('')
      const set = ref('all')
      const size = ref('lg')
      const limit = ref(PAGE)
      const copied = ref('')
      const counts = computed(() =>
        all.reduce((acc, i) => ((acc[i.set] = (acc[i.set] || 0) + 1), acc), { all: all.length })
      )
      const filtered = computed(() => {
        const q = query.value.trim().toLowerCase()
        return all.filter((i) => (set.value === 'all' || i.set === set.value) && (!q || i.name.includes(q)))
      })
      const visible = computed(() => filtered.value.slice(0, limit.value))
      const copy = async (icon) => {
        await copyText(icon.snippet)
        copied.value = icon.set + icon.name
        successToast(\`Copied \${icon.snippet}\`)
      }
      const sets = ['all', 'lucide', 'fal', 'far', 'fas', 'fad']
      return { all, query, set, size, limit, filtered, visible, counts, copy, copied, sets, SET_LABEL, PAGE }
    },
    template: \`
      <div>
        <div class="fd-toolbar">
          <MInput v-model="query" placeholder="Search icons — e.g. user, chevron, ticket" style="max-width:320px" allow-clear data-testid="icon-search" @update:model-value="limit = PAGE" />
          <div class="flex flex-wrap gap-1">
            <button v-for="s in sets" :key="s" type="button" class="fd-pill" :data-set="s"
                    :style="set === s ? 'background:var(--primary);color:var(--primary-contrast-text, var(--page-background-color));cursor:pointer;border:0' : 'cursor:pointer;border:0'"
                    @click="set = s; limit = PAGE">
              {{ s === 'all' ? 'All' : SET_LABEL[s] }} · {{ counts[s] || 0 }}
            </button>
          </div>
          <div class="flex flex-wrap gap-1 items-center">
            <span class="fd-caption">Size</span>
            <button v-for="s in ['sm','md','lg','xl','2x']" :key="s" type="button" class="fd-pill"
                    :style="size === s ? 'background:var(--neutral-lighter);color:var(--page-text-color);cursor:pointer;border:0;font-weight:600' : 'cursor:pointer;border:0'"
                    @click="size = s">{{ s }}</button>
          </div>
        </div>
        <p class="fd-caption" data-testid="icon-count" style="margin:-4px 0 12px">{{ filtered.length }} of {{ all.length }} icons · click to copy</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px">
          <button v-for="i in visible" :key="i.set + i.name" type="button" :title="i.snippet" :data-icon="i.name"
                  class="icon-tile"
                  :style="{
                    display:'flex',flexDirection:'column',alignItems:'center',gap:'8px',padding:'14px 6px 10px',cursor:'pointer',
                    border:'1px solid ' + (copied === i.set + i.name ? 'var(--secondary-green)' : 'var(--border-color)'),
                    borderRadius:'8px',background:'var(--page-background-color)',color:'var(--page-text-color)',minWidth:0
                  }"
                  @click="copy(i)">
            <MIcon :name="i.name" :type="i.type" :size="size" />
            <span style="font-size:11px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ i.name }}</span>
            <span style="font-size:9.6px;color:var(--neutral-regular);text-transform:uppercase;letter-spacing:.04em">{{ SET_LABEL[i.set] }}</span>
          </button>
        </div>
        <div v-if="filtered.length > visible.length" style="text-align:center;margin-top:16px">
          <MButton variant="default" @click="limit += PAGE * 2">Show more ({{ filtered.length - visible.length }} left)</MButton>
        </div>
        <FlotoNoData v-if="!filtered.length"><template #message>No icon matches “{{ query }}”</template></FlotoNoData>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const count = await canvas.findByTestId('icon-count')
    const total = () => Number(count.textContent.split(' of ')[1].split(' ')[0])
    const shown = () => Number(count.textContent.split(' of ')[0])
    await waitFor(() => expect(total()).toBeGreaterThan(200))
    const input = canvasElement.querySelector('[data-testid="icon-search"] input, input[data-testid="icon-search"]') || canvasElement.querySelector('input')
    await userEvent.type(input, 'chevron')
    await waitFor(() => expect(shown()).toBeLessThan(total()))
    await expect(shown()).toBeGreaterThan(0)
    await expect(canvasElement.querySelector('[data-icon="chevron-down"]')).toBeTruthy()
  },
}`,...M.parameters?.docs?.source},description:{story:`Searchable catalogue of every registered icon.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Sizes & props',
  tags: ['!dev'],
  render: () => ({
    components: { MIcon },
    template: \`
      <div class="sb-col">
        <div class="sb-label">size</div>
        <div class="sb-row" style="gap:24px;align-items:flex-end">
          <div v-for="s in ['xs','sm','md','lg','xl','2x','3x']" :key="s" style="display:flex;flex-direction:column;align-items:center;gap:6px">
            <MIcon name="bell" :size="s" />
            <code class="fd-value">{{ s }}</code>
          </div>
        </div>
        <div class="sb-label">type (Font Awesome weight)</div>
        <div class="sb-row" style="gap:24px">
          <span class="flex items-center gap-2"><MIcon name="star" size="lg" /> <code class="fd-value">fal (default)</code></span>
          <span class="flex items-center gap-2"><MIcon type="fas" name="star" size="lg" style="color:var(--secondary-yellow)" /> <code class="fd-value">type="fas"</code></span>
          <span class="flex items-center gap-2"><MIcon type="fas" name="check-circle" size="lg" style="color:var(--secondary-green)" /> <code class="fd-value">fas check-circle</code></span>
        </div>
        <div class="sb-label">rotate · flip · spin</div>
        <div class="sb-row" style="gap:24px">
          <span class="flex items-center gap-2"><MIcon name="chevron-right" rotate="90" size="lg" /><code class="fd-value">rotate="90"</code></span>
          <span class="flex items-center gap-2"><MIcon name="arrow-right" flip="horizontal" size="lg" /><code class="fd-value">flip="horizontal"</code></span>
          <span class="flex items-center gap-2"><MIcon name="spinner" spin size="lg" /><code class="fd-value">spin</code></span>
        </div>
        <div class="sb-label">colour follows text (currentColor)</div>
        <div class="sb-row" style="gap:24px">
          <span class="text-neutral-light flex items-center gap-1"><MIcon name="clock" /> 2h ago</span>
          <span class="text-error flex items-center gap-1"><MIcon name="exclamation-circle" /> SLA breached</span>
          <span class="text-success flex items-center gap-1"><MIcon name="check" /> Resolved</span>
          <span class="text-page-link flex items-center gap-1"><MIcon name="external-link" /> Open in new tab</span>
        </div>
      </div>\`,
  }),
}`,...N.parameters?.docs?.source},description:{story:`Sizes and the transform props MIcon supports.`,...N.parameters?.docs?.description}}}}));F();export{M as Explorer,N as SizesAndStates,P as __namedExportsOrder,k as default,F as n,C as t};