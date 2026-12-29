"""Print what each captured request contained. Usage: python3 summarize.py <folder>"""
import json, sys
from pathlib import Path
text = lambda c: c if isinstance(c, str) else "".join(p.get("text", "") for p in (c or []))
for f in sorted(Path(sys.argv[1]).glob("*.json")):
    r = json.loads(f.read_text()); m = r["messages"]; s = text(m[0]["content"])
    print(f"{f.name}: system {len(s)} chars / {len(s.split())} words; {len(r.get('tools', []))} tools")
    print("  tools:", ", ".join(t["function"]["name"] for t in r.get("tools", [])))
    for x in m[1:]:
        c = text(x.get("content")) or json.dumps(x.get("tool_calls"))
        print(f"  {x['role']}: {c[:150]!r}")
    print("  project instructions present:", "We are a volunteer-run tool library" in json.dumps(m),
          "| skill body in system prompt:", "Under 120 words" in s)
