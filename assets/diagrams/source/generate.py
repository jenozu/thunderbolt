"""Regenerates the conceptual learning diagrams with one shared visual system.
Run: python3 assets/diagrams/source/generate.py  (writes ../*.svg)
Presentation attributes only (no <style>), so the files render under a strict CSP."""
from pathlib import Path
from html import escape
OUT = Path(__file__).resolve().parent.parent
# SVGs load through <img>, which cannot use the page's web fonts: list a native face per platform.
SANS = "Geist, -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text', 'Segoe UI', 'Helvetica Neue', Roboto, 'Noto Sans', Arial, sans-serif"
MONO = "'Geist Mono', ui-monospace, 'SF Mono', SFMono-Regular, Menlo, 'Cascadia Mono', Consolas, 'Roboto Mono', 'DejaVu Sans Mono', 'Liberation Mono', monospace"
BG, PANEL, GRID, EDGE, LINE, TEXT, SUB = "#0d1116", "#141a21", "#1b222b", "#26303b", "#566474", "#e8ecf0", "#9aa6b2"
C = {"neutral": "#9aa6b2", "amber": "#f5b93d", "blue": "#6aa6ff", "violet": "#a990f5", "green": "#5fd39a", "cyan": "#5cc8e0"}

def t(x, y, s, size=13, fill=TEXT, weight=400, anchor="middle", font=SANS, ls=0):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{escape(font)}" font-size="{size}" font-weight="{weight}" letter-spacing="{ls}" fill="{fill}">{escape(s)}</text>'

def node(x, y, w, h, color, tag, title, lines=(), align="middle"):
    c = C[color]; cx = x + w / 2 if align == "middle" else x + 18
    o = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="5" fill="{PANEL}" stroke="{c}" stroke-opacity=".55" stroke-width="1"/>',
         f'<rect x="{x}" y="{y}" width="{w}" height="3" rx="1.5" fill="{c}"/>' if align == "middle" else f'<rect x="{x}" y="{y}" width="3" height="{h}" rx="1.5" fill="{c}"/>']
    ty = y + 22
    if tag: o.append(t(cx, ty, tag.upper(), 9.5, c, 500, align if align == "middle" else "start", MONO, 1.2)); ty += 19
    o.append(t(cx, ty, title, 15, TEXT, 600, align if align == "middle" else "start")); ty += 19
    for s in lines: o.append(t(cx, ty, s, 12.5, SUB, 400, align if align == "middle" else "start")); ty += 18
    return "".join(o)

def wire(d, dashed=False):
    da = ' stroke-dasharray="4 4"' if dashed else ''
    return f'<path d="{d}" fill="none" stroke="{LINE}" stroke-width="1.25" stroke-linejoin="round"{da} marker-end="url(#a)"/>'

def dot(x, y): return f'<circle cx="{x}" cy="{y}" r="2.5" fill="{LINE}"/>'

def plate(name, w, h, title, desc, body, fig):
    defs = (f'<defs><pattern id="g" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="{GRID}" stroke-width="1"/></pattern>'
            f'<marker id="a" viewBox="0 0 8 8" markerWidth="7" markerHeight="7" refX="7" refY="4" orient="auto"><path d="M0 0.8 L7 4 L0 7.2 Z" fill="{LINE}"/></marker></defs>')
    frame = (f'<rect width="{w}" height="{h}" rx="8" fill="{BG}"/><rect width="{w}" height="{h}" rx="8" fill="url(#g)" opacity=".7"/>'
             f'<rect x=".5" y=".5" width="{w-1}" height="{h-1}" rx="7.5" fill="none" stroke="{EDGE}"/>'
             + t(20, 26, fig, 10 if w > 400 else 9, C["amber"], 500, "start", MONO, 1.4 if w > 400 else 0.9)
             + t(w - 20, 26, "CONCEPTUAL · NOT OFFICIAL", 10 if w > 400 else 9, "#7d8a98", 500, "end", MONO, 1.4 if w > 400 else 0.9)
             + f'<path d="M20 38H{w-20}" stroke="{EDGE}"/>')
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="t d">'
           f'<title id="t">{escape(title)}</title><desc id="d">{escape(desc)}</desc>{defs}{frame}{body}</svg>\n')
    (OUT / name).write_text(svg, encoding="utf-8", newline="\n")

# workspace (desktop)
W = 680; cx = W / 2
b = [node(cx - 110, 58, 220, 60, "neutral", "Client", "You"),
     wire(f"M{cx} 118V142"),
     node(cx - 130, 146, 260, 80, "amber", "Workspace", "Thunderbolt", ["Your AI workspace"]),
     wire(f"M{cx} 226V252H112V284"), wire(f"M{cx} 252V284"), wire(f"M{cx} 252H568V284"), dot(cx, 252)]
for x, col, tag, ttl, ls in ((20, "blue", "Inference", "AI models", ["OpenAI", "Anthropic", "Local models"]),
                             (248, "violet", "Agents", "AI agents", ["Claude Code", "Codex", "Other agents"]),
                             (476, "green", "Integrations", "Tools", ["Data sources", "External services", "MCP servers"])):
    b.append(node(x, 288, 184, 118, col, tag, ttl, ls))
plate("workspace.svg", W, 426, "Thunderbolt conceptual architecture", "You connect to Thunderbolt, which may connect to compatible models, agents and tools.", "".join(b), "FIG · WORKSPACE")

# workspace (mobile)
W = 340
b = [node(70, 56, 200, 58, "neutral", "Client", "You"), wire("M170 114V136"),
     node(56, 140, 228, 76, "amber", "Workspace", "Thunderbolt", ["Your AI workspace"]),
     wire("M170 216V236H24V302H42"), wire("M24 236V414H42", ), wire("M24 302V526H42")]
for y, col, tag, ttl, ls in ((250, "blue", "Inference", "AI models", ["OpenAI · Anthropic", "Local models"]),
                             (362, "violet", "Agents", "AI agents", ["Claude Code · Codex", "Other agents"]),
                             (474, "green", "Integrations", "Tools", ["Data sources · External services", "MCP servers"])):
    b.append(node(46, y, 276, 104, col, tag, ttl, ls, align="start"))
b += [dot(24, 302), dot(24, 414)]
plate("workspace-mobile.svg", W, 596, "Thunderbolt conceptual architecture", "You connect to Thunderbolt. Compatible models, agents and tools branch from the workspace.", "".join(b), "FIG · WORKSPACE")

# layers
W = 420; x = 70; w = 280
b = []; ys = [(58, "amber", "Layer 1", "Workspace", "User interface", False), (154, "violet", "Layer 2", "Agent harness", "Task orchestration", False),
              (250, "cyan", "Layer 3 · optional", "Optional gateway", "Unified model access", True), (346, "blue", "Layer 4", "Model", "Inference", False)]
for i, (y, col, tag, ttl, sub, opt) in enumerate(ys):
    b.append(node(x, y, w, 76, col, tag, ttl, [sub]))
    if i < 3: b.append(wire(f"M210 {y+76}V{y+92}", dashed=(i >= 1)))
b.append(t(210, 452, "Layers can overlap; dashed paths are optional.", 11.5, "#6b7886"))
plate("layers.svg", W, 470, "AI ecosystem layers", "Conceptual layers can overlap and the model gateway is optional.", "".join(b), "FIG · LAYERS")

# routes
W = 680; cx = 340
b = [node(cx - 120, 58, 240, 60, "amber", "Workspace", "AI workspace"), dot(cx, 142),
     wire(f"M{cx} 118V142H112V170"), wire(f"M{cx} 142V170", dashed=True), wire(f"M{cx} 142H568V170"),
     node(20, 174, 184, 82, "blue", "Route A", "Direct API", ["Provider endpoint"]),
     node(248, 174, 184, 82, "cyan", "Route B · optional", "OpenRouter", ["Optional gateway"]),
     node(476, 174, 184, 82, "green", "Route C", "Local model server", ["Local inference"]),
     t(cx, 286, "Potential routes depend on supported configuration.", 11.5, "#6b7886")]
plate("routes.svg", W, 304, "Model connection pathways", "Potential routes depend on supported configuration.", "".join(b), "FIG · ROUTES")

# protocols
b = [node(cx - 120, 58, 240, 60, "amber", "Client", "AI application"), dot(cx, 142),
     wire(f"M{cx} 118V142H170V170"), wire(f"M{cx} 142H510V170"),
     node(30, 174, 280, 100, "violet", "Client to agent", "ACP", ["External agent connection", "Not a billing entitlement"]),
     node(370, 174, 280, 100, "green", "App to tools and data", "MCP", ["Tools and data connection"])]
plate("protocols.svg", W, 296, "ACP versus MCP", "ACP connects a client to an agent; MCP connects compatible AI applications to tools and data.", "".join(b), "FIG · PROTOCOLS")

# billing
b = [node(cx - 120, 58, 240, 60, "amber", "Workspace", "AI workspace"), dot(cx, 142),
     wire(f"M{cx} 118V142H170V170"), wire(f"M{cx} 142H510V170", dashed=True),
     node(30, 174, 280, 118, "blue", "Path A", "Direct API", ["Provider API credentials", "Usage-based charges", "Check provider terms"]),
     node(370, 174, 280, 118, "violet", "Path B · under investigation", "External agent", ["Potential subscription auth", "Compatibility and terms", "Billing outcome unverified"])]
plate("billing.svg", W, 314, "Billing pathways — investigation", "Direct API and external agent authentication may have distinct billing. Subscription access is unverified.", "".join(b), "FIG · BILLING")
print("diagrams written")
