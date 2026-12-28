"use client";
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import Window from "./Window";
import { FOLDERS, findFolder } from "./folders";
import { THEME_IDS } from "./theme";

const USER = "vivian@portfolio";

const COMMANDS = [
  "help", "ls", "cd", "open", "whoami", "theme", "socials",
  "pwd", "date", "echo", "clear", "exit",
];

const SOCIALS = [
  { label: "github", href: "https://github.com/viviannqin" },
  { label: "linkedin", href: "https://www.linkedin.com/in/vivian-qin-2b09b0222/" },
  { label: "email", href: "mailto:vivianq0420@gmail.com" },
];

const HELP = [
  ["ls", "list folders"],
  ["cd <folder>", "open a folder"],
  ["cd ..", "close the open folder"],
  ["whoami", "who is vivian?"],
  ["theme <name>", "morning | sunset | night"],
  ["socials", "github, linkedin, email"],
  ["clear", "clear the terminal"],
];

const toPath = (cwd) => (cwd ? `~/${cwd}` : "~");

const normalize = (s = "") =>
  s.toLowerCase().replace(/^~\/?/, "").replace(/^\.\//, "").replace(/\/+$/, "");

let nextId = 0;
const entry = (path, cmd, output) => ({ id: nextId++, path, cmd, output });

const Prompt = ({ path }) => (
  <span className="term__prompt">
    {USER}:<span className="term__path">{path}</span>$
  </span>
);

const Muted = ({ children }) => <div className="term__muted">{children}</div>;
const Err = ({ children }) => <div className="term__error">{children}</div>;

const WhoAmI = () => (
  <div className="term__block">
    <div>&gt; Hi! I&apos;m Vivian Qin</div>
    <div>&gt; CS + Business @ UBC</div>
    <div>&gt; Software Engineer Intern @ Trulioo</div>
  </div>
);

const FolderList = ({ onPick }) => (
  <div className="term__block term__ls">
    {FOLDERS.map((f) => (
      <React.Fragment key={f.id}>
        <button className="term__ls-name" onClick={() => onPick(f.id)}>
          <svg width="13" height="11" viewBox="0 0 13 11" aria-hidden="true">
            <path d="M0 1.5A1.5 1.5 0 0 1 1.5 0h3l1.5 1.5h5.5A1.5 1.5 0 0 1 13 3v6.5A1.5 1.5 0 0 1 11.5 11h-10A1.5 1.5 0 0 1 0 9.5z" fill="currentColor" />
          </svg>
          {f.id}/
        </button>
        <span className="term__muted">{f.description}</span>
      </React.Fragment>
    ))}
  </div>
);

const Help = () => (
  <div className="term__block term__help">
    {HELP.map(([cmd, desc]) => (
      <React.Fragment key={cmd}>
        <span className="term__accent">{cmd}</span>
        <span className="term__muted">{desc}</span>
      </React.Fragment>
    ))}
  </div>
);

const Socials = () => (
  <div className="term__block term__help">
    {SOCIALS.map((s) => (
      <React.Fragment key={s.label}>
        <span className="term__accent">{s.label}</span>
        <a
          className="term__link"
          href={s.href}
          target={s.href.startsWith("mailto") ? undefined : "_blank"}
          rel="noreferrer"
        >
          {s.href.replace(/^mailto:|^https:\/\/(www\.)?/, "")}
        </a>
      </React.Fragment>
    ))}
  </div>
);

const Terminal = forwardRef(function Terminal(
  { cwd, onOpen, onCloseFolder, onExit, theme, setTheme, active, onFocus, hidden },
  ref
) {
  const runRef = useRef(() => {});
  const pick = (id) => runRef.current(`cd ${id}`);

  const [history, setHistory] = useState(() => [
    entry("~", "whoami", <WhoAmI />),
    entry("~", "ls", <FolderList onPick={pick} />),
  ]);
  const [value, setValue] = useState("");
  const [caret, setCaret] = useState(0);
  const [focused, setFocused] = useState(false);
  const [historyIndex, setHistoryIndex] = useState(null);
  const [showHint, setShowHint] = useState(true);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const cwdRef = useRef(cwd);
  cwdRef.current = cwd;

  const push = (cmd, output) =>
    setHistory((h) => [...h, entry(toPath(cwdRef.current), cmd, output)]);

  const openFolder = (raw, cmd) => {
    const target = normalize(raw);
    if (!target || target === "..") {
      if (cwdRef.current) onCloseFolder();
      push(cmd, null);
      return;
    }
    if (findFolder(target)) {
      push(cmd, <Muted>opening ~/{target} ...</Muted>);
      onOpen(target);
    } else {
      push(cmd, <Err>cd: no such folder: {raw}</Err>);
    }
  };

  const run = (raw) => {
    const input = raw.trim();
    setHistoryIndex(null);
    if (!input) return push(raw, null);

    const [cmd, ...args] = input.split(/\s+/);
    const name = cmd.toLowerCase();

    switch (name) {
      case "help":
        return push(raw, <Help />);
      case "ls":
        return push(raw, <FolderList onPick={pick} />);
      case "whoami":
        return push(raw, <WhoAmI />);
      case "cd":
      case "open":
      case "cat":
        return openFolder(args[0] ?? "", raw);
      case "pwd":
        return push(raw, <div>/home/vivian{cwdRef.current ? `/${cwdRef.current}` : ""}</div>);
      case "theme": {
        const target = normalize(args[0]);
        if (!target)
          return push(raw, <Muted>current theme: {theme}. usage: theme morning | sunset | night</Muted>);
        if (!THEME_IDS.includes(target))
          return push(raw, <Err>theme: unknown theme &quot;{args[0]}&quot;</Err>);
        setTheme(target);
        return push(raw, <Muted>switched to {target}</Muted>);
      }
      case "socials":
        return push(raw, <Socials />);
      case "date":
        return push(raw, <div>{new Date().toString()}</div>);
      case "echo":
        return push(raw, <div>{args.join(" ")}</div>);
      case "clear":
        return setHistory([]);
      case "exit":
        push(raw, null);
        return onExit();
      case "sudo":
        return push(raw, <Err>vivian is not in the sudoers file. this incident will be reported.</Err>);
      default:
        if (findFolder(normalize(name))) return openFolder(name, raw);
        return push(
          raw,
          <Err>
            command not found: {cmd}. type <span className="term__accent">help</span> to see what you can do.
          </Err>
        );
    }
  };
  runRef.current = run;

  useImperativeHandle(ref, () => ({
    log: (cmd, output) => push(cmd, output ? <Muted>{output}</Muted> : null),
    focus: () => inputRef.current?.focus(),
  }));

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [history]);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, []);

  const setInput = (next) => {
    setValue(next);
    setCaret(next.length);
    requestAnimationFrame(() => inputRef.current?.setSelectionRange(next.length, next.length));
  };

  const pastCommands = history.map((h) => h.cmd).filter((c) => c.trim());

  const complete = () => {
    const parts = value.split(" ");
    const last = parts[parts.length - 1].toLowerCase();
    const pool =
      parts.length === 1
        ? [...COMMANDS, ...FOLDERS.map((f) => f.id)]
        : parts[0] === "theme"
        ? THEME_IDS
        : FOLDERS.map((f) => f.id);
    const matches = pool.filter((p) => p.startsWith(last));
    if (matches.length === 1) {
      parts[parts.length - 1] = matches[0];
      setInput(parts.join(" ") + (parts.length === 1 ? " " : ""));
    } else if (matches.length > 1 && last) {
      push(value, <Muted>{matches.join("   ")}</Muted>);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (value.trim()) setShowHint(false);
      run(value);
      setInput("");
    } else if (e.key === "Tab") {
      e.preventDefault();
      complete();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!pastCommands.length) return;
      const idx = historyIndex === null ? pastCommands.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(idx);
      setInput(pastCommands[idx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === null) return;
      const idx = historyIndex + 1;
      if (idx >= pastCommands.length) {
        setHistoryIndex(null);
        setInput("");
      } else {
        setHistoryIndex(idx);
        setInput(pastCommands[idx]);
      }
    } else if (e.key.toLowerCase() === "l" && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    }
  };

  const focusInput = () => {
    if (!window.getSelection()?.toString()) inputRef.current?.focus();
  };

  return (
    <div className={hidden ? "hidden" : undefined}>
      <Window
        title={`${USER}: ${toPath(cwd)}`}
        variant="terminal"
        active={active}
        onFocus={onFocus}
        onClose={onExit}
        initialOffset={{ x: 0, y: 0 }}
      >
        <div className="term" ref={bodyRef} onMouseUp={focusInput}>
          {history.map((h) => (
            <div key={h.id} className="term__entry">
              <div className="term__line">
                <Prompt path={h.path} />
                <span className="term__cmd">{h.cmd}</span>
              </div>
              {h.output}
            </div>
          ))}

          <div className="term__line term__input-line">
            <Prompt path={toPath(cwd)} />
            <span className="term__typed">
              {value.slice(0, caret)}
              <span className={`term__caret ${focused ? "" : "term__caret--idle"}`}>
                {value[caret] ?? " "}
              </span>
              {value.slice(caret + 1)}
            </span>
            {showHint && !value && (
              <span className="term__hint" aria-hidden="true">
                type a folder name or &apos;help&apos; to navigate
              </span>
            )}
            <input
              ref={inputRef}
              className="term__input"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setCaret(e.target.selectionStart ?? e.target.value.length);
              }}
              onSelect={(e) => setCaret(e.target.selectionStart ?? value.length)}
              onKeyDown={onKeyDown}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              aria-label="Terminal input. Type help for commands."
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
            />
          </div>
        </div>
      </Window>
    </div>
  );
});

export default Terminal;
