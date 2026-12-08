import { ConnectionStatus } from "./components/connectionStatus"
import { DemoSection } from "./components/demoSection"
import { Note } from "./components/note"
import { SavedName } from "./components/savedName"
import { ScoreTitle } from "./components/scoreTitle"
import { SearchDemo } from "./components/searchDemo"
import { ShiftIndicator } from "./components/shiftIndicator"
import { SimpleMenu } from "./components/simpleMenu"
import { SwitchButton } from "./components/switchButton"
import { WindowInfo } from "./components/windowInfo"

export default function App() {
  return (
    <main className="container">
      <h1>Hooks Toolkit</h1>
      <p className="muted">
        Eight custom Hooks in <code>src/hooks</code>, each demonstrated by a small component.
      </p>

      <DemoSection title="1. Toggle" hook="useToggle" description="a reusable true/false switch. Two switches, two separate states.">
        <div className="row">
          <SwitchButton title="Light" />
          <SwitchButton title="Sound" />
        </div>
        <Note />
      </DemoSection>

      <DemoSection title="2. Saved name" hook="useLocalStorage" description="type a name, then refresh the page: it is restored.">
        <SavedName />
      </DemoSection>

      <DemoSection title="3. Debounced search" hook="useDebounce" description="the second line waits until you stop typing for 350 ms.">
        <SearchDemo />
      </DemoSection>

      <DemoSection title="4. Window size" hook="useWindowSize" description="resize the browser window and watch the numbers.">
        <WindowInfo />
      </DemoSection>

      <DemoSection title="5. Online status" hook="useOnlineStatus" description="DevTools → Network → set throttling to Offline to test.">
        <ConnectionStatus />
      </DemoSection>

      <DemoSection title="6. Document title" hook="useDocumentTitle" description="click and watch the browser tab title change.">
        <ScoreTitle />
      </DemoSection>

      <DemoSection title="7. Key press" hook="useKeyPress" description="keep this page focused, hold Shift, then release it.">
        <ShiftIndicator />
      </DemoSection>

      <DemoSection title="8. Click outside" hook="useClickOutside" description="open the menu, then click anywhere outside it to close it.">
        <SimpleMenu />
      </DemoSection>
    </main>
  )
}