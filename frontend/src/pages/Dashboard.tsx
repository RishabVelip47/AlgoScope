import { useEffect, useState, } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity, ArrowUpRight, BarChart3, Binary, BookOpen, Boxes,
  BrainCircuit, ChevronDown, ChevronRight, Clock3, Code2,
  Command, Cpu, GitBranch, LayoutDashboard, Menu, Play, Plus,
  Search, Settings, Sparkles, Terminal, X, Zap, Bell
} from "lucide-react";

type Simulation = {
  name: string;
  category: string;
  time: string;
  status: string;
};

const initialSimulations: Simulation[] = [
  { name: "Merge Sort", category: "Sorting", time: "Today", status: "Completed" },
  { name: "Binary Search", category: "Searching", time: "Yesterday", status: "Completed" },
  { name: "Breadth First Search", category: "Graph", time: "2 days ago", status: "Completed" },
];

const categories = [
  {
    title: "Sorting",
    description: "Watch sorting algorithms rearrange data, one operation at a time.",
    icon: BarChart3,
    count: "07 algorithms",
    color: "green",
  },
  {
    title: "Searching",
    description: "Explore how algorithms find elements in a collection.",
    icon: Search,
    count: "03 algorithms",
    color: "blue",
  },
  {
    title: "Graphs",
    description: "Visualize traversal, shortest paths and graph algorithms.",
    icon: GitBranch,
    count: "06 algorithms",
    color: "purple",
  },
  {
    title: "Data Structures",
    description: "Understand how data is stored, connected and modified.",
    icon: Boxes,
    count: "08 structures",
    color: "orange",
  },
  {
    title: "Dynamic Programming",
    description: "Break complex problems into smaller overlapping subproblems.",
    icon: BrainCircuit,
    count: "05 algorithms",
    color: "pink",
  },
  {
    title: "Code Playground",
    description: "Explore implementations and follow the code execution.",
    icon: Code2,
    count: "Multi-language",
    color: "cyan",
  },
];

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Sorting Studio", icon: BarChart3 },
  { label: "Searching Studio", icon: Search },
  { label: "Graph Studio", icon: GitBranch },
  { label: "Data Structures", icon: Boxes },
  { label: "Dynamic Programming", icon: BrainCircuit },
];

export default function Dashboard() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeNav, setActiveNav] = useState("Overview");
  const [showModal, setShowModal] = useState(false);
  const [algorithm, setAlgorithm] = useState("Merge Sort");
  const [inputData, setInputData] = useState("38, 12, 45, 7, 23, 16, 9");
  const [simulations, setSimulations] = useState(initialSimulations);
  const [toast, setToast] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowSplash(false), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const launchSimulation = () => {
    const values = inputData.split(",").map((v) => Number(v.trim()));
    if (!inputData.trim() || values.some((v) => !Number.isFinite(v))) {
      setToast("Please enter valid numbers separated by commas.");
      return;
    }

    setSimulations((previous) => [
      {
        name: algorithm,
        category: "Sorting",
        time: "Just now",
        status: "Ready",
      },
      ...previous,
    ]);

    setShowModal(false);
    setToast(`${algorithm} simulation is ready to launch.`);
  };

  const openCategory = (title: string) => {
    setActiveNav(title === "Graphs" ? "Graph Studio" : title);
    setToast(`${title} workspace selected.`);
  };

  return (
    <div className="app-shell">
      <AnimatePresence>
        {showSplash && (
          <motion.div
            className="splash-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="splash-logo"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="brand-icon"><Binary size={34} /></div>
              <h1>ALGO<span>SCOPE</span></h1>
              <p>SEE ALGORITHMS THINK.</p>
            </motion.div>
            <div className="splash-loader"><span /></div>
          </motion.div>
        )}
      </AnimatePresence>

      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Binary size={25} /></div>
          <div>
            <h2>ALGO<span>SCOPE</span></h2>
            <p>ALGORITHM WORKSPACE</p>
          </div>
          <button className="mobile-close icon-button" onClick={() => setMobileMenu(false)}>
            <X size={19} />
          </button>
        </div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">A</div>
          <div className="workspace-info">
            <strong>Personal Workspace</strong>
            <span>Free plan</span>
          </div>
          <ChevronDown size={15} />
        </div>

        <p className="sidebar-label">WORKSPACE</p>
        <nav className="nav-list">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`nav-item ${activeNav === item.label ? "active" : ""}`}
                onClick={() => {
                  setActiveNav(item.label);
                  setMobileMenu(false);
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {activeNav === item.label && <span className="active-dot" />}
              </button>
            );
          })}
        </nav>

        <p className="sidebar-label tools-label">TOOLS</p>
        <nav className="nav-list">
          <button className="nav-item" onClick={() => setToast("Code playground is coming soon.")}>
            <Terminal size={18} /><span>Code Playground</span>
          </button>
          <button className="nav-item" onClick={() => setToast("Your saved simulations will appear here.")}>
            <BookOpen size={18} /><span>Saved Simulations</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Sparkles size={17} /></div>
            <strong>Keep exploring.</strong>
            <p>Your next algorithm breakthrough starts here.</p>
            <button onClick={() => setToast("More features are coming soon.")}>
              Explore features <ArrowUpRight size={14} />
            </button>
          </div>
          <button className="nav-item settings-button" onClick={() => setToast("Settings are coming soon.")}>
            <Settings size={18} /><span>Settings</span>
          </button>
          <div className="profile-row">
            <div className="profile-avatar">R</div>
            <div><strong>My Workspace</strong><span>Developer</span></div>
            <ChevronDown size={15} />
          </div>
        </div>
      </aside>

      {mobileMenu && <div className="mobile-backdrop" onClick={() => setMobileMenu(false)} />}

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu-button" onClick={() => setMobileMenu(true)}>
              <Menu size={20} />
            </button>
            <div className="breadcrumb">Workspace <ChevronRight size={14} /> <span>{activeNav}</span></div>
          </div>
          <div className="topbar-actions">
            <div className="system-status"><span /> All systems operational</div>
            <button className="icon-button notification-button" onClick={() => setToast("You're all caught up!")}>
              <Bell size={18} /><i />
            </button>
            <div className="topbar-avatar">R</div>
          </div>
        </header>

        <div className="dashboard-content">
          <motion.section
            className="welcome-section"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div>
              <div className="eyebrow"><span /> YOUR ALGORITHM LAB</div>
              <h1>Explore the logic.<br /><span>Visualize the magic.</span></h1>
              <p>Understand what's happening under the hood. One step, one operation, one algorithm at a time.</p>
              <div className="welcome-actions">
                <button className="primary-button" onClick={() => setShowModal(true)}>
                  <Plus size={17} /> New simulation
                </button>
                <button className="secondary-button" onClick={() => openCategory("Sorting")}>
                  Explore algorithms <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-core"><Binary size={58} /></div>
              <div className="floating-tag tag-top"><span /> EXECUTION ENGINE</div>
              <div className="floating-tag tag-bottom"><Activity size={13} /> LIVE VISUALIZATION</div>
              <div className="hero-grid-lines" />
            </div>
          </motion.section>

          <motion.section
            className="stats-grid"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <StatCard icon={<Activity size={18} />} label="Simulations run" value={String(simulations.length).padStart(2, "0")} detail="Your recent activity" />
            <StatCard icon={<Cpu size={18} />} label="Algorithms available" value="29" detail="Across 6 categories" />
            <StatCard icon={<Clock3 size={18} />} label="Learning streak" value="01 day" detail="Keep the momentum" />
            <StatCard icon={<Zap size={18} />} label="Workspace status" value="Ready" detail="Engine standing by" />
          </motion.section>

          <section className="section-block">
            <div className="section-heading">
              <div>
                <div className="eyebrow">PICK YOUR PLAYGROUND</div>
                <h2>Explore workspaces</h2>
                <p>Choose a topic and start experimenting.</p>
              </div>
              <button className="text-button" onClick={() => setToast("All workspaces are shown below.")}>
                View all <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="category-grid">
              {categories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <motion.button
                    key={category.title}
                    className={`category-card ${category.color}`}
                    onClick={() => openCategory(category.title)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.4 }}
                    whileHover={{ y: -5, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="category-top">
                      <div className="category-icon"><Icon size={21} /></div>
                      <ArrowUpRight size={17} className="category-arrow" />
                    </div>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <div className="category-footer"><span>{category.count}</span><ChevronRight size={15} /></div>
                  </motion.button>
                );
              })}
            </div>
          </section>

          <section className="bottom-grid">
            <div className="recent-panel">
              <div className="panel-heading">
                <div><h2>Recent simulations</h2><p>Pick up where you left off.</p></div>
                <button className="text-button" onClick={() => setToast("You're viewing your recent simulations.")}>View history <ArrowUpRight size={15} /></button>
              </div>
              <div className="simulation-list">
                {simulations.slice(0, 4).map((simulation, index) => (
                  <div className="simulation-row" key={`${simulation.name}-${index}`}>
                    <div className="simulation-icon"><Code2 size={17} /></div>
                    <div className="simulation-details"><strong>{simulation.name}</strong><span>{simulation.category} · {simulation.time}</span></div>
                    <span className={`simulation-status ${simulation.status === "Ready" ? "ready" : ""}`}>{simulation.status}</span>
                    <button className="row-arrow" onClick={() => setToast(`${simulation.name} selected.`)}><ArrowUpRight size={16} /></button>
                  </div>
                ))}
              </div>
            </div>

            <div className="quick-panel">
              <div className="quick-panel-glow" />
              <div className="quick-icon"><Command size={20} /></div>
              <div className="eyebrow">QUICK START</div>
              <h2>Ready to dive in?</h2>
              <p>Pick an algorithm, enter your data and watch the execution unfold.</p>
              <button className="primary-button full-button" onClick={() => setShowModal(true)}>
                <Play size={16} fill="currentColor" /> Launch a simulation
              </button>
              <div className="shortcut-hint"><span>TIP</span> Start with Merge Sort to see recursion in action.</div>
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 ALGOSCOPE</span>
            <span>BUILT FOR THE CURIOUS <Sparkles size={12} /></span>
          </footer>
        </div>
      </main>

      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setShowModal(false);
            }}
          >
            <motion.div
              className="simulation-modal"
              initial={{ opacity: 0, y: 25, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.97 }}
              transition={{ duration: 0.22 }}
            >
              <div className="modal-heading">
                <div className="modal-icon"><Binary size={22} /></div>
                <button className="icon-button" onClick={() => setShowModal(false)}><X size={19} /></button>
              </div>
              <div className="eyebrow">NEW WORKSPACE SESSION</div>
              <h2>Create a simulation</h2>
              <p className="modal-description">Configure your algorithm and give it some data to work with.</p>

              <label className="field-label" htmlFor="algorithm">Algorithm</label>
              <div className="select-wrap">
                <select id="algorithm" value={algorithm} onChange={(e) => setAlgorithm(e.target.value)}>
                  <option>Merge Sort</option>
                  <option>Quick Sort</option>
                  <option>Bubble Sort</option>
                  <option>Selection Sort</option>
                  <option>Insertion Sort</option>
                  <option>Heap Sort</option>
                </select>
                <ChevronDown size={16} />
              </div>

              <label className="field-label" htmlFor="input-data">Input array</label>
              <input
                id="input-data"
                className="data-input"
                value={inputData}
                onChange={(e) => setInputData(e.target.value)}
                placeholder="e.g. 38, 12, 45, 7, 23"
              />
              <div className="input-hint">Enter numbers separated by commas.</div>

              <div className="modal-preview">
                <span>PREVIEW</span>
                <div className="preview-bars">
                  {[38, 12, 45, 7, 23, 16, 9].map((n, i) => (
                    <div key={i} style={{ height: `${Math.max(12, n * 1.1)}px` }} />
                  ))}
                </div>
              </div>

              <button className="primary-button full-button modal-submit" onClick={launchSimulation}>
                <Play size={16} fill="currentColor" /> Create simulation
              </button>
              <div className="modal-footnote">You can change the input and playback settings later.</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <div className="toast-check"><Zap size={15} /></div>
            {toast}
            <button onClick={() => setToast("")}><X size={15} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatCard({
  icon, label, value, detail,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <motion.div className="stat-card" whileHover={{ y: -3 }}>
      <div className="stat-top"><div className="stat-icon">{icon}</div><span>{label}</span></div>
      <div className="stat-value">{value}</div>
      <div className="stat-detail"><span />{detail}</div>
    </motion.div>
  );
}