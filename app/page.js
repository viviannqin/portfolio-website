"use client";
import { useRef, useState } from "react";
import MenuBar from "./components/desktop/MenuBar";
import Sky from "./components/desktop/Sky";
import DesktopIcon from "./components/desktop/DesktopIcon";
import Window from "./components/desktop/Window";
import Terminal from "./components/desktop/Terminal";
import ThemeToggle from "./components/desktop/ThemeToggle";
import { FOLDERS, findFolder } from "./components/desktop/folders";
import { useTheme } from "./components/desktop/theme";

export default function Home() {
  const [theme, setTheme] = useTheme();
  const [openFolder, setOpenFolder] = useState(null);
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [front, setFront] = useState("terminal");
  const terminalRef = useRef(null);

  const openFromTerminal = (id) => {
    setOpenFolder(id);
    setFront("folder");
  };

  const openFromDesktop = (id) => {
    if (terminalOpen && id !== openFolder) {
      terminalRef.current?.log(`cd ${id}`, `opening ~/${id} ...`);
    }
    openFromTerminal(id);
  };

  const closeFolder = () => {
    setOpenFolder(null);
    setFront("terminal");
  };

  const showTerminal = () => {
    setTerminalOpen(true);
    setFront("terminal");
    requestAnimationFrame(() => terminalRef.current?.focus());
  };

  const folder = findFolder(openFolder);
  const FolderContent = folder?.Component;

  return (
    <div className="desktop">
      <Sky />
      <MenuBar onOpenFolder={openFromDesktop} onOpenTerminal={showTerminal} />

      <main className="desktop__area">
        <div className="desktop__icons">
          {FOLDERS.map((f) => (
            <DesktopIcon
              key={f.id}
              label={f.id}
              active={openFolder === f.id}
              onClick={() => openFromDesktop(f.id)}
            />
          ))}
          <DesktopIcon
            label="terminal"
            type="terminal"
            active={terminalOpen && front === "terminal"}
            onClick={showTerminal}
          />
        </div>

        <Terminal
          ref={terminalRef}
          hidden={!terminalOpen}
          cwd={openFolder}
          onOpen={openFromTerminal}
          onCloseFolder={closeFolder}
          onExit={() => setTerminalOpen(false)}
          theme={theme}
          setTheme={setTheme}
          active={front === "terminal"}
          onFocus={() => setFront("terminal")}
        />

        {folder && (
          <Window
            key="folder-window"
            title={`~/${folder.id}`}
            variant="folder"
            active={front === "folder"}
            onFocus={() => setFront("folder")}
            onClose={closeFolder}
            initialOffset={{ x: 70, y: 10 }}
          >
            <div key={folder.id} className="page-enter">
              <FolderContent />
            </div>
          </Window>
        )}
      </main>

      <div className="desktop__dock">
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>
    </div>
  );
}
