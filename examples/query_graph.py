#!/usr/bin/env python3
"""Zero-dependency CLI to explore the Model a Day 1,288-model concept graph.
Interactive explorer: https://modeladay.com/graph/
"""
import json
import sys
from collections import deque
from pathlib import Path

DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "graph.json"
graph = json.loads(DATA_PATH.read_text(encoding="utf-8"))
nodes = graph["nodes"]
adj = [[] for _ in range(len(nodes))]
for a, b in graph["edges"]:
    adj[a].append(b)
    adj[b].append(a)

by_slug = {n[0]: i for i, n in enumerate(nodes)}


def find_idx(q: str):
    q_low = q.lower()
    if q_low in by_slug:
        return by_slug[q_low]
    for i, n in enumerate(nodes):
        if q_low in n[0] or q_low in n[1].lower() or q in n[2]:
            return i
    return None


args = sys.argv[1:]
cmd = args[0] if args else "hubs"

if cmd == "hubs":
    limit = int(args[1]) if len(args) > 1 else 15
    ranked = sorted(range(len(nodes)), key=lambda i: len(adj[i]), reverse=True)[:limit]
    for i in ranked:
        n = nodes[i]
        print(f"{len(adj[i]):2d} links | {n[1]} ({n[2]}) — https://modeladay.com/models/{n[0]}/")
elif cmd == "neighbors" and len(args) > 1:
    idx = find_idx(args[1])
    if idx is None:
        sys.exit(f"Model not found: {args[1]}")
    n = nodes[idx]
    print(f"{n[1]} ({n[2]}) [{n[3]}] — {len(adj[idx])} direct links")
    print(f"Summary: {n[5]}")
    print(f"Web: https://modeladay.com/models/{n[0]}/\n")
    for nb in adj[idx]:
        m = nodes[nb]
        print(f"  -> {m[1]} ({m[2]}) [{m[0]}]")
elif cmd == "path" and len(args) > 2:
    s, t = find_idx(args[1]), find_idx(args[2])
    if s is None or t is None:
        sys.exit("Specify two valid models, e.g.: path inversion margin-of-safety")
    prev = {s: None}
    q = deque([s])
    while q:
        u = q.popleft()
        if u == t:
            break
        for v in adj[u]:
            if v not in prev:
                prev[v] = u
                q.append(v)
    if t not in prev:
        print("No path found.")
        sys.exit(0)
    chain = []
    cur = t
    while cur is not None:
        chain.append(nodes[cur])
        cur = prev[cur]
    chain.reverse()
    print(f"Shortest conceptual bridge ({len(chain) - 1} hops):\n")
    for i, m in enumerate(chain, 1):
        print(f"{i}. {m[1]} ({m[2]}) — https://modeladay.com/models/{m[0]}/")
else:
    print("Usage: python3 examples/query_graph.py <hubs [N] | neighbors <slug> | path <from> <to>>")
