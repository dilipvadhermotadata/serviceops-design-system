import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{c as t,l as n,n as r,s as i}from"./blocks-C07icwtd.js";import{i as a}from"./react-CTu1bdxn.js";import{s as o}from"./chunk-242VQQM5-DYVAZ2fK.js";import{t as s}from"./mdx-react-shim-DtoZ3pii.js";import{i as c,r as l,t as u}from"./DocTable-CWfT-TMc.js";import{CreateIncident as d,Prefilled as f,n as p,t as m}from"./FormPage.stories-DPhLh0Nk.js";function h(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(i,{of:m}),`
`,(0,_.jsx)(n.h1,{id:`form-page`,children:`Form Page`}),`
`,(0,_.jsxs)(n.p,{children:[`A full-page create form — here `,(0,_.jsx)(n.em,{children:`Create Incident`}),`. Use this composition for any "create / edit a record" screen
that is too large for a drawer. For 1–4 fields, use a drawer or modal form instead.`]}),`
`,(0,_.jsx)(r,{of:d,sourceState:`none`}),`
`,(0,_.jsxs)(n.p,{children:[`The `,(0,_.jsx)(n.strong,{children:`Interactions`}),` panel replays the test: an empty submit shows inline errors, then the subject and priority
are filled and the form submits.`]}),`
`,(0,_.jsx)(n.h2,{id:`anatomy`,children:`Anatomy`}),`
`,(0,_.jsx)(l,{rows:[[`Region`,`Component`,`Notes`],[`Header`,"`FlotoPageHeader` with `back-link` and `use-divider`",`Title is the action ("Create Incident"), not the module name.`],[`Form`,"`FlotoForm` → `MForm` (vertical layout)",'Wraps vee-validate. `@submit` fires **only** when every field is valid; otherwise the standard "Validation failed" notification appears.'],[`Fields`,"`FlotoFormItem`",'Without a slot it renders an `MInput` (`type="textarea"` for long text). Pass `rules` ("required", "max:200" …) and the label; the asterisk is automatic.'],[`Pickers`,"`FlotoPriorityPicker`, `FlotoStatusPicker`, `FlotoUrgencyPicker`, `FlotoImpactPicker`, `FlotoTechnicianGroupPicker`, `FlotoTechnicianPicker`","Put the picker in the `FlotoFormItem` default slot and bind the **same** value to both (`v-model` on each) so the item can validate it. Use `as-input` so pickers look like fields."],[`Columns`,'`MRow` / `MCol :size="6"`',"Two columns for short fields; full width (`12`) for subject and description. Main form 8 cols, helper panel 4."],[`Actions`,"`#submit` slot of `FlotoForm`",'Right-aligned; secondary (`variant="default"`) first, primary last. Primary has `type="submit"` and `:loading` while saving.']]}),`
`,(0,_.jsx)(n.pre,{children:(0,_.jsx)(n.code,{className:`language-vue`,children:`<FlotoForm @submit="save">
  <MRow :gutter="16">
    <MCol :size="12">
      <FlotoFormItem v-model="form.subject" label="Subject" rules="required|max:200" />
    </MCol>
    <MCol :size="6">
      <FlotoFormItem v-model="form.priorityId" label="Priority" rules="required">
        <FlotoPriorityPicker v-model="form.priorityId" as-input />
      </FlotoFormItem>
    </MCol>
  </MRow>
  <template #submit>
    <div class="flex justify-end gap-2">
      <MButton variant="default" @click="cancel">Cancel</MButton>
      <MButton type="submit" :loading="saving">Create Incident</MButton>
    </div>
  </template>
</FlotoForm>
`})}),`
`,(0,_.jsx)(n.h2,{id:`pre-filled-edit`,children:`Pre-filled (edit)`}),`
`,(0,_.jsx)(t,{of:f}),`
`,(0,_.jsx)(n.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,_.jsxs)(n.ul,{children:[`
`,(0,_.jsxs)(n.li,{children:[(0,_.jsx)(n.strong,{children:`Validate on submit, then live.`}),` `,(0,_.jsx)(n.code,{children:`FlotoFormItem`}),` validates aggressively once touched; don't add a separate
"check" button. Disable submit only while saving — never to hide why the form is invalid.`]}),`
`,(0,_.jsxs)(n.li,{children:[(0,_.jsx)(n.strong,{children:`Required first.`}),` Order fields by how often they are filled: subject, description, classification
(priority/urgency/impact), then assignment.`]}),`
`,(0,_.jsxs)(n.li,{children:[(0,_.jsx)(n.strong,{children:`Defaults.`}),` Pickers emit `,(0,_.jsx)(n.code,{children:`set-default-value`}),` and select the admin-configured default (e.g. status `,(0,_.jsx)(n.em,{children:`Open`}),`).
Don't hard-code defaults in the page.`]}),`
`,(0,_.jsxs)(n.li,{children:[(0,_.jsx)(n.strong,{children:`Labels`}),` are nouns in Title Case ("Technician Group"); placeholders give an example, not the label again.`]}),`
`,(0,_.jsxs)(n.li,{children:[(0,_.jsx)(n.strong,{children:`Success`}),` is a toast ("Incident INC-1042 created") and navigation to the new record. `,(0,_.jsx)(n.strong,{children:`Failure`}),` from the
server is a notification with the server's `,(0,_.jsx)(n.code,{children:`userMessage`}),`; keep the user's input.`]}),`
`,(0,_.jsxs)(n.li,{children:[(0,_.jsx)(n.strong,{children:`Loading the form`}),` (edit) — wrap it in `,(0,_.jsx)(n.code,{children:`FlotoContentLoader skeleton="form"`}),` (see `,(0,_.jsx)(n.em,{children:`Empty, Loading & Error States`}),`).`]}),`
`,(0,_.jsxs)(n.li,{children:[(0,_.jsx)(n.strong,{children:`Library rules.`}),` The vee-validate rules are registered by the product's `,(0,_.jsx)(n.code,{children:`src/validations.js`}),`. The product
loads it in `,(0,_.jsx)(n.code,{children:`main.js`}),`; in a story import it once: `,(0,_.jsx)(n.code,{children:`import '@/validations'`}),`.`]}),`
`]}),`
`,(0,_.jsxs)(u,{tone:`info`,title:`Note:`,children:[(0,_.jsx)(n.code,{children:`FlotoForm`}),` provides `,(0,_.jsx)(n.code,{children:`validate`}),`, `,(0,_.jsx)(n.code,{children:`validateSilently`}),`, `,(0,_.jsx)(n.code,{children:`submit`}),` and `,(0,_.jsx)(n.code,{children:`reset`}),` to its slots and via a template ref, so a custom footer can call them directly (e.g. "Save and add another").`]})]})}function g(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;e((()=>{_=o(),s(),n(),c(),p()}))();export{g as default};