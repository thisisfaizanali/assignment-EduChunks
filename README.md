# EduChunks — Iframe Rich Text Sync

A real-time rich text synchronization system built for the EduChunks Engineering Intern assessment.

The application consists of two independent, isolated iframe-based editors that communicate with a host dashboard using the HTML5 `postMessage` API. Changes made in one editor are synchronized to the other in real time while preventing message loops.

The host application is built using React, TypeScript, and Vite, while the isolated editors run on vanilla HTML, CSS, and JavaScript.

---

## Features

- **Bidirectional Sync**: Real-time content updates synchronized across editors.
- **Rich Text Controls**: Formatting support for Bold, Italic, and Strikethrough commands.
- **Active State Toolbar**: Real-time styling indicators in the editor toolbars mapping current selection formatting.
- **Message Broker Architecture**: Host-level mediator routing messages between frames while preventing message looping.
- **Origin Validation**: Security check validating incoming message origins to prevent cross-origin scripting vulnerabilities.
- **Sync Indicator**: Visual indicator notifying users when content has successfully updated from a remote editor.
- **Cursor Preservation**: Lightweight cursor save-and-restore logic based on character offset to prevent selection loss on remote updates.
- **Live Event Log**: Dashboard-level list logging synchronization operations in real time.

---

## Assignment Requirements Coverage

### Core Requirements

- [x] Two independent iframe editors
- [x] ContentEditable-based editor implementation
- [x] Bold formatting
- [x] Italic formatting
- [x] Strikethrough formatting
- [x] Bidirectional synchronization
- [x] Host message broker
- [x] Receiving iframe applies incoming HTML updates
- [x] Infinite-loop prevention during message relaying

### Additional & Bonus Features

- [x] Origin validation for postMessage events
- [x] Toolbar active button states
- [x] Visual synchronization indicator
- [x] Live synchronization event log
- [x] Experimental cursor position preservation

---

## Architecture

The host window acts as a central mediator, receiving messages from the editors and routing them to the destination frames.

```mermaid
sequenceDiagram
autonumber
participant EditorA as Editor A
participant Host as Host Dashboard
participant EditorB as Editor B
EditorA->>Host: CONTENT_CHANGE
Host->>EditorB: APPLY_CONTENT
EditorB->>Host: CONTENT_CHANGE
Host->>EditorA: APPLY_CONTENT
```

### Flow description:

1. User inputs or formats text in Editor A.
2. Editor A transmits a `CONTENT_CHANGE` event containing the document HTML and its `editorId` to the host parent window.
3. The host message broker intercepts the event, validates the origin, logs the transaction, and forwards an `APPLY_CONTENT` event to Editor B.
4. Editor B receives the event, saves its current cursor position, sets the new `innerHTML`, and restores the cursor position.

---

## Message Contracts

### CONTENT_CHANGE (Sent from editor to host)

```ts
{
  type: "CONTENT_CHANGE",
  payload: {
    html: string;
    sourceId: string;
  }
}
```

### APPLY_CONTENT (Sent from host to editor)

```ts
{
  type: "APPLY_CONTENT",
  payload: {
    html: string;
  }
}
```

---

## Project Structure

```text
educhunks-iframe-sync/
├── public/
│   └── editor.html         # Isolated iframe editor page
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx   # Dashboard layout component
│   │   ├── EditorFrame.tsx # Wrapper component mounting the editor iframe
│   │   └── EventLog.tsx    # Live transaction logging component
│   ├── iframe/
│   │   ├── iframeRegistry.ts # Map caching reference to iframe windows
│   │   ├── messageBroker.ts  # Handles routing logic
│   │   └── setupMessageListener.ts # Attaches window listeners and origin check
│   ├── logs/
│   │   ├── logStore.ts     # Global react state container for sync logs
│   │   └── types.ts
│   ├── types/
│   │   └── messages.ts     # Message contracts type definitions
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
```

---

## Running the Project

### Prerequisites

- Node.js (v18+)
- npm

### Installation

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

The application will run locally at:

```text
http://localhost:5173
```
