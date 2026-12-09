import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = pageMetadata("Vector — Native Linux Terminal", "An open-source, native Linux terminal emulator built around GTK4, Libadwaita and VTE for everyday keyboard-driven command-line workflows.", "/projects/vector")

function TechnicalTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return <div className="overflow-x-auto rounded-xl border border-border my-6"><table className="w-full min-w-[420px] text-left text-sm"><thead className="bg-muted/40"><tr>{headers.map(h => <th key={h} className="p-3 font-semibold">{h}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row[0]} className="border-t border-border">{row.map((cell, i) => i === 0 ? <th key={i} scope="row" className="p-3 align-top font-medium">{cell}</th> : <td key={i} className="p-3 align-top">{cell}</td>)}</tr>)}</tbody></table></div>
}

export default function CaseStudy(){return <main className="pf-home pf-subpage">
<Link className="pf-project-nav-back" href="/projects"><ArrowLeft size={16}/> All projects</Link>
<section className="pf-subhero"><span className="pf-kicker">OPEN SOURCE / DEVELOPER TOOLS / LINUX</span><h1 className="pf-subtitle">Vector.</h1><p className="pf-subintro">An open-source, native Linux terminal emulator built around GTK4, Libadwaita and VTE for everyday keyboard-driven command-line workflows.</p><div className="flex flex-wrap gap-5 mt-5"><a className="pf-text-link" href="https://vector.xanmoy.dev/" target="_blank" rel="noopener noreferrer">Official website ↗</a><a className="pf-text-link" href="https://github.com/xanmoy/vector" target="_blank" rel="noopener noreferrer">Source code ↗</a></div></section>
<div className="pf-databridge-body"><div className="pf-cover"><img src="/projects/vector.svg" alt="Illustrative Vector terminal window" width={1200} height={720}/></div>
<h2>Engineering problem</h2><p>Data engineers, DevOps practitioners and developers spend substantial time in command-line environments. Vector explores a focused Linux-native terminal experience with restrained visual design, keyboard navigation and practical session controls, without requiring a web-based desktop runtime.</p>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">{[["Native Linux","GTK4 + Libadwaita"],["PTY sessions","VTE terminal emulation"],["Open source","GPL-3.0-or-later"]].map(([t,d])=><div key={t} className="rounded-xl border border-border p-4"><strong>{t}</strong><p className="text-sm text-muted-foreground">{d}</p></div>)}</div>
<h2>Architecture &amp; session lifecycle</h2><ol className="pf-workflow" role="list">
<li><strong>Application shell</strong> GTK4 and Libadwaita manage native windows, widgets and desktop integration.</li>
<li><strong>Session management</strong> The application creates terminal widgets, manages tabs and updates session titles.</li>
<li><strong>Terminal emulation</strong> VTE handles terminal escape sequences, input, rendering, selection and scrollback.</li>
<li><strong>PTY and shell</strong> A pseudo-terminal connects interactive shell processes with the terminal interface, carrying input and output between them.</li>
<li><strong>Interaction and configuration</strong> Keyboard shortcuts, clipboard actions, zoom and per-session preferences support recurring command-line work.</li>
</ol>
<h2>Technology stack</h2><TechnicalTable headers={["Technology","Responsibility"]} rows={[
["C11","Native application and session orchestration"],["GTK4","Windowing, input and widgets"],["Libadwaita","Desktop-native interface and tab presentation"],["VTE (GTK4)","Terminal emulation, PTY integration, rendering and scrollback"],["Meson / Ninja","Compilation, dependency discovery and installation"],["Linux / Fedora","Primary development platform"],["GitHub Actions","Native Fedora build workflow and separate Rust prototype checks"],["Rust / WGPU","Separate experimental terminal implementation; not the active native backend"]
]}/>
<h2>Implemented capabilities</h2><TechnicalTable headers={["Capability","Implementation"]} rows={[
["Interactive sessions","Configured shell through a real PTY"],["Tabs and windows","Compact tabs, dynamic session titles and keyboard navigation"],["Editing and navigation","Clipboard, mouse selection, context menu and terminal search shortcut"],["Scrollback","50,000 lines by default, configurable for new sessions"],["Appearance","Font zoom, light or dark terminal preference and desktop-themed controls"],["Configuration","INI-based preferences for font, theme and scrollback"],["Desktop integration","Application launcher and icon"]
]}/>
<h2>Engineering decisions</h2><TechnicalTable headers={["Decision","Rationale"]} rows={[
["Use VTE","Reuse a mature terminal emulation library rather than reimplementing terminal protocols in the active desktop app"],["Native GTK application","Integrate with Linux desktop conventions and avoid a browser-based UI runtime"],["Separate experimental engine","Keep the Rust/WGPU prototype distinct from the current C application"],["Meson build","Declarative dependency and installation management"],["Keyboard-first workflow","Reduce friction during frequent terminal operations"]
]}/>
<h2>Build, testing &amp; distribution</h2><p>The native application uses Meson and Ninja; Fedora is the primary development target. GitHub Actions includes native build validation and a separate workflow for the experimental Rust implementation. Manual desktop testing remains necessary for session lifecycle, Unicode, clipboard, resize behavior, Wayland/X11 compatibility and resource usage. No performance benchmark or cross-platform compatibility claim is made.</p>
<h2>Current status &amp; roadmap</h2><p>Vector is in active 0.1.0 development, not a stable production release. Further work includes preferences and session management improvements, accessibility, compatibility testing, performance measurement and distribution packaging. Windows, macOS and Android are not established supported platforms.</p>
<h2>Open-source development</h2><p>Source code, documentation and issue tracking are publicly available under the GNU General Public License v3.0 or later. The official website provides a dedicated entry point for the project.</p>
</div></main>}
