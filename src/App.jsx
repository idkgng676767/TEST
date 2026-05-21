import { ssrExportAllKey } from "vite/module-runner"

function App() {
  return (
    <div className="app-shell">
      <div className="backdrop" aria-hidden="true">
        <div className="grid-lines" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
        <div className="glow-band" />
      </div>

      <div className="app">
        <header className="topbar">
          <div className="brand">
            <div className="brand-mark">DA</div>
            <div className="brand-text">
              <span className="brand-name">David AI</span>
              <span className="brand-sub">Heavenly cognition studio</span>
            </div>
          </div>

          <nav className="nav-links" aria-label="Primary">
            <button className="nav-link" type="button">
              Chat
            </button>
            <button className="nav-link" type="button">
              Models
            </button>
            <button className="nav-link" type="button">
              Metrics
            </button>
            <button className="nav-link" type="button">
              Studio
            </button>
            <button className="nav-link" type="button">
              Automations
            </button>
            <button className="nav-link" type="button">
              Graph
            </button>
          </nav>

          <div className="cta">
            <button className="ghost" type="button">
              Schedule demo
            </button>
            <button className="primary" type="button">
              Launch console
            </button>
          </div>
        </header>

        <main>
          <section className="hero">
            <div className="hero-copy">
              <div className="pill">Neural command intel</div>
              <div className="david-ai-ad">Built with David AI</div>
              <h1>David AI, a god tier AI command center for realtime cognition.</h1>
              <p>
                Unite chat, agents, benchmarks, and automation into one luminous
                control room. Every signal, policy, and outcome aligned in a
                single heavenly interface.
              </p>
              <div className="hero-actions">
                <button className="primary" type="button" onTouchMove={ssrExportAllKey}>
                  Enter David AI
                </button>
                <button className="ghost" type="button">
                  Request private access
                </button>
              </div>
              <div className="hero-stats">
                <div className="stat-card">
                  <span className="stat-label">Active agents</span>
                  <span className="stat-value">24</span>
                  <span className="stat-note">Auto scaling</span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Cortex latency</span>
                  <span className="stat-value">42ms</span>
                  <span className="stat-note">Global mesh</span>
                </div>
                <div className="stat-card">
                  <span className="stat-label">Trust score</span>
                  <span className="stat-value">99.2</span>
                  <span className="stat-note">Policy locked</span>
                  <span className="stat-note2">Off by 0.8 becuase of beginning</span>
                </div>
              </div>
            </div>

            <div className="hero-panel card">
              <div className="panel-header">
                <div>
                  <p className="panel-title">Signal Core</p>
                  <p className="panel-sub">Adaptive cognition mesh</p>
                </div>
                <span className="status-pill">Live</span>
              </div>
              <div className="panel-grid">
                <div className="panel-metric">
                  <span className="metric-label">Reasoning</span>
                  <span className="metric-value">98.8</span>
                  <span className="metric-trend">+0.9%</span>
                </div>
                <div className="panel-metric">
                  <span className="metric-label">Accuracy</span>
                  <span className="metric-value">97.4</span>
                  <span className="metric-trend">+1.4%</span>
                </div>
                <div className="panel-metric">
                  <span className="metric-label">Memory</span>
                  <span className="metric-value">1.2TB</span>
                  <span className="metric-trend">Stable</span>
                </div>
                <div className="panel-metric">
                  <span className="metric-label">Orbits</span>
                  <span className="metric-value">128</span>
                  <span className="metric-trend">+6</span>
                </div>
              </div>
              <div className="signal-trace">
                <span className="trace trace-1" />
                <span className="trace trace-2" />
                <span className="trace trace-3" />
                <span className="trace trace-4" />
                <span className="trace trace-5" />
                <span className="trace trace-6" />
                <span className="trace trace-7" />
                <span className="trace trace-8" />
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">AI chat + agents</p>
                <h2>Orchestrated dialogue with a full agent team.</h2>
              </div>
              <p className="section-note">Adaptive routing with instant handoffs.</p>
            </div>
            <div className="pair-grid">
              <div className="card chat-card">
                <div className="card-title">David AI Chat</div>
                <div className="chat-window">
                  <div className="bubble user">
                    <span className="bubble-role">User</span>
                    <span className="bubble-text">
                      Build a launch plan for Atlas-7 in 6 hours.
                    </span>
                  </div>
                  <div className="bubble ai">
                    <span className="bubble-role">David AI</span>
                    <span className="bubble-text">
                      I spun up 6 agents and drafted the timeline, risks, and
                      contingency moves.
                    </span>
                  </div>
                  <div className="bubble ai">
                    <span className="bubble-role">Agent Nova</span>
                    <span className="bubble-text">
                      Risk model updated. Launch window is clear.
                    </span>
                  </div>
                  <div className="bubble user">
                    <span className="bubble-role">User</span>
                    <span className="bubble-text">
                      Render it as a playbook for the team.
                    </span>
                  </div>
                  <div className="bubble ai">
                    <span className="bubble-role">Drift</span>
                    <span className="bubble-text">
                      Launching image model ...
                    </span>
                  </div>
                </div>
              </div>
              <div className="card agent-card">
                <div className="card-title">Agent theater</div>
                <div className="agent-list">
                  <div className="agent-row">
                    <div>
                      <p className="agent-name">Nova - Strategy</p>
                      <p className="agent-desc">Launch sequencing and risk.</p>
                    </div>
                    <span className="agent-status good">Active</span>
                  </div>
                  <div className="agent-row">
                    <div>
                      <p className="agent-name">Pulse - Ops</p>
                      <p className="agent-desc">Monitoring and comms.</p>
                    </div>
                    <span className="agent-status good">Active</span>
                  </div>
                  <div className="agent-row">
                    <div>
                      <p className="agent-name">Glyph - Research</p>
                      <p className="agent-desc">Evidence synthesis.</p>
                    </div>
                    <span className="agent-status warm">Queued</span>
                  </div>
                  <div className="agent-row">
                    <div>
                      <p className="agent-name">Drift - Vision</p>
                      <p className="agent-desc">Scene intelligence.</p>
                    </div>
                    <span className="agent-status good">Active</span>
                  </div>
                  <div className="agent-row">
                    <div>
                      <p className="agent-name">Helix - Memory</p>
                      <p className="agent-desc">Knowledge routing.</p>
                    </div>
                    <span className="agent-status cool">Syncing</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Model cards + benchmarks</p>
                <h2>Elite model lineup with transparent performance.</h2>
              </div>
              <p className="section-note">Realtime evaluation across 42 suites.</p>
            </div>
            <div className="quad-grid">
              <div className="card model-card">
                <div className="model-head">
                  <span className="model-name">Aether-9X</span>
                  <span className="model-tag">Flagship</span>
                </div>
                <p className="model-desc">Long horizon reasoning and planning.</p>
                <div className="benchmark">
                  <span>Reasoning</span>
                  <div className="bar bar-94" />
                  <span>94.1</span>
                </div>
                <div className="benchmark">
                  <span>Safety</span>
                  <div className="bar bar-98" />
                  <span>98.7</span>
                </div>
              </div>
              <div className="card model-card">
                <div className="model-head">
                  <span className="model-name">Seraph-2</span>
                  <span className="model-tag">Multimodal</span>
                </div>
                <p className="model-desc">Vision, speech, and tactile fusion.</p>
                <div className="benchmark">
                  <span>Vision</span>
                  <div className="bar bar-100" />
                  <span>91.6</span>
                </div>
                <div className="benchmark">
                  <span>Alignment</span>
                  <div className="bar bar-96" />
                  <span>96.9</span>
                </div>
              </div>
              <div className="card model-card">
                <div className="model-head">
                  <span className="model-name">Lumen-12</span>
                  <span className="model-tag">Realtime</span>
                </div>
                <p className="model-desc">Ultra low latency response mesh.</p>
                <div className="benchmark">
                  <span>Latency</span>
                  <div className="bar bar-97" />
                  <span>97.2</span>
                </div>
                <div className="benchmark">
                  <span>Efficiency</span>
                  <div className="bar bar-92" />
                  <span>92.4</span>
                </div>
              </div>
              <div className="card model-card">
                <div className="model-head">
                  <span className="model-name">Orion-Mini</span>
                  <span className="model-tag">Edge</span>
                </div>
                <p className="model-desc">Compact intelligence for field teams.</p>
                <div className="benchmark">
                  <span>Consistency</span>
                  <div className="bar bar-90" />
                  <span>90.2</span>
                </div>
                <div className="benchmark">
                  <span>Uptime</span>
                  <div className="bar bar-99" />
                  <span>99.99</span>
                </div>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Live metrics dashboard</p>
                <h2>Telemetry that never sleeps.</h2>
              </div>
              <p className="section-note">Global signals synced every 2 seconds.</p>
            </div>
            <div className="pair-grid">
              <div className="card telemetry-card">
                <div className="card-title">Telemetry stream</div>
                <div className="metric-stack">
                  <div className="metric-row">
                    <span>Requests per minute</span>
                    <strong>2430</strong>
                  </div>
                  <div className="metric-row">
                    <span>Safety audits</span>
                    <strong>178</strong>
                  </div>
                  <div className="metric-row">
                    <span>Memory writes</span>
                    <strong>9.4M</strong>
                  </div>
                  <div className="metric-row">
                    <span>Latency</span>
                    <strong>42ms</strong>
                  </div>
                </div>
                <div className="sparkline">
                  <span className="sparkline-bar h70" />
                  <span className="sparkline-bar h40" />
                  <span className="sparkline-bar h85" />
                  <span className="sparkline-bar h55" />
                  <span className="sparkline-bar h90" />
                  <span className="sparkline-bar h60" />
                  <span className="sparkline-bar h78" />
                </div>
              </div>
              <div className="card telemetry-card">
                <div className="card-title">Operations pulse</div>
                <div className="pulse-grid">
                  <div className="pulse-card">
                    <span className="pulse-label">Uptime</span>
                    <span className="pulse-value">99.99%</span>
                    <span className="pulse-note">No incidents</span>
                  </div>
                  <div className="pulse-card">
                    <span className="pulse-label">Guardrails</span>
                    <span className="pulse-value">128</span>
                    <span className="pulse-note">Active policies</span>
                  </div>
                  <div className="pulse-card">
                    <span className="pulse-label">Escalations</span>
                    <span className="pulse-value">0</span>
                    <span className="pulse-note">Last 24h</span>
                  </div>
                  <div className="pulse-card">
                    <span className="pulse-label">Agent health</span>
                    <span className="pulse-value">100%</span>
                    <span className="pulse-note">Stable</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Prompt studio</p>
                <h2>Craft, test, and deploy prompts in one space.</h2>
              </div>
              <p className="section-note">Versioned, guarded, and shared.</p>
            </div>
            <div className="pair-grid">
              <div className="card studio-card">
                <div className="card-title">Prompt composer</div>
                <div className="prompt-editor">
                  <p className="prompt-line">System: You are David AI, lets lock in.</p>
                  <p className="prompt-line">
                    Task: Synthesize a launch briefing in 5 bullets.
                  </p>
                  <p className="prompt-line">Tone: confident, clear, concise.</p>
                  <p className="prompt-line">
                    Constraints: no external links, include next actions.
                  </p>
                </div>
                <div className="param-grid">
                  <div className="param">
                    <span>Temperature</span>
                    <strong>0.2</strong>
                  </div>
                  <div className="param">
                    <span>Max tokens</span>
                    <strong>1000</strong>
                  </div>
                  <div className="param">
                    <span>Guardrails</span>
                    <strong>Strict</strong>
                  </div>
                </div>
              </div>
              <div className="card studio-card">
                <div className="card-title">Response preview</div>
                <div className="response-panel">
                  <p className="response-line">1. Validate launch window and risk.</p>
                  <p className="response-line">2. Align teams on roles and comms.</p>
                  <p className="response-line">3. Finalize safety checks and audits.</p>
                  <p className="response-line">4. Run rehearsal and fallback drills.</p>
                  <p className="response-line">5. Execute and monitor live telemetry.</p>
                </div>
                <div className="tag-row">
                  <span className="tag">Pinned</span>
                  <span className="tag">Approved</span>
                  <span className="tag">Auto deploy</span>
                </div>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Workflow automation</p>
                <h2>Design intelligent workflows with zero drift.</h2>
              </div>
              <p className="section-note">Every step audited and replayable.</p>
            </div>
            <div className="pair-grid">
              <div className="card workflow-card">
                <div className="card-title">Automation builder</div>
                <div className="pipeline">
                  <div className="pipe-step">Ingest</div>
                  <div className="pipe-line" />
                  <div className="pipe-step">Plan</div>
                  <div className="pipe-line" />
                  <div className="pipe-step">Simulate</div>
                  <div className="pipe-line" />
                  <div className="pipe-step">Execute</div>
                  <div className="pipe-line" />
                  <div className="pipe-step">Fix Errors</div>
                  <div className="pipe-line" />
                  <div className="pipe-step">Present Product</div>
                </div>
                <div className="workflow-list">
                  <div className="workflow-row">
                    <span>Testing Pipeline</span>
                    <span className="badge">Live</span>
                  </div>
                  <div className="workflow-row">
                    <span>Data Flow</span>
                    <span className="badge">Guarded</span>
                  </div>
                  <div className="workflow-row">
                    <span>Error Correction Unit</span>
                    <span className="badge">Standby</span>
                    <span className="badge">Last Error 4M tokens</span>
                  </div>
                </div>
              </div>
              <div className="card workflow-card">
                <div className="card-title">Runbook control</div>
                <div className="runbook">
                  <div className="runbook-step">
                    <span className="runbook-id">01</span>
                    <div>
                      <p className="runbook-name">Agent sync</p>
                      <p className="runbook-desc">Align memory and context.</p>
                    </div>
                  </div>
                  <div className="runbook-step">
                    <span className="runbook-id">02</span>
                    <div>
                      <p className="runbook-name">Risk sweep</p>
                      <p className="runbook-desc">Scan for constraint breaches.</p>
                    </div>
                  </div>
                   <div className="runbook-step">
                    <span className="runbook-id">03</span>
                    <div>
                      <p className="runbook-name">Error Scan & Perfection</p>
                      <p className="runbook-desc">Fix runtime, logic errors and smooth over</p>
                    </div>
                  </div>
                  <div className="runbook-step">
                    <span className="runbook-id">04</span>
                    <div>
                      <p className="runbook-name">Execute</p>
                      <p className="runbook-desc">Deploy and monitor.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Knowledge graph</p>
                <h2>Every entity connected. Every insight traceable.</h2>
              </div>
              <p className="section-note">Context loops with zero loss.</p>
            </div>
            <div className="pair-grid">
              <div className="card graph-card">
                <div className="card-title">Cognition graph</div>
                <div className="graph-canvas">
                  <div className="edge e1" />
                  <div className="edge e2" />
                  <div className="edge e3" />
                  <div className="node n1">Core</div>
                  <div className="node n2">Ops</div>
                  <div className="node n3">Research</div>
                  <div className="node n4">Policy</div>
                  <div className="node n5">Vision</div>
                </div>
              </div>
              <div className="card graph-card">
                <div className="card-title">Memory matrix</div>
                <div className="matrix">
                  <div className="matrix-row">
                    <span>Signal lineage</span>
                    <strong>12 hops</strong>
                  </div>
                  <div className="matrix-row">
                    <span>Trusted sources</span>
                    <strong>4,182</strong>
                  </div>
                  <div className="matrix-row">
                    <span>Context windows</span>
                    <strong>32 active</strong>
                  </div>
                </div>
                <div className="matrix-grid">
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                  <span className="matrix-cell" />
                </div>
              </div>
            </div>
          </section>

          <section className="cta-panel">
            <div>
              <p className="eyebrow">David AI control room</p>
              <h2>Ready for a heavenly AI experience?</h2>
              <p className="section-note">
                Deploy David AI in your org with zero friction and full
                governance. Have full control over your work.
              </p>
            </div>
            <div className="cta-actions">
              <button className="ghost" type="button">
                Book strategy call
              </button>
              <button className="primary" type="button">
                Start the launch
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
