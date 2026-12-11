import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,N as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{n as s,t as c}from"./VariantSheet-D-YiejSQ.js";import{n as l,t as u}from"./variant-items-BNO6Iy1r.js";import{n as d,t as f}from"./wait-for-icons-BPXHTV99.js";import{n as p,t as m}from"./Icon-CjAzJnJf.js";var h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;e((()=>{n(),a(),s(),u(),f(),p(),t(),{expect:h,userEvent:g,within:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/Icon`,loaders:[d],component:m,argTypes:{name:{control:`text`,description:"Glyph name, e.g. `pencil`, `lucide-plus`, `circle-notch`"},type:{control:`inline-radio`,options:[`fal`,`far`,`fas`,`fad`],description:"Font Awesome weight. Only `fal` (default) resolves through the Lucide registry."},size:{control:`select`,options:[`xs`,`sm`,`small`,`md`,`lg`,`xl`,`2x`,`3x`,`5x`],description:"`md` = 16px (1rem). `lg`/`xl`/`2x`… are multiples of the surrounding font size."},rotate:{control:`inline-radio`,options:[void 0,`90`,`180`,`270`],description:`Rotation in degrees`},flip:{control:`inline-radio`,options:[void 0,`horizontal`,`vertical`,`both`]},spin:{control:`boolean`,description:`Continuous rotation — **Font Awesome glyphs only** (Lucide ignores it)`},pulse:{control:`boolean`,description:`8-step rotation — Font Awesome only`},fixedWidth:{control:`boolean`,description:`Equal-width box so icons align in lists — Font Awesome only`},border:{control:`boolean`,description:`Font Awesome border — Font Awesome only`},transform:{control:`text`,description:"Font Awesome power-transform, e.g. `shrink-2 right-4` — Font Awesome only"},strokeWidth:{control:{type:`number`,min:1,max:3,step:.25},description:`Lucide stroke width (default 2)`}},args:{name:`pencil`,type:`fal`,size:`xl`,spin:!1,pulse:!1,fixedWidth:!1,border:!1,strokeWidth:2},render:e=>({components:{MIcon:m},setup:()=>({args:e}),template:`<span class="text-primary"><MIcon v-bind="args" /></span>`}),parameters:{docs:{description:{component:'`MIcon` renders every glyph in the product. With the default `type="fal"`\nthe name is first looked up in the **Lucide** registry (`src/assets/icons/lucide.js`)\nand only falls back to Font Awesome Pro Light when Lucide has no match, so\nlegacy names such as `pencil`, `trash-alt` or `cog` render as Lucide glyphs.\n`fas` / `far` / `fad` always render Font Awesome (filled stars, status dots).\nUse it for every icon; do not inline SVGs or size icons with CSS — use `size`.'}}}},b={},x={Actions:[`pencil`,`trash-alt`,`copy`,`plus`,`plus-circle`,`times`,`times-circle`,`check`,`check-circle`,`sync`,`undo`,`redo`,`archive`],"Files & data":[`download`,`upload`,`file-export`,`file-import`,`file-archive`,`paperclip`,`print`,`filter`,`search`,`search-plus`],Navigation:[`chevron-down`,`chevron-right`,`chevron-left`,`chevron-up`,`external-link`,`ellipsis-v`,`ellipsis-h`,`arrow-right`],Status:[`info-circle`,`exclamation-triangle`,`exclamation-circle`,`history`,`clock`,`calendar`,`bell`,`bell-slash`,`eye`],"People & security":[`user`,`users`,`user-plus`,`lock`,`unlock-alt`,`key`,`cog`,`envelope`,`building`],"Lucide (lucide-*)":[`lucide-plus`,`lucide-search`,`lucide-square-pen`,`lucide-trash-2`,`lucide-x`,`lucide-clock`,`lucide-pin`,`lucide-paperclip`,`lucide-more-vertical`,`lucide-ticket`,`lucide-sparkles`,`lucide-mail`,`lucide-user`,`lucide-tag`]},S={render:()=>({components:{MIcon:m},setup(){let e=r(``);return{query:e,groups:o(()=>Object.entries(x).map(([t,n])=>[t,n.filter(t=>t.includes(e.value.trim().toLowerCase()))]).filter(([,e])=>e.length))}},template:`
      <div style="max-width:900px">
        <div style="width:320px" class="mb-3">
          <MInput v-model="query" placeholder="Search icons, e.g. trash" allow-clear aria-label="Search icons">
            <template #prefix><MIcon name="search" /></template>
          </MInput>
        </div>
        <div v-if="!groups.length" class="sb-label" data-testid="no-icons">No icon matches “{{ query }}”</div>
        <template v-for="[group, names] in groups" :key="group">
          <div class="sb-label">{{ group }}</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px">
            <div v-for="n in names" :key="n" class="sb-frame" data-testid="icon-tile"
                 style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 4px">
              <MIcon :name="n" size="lg" />
              <code style="font-size:11px">{{ n }}</code>
            </div>
          </div>
        </template>
      </div>`})},C={...S,play:async({canvasElement:e})=>{let t=_(e),n=t.getAllByTestId(`icon-tile`).length;await g.type(t.getByPlaceholderText(/search icons/i),`trash`),await v(()=>h(t.getAllByTestId(`icon-tile`).length).toBeLessThan(n)),await h(t.getByText(`trash-alt`)).toBeInTheDocument(),await h(t.getByText(`lucide-trash-2`)).toBeInTheDocument()}},w={render:()=>({components:{MIcon:m},setup:()=>({sizes:[`xs`,`sm`,`md`,`lg`,`xl`,`2x`,`3x`]}),template:`
      <div class="sb-row" style="align-items:flex-end;gap:24px">
        <div v-for="s in sizes" :key="s" class="sb-col" style="align-items:center;gap:6px">
          <MIcon name="bell" :size="s" />
          <code style="font-size:11px">{{ s }}</code>
        </div>
      </div>`})},T={render:()=>({components:{MIcon:m},template:`
      <div class="sb-col">
        <div class="sb-label">fal → Lucide registry</div>
        <div class="sb-row" style="gap:20px">
          <MIcon name="cog" size="xl" /><MIcon name="trash-alt" size="xl" /><MIcon name="pencil" size="xl" /><MIcon name="lucide-ticket" size="xl" />
        </div>
        <div class="sb-label">fal → Font Awesome Light fallback (no Lucide match)</div>
        <div class="sb-row" style="gap:20px">
          <MIcon name="circle-notch" size="xl" /><MIcon name="headphones-alt" size="xl" /><MIcon name="project-diagram" size="xl" /><MIcon name="bullhorn" size="xl" />
        </div>
        <div class="sb-label">fas — Font Awesome Solid</div>
        <div class="sb-row" style="gap:20px">
          <MIcon type="fas" name="star" size="xl" style="color:var(--secondary-yellow, #f5a623)" />
          <MIcon type="fas" name="check-circle" size="xl" style="color:var(--secondary-green, #2bb673)" />
          <MIcon type="fas" name="times-circle" size="xl" style="color:var(--secondary-red, #e5484d)" />
          <MIcon type="fas" name="wrench" size="xl" />
        </div>
        <div class="sb-label">Lucide stroke width</div>
        <div class="sb-row" style="gap:20px">
          <MIcon name="lucide-search" size="2x" :stroke-width="1" />
          <MIcon name="lucide-search" size="2x" :stroke-width="1.5" />
          <MIcon name="lucide-search" size="2x" />
          <MIcon name="lucide-search" size="2x" :stroke-width="2.5" />
        </div>
      </div>`})},E={render:()=>({components:{MIcon:m},setup:()=>({rotations:[void 0,`90`,`180`,`270`],flips:[void 0,`horizontal`,`vertical`,`both`]}),template:`
      <div class="sb-col">
        <div class="sb-label">rotate</div>
        <div class="sb-row" style="gap:24px">
          <div v-for="r in rotations" :key="'r'+r" class="sb-col" style="align-items:center;gap:6px">
            <MIcon name="arrow-right" size="xl" :rotate="r" />
            <code style="font-size:11px">{{ r || 'none' }}</code>
          </div>
        </div>
        <div class="sb-label">flip</div>
        <div class="sb-row" style="gap:24px">
          <div v-for="f in flips" :key="'f'+f" class="sb-col" style="align-items:center;gap:6px">
            <MIcon name="external-link" size="xl" :flip="f" />
            <code style="font-size:11px">{{ f || 'none' }}</code>
          </div>
        </div>
      </div>`})},D={render:()=>({components:{MIcon:m},template:`
      <div class="sb-row" style="gap:24px">
        <span class="sb-row" style="gap:8px"><MIcon name="circle-notch" size="xl" spin /> Loading tickets…</span>
        <span class="sb-row" style="gap:8px"><MIcon name="circle-notch" size="xl" pulse /> pulse</span>
        <span class="sb-row" style="gap:8px"><MIcon name="sync" size="xl" spin /> sync (Lucide, static)</span>
      </div>`})},O={render:()=>({components:{MIcon:m},template:`
      <div class="sb-col" style="gap:8px">
        <span><MIcon name="exclamation-triangle" class="mr-1" style="color:var(--secondary-orange, #f58518)" /> SLA breaches in 2h for <b>INC-1042</b></span>
        <span class="text-primary"><MIcon name="user" class="mr-1" /> Assigned to Aarav Shah</span>
        <span style="color:var(--neutral-regular)"><MIcon name="clock" class="mr-1" /> Updated 5 minutes ago</span>
      </div>`})},k=[`xs`,`small`,`sm`,`md`,`lg`,`xl`,`2x`,`3x`,`5x`,`7x`,`10x`],A=e=>i(`span`,{class:`text-primary`},[e]),j=c({component:m,name:`MIcon`,base:{name:`pencil`},wrap:A,intro:`Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not a size/prop MIcon maps (Lucide glyphs then fall back to 1rem).`,sections:[{title:`size (Lucide glyph: pencil)`,prop:`size`,default:`md`,values:k},{title:`size (Font Awesome glyph: fas star)`,hint:`same sizes on a Font Awesome icon; counts are the same prop`,items:k.map(e=>({label:e,props:{name:`star`,type:`fas`,size:e}}))},{title:`type (Font Awesome weight)`,hint:`only fal resolves through Lucide. far has no glyphs registered and fad only "circle", so they render blank for most names`,prop:`type`,default:`fal`,values:[`fal`,`far`,`fas`,`fad`],props:{name:`circle`,size:`xl`}},{prop:`spin`,default:`false`,values:[!1,!0],props:{name:`circle-notch`,type:`fal`,size:`xl`}},{prop:`fixedWidth`,default:`false`,values:[!1,!0],props:{name:`star`,type:`fas`,size:`xl`}},{prop:`rotate`,values:[`90`,`180`,`270`],props:{size:`xl`}},{title:`flip`,items:l(`MIcon`,`flip`,[`horizontal`,`vertical`,`both`],{propsFor:e=>({flip:e,size:`xl`})})},{title:`pulse`,items:l(`MIcon`,`pulse`,[!1,!0],{default:`false`,propsFor:e=>({pulse:e,name:`spinner`,type:`fal`,size:`xl`})})},{title:`border`,items:l(`MIcon`,`border`,[!1,!0],{default:`false`,propsFor:e=>({border:e,name:`star`,type:`fas`,size:`xl`})})},{title:`strokeWidth (Lucide)`,prop:`strokeWidth`,default:`2`,values:[`1`,`1.5`,`2`,`2.5`,`2.75`,`3`],props:{size:`xl`}},{title:`variant`,hint:`not a prop of MIcon: falls through as an HTML attribute and does nothing`,prop:`variant`,values:[],props:{size:`xl`}}]}),M=[`Playground`,`Gallery`,`GallerySearch`,`Sizes`,`LucideVsFontAwesome`,`RotateAndFlip`,`Spin`,`InlineWithText`,`AllVariants`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MIcon },
    setup() {
      const query = ref('')
      const groups = computed(() =>
        Object.entries(GALLERY)
          .map(([group, names]) => [group, names.filter((n) => n.includes(query.value.trim().toLowerCase()))])
          .filter(([, names]) => names.length),
      )
      return { query, groups }
    },
    template: \`
      <div style="max-width:900px">
        <div style="width:320px" class="mb-3">
          <MInput v-model="query" placeholder="Search icons, e.g. trash" allow-clear aria-label="Search icons">
            <template #prefix><MIcon name="search" /></template>
          </MInput>
        </div>
        <div v-if="!groups.length" class="sb-label" data-testid="no-icons">No icon matches “{{ query }}”</div>
        <template v-for="[group, names] in groups" :key="group">
          <div class="sb-label">{{ group }}</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px">
            <div v-for="n in names" :key="n" class="sb-frame" data-testid="icon-tile"
                 style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 4px">
              <MIcon :name="n" size="lg" />
              <code style="font-size:11px">{{ n }}</code>
            </div>
          </div>
        </template>
      </div>\`,
  }),
}`,...S.parameters?.docs?.source},description:{story:"Searchable gallery of commonly used icon names. Type part of a name to filter;\nthe label under each glyph is the exact `name` to pass.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...Gallery,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const all = canvas.getAllByTestId('icon-tile').length
    await userEvent.type(canvas.getByPlaceholderText(/search icons/i), 'trash')
    await waitFor(() => expect(canvas.getAllByTestId('icon-tile').length).toBeLessThan(all))
    await expect(canvas.getByText('trash-alt')).toBeInTheDocument()
    await expect(canvas.getByText('lucide-trash-2')).toBeInTheDocument()
  },
}`,...C.parameters?.docs?.source},description:{story:`Interaction test: typing in the search box narrows the gallery.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MIcon },
    setup: () => ({ sizes: ['xs', 'sm', 'md', 'lg', 'xl', '2x', '3x'] }),
    template: \`
      <div class="sb-row" style="align-items:flex-end;gap:24px">
        <div v-for="s in sizes" :key="s" class="sb-col" style="align-items:center;gap:6px">
          <MIcon name="bell" :size="s" />
          <code style="font-size:11px">{{ s }}</code>
        </div>
      </div>\`,
  }),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MIcon },
    template: \`
      <div class="sb-col">
        <div class="sb-label">fal → Lucide registry</div>
        <div class="sb-row" style="gap:20px">
          <MIcon name="cog" size="xl" /><MIcon name="trash-alt" size="xl" /><MIcon name="pencil" size="xl" /><MIcon name="lucide-ticket" size="xl" />
        </div>
        <div class="sb-label">fal → Font Awesome Light fallback (no Lucide match)</div>
        <div class="sb-row" style="gap:20px">
          <MIcon name="circle-notch" size="xl" /><MIcon name="headphones-alt" size="xl" /><MIcon name="project-diagram" size="xl" /><MIcon name="bullhorn" size="xl" />
        </div>
        <div class="sb-label">fas — Font Awesome Solid</div>
        <div class="sb-row" style="gap:20px">
          <MIcon type="fas" name="star" size="xl" style="color:var(--secondary-yellow, #f5a623)" />
          <MIcon type="fas" name="check-circle" size="xl" style="color:var(--secondary-green, #2bb673)" />
          <MIcon type="fas" name="times-circle" size="xl" style="color:var(--secondary-red, #e5484d)" />
          <MIcon type="fas" name="wrench" size="xl" />
        </div>
        <div class="sb-label">Lucide stroke width</div>
        <div class="sb-row" style="gap:20px">
          <MIcon name="lucide-search" size="2x" :stroke-width="1" />
          <MIcon name="lucide-search" size="2x" :stroke-width="1.5" />
          <MIcon name="lucide-search" size="2x" />
          <MIcon name="lucide-search" size="2x" :stroke-width="2.5" />
        </div>
      </div>\`,
  }),
}`,...T.parameters?.docs?.source},description:{story:'Lucide (default `fal`) vs Font Awesome weights. Filled glyphs such as the\nfavourite star need `type="fas"` — Lucide has no filled equivalent.',...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MIcon },
    setup: () => ({ rotations: [undefined, '90', '180', '270'], flips: [undefined, 'horizontal', 'vertical', 'both'] }),
    template: \`
      <div class="sb-col">
        <div class="sb-label">rotate</div>
        <div class="sb-row" style="gap:24px">
          <div v-for="r in rotations" :key="'r'+r" class="sb-col" style="align-items:center;gap:6px">
            <MIcon name="arrow-right" size="xl" :rotate="r" />
            <code style="font-size:11px">{{ r || 'none' }}</code>
          </div>
        </div>
        <div class="sb-label">flip</div>
        <div class="sb-row" style="gap:24px">
          <div v-for="f in flips" :key="'f'+f" class="sb-col" style="align-items:center;gap:6px">
            <MIcon name="external-link" size="xl" :flip="f" />
            <code style="font-size:11px">{{ f || 'none' }}</code>
          </div>
        </div>
      </div>\`,
  }),
}`,...E.parameters?.docs?.source},description:{story:`Rotate and flip work for both Lucide (via CSS transform) and Font Awesome.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MIcon },
    template: \`
      <div class="sb-row" style="gap:24px">
        <span class="sb-row" style="gap:8px"><MIcon name="circle-notch" size="xl" spin /> Loading tickets…</span>
        <span class="sb-row" style="gap:8px"><MIcon name="circle-notch" size="xl" pulse /> pulse</span>
        <span class="sb-row" style="gap:8px"><MIcon name="sync" size="xl" spin /> sync (Lucide, static)</span>
      </div>\`,
  }),
}`,...D.parameters?.docs?.source},description:{story:"Spinning indicators. `spin`/`pulse` are Font Awesome features, so use a\nglyph Lucide does not shadow (e.g. `circle-notch`). `sync` resolves to Lucide\nand will **not** spin.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MIcon },
    template: \`
      <div class="sb-col" style="gap:8px">
        <span><MIcon name="exclamation-triangle" class="mr-1" style="color:var(--secondary-orange, #f58518)" /> SLA breaches in 2h for <b>INC-1042</b></span>
        <span class="text-primary"><MIcon name="user" class="mr-1" /> Assigned to Aarav Shah</span>
        <span style="color:var(--neutral-regular)"><MIcon name="clock" class="mr-1" /> Updated 5 minutes ago</span>
      </div>\`,
  }),
}`,...O.parameters?.docs?.source},description:{story:"Icons inherit `color` and sit on the text baseline next to labels.",...O.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`allVariants({
  component: MIcon,
  name: 'MIcon',
  base: { name: 'pencil' },
  wrap: onPrimary,
  intro:
    'Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not a size/prop MIcon maps (Lucide glyphs then fall back to 1rem).',
  sections: [
    { title: 'size (Lucide glyph: pencil)', prop: 'size', default: 'md', values: ICON_SIZES },
    {
      title: 'size (Font Awesome glyph: fas star)',
      hint: 'same sizes on a Font Awesome icon; counts are the same prop',
      items: ICON_SIZES.map((s) => ({ label: s, props: { name: 'star', type: 'fas', size: s } })),
    },
    {
      title: 'type (Font Awesome weight)',
      hint: 'only fal resolves through Lucide. far has no glyphs registered and fad only "circle", so they render blank for most names',
      prop: 'type',
      default: 'fal',
      values: ['fal', 'far', 'fas', 'fad'],
      props: { name: 'circle', size: 'xl' },
    },
    { prop: 'spin', default: 'false', values: [false, true], props: { name: 'circle-notch', type: 'fal', size: 'xl' } },
    { prop: 'fixedWidth', default: 'false', values: [false, true], props: { name: 'star', type: 'fas', size: 'xl' } },
    { prop: 'rotate', values: ['90', '180', '270'], props: { size: 'xl' } },
    { title: 'flip', items: itemsFor('MIcon', 'flip', ['horizontal', 'vertical', 'both'], { propsFor: (v) => ({ flip: v, size: 'xl' }) }) },
    { title: 'pulse', items: itemsFor('MIcon', 'pulse', [false, true], { default: 'false', propsFor: (v) => ({ pulse: v, name: 'spinner', type: 'fal', size: 'xl' }) }) },
    { title: 'border', items: itemsFor('MIcon', 'border', [false, true], { default: 'false', propsFor: (v) => ({ border: v, name: 'star', type: 'fas', size: 'xl' }) }) },
    { title: 'strokeWidth (Lucide)', prop: 'strokeWidth', default: '2', values: ['1', '1.5', '2', '2.5', '2.75', '3'], props: { size: 'xl' } },
    {
      title: 'variant',
      hint: 'not a prop of MIcon: falls through as an HTML attribute and does nothing',
      prop: 'variant',
      values: [],
      props: { size: 'xl' },
    },
  ],
})`,...j.parameters?.docs?.source},description:{story:`Every size, type and option, with how often the product uses each one (usage.json).`,...j.parameters?.docs?.description}}}}))();export{j as AllVariants,S as Gallery,C as GallerySearch,O as InlineWithText,T as LucideVsFontAwesome,b as Playground,E as RotateAndFlip,w as Sizes,D as Spin,M as __namedExportsOrder,y as default};