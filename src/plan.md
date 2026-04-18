# Query Tracker Project Plan

## Project Overview

Build a polished front-end application for authors to track literary agent submissions in one place.

The app should help a writer manage the full querying process, including:

- tracking which agents they plan to query
- recording submissions already sent
- updating statuses over time
- storing notes about agents and agencies
- viewing summary stats and progress at a glance

This project should feel like a real workflow product, not just a CRUD demo.

---

## Core Goal

Create a portfolio project that demonstrates:

- strong front-end architecture
- clean dashboard and data table UI
- reusable components
- form handling
- state management
- derived data and summary views
- local persistence with a polished UX

This should be a fast, focused build that is strong enough to stand alone without requiring a backend or authentication.

---

## Product Concept

A dashboard for writers to manage literary agent queries and submission progress.

Possible names:

- QueryTrack
- QueryBoard
- QueryDesk
- Agent Query Tracker
- Manuscript Tracker
- InkTrack

---

## Target User

An aspiring or actively querying author who wants a cleaner, more visual, more organized way to track submissions to literary agents.

This is not agent software.

This is a personal workflow tool for writers.

---

## MVP Scope

Build a client-side app that stores data in localStorage.

### Main features

- dashboard summary cards
- query table/list view
- add submission modal or drawer
- edit existing submission
- delete submission
- filter by status
- sort by date or agent name
- view submission details
- localStorage persistence
- responsive layout
- polished dark mode UI

---

## Core User Flow

1. User opens the app
2. User sees a dashboard summary of query activity
3. User adds a literary agent submission
4. User updates status over time
5. User filters or sorts submissions as their list grows
6. User opens an individual entry to view notes and metadata
7. All data saves automatically in the browser

---

## Primary Data Model

### Query Entry

```ts
type QueryStatus = 'to-query' | 'queried' | 'partial' | 'full' | 'rejected' | 'cnr' | 'offer';

type QueryEntry = {
  id: string;
  agentName: string;
  agency: string;
  projectTitle: string;
  genre: string;
  dateSent?: string;
  status: QueryStatus;
  materialsSent: string;
  notes: string;
  responseDate?: string;
  website?: string;
  updatedAt: string;
  createdAt: string;
};
```
