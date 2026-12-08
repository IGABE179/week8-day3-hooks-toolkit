# NOTES: Hooks Toolkit

Week 8 · Day 3 classwork: custom Hooks.

## Part A. Three kinds of functions, one sentence each

- **Component:** a function that returns JSX to describe what appears on the screen, for example `SavedName`.
- **Plain function:** a normal JavaScript function that only calculates a result and calls no Hooks, for example `formatName(first, last)`.
- **Custom Hook:** a function whose name starts with `use` and that calls other Hooks to package reusable logic, for example `useToggle`. It returns data, not JSX.

## Every Hook explained (inputs, return value, state, Effect, cleanup)

| Hook | Inputs | Returns | State | Effect / subscription | Cleanup |
| --- | --- | --- | --- | --- | --- |
| useToggle | starting boolean | `[value, toggle, setValue]` (array: natural order) | the boolean | none | none needed |
| useLocalStorage | key, starting value | `[value, setValue]` | the value (read once with a lazy initializer) | saves JSON to localStorage when `key` or `value` changes | none needed |
| useDebounce | value, delay | the delayed value | the delayed value | a `setTimeout` per value | `clearTimeout`, so only the latest value is applied |
| useWindowSize | none | `{ width, height }` (object: named values) | the size | `resize` listener | `removeEventListener` |
| useOnlineStatus | none | `true` / `false` | none of its own | `useSyncExternalStore` subscribes to `online`/`offline` | the `subscribe` function returns the unsubscribe |
| useDocumentTitle | title | nothing | none | sets `document.title` when `title` changes | none needed |
| useKeyPress | key name | `true` / `false` | pressed | `keydown`, `keyup` and `blur` listeners | removes all three |
| useClickOutside | ref, callback | nothing | none | `pointerdown` listener on the document | `removeEventListener` |

## Part E. Checks

- **Cleanup:** every listener and timer is removed in the Effect's cleanup (see the table).
- **Hook names:** all start with `use` followed by a capital letter, so React and the linter recognise them.
- **Dependency arrays:** each lists the values the Effect reads: `[key, value]`, `[value, delay]`, `[title]`, `[targetKey]`, `[ref, onOutside]`; `useWindowSize` reads nothing reactive, so `[]`.
- **Console:** no warnings.
- **Mobile layout:** the cards stack in one column and the buttons wrap on a narrow screen.

## Tests I did

- **Two switches:** clicking Light turns it ON while Sound stays OFF, because each component that calls `useToggle` gets its own state.
- **Saved name:** typed a name, refreshed, and it was still there.
- **Debounce:** typing fast updates "Typing now" on every key, and "Search after pause" only after I stop for 350 ms.
- **Window size:** resizing changes the numbers, and the label switches to "Small" under 640px.
- **Online status:** DevTools → Network → Offline shows "Browser reports offline".
- **Document title:** the tab shows "Score: 0 · Hooks Toolkit", then "Score: 1 · Hooks Toolkit" after one click.
- **Key press:** holding Shift shows "Shift is held"; releasing it changes the text back.
- **Click outside:** clicks inside the menu keep it open; a click outside closes it.

## Part F. Explaining one Hook: useDebounce

It takes a `value` and a `delay`. It keeps a state called `debounced`. Every time `value` changes, the Effect starts a timer that will copy `value` into `debounced` after `delay` milliseconds. If `value` changes again first, the cleanup clears the old timer, so only the last value is applied. It returns `debounced`.

## Self-check answers

1. **Custom Hook vs component:** a custom Hook is a reusable function with Hook logic that returns data; a component returns JSX for display.
2. **Starts with `use`:** it is React's naming convention, so people and tools recognise it and check the Rules of Hooks.
3. **useToggle in a click handler?** No. Hooks must be called at the top level of a component or another custom Hook.
4. **Two components with useToggle:** no, they do not share state. Each component keeps its own state.
5. **Normal helper instead:** when the function only calculates a result and needs no state or Effect.
6. **JSON.stringify / JSON.parse:** storage only saves text; stringify turns the value into text, and parse turns it back.
7. **Cleanup in useDebounce:** it cancels the older timeout when `value` changes, so only the latest value is applied.
8. **Window resized:** the `resize` event runs `update`, which sets new width and height state, and the component shows the new numbers.
9. **External subscription for online status:** the browser's online flag lives outside React; subscribing tells React when it might change.
10. **`[title]` in useDocumentTitle:** the Effect runs again and updates the tab whenever `title` changes.
11. **Key released:** it sets `pressed` to false, and the UI updates.
12. **How useClickOutside knows:** it checks whether the referenced element `contains` the `event.target`.
13. **Object instead of array:** when there are several named values, so the order does not matter and the caller can take only what they need.
14. **Logic shared, state not shared:** the Hook runs separately inside each component that calls it, so each gets its own state.