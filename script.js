// tiny terminal — progressive enhancement, site works fine without it
(function () {
  const out = document.getElementById("term-out");
  const input = document.getElementById("term-in");
  if (!out || !input) return;

  const LINKS = {
    github: "https://github.com/AadityaMishra1",
    linkedin: "https://linkedin.com/in/aaditya-mishra-ncsu",
    resume: "resume.pdf",
  };

  const FILES = {
    "about.txt":
      "Aaditya Mishra\n" +
      "Computer engineering @ NC State, class of 2027.\n" +
      "I like training things (RL, fine-tunes) and making\n" +
      "things fast (JAX, C++, CUDA). Currently: AI eng\n" +
      "intern @ Cast & Crew, research @ CoMail Lab.",
    "contact.txt":
      "email    amishr26@ncsu.edu\n" +
      "github   github.com/AadityaMishra1\n" +
      "linkedin linkedin.com/in/aaditya-mishra-ncsu",
  };

  const HELP =
    "commands:\n" +
    "  help              this\n" +
    "  ls                list files\n" +
    "  cat <file>        print a file\n" +
    "  open <target>     github | linkedin | resume\n" +
    "  clear             clear terminal";

  function print(text, cls) {
    const div = document.createElement("div");
    if (cls) div.className = cls;
    div.textContent = text;
    out.appendChild(div);
  }

  function run(raw) {
    const line = raw.trim();
    print("$ " + line, "cmd-echo");
    if (!line) return;
    const [cmd, ...args] = line.split(/\s+/);
    const arg = args.join(" ");

    switch (cmd) {
      case "help":
        print(HELP);
        break;
      case "ls":
        print(Object.keys(FILES).join("  "));
        break;
      case "cat":
        print(FILES[arg] || (arg ? "cat: " + arg + ": no such file" : "cat: missing operand"));
        break;
      case "open": {
        const url = LINKS[arg];
        if (url) {
          print("opening " + arg + "...");
          window.open(url, "_blank", "noopener");
        } else {
          print("open: unknown target. try: github, linkedin, resume");
        }
        break;
      }
      case "clear":
        out.textContent = "";
        break;
      case "whoami":
        print("visitor");
        break;
      case "sudo":
        print("nice try");
        break;
      default:
        print(cmd + ": command not found. try 'help'");
    }
  }

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      run(input.value);
      input.value = "";
      input.scrollIntoView({ block: "nearest" });
    }
  });

  document.getElementById("term").addEventListener("click", (e) => {
    if (window.getSelection().toString() === "") input.focus();
  });
})();
