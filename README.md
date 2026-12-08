# Lab 12: Post Explorer (`lab12-explorer`)

CS-301L: Full Stack Web Development (Lab) — State, Reusable Components, External API, and Child Properties.

## How to Run the Project

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Default content:
   ```env
   VITE_API_URL=https://jsonplaceholder.typicode.com
   ```
3. Start the development server on localhost:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
5. Run linter:
   ```bash
   npm run lint
   ```

## Component Tree

```text
App
├── Header Navigation (Button)
└── Main Content
    ├── PostsPage
    │   ├── Card (Create a New Post)
    │   │   ├── SearchInput (Post title)
    │   │   ├── ErrorMessage (Add post error)
    │   │   └── Button (Add post)
    │   └── Card (Posts Explorer, footer: pagination)
    │       ├── SearchInput (Search posts by title)
    │       ├── Spinner / ErrorMessage
    │       ├── Accordion
    │       │   └── AccordionItem (per post, with Delete Button & ErrorMessage)
    │       │       └── PostDetails
    │       │           ├── Spinner / ErrorMessage
    │       │           └── Comments List
    │       └── ButtonGroup (Previous / Next Buttons)
    ├── UsersSection
    │   ├── Spinner / ErrorMessage
    │   └── UserCard (per user + hard-coded partial user)
    │       └── Card
    ├── TaskManager
    │   └── Card (footer: counters + Clear completed Button)
    │       ├── SearchInput (New task)
    │       ├── Button (Add)
    │       ├── ButtonGroup (All / Active / Done filter Buttons)
    │       └── Task List (checkbox + Delete Button)
    └── UIShowcase
        ├── Card (Button variants & sizes + footer slot)
        └── Card (Spinner, ErrorMessage, SearchInput)
```

## Reusable UI Components Props Table

| Component | Prop | Type | Default | Purpose |
| --- | --- | --- | --- | --- |
| `Button` | `variant` | `'primary' \| 'secondary' \| 'danger'` | `'primary'` | Controls button visual style |
| `Button` | `size` | `'sm' \| 'md'` | `'md'` | Controls button padding and font size |
| `Button` | `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Sets native HTML button type |
| `Button` | `className` | `string` | `''` | Appends optional extra CSS classes |
| `Button` | `children` | `ReactNode` | — | Button label or content |
| `Button` | `...rest` | `object` | `{}` | Forwards native attributes (`onClick`, `disabled`, `aria-*`, etc.) |
| `Card` | `title` | `string` | `undefined` | Optional heading rendered in card header |
| `Card` | `children` | `ReactNode` | — | Main card body content |
| `Card` | `footer` | `ReactNode` | `undefined` | Optional JSX slot rendered in card footer when provided |
| `Spinner` | `label` | `string` | `'Loading...'` | Accessible loading message beside animated CSS spinner |
| `ErrorMessage` | `message` | `string` | — | Error text displayed inside alert banner |
| `ErrorMessage` | `onRetry` | `() => void` | `undefined` | Optional callback that renders a `Try again` button when provided |
| `SearchInput` | `value` | `string` | — | Controlled input value owned by parent |
| `SearchInput` | `onChange` | `(newText: string) => void` | — | Callback called with the updated input string |
| `SearchInput` | `label` | `string` | `undefined` | Label text linked to the input |
| `SearchInput` | `placeholder` | `string` | `''` | Input placeholder text |
| `SearchInput` | `id` | `string` | derived from `label` | Explicit `id` linking `<label>` and `<input>` |
| `Accordion` | `children` | `ReactNode` | — | `AccordionItem` elements; only the active item body is rendered |
| `AccordionItem` | `title` | `string` | — | Header button text read by `Accordion` |
| `AccordionItem` | `badge` | `string` | `undefined` | Optional badge text shown in header (e.g. `new`) |
| `AccordionItem` | `actions` | `ReactNode` | `undefined` | Optional action controls rendered in header row |
| `AccordionItem` | `error` | `ReactNode` | `undefined` | Optional error banner shown beneath header row |
| `AccordionItem` | `children` | `ReactNode` | — | Content mounted only when this item is open |
| `ButtonGroup` | `size` | `'sm' \| 'md'` | `undefined` | Injected into every child `Button` via `cloneElement` |
| `ButtonGroup` | `variant` | `'primary' \| 'secondary' \| 'danger'` | `undefined` | Optionally injected into every child `Button` |
| `ButtonGroup` | `ariaLabel` | `string` | `undefined` | Accessible group label for `role="group"` |
| `ButtonGroup` | `children` | `ReactNode` | — | Child `Button` elements |

## Reflection Questions

1. **Why can a normal variable not be used instead of state? What exactly happens when you call the setter function?**
   A normal local variable resets to its initial value on every render, and mutating it does not notify React that the UI needs to update. When you call a state setter function, React stores the new state value, schedules a re-render of the component, and updates the DOM to match the newly returned JSX.

2. **Why is `tasks.push(x); setTasks(tasks);` wrong, and what should you write instead?**
   `tasks.push(x)` mutates the existing array in place while keeping the exact same object reference, so React's `Object.is` comparison thinks the state did not change and may skip re-rendering (and break functional updates). Instead, create a new array immutably using the functional updater: `setTasks((current) => [...current, x])`.

3. **What does the dependency array of `useEffect` control? What happens if you leave it out, and what if you pass an empty array?**
   The dependency array tells React which reactive values trigger the effect to clean up and re-run after a render. If you leave it out completely, the effect runs after every single render; if you pass an empty array `[]`, the effect runs only once on mount (and its cleanup runs on unmount).

4. **What is the purpose of `...rest` in a reusable `Button`, and what is a "slot" prop such as `footer`?**
   `...rest` collects any extra props passed to `Button` (such as `disabled`, `onClick`, or `aria-*`) and forwards them onto the underlying `<button>` element without listing every HTML attribute manually. A slot prop like `footer` accepts arbitrary JSX from the parent so the `Card` can place custom content into a dedicated layout region.

5. **Why can you not call `children.map(...)` directly, and how can a parent component read a property of its children?**
   `props.children` is opaque and is not guaranteed to be an array—it can be `undefined`, `null`, a single React element, or nested arrays/fragments. Using `React.Children.toArray(children)` or `React.Children.map(children, ...)` safely normalizes it, and the parent can inspect each child element's `child.props` (e.g., `child.props.title`) or modify props via `cloneElement`.

6. **Does `fetch` throw an error for a 404 response? How do you handle it?**
   No, `fetch` only rejects its promise on network failures or aborted requests; HTTP error statuses like `404` or `500` still resolve normally with `response.ok === false`. You handle it by checking `if (!response.ok)` after `await fetch(...)` and throwing an `Error` with the status code so the `catch` block handles it.
