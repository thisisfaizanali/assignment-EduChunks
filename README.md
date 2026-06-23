# EduChunks: Bidirectional Rich Text Sync

EduChunks is a real-time, bidirectional rich text editor synchronization platform. It features two independent iframe-based text editors that synchronize their content and formatting seamlessly using HTML5 `postMessage` APIs via a parent mediator application.

The project is built on **React**, **TypeScript**, and **Vite** for the dashboard host, and **Vanilla JavaScript/HTML5** for the sandboxed editor frame environments.

---

## 🚀 Key Features

* **Bidirectional Sync**: Typing or editing text in Editor A instantly updates Editor B, and vice versa.
* **Format Syncing**: Text styling (Bold, Italic, Strikethrough) is synchronized in real-time across frames.
* **Selection & Cursor Preservation**: Special mapping logic keeps your cursor position and selection intact when a sync payload is applied, preventing cursor jumps or typing interruptions.
* **Host Broker Dashboard**: A central dashboard monitoring message exchange statistics, current sync state, and real-time event logs tracking packet routing from source to destination.
* **Clean Dark UI**: Styled using Tailwind CSS with premium dark-mode aesthetics.

---

## 🏗️ Architecture & Communication Flow

The application is structured around a **Mediator Design Pattern** where the parent window orchestrates communication between the child frames.

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Editor A (Iframe)
    participant Host Dashboard (Parent)
    participant Editor B (Iframe)

    User->>Editor A: Input / Style Change
    Note over Editor A: Capture Selection & Content
    Editor A->>Host Dashboard: postMessage(CONTENT_CHANGE, payload)
    Note over Host Dashboard: Log event & Update Stats
    Host Dashboard->>Editor B: postMessage(APPLY_CONTENT, payload)
    Note over Editor B: Save Current Selection
    Note over Editor B: Apply New InnerHTML
    Note over Editor B: Restore Cursor / Selection
    Note over Editor B: Flash "✓ Synced" Indicator
```

1. **Change Detection**: When a input change or styling action occurs in a child editor (e.g. Editor A), it triggers an input listener and posts a `CONTENT_CHANGE` message to `window.parent`.
2. **Event Routing**: The Host Dashboard listens to incoming window messages. It decodes the payload, registers the sync stats, adds an entry to the reactive `logStore`, and forwards the HTML payload to all other registered editor frames via `APPLY_CONTENT`.
3. **Restoring Cursor State**: When Editor B receives `APPLY_CONTENT`, it saves the cursor's character offset from the start of the editor text content node, replaces `innerHTML`, and dynamically traverses the new text DOM nodes to restore the exact range and cursor position.

---

## 📁 File Structure Reference

* **[`public/editor.html`](file:///c:/Users/Sukuna/Web%20Development/educhunks-iframe-sync/public/editor.html)**: The sandboxed editor instance loaded into iframes. Contains the inline WYSIWYG editor container, custom formatting controls, selection tracking, and message receipt logic.
* **[`src/components/Dashboard.tsx`](file:///c:/Users/Sukuna/Web%20Development/educhunks-iframe-sync/src/components/Dashboard.tsx)**: The main layout containing dashboard header, stat cards, editor layout, and logs.
* **[`src/components/EditorFrame.tsx`](file:///c:/Users/Sukuna/Web%20Development/educhunks-iframe-sync/src/components/EditorFrame.tsx)**: Component that mounts the `iframe` and registers its `Window` context in the registry upon loading.
* **[`src/iframe/iframeRegistry.ts`](file:///c:/Users/Sukuna/Web%20Development/educhunks-iframe-sync/src/iframe/iframeRegistry.ts)**: A registry mapping active iframe editor IDs to their corresponding browser window references.
* **[`src/iframe/messageBroker.ts`](file:///c:/Users/Sukuna/Web%20Development/educhunks-iframe-sync/src/iframe/messageBroker.ts)**: Implements broadcast logic to route messages to other frames and append logs.
* **[`src/iframe/setupMessageListener.ts`](file:///c:/Users/Sukuna/Web%20Development/educhunks-iframe-sync/src/iframe/setupMessageListener.ts)**: Initializer for the parent host message listener.
* **[`src/logs/logStore.ts`](file:///c:/Users/Sukuna/Web%20Development/educhunks-iframe-sync/src/logs/logStore.ts)**: A lightweight reactive state store implementing the observer pattern for logging sync events.

---

## 🛠️ Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org) installed on your system.

### Installation

1. Install project dependencies:
   ```bash
   npm install
   ```

2. Spin up the local development server:
   ```bash
   npm run dev
   ```

3. Open the local address in your browser (typically `http://localhost:5173`).
