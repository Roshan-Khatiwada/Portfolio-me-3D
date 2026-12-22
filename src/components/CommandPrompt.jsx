// CommandPrompt.jsx
import { useState, useEffect, useRef } from "react";
import { FaCode, FaUser, FaBriefcase, FaInfoCircle, FaSmile } from "react-icons/fa";
import toast from "react-hot-toast";
import CoolMode from "./CoolMode";
import "./CommandPrompt.css";
import UTurnArrow from "./icons/UTurnArrow";
import About from "./developerContent/About";
import Help from "./developerContent/Help";
import Contact from "./developerContent/Contact";
import Invalid from "./developerContent/Invalid";
import Projects from "./developerContent/Projects";
import Skills from "./developerContent/Skills";

const CommandPrompt = () => {
  const [devOpened, setDevOpened] = useState(false);
  const [greetVisible, setGreetVisible] = useState(true);
  const [commands, setCommands] = useState([]);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const commandContainerRef = useRef(null);
  const inputRef = useRef(null);
  const commandPromptRef = useRef(null);

  // Orange dot: collapse the terminal down to just its header bar
  const toggleMinimize = () => setIsMinimized((prev) => !prev);

  // Green dot: resize the terminal window itself (like macOS's "zoom"),
  // separate from the real browser fullscreen that dev mode already uses.
  const toggleMaximize = () => setIsMaximized((prev) => !prev);

  // The terminal's box resizes on a 0.2s CSS transition when maximized is
  // toggled; wait for it to finish, then scroll so the input field (the
  // last thing in terminal_body) is back in view instead of hidden below.
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (commandContainerRef.current) {
        commandContainerRef.current.scrollTop = commandContainerRef.current.scrollHeight;
      }
    }, 210);
    return () => clearTimeout(timeoutId);
  }, [isMaximized]);

  // Close dev mode and reset the terminal
  const closeDevMode = () => {
    setDevOpened(false);
    setCommands([]);
    setGreetVisible(true);
    setIsMinimized(false);
    setIsMaximized(false);
  };

  // Runs when dev mode opens; the cleanup runs when it closes
  useEffect(() => {
    if (!devOpened) return;

    toast.success("Initialized Dev Mode", { id: "mode" });
    inputRef.current?.focus();

    const handleEscape = (event) => {
      if (event.key === "Escape") closeDevMode();
    };

    window.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden"; // stop the page behind from scrolling

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
      if (document.fullscreenElement) document.exitFullscreen();
      toast.success("Initialized Normal Mode", { id: "mode" });
    };
  }, [devOpened]);

  // Refocus the input if it loses focus
  const handleBlur = () => {
    inputRef.current?.focus();
  };

  const handleCommand = (e) => {
    if (e.key !== "Enter") return;

    const command = e.target.value.trim();
    e.target.value = ""; // Clear input after submission

    if (!command) return;

    if (command.toLowerCase() === "clear") {
      setCommands([]);
      setGreetVisible(false);
      return;
    }

    if (command.toLowerCase() === "exit") {
      closeDevMode();
      return;
    }

    setCommands((prevCommands) => [...prevCommands, command]);

    setTimeout(() => {
      if (commandContainerRef.current) {
        commandContainerRef.current.scrollTop =
          commandContainerRef.current.scrollHeight;
      }
    }, 0);
  };

  // Render the matching component for each command
  const renderCommand = (command) => {
    switch (command.toLowerCase()) {
      case "help":
        return <Help command={command} />;
      case "about":
        return <About command={command} />;
      case "skills":
        return <Skills command={command} />;
      case "projects":
        return <Projects command={command} />;
      case "contact":
        return <Contact command={command} />;
      default:
        return <Invalid command={command} />;
    }
  };

  return (
    <>
      <CoolMode>
        <button
          onClick={() => {
            if (devOpened) {
              closeDevMode();
            } else {
              // Must request fullscreen synchronously in the click handler itself,
              // before the commandPrompt element even mounts, or browsers reject it.
              document.documentElement.requestFullscreen?.();
              setDevOpened(true);
            }
          }}
          className="z-9 fixed bottom-10 right-12 p-3 rounded-full"
          id="button"
        >
          <FaCode size={25} color="white" />
          <div className="shine-border1" id="dev_mode">
            Dev Mode
          </div>
        </button>
      </CoolMode>

      {devOpened && (
        <CoolMode>
          <div
            className="z-30 fixed left-0 top-0 right-0 bottom-0 bg-black flex flex-col items-center justify-center"
            id="commandPrompt"
            ref={commandPromptRef}
          >
            <div id="mobile_message">
              <h6>
                <FaInfoCircle style={{ marginRight: "5px" }} size={20} /> Hey!
                mobile users,
              </h6>
              <p>Use desktop or laptop for better experience!</p>
            </div>

            <div
              className={`text-white text-4xl${isMaximized ? " maximized" : ""}`}
              id="center_div"
            >
              <div id="terminal_head">
                <div id="three_dots">
                  <div id="dot1" title="Close" onClick={closeDevMode}></div>
                  <div id="dot2" title="Minimize" onClick={toggleMinimize}></div>
                  <div id="dot3" title="Maximize" onClick={toggleMaximize}></div>
                </div>

                <div id="name">
                  <p>Roshan Khatiwada/Portfolio</p>
                </div>

                <button
                  onClick={closeDevMode}
                  className="text-2xl font-bold cursor-pointer hover:text-indigo-600 transition-colors flex items-center"
                >
                  <UTurnArrow size={20} color="white" rotation={90} flip={false} />
                </button>
              </div>

              <div
                id="terminal_body"
                ref={commandContainerRef}
                style={isMinimized ? { display: "none" } : undefined}
              >
                <div id="contents_present">
                  <div id="greet">
                    {greetVisible && (
                      <>
                        <div id="upper">
                          <div id="div1">
                            <FaUser style={{ marginRight: "5px" }} />
                            roshan
                          </div>
                          <div id="div2">
                            <FaBriefcase style={{ marginRight: "5px" }} />
                            portfolio
                          </div>
                          <div id="div3">
                            <FaSmile style={{ marginRight: "5px" }} />
                            greet
                          </div>
                        </div>
                        <div id="lower">
                          <UTurnArrow size={20} color="#4284fb" rotation={270} flip={true} />
                          <p>Hii There!</p>
                        </div>
                      </>
                    )}
                  </div>

                  <div id="CommandItems">
                    {commands.map((command, index) => (
                      <div key={index}>{renderCommand(command)}</div>
                    ))}
                  </div>
                </div>

                <div id="input_command">
                  <div id="upperPart">
                    <div id="div1">
                      <FaUser style={{ marginRight: "5px" }} />
                      roshan
                    </div>
                    <div id="div2">
                      <FaBriefcase style={{ marginRight: "5px" }} />
                      portfolio
                    </div>
                  </div>
                  <div id="lowerPart">
                    <div id="arrow">
                      <UTurnArrow size={20} color="#4284fb" rotation={270} flip={true} />
                    </div>

                    <input
                      type="text"
                      placeholder="try 'help' to see all commands"
                      id="commandInput"
                      autoComplete="off"
                      ref={inputRef}
                      onKeyDown={handleCommand}
                      onBlur={handleBlur}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CoolMode>
      )}
    </>
  );
};

export default CommandPrompt;