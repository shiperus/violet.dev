import { config, collection, singleton, fields } from '@keystatic/core';

export default config({
  storage: import.meta.env.PROD
    ? { kind: 'github', repo: 'shiperus/violet.dev' }
    : { kind: 'local' },

  ui: { brand: { name: 'violet.dev' } },

  collections: {
    projects: collection({
      label: 'Projects',
      slugField: 'title',                      // the title becomes the filename: "Violet Scout" → violet-scout.mdoc
      path: 'src/content/projects/*',
      format: { contentField: 'body' },        // body = the Markdoc content; everything else = frontmatter
      entryLayout: 'content',
      schema: {
        title:      fields.slug({ name: { label: 'Title' } }),
        category:   fields.select({
                      label: 'Category', defaultValue: 'android',
                      options: [
                        { label: 'Android', value: 'android' },
                        { label: 'AI & automation', value: 'ai' },
                        { label: 'Game', value: 'game' },
                        { label: 'Developer tools', value: 'tools' },
                      ] }),
        summary:    fields.text({ label: 'Card summary', multiline: true, validation: { length: { min: 1, max: 280 } } }),
        stack:      fields.array(fields.text({ label: 'Tech' }), { label: 'Stack', itemLabel: p => p.value }),
        cover:      fields.image({ label: 'Cover', directory: 'public/projects', publicPath: '/projects/' }),
        coverAlt:   fields.text({ label: 'Cover description (for screen readers; shown if there is no cover)' }),
        status:     fields.text({ label: 'Status (e.g. "Open source", "In development")' }),
        github:     fields.url({ label: 'GitHub URL' }),
        demo:       fields.url({ label: 'Demo / Play Store URL' }),
        agentBuilt: fields.checkbox({ label: 'Agent-built', defaultValue: false }),
        featured:   fields.checkbox({ label: 'Show on home page', defaultValue: true }),
        draft:      fields.checkbox({ label: 'Draft (hidden from site)', defaultValue: false }),
        order:      fields.integer({ label: 'Order on home page (lower = first)', defaultValue: 10 }),
        intro:      fields.text({ label: 'Project intro (sentence under the title)', multiline: true }),
        year:       fields.text({ label: 'Year' }),
        facts:      fields.array(
                      fields.object({
                        label: fields.text({ label: 'Label (e.g. Role)' }),
                        value: fields.text({ label: 'Value (e.g. Solo: design, architecture, code)' }),
                      }),
                      { label: 'Project facts', itemLabel: p => `${p.fields.label.value}: ${p.fields.value.value}` },
                    ),
        screenshots: fields.array(
                      fields.object({
                        image:   fields.image({ label: 'Image', directory: 'public/projects', publicPath: '/projects/' }),
                        caption: fields.text({ label: 'Caption' }),
                      }),
                      { label: 'Project screenshots', itemLabel: p => p.fields.caption.value || 'Screenshot' },
                    ),
        body:       fields.markdoc({ label: 'Project details' }),
      },
    }),
  },

  singletons: {
    profile: singleton({
      label: 'Profile',
      path: 'src/content/profile',             // → src/content/profile.yaml
      schema: {
        headline:     fields.text({ label: 'Headline' }),
        intro:        fields.text({ label: 'Intro', multiline: true }),
        availability: fields.text({ label: 'Availability line' }),
        email:        fields.text({ label: 'Email' }),
        linkedin:     fields.url({ label: 'LinkedIn URL' }),
        github:       fields.url({ label: 'GitHub URL' }),
        cv:           fields.text({ label: 'CV link (a file in public/, e.g. /cv.pdf, or a full URL)' }),
      },
    }),

    experience: singleton({
      label: 'Experience',
      path: 'src/content/experience',
      schema: {
        roles: fields.array(
          fields.object({
            company:    fields.text({ label: 'Company' }),
            title:      fields.text({ label: 'Title' }),
            start:      fields.text({ label: 'Start (e.g. Mar 2021)' }),
            end:        fields.text({ label: 'End (or "Present")' }),
            note:       fields.text({ label: 'Note (optional, small text under the title)' }),
            highlights: fields.array(fields.text({ label: 'Highlight' }), { label: 'Highlights', itemLabel: p => p.value }),
          }),
          { label: 'Roles', itemLabel: p => `${p.fields.company.value} — ${p.fields.title.value}` },
        ),
      },
    }),
  },
});