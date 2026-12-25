import React, { useMemo, useState } from "react";

const MAX_XP = 1200;

const MISSIONS = [
  {
    id: 1,
    code: "01 · SYNTAX",
    title: "Missing Semicolon",
    difficulty: "EASY",
    diffColor: "text-emerald-400",
    xp: 100,
    sector: "sector_01_power.js",
    sectorLabel: "Sector 01 · Power   Grid Relay",
    suspectedLine: 2,
    brief: "Repair the power output calculation so the reactor returns valid energy.",
    hint: "Fix the broken return statement so it returns base * 2;",
    previewLabel: "REACTOR OUTPUT",
    previewUnit: "MW",
    maxPreview: 200,
    starterCode: `function calcPower(base) {
  return base *
}
return { boostSpeed: calcPower(50) };`,
    expectedValue: 100,
    validate: (code) => {
      const body = code.split("return {")[0];
      const fn = new Function(`
        ${body}
        return typeof calcPower === "function" ? calcPower(50) : undefined;
      `);
      return fn();
    },
  },
  {
    id: 2,
    code: "02 · VARIABLE",
    title: "Incorrect Variable",
    difficulty: "EASY+",
    diffColor: "text-cyan-300",
    xp: 150,
    sector: "sector_02_shields.js",
    sectorLabel: "Sector 02 · Aegis Shield Array",
    suspectedLine: 2,
    brief: "Use the shieldMultiplier parameter instead of the wrong factor variable.",
    hint: "Replace `factor` with `shieldMultiplier`.",
    previewLabel: "SHIELD INTEGRITY",
    previewUnit: "%",
    maxPreview: 100,
    starterCode: `function calcShield(base, shieldMultiplier) {
  const value = base * factor;
  return value;
}
return { boostSpeed: calcShield(20, 4) };`,
    expectedValue: 80,
    validate: (code) => {
      const body = code.split("return {")[0];
      const fn = new Function(`
        const factor = 0;
        ${body}
        return typeof calcShield === "function" ? calcShield(20, 4) : undefined;
      `);
      return fn();
    },
  },
  {
    id: 3,
    code: "03 · FUNCTION",
    title: "Broken Function",
    difficulty: "MEDIUM",
    diffColor: "text-sky-400",
    xp: 200,
    sector: "sector_03_drones.js",
    sectorLabel: "Sector 03 · Recon Drone Fleet",
    suspectedLine: 3,
    brief: "Repair the calculateBoost function so it returns the boosted speed.",
    hint: "Add `return ` before `total;` on line 3.",
    previewLabel: "DRONE VELOCITY",
    previewUnit: "km/s",
    maxPreview: 200,
    starterCode: `function calculateBoost(speed, multiplier) {
  const total = speed * multiplier;
  total;
}
return { boostSpeed: calculateBoost(40, 3) };`,
    expectedValue: 120,
    validate: (code) => {
      const body = code.split("return {")[0];
      const fn = new Function(`
        ${body}
        return typeof calculateBoost === "function" ? calculateBoost(40, 3) : undefined;
      `);
      return fn();
    },
  },
  {
    id: 4,
    code: "04 · LOGIC",
    title: "Logical Error",
    difficulty: "HARD",
    diffColor: "text-amber-400",
    xp: 250,
    sector: "sector_04_routing.js",
    sectorLabel: "Sector 04 · Packet Routing Core",
    suspectedLine: 2,
    brief: "Fix the bonus logic so VIP packets get +50 throughput instead of -50.",
    hint: "Change `base - bonus` to `base + bonus`.",
    previewLabel: "THROUGHPUT",
    previewUnit: "Gbps",
    maxPreview: 250,
    starterCode: `function routeBandwidth(base, bonus) {
  return base - bonus;
}
return { boostSpeed: routeBandwidth(120, 50) };`,
    expectedValue: 170,
    validate: (code) => {
      const body = code.split("return {")[0];
      const fn = new Function(`
        ${body}
        return typeof routeBandwidth === "function" ? routeBandwidth(120, 50) : undefined;
      `);
      return fn();
    },
  },
  {
    id: 5,
    code: "05 · FINAL BOSS",
    title: "Defeat CYBER-HYDRA",
    difficulty: "FINAL BOSS",
    diffColor: "text-rose-400",
    xp: 500,
    sector: "sector_05_hydra.js",
    sectorLabel: "Sector 05 · Hydra Firewall Core",
    suspectedLine: 2,
    brief: "Compute total strike power: (damage * heads) + overdrive.",
    hint: "Change line 2 to `const power = (damage * heads) + overdrive;`.",
    previewLabel: "STRIKE POWER",
    previewUnit: "GW",
    maxPreview: 500,
    starterCode: `function hydraStrike(damage, heads, overdrive) {
  const power = damage + heads;
  return power;
}
return { boostSpeed: hydraStrike(80, 3, 120) };`,
    expectedValue: 360,
    validate: (code) => {
      const body = code.split("return {")[0];
      const fn = new Function(`
        ${body}
        return typeof hydraStrike === "function" ? hydraStrike(80, 3, 120) : undefined;
      `);
      return fn();
    },
  },
];

const BADGES = [
  { id: "first_patch", label: "First Patch", icon: "🛡️" },
  { id: "combo_3x", label: "3x Combo", icon: "⚡" },
  { id: "no_damage", label: "No Damage", icon: "🔰" },
  { id: "world_saver", label: "World Saver", icon: "🏆" },
];

export default function App() {
  const [activeId, setActiveId] = useState(3);
  const [codes, setCodes] = useState(() =>
    Object.fromEntries(MISSIONS.map((m) => [m.id, m.starterCode]))
  );
  const [solvedIds, setSolvedIds] = useState([]);
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lives, setLives] = useState(3);
  const [mistakes, setMistakes] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | patched | error | gameover
  const [previewValue, setPreviewValue] = useState(0);
  const [logs, setLogs] = useState([
    "System initialized. Awaiting code patch...",
    'Edit the highlighted bug and click "Check Solution".',
    "Loaded sector_01_power.js (Easy).",
    "Loaded sector_02_shields.js (Easy+).",
    "Loaded sector_03_drones.js (Medium).",
  ]);

  const mission = useMemo(
    () => MISSIONS.find((m) => m.id === activeId) || MISSIONS[0],
    [activeId]
  );

  const currentCode = codes[mission.id] ?? mission.starterCode;
  const lines = currentCode.split("\n");
  const level = Math.min(5, 1 + Math.floor(xp / 250));
  const xpPercent = Math.min(100, (xp / MAX_XP) * 100);
  const previewPercent = Math.min(
    100,
    Math.max(0, (previewValue / mission.maxPreview) * 100)
  );

  const unlockedBadges = useMemo(() => {
    const set = new Set();
    if (solvedIds.length >= 1) set.add("first_patch");
    if (streak >= 3) set.add("combo_3x");
    if (solvedIds.length >= 3 && mistakes === 0) set.add("no_damage");
    if (solvedIds.length === MISSIONS.length) set.add("world_saver");
    return set;
  }, [solvedIds, streak, mistakes]);

  const pushLog = (msg) => {
    setLogs((prev) => [...prev.slice(-18), msg]);
  };

  const selectMission = (id) => {
    setActiveId(id);
    setShowHint(false);
    const isSolved = solvedIds.includes(id);
    setStatus(isSolved ? "patched" : "idle");
    const target = MISSIONS.find((m) => m.id === id);
    setPreviewValue(isSolved ? target.expectedValue : 0);
    pushLog(`Switched to ${target.sector} (${target.difficulty}).`);
  };

  const handleCodeChange = (val) => {
    setCodes((prev) => ({ ...prev, [mission.id]: val }));
    if (status === "error") setStatus("idle");
  };

  const handleReset = () => {
    setCodes((prev) => ({ ...prev, [mission.id]: mission.starterCode }));
    setShowHint(false);
    setStatus("idle");
    setPreviewValue(0);
    pushLog(`Reset ${mission.sector} to starter patch.`);
  };

  const handleCheckSolution = () => {
    if (lives <= 0) {
      pushLog("ERROR: No lives remaining. Reboot arena to continue.");
      return;
    }

    try {
      const result = mission.validate(currentCode);

      if (result === mission.expectedValue) {
        const firstTime = !solvedIds.includes(mission.id);
        const nextStreak = streak + 1;
        const bonusXp = firstTime ? mission.xp + (nextStreak >= 3 ? 50 : 0) : 0;

        if (firstTime) {
          setSolvedIds((prev) => [...prev, mission.id]);
          setXp((prev) => Math.min(MAX_XP, prev + bonusXp));
        }

        setStreak(nextStreak);
        setPreviewValue(result);
        setStatus("patched");
        pushLog(
          `PATCH VERIFIED: ${mission.sector} returned ${result} ${mission.previewUnit}${
            firstTime ? ` (+${bonusXp} XP)` : ""
          }.`
        );

        const nextMission = MISSIONS.find(
          (m) => m.id !== mission.id && !solvedIds.includes(m.id) && m.id > mission.id
        );
        if (nextMission && firstTime) {
          pushLog(`Next target available: ${nextMission.code} — ${nextMission.title}.`);
        }
      } else {
        const nextLives = Math.max(0, lives - 1);
        setLives(nextLives);
        setMistakes((m) => m + 1);
        setStreak(0);
        setPreviewValue(0);
        setStatus(nextLives === 0 ? "gameover" : "error");
        pushLog(
          `ASSERTION FAILED: Expected ${mission.expectedValue}, got ${String(result)}. (-1 LIFE)`
        );
      }
    } catch (err) {
      const nextLives = Math.max(0, lives - 1);
      setLives(nextLives);
      setMistakes((m) => m + 1);
      setStreak(0);
      setPreviewValue(0);
      setStatus(nextLives === 0 ? "gameover" : "error");
      pushLog(`RUNTIME ERROR: ${err.message} (-1 LIFE)`);
    }
  };

  const handleRestartArena = () => {
    setCodes(Object.fromEntries(MISSIONS.map((m) => [m.id, m.starterCode])));
    setSolvedIds([]);
    setXp(0);
    setStreak(0);
    setLives(3);
    setMistakes(0);
    setActiveId(3);
    setShowHint(false);
    setStatus("idle");
    setPreviewValue(0);
    setLogs(["Arena rebooted. All sectors restored to baseline."]);
  };

  return (
    <div className="min-h-screen bg-[#070b12] text-slate-100 p-3 md:p-5 flex flex-col gap-4 font-sans">
      {/* TOP HUD */}
      <header className="bg-[#0d1420] border border-slate-800/90 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400 text-lg">
            👾
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-wider text-sm">BUG HUNTER</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 font-mono">
                v2.4
              </span>
            </div>
            <p className="text-[10px] tracking-widest text-slate-400 uppercase">
              Cyber World Defense Arena
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 flex-1 min-w-[220px] max-w-xl">
          <div className="shrink-0">
            <div className="text-[10px] text-slate-400 uppercase">Level</div>
            <div className="font-mono text-sm font-bold text-cyan-300">
              LVL {level} / 5
            </div>
          </div>

          <div className="flex-1">
            <div className="flex justify-between text-[10px] font-mono mb-1">
              <span className="text-slate-400 uppercase">Stabilization XP</span>
              <span className="text-emerald-400">
                {xp} / {MAX_XP} XP
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-500"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-amber-300">
            ⚡ {streak}x STREAK
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono flex items-center gap-1.5">
            <span className="text-slate-400">LIVES</span>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={i < lives ? "text-rose-400" : "text-slate-700"}
              >
                ♥
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
            <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-xs">
              🕵️
            </div>
            <div className="leading-tight">
              <div className="text-xs font-semibold">Agent_0x7</div>
              <div className="text-[10px] text-emerald-400">Junior Debugger</div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        {/* LEFT SIDEBAR */}
        <aside className="lg:col-span-3 flex flex-col gap-4">
          <section className="bg-[#0d1420] border border-slate-800/90 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold tracking-wide text-slate-200">
                🌐 World Missions
              </h2>
              <span className="text-xs font-mono text-slate-400">
                {solvedIds.length} / {MISSIONS.length}
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {MISSIONS.map((m) => {
                const isActive = m.id === mission.id;
                const isSolved = solvedIds.includes(m.id);
                return (
                  <button
                    key={m.id}
                    onClick={() => selectMission(m.id)}
                    className={`w-full text-left rounded-lg p-3 border transition cursor-pointer ${
                      isActive
                        ? "bg-cyan-950/40 border-cyan-400/70 shadow-[0_0_20px_rgba(34,211,238,0.1)]"
                        : "bg-[#090f18] border-slate-800/80 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                      <span className="text-slate-400">{m.code}</span>
                      <span className={m.diffColor}>{m.difficulty}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-100">
                        {m.title}
                      </span>
                      {isSolved && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                          FIXED
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-emerald-400 mt-1">
                      +{m.xp} XP
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="bg-[#0d1420] border border-slate-800/90 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold text-slate-200">🏅 Badges</h2>
              <span className="text-xs font-mono text-slate-400">
                {unlockedBadges.size} / {BADGES.length}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {BADGES.map((b) => {
                const earned = unlockedBadges.has(b.id);
                return (
                  <div
                    key={b.id}
                    className={`rounded-lg p-3 border text-center transition ${
                      earned
                        ? "bg-emerald-500/10 border-emerald-400/50 text-slate-100 shadow-[0_0_15px_rgba(52,211,153,0.1)]"
                        : "bg-[#090f18] border-slate-800/80 text-slate-500"
                    }`}
                  >
                    <div className="text-base mb-1">{b.icon}</div>
                    <div className="text-[11px] font-medium">{b.label}</div>
                  </div>
                );
              })}
            </div>
          </section>
        </aside>

        {/* CENTER CODE EDITOR */}
        <main className="lg:col-span-6 bg-[#0d1420] border border-slate-800/90 rounded-xl p-4 flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                MISSION {String(mission.id).padStart(2, "0")} · {mission.difficulty}
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-mono px-2.5 py-1 rounded border ${
                    status === "patched"
                      ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-300"
                      : "bg-rose-500/15 border-rose-400/40 text-rose-300"
                  }`}
                >
                  {status === "patched" ? "PATCHED" : "1 BUG DETECTED"}
                </span>
                <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                  +{mission.xp} XP
                </span>
              </div>
            </div>

            <h1 className="text-xl font-bold">Find and fix the bug!</h1>
            <p className="text-xs text-slate-400 mt-1">{mission.brief}</p>

            {/* CODE BOX */}
            <div className="mt-4 rounded-xl border border-slate-800 bg-[#060a11] overflow-hidden">
              <div className="px-3.5 py-2 bg-[#0b111c] border-b border-slate-800 flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-300">📄 {mission.sector}</span>
                <span className={status === "patched" ? "text-emerald-400" : "text-rose-400"}>
                  {status === "patched"
                    ? "All checks passed"
                    : `Suspected error: Line ${mission.suspectedLine}`}
                </span>
              </div>

              <div className="relative grid grid-cols-[52px_1fr] min-h-[290px] font-mono text-xs leading-6">
                {/* Line Numbers */}
                <div className="py-3 bg-[#080d16] border-r border-slate-800/80 text-right pr-2.5 select-none">
                  {lines.map((_, idx) => {
                    const lineNum = idx + 1;
                    const isSuspected =
                      lineNum === mission.suspectedLine && status !== "patched";
                    return (
                      <div
                        key={lineNum}
                        className={
                          isSuspected ? "text-rose-400 font-bold" : "text-slate-600"
                        }
                      >
                        {isSuspected ? "• " : ""}
                        {String(lineNum).padStart(2, "0")}
                      </div>
                    );
                  })}
                </div>

                {/* Highlight backdrop + editable textarea */}
                <div className="relative">
                  <div className="py-3 pointer-events-none select-none">
                    {lines.map((_, idx) => {
                      const lineNum = idx + 1;
                      const isSuspected =
                        lineNum === mission.suspectedLine && status !== "patched";
                      return (
                        <div
                          key={lineNum}
                          className={`h-6 ${
                            isSuspected
                              ? "bg-rose-500/15 border-l-2 border-rose-500"
                              : ""
                          }`}
                        />
                      );
                    })}
                  </div>

                  <textarea
                    value={currentCode}
                    onChange={(e) => handleCodeChange(e.target.value)}
                    spellCheck={false}
                    className="absolute inset-0 w-full h-full p-3 bg-transparent text-slate-100 caret-cyan-400 resize-none focus:outline-none leading-6 font-mono text-xs"
                  />
                </div>
              </div>
            </div>

            {showHint && (
              <div className="mt-3 rounded-lg bg-cyan-500/10 border border-cyan-400/30 px-3.5 py-2.5 text-xs text-cyan-200">
                💡 <strong>Hint:</strong> {mission.hint}
              </div>
            )}
          </div>

          {/* BOTTOM CONTROLS */}
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
            <div className="flex items-center gap-2">
              <button
                onClick={handleReset}
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono transition cursor-pointer"
                title="Reset mission code"
              >
                ↻
              </button>
              <button
                onClick={() => setShowHint((h) => !h)}
                className="px-3.5 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-300 text-xs font-medium transition cursor-pointer"
              >
                💡 Hint
              </button>
            </div>

            {lives === 0 ? (
              <button
                onClick={handleRestartArena}
                className="px-5 py-2.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 font-semibold text-xs transition cursor-pointer"
              >
                Reboot Arena
              </button>
            ) : (
              <button
                onClick={handleCheckSolution}
                className="px-5 py-2.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold text-xs transition cursor-pointer shadow-[0_0_20px_rgba(52,211,153,0.2)]"
              >
                ▶ Check Solution
              </button>
            )}
          </div>
        </main>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <section className="bg-[#0d1420] border border-slate-800/90 rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-sm font-semibold">Live Code Preview</h2>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                  status === "patched"
                    ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-300"
                    : "bg-rose-500/15 border-rose-400/40 text-rose-300"
                }`}
              >
                {status === "patched" ? "SYSTEM ONLINE" : "BUG ACTIVE"}
              </span>
            </div>
            <p className="text-[11px] text-cyan-400 mb-3">{mission.sectorLabel}</p>

            <div className="rounded-lg bg-[#060a11] border border-slate-800 p-4">
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-3">
                <span>{mission.previewLabel}</span>
                <span className="text-sm font-bold text-slate-100">
                  {previewValue} {mission.previewUnit}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-lg">🚀</span>
                <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      status === "patched" ? "bg-emerald-400" : "bg-cyan-400"
                    }`}
                    style={{ width: `${previewPercent}%` }}
                  />
                </div>
              </div>

              <p className="text-[11px] text-slate-400 mt-4">
                {status === "patched"
                  ? `Patch verified. Telemetry nominal at ${previewValue} ${mission.previewUnit}.`
                  : "Function returns undefined or invalid output. Thrusters idle."}
              </p>
            </div>
          </section>

          <section className="bg-[#0d1420] border border-slate-800/90 rounded-xl p-4 flex-1 flex flex-col min-h-[240px]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold text-emerald-400">
                💻 Diagnostic Console
              </h2>
              <span className="text-[10px] font-mono text-slate-500">
                JS_RUNTIME
              </span>
            </div>

            <div className="rounded-lg bg-[#060a11] border border-slate-800 p-3 font-mono text-[11px] leading-5 text-slate-300 flex-1 overflow-y-auto space-y-1 max-h-[280px]">
              {logs.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.includes("ERROR") || line.includes("FAILED")
                      ? "text-rose-400"
                      : line.includes("VERIFIED")
                        ? "text-emerald-400"
                        : "text-slate-300"
                  }
                >
                  &gt; {line}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}