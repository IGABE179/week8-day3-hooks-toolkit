# Hooks Toolkit

Week 8 · Day 3 classwork (SheCanCode): eight custom Hooks, each in its own file with a named export, demonstrated on one page.

## The Hooks (`src/hooks`)

| Hook | Returns | What it does |
| --- | --- | --- |
| `useToggle(initial)` | `[value, toggle, setValue]` | A true/false switch |
| `useLocalStorage(key, initial)` | `[value, setValue]` | A value that survives refreshing |
| `useDebounce(value, delay)` | the delayed value | Waits until the value stops changing |
| `useWindowSize()` | `{ width, height }` | The browser window size |
| `useOnlineStatus()` | `true` / `false` | The browser's online status |
| `useDocumentTitle(title)` | nothing | Sets the tab title |
| `useKeyPress(key)` | `true` / `false` | Whether a key is held |
| `useClickOutside(ref, fn)` | nothing | Calls `fn` on a click outside an element |

## Run it

```bash
npm install
npm run dev
```

See `NOTES.md` for the explanations and self-check answers.