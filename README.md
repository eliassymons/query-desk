# QueryDesk

QueryDesk is a standalone Angular 21 app for tracking literary agent submissions. It is built as a local-first workflow tool with Angular Material, Angular signals, and signal forms.

The app is designed around the actual querying flow rather than a generic CRUD dashboard:

- browse agents first
- save agents to a `To Query` list
- submit a query from the agent profile flow
- track status changes and responses
- review submitted queries and agent replies in read-only views

## Stack

- Angular 21
- Standalone components and router
- Angular Material
- Angular signals for app state
- Angular signal forms for the query editor
- `localStorage` persistence
- Vitest for tests

## Main Views

- `/`
  Dashboard with summary cards, a query pipeline table, filters, and status breakdown.

- `/agents`
  Browseable agent list with Material list styling, autocomplete search, and genre/location filters.

- `/agents/:id`
  Agent profile view with wishlist, submission notes, and actions to save or query that agent.

- `/queries/new`
  Guarded create route used by the agent flow.

- `/queries/:id`
  Query editor for editable states, including submission flow for `to-query` items.

- `/queries/:id/view`
  Read-only query detail page.

- `/queries/:id/response`
  Read-only response page with a fake shared agent message and reply CTA.

- `/about`
  About page for Elias Symons with website and GitHub links.

## Core Behavior

### Query states

QueryDesk currently supports these statuses:

- `to-query`
- `queried`
- `partial`
- `full`
- `rejected`
- `cnr`
- `offer`

### Save-first vs submit-now

From the agent surfaces, users can:

- save an agent to the query list as `To Query`
- start an actual submission with `Query this agent`

This keeps planning and submission as separate actions.

### Submission flow

New submissions are created from an agent context. During submission:

- status is set automatically behind the scenes
- sent date is set automatically behind the scenes
- the app routes back to Browse Agents after submit
- a snackbar confirms success

Already-submitted agents surface `View Query` instead of allowing a duplicate submission.

### Persistence

Query data is stored in browser `localStorage`.

Attachments currently store only the filename, not file contents. This avoids hitting browser storage quota limits while still preserving the submission record.

## Development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm start
```

Build the app:

```bash
npm run build
```

Run tests:

```bash
npm test
```

## Project Notes

- The app uses a dark-first theme.
- Routing is intentionally shallow and task-oriented.
- Motion is subtle and implemented with Angular's `animate.enter` page-shell transitions.
- The current data layer is fully local-only. There is no backend, auth, or sync layer yet.

## Future Directions

Some natural next steps:

- IndexedDB-backed real attachments
- import/export for query records
- richer response threading
- due dates and reminders
- backend sync and authentication
