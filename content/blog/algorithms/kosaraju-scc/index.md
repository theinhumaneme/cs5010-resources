---
title: "Kosaraju's Algorithm"
slug: "kosaraju-scc"
description: "Find strongly connected components in linear time with Kosaraju's algorithm: one-way streets, a full trace, Python code, the proof, and Kosaraju vs Tarjan."
summary: "Which places in a city of one-way streets can you drive around and always get back from? Kosaraju's algorithm finds every strongly connected component with two searches: finish, flip, collect."
date: 2026-11-25T00:00:00-05:00
lastmod: 2026-11-25T00:00:00-05:00
draft: false
weight: 50
categories: ["Algorithms"]
tags: ["graphs", "dfs", "strongly-connected-components", "kosaraju", "python"]
contributors: []
pinned: false
homepage: false
params:
  seo:
    title: "Kosaraju's Algorithm Explained: Strongly Connected Components in Python"
    description: "Find strongly connected components in linear time with Kosaraju's algorithm: one-way streets, a full trace, Python code, the proof, and Kosaraju vs Tarjan."
    canonical: ""
    robots: ""
---

Picture a city where every street is one-way. Some groups of places form loops you can drive around
forever; others are one-way trips with no road back. Which groups can you drive around inside and always
get back from? Kosaraju's algorithm answers that for the whole city with just two searches, and its recipe
fits in three words: **finish, flip, collect.**

Prefer to watch? The narrated video covers the same lesson (about 11 minutes). The article follows it
section by section, with diagrams, the full trace, the complete Python code, and a little extra depth. It
assumes you already know directed graphs and depth-first search (DFS).

{{< lesson-video youtube="JcomARRl8F8" title="Kosaraju's Algorithm" >}}

## A city of one-way streets

Here is our city: eight places, connected by one-way streets. We'll use this same map for the definition,
the trace and the code.

```mermaid {alt="The city of one-way streets: eight places. Harbor to market, market to castle and station, castle to harbor and garden, garden to temple and station, temple to garden and stadium, station to airport, airport to station and stadium. The stadium has no streets out." caption="The city: every arrow is a one-way street."}
flowchart TD
  harbor --> market
  market --> castle
  castle --> harbor
  castle --> garden
  market --> station
  garden --> temple
  temple --> garden
  garden --> station
  temple --> stadium
  station --> airport
  airport --> station
  airport --> stadium
```

You can drive from the harbor to the market, from the market to the castle, and from the castle back to the
harbor. That's a loop: wherever you start inside it, you can always get home.

But take the road from the market to the station, and you're stuck. No street ever leads back to the market.

In an undirected graph, "connected" settles everything: if you can get from A to B, you can get back. In a
directed graph it doesn't. Being able to **reach** a place isn't enough; the question is which places
reach **each other**. That's mutual reachability, and it's the whole puzzle of this lesson.

## Strongly connected components and the condensation

A group like the harbor loop has a name. A **strongly connected component** (SCC) is a set of vertices where
every vertex can reach every other one, and nothing more can be added (it's *maximal*).

Our city has four of them:

- the harbor, the market and the castle,
- the garden and the temple,
- the station and the airport,
- and the stadium, all by itself.

A single vertex counts as a component too, so **every vertex belongs to exactly one SCC**. Think of each
component as a **neighborhood**: a part of town you can drive around inside and always get back from.

```mermaid {alt="The city coloured by its four strongly connected components: harbor, market and castle in one neighborhood; garden and temple in a second; station and airport in a third; the stadium alone in the fourth." caption="Four neighborhoods: the city's strongly connected components."}
flowchart TD
  subgraph N1["harbor's neighborhood"]
    harbor --> market --> castle --> harbor
  end
  subgraph N2["garden's neighborhood"]
    garden --> temple --> garden
  end
  subgraph N3["station's neighborhood"]
    station --> airport --> station
  end
  subgraph N4["alone"]
    stadium
  end
  castle --> garden
  market --> station
  garden --> station
  temple --> stadium
  airport --> stadium
  class harbor,market,castle c6
  class garden,temple c2
  class station,airport c5
  class stadium c1
```

Now squeeze each component into a single dot, and keep one arrow between two dots whenever some street
connects them. What's left is called the **condensation**: the map of neighborhoods, with one-way roads
between them.

```mermaid {alt="The condensation of the city: four dots. The harbor-market-castle component points to the garden-temple component and to the station-airport component; garden-temple points to station-airport and to the stadium; station-airport points to the stadium. The first is the source, the stadium is the sink." caption="The condensation is always a DAG: every road runs downhill."}
flowchart LR
  H["harbor · market · castle<br/>(source)"] --> G["garden · temple"]
  H --> S["station · airport"]
  G --> S
  G --> T["stadium<br/>(sink)"]
  S --> T
  class H c6
  class G c2
  class S c5
  class T c1
```

The condensation **never has a cycle**. If two components sat on a cycle, each could reach the other, so
they'd really be one component. It's always a **DAG** (directed acyclic graph): its roads only ever go
"downhill".

That means it has at least one **source**, with no roads coming in (here, the harbor's neighborhood), and at
least one **sink**, with no roads going out (the stadium). Keep those two words in mind.

> **Takeaway:** SCCs are the cycles of a graph; the condensation is what's left once the cycles are squeezed
> out.

## The obvious way: a search from every vertex

So how do we find the components? The obvious way follows straight from the definition: two vertices are in
the same SCC exactly when each reaches the other.

Run a depth-first search from every place, and write down everything it reaches. It's like driving out from
every place in town, one at a time, to see which places you can get back from.

| start | places it reaches | count |
|---|---|---|
| harbor | everything | 8 |
| market | everything | 8 |
| castle | everything | 8 |
| garden | garden, temple, station, airport, stadium | 5 |
| temple | garden, temple, station, airport, stadium | 5 |
| station | station, airport, stadium | 3 |
| airport | station, airport, stadium | 3 |
| stadium | stadium | 1 |

From the harbor you reach the whole city. From the stadium, only the stadium.

Two places belong together when each one shows up in the other's list. The garden reaches the temple, and the
temple reaches the garden, so they're one component. The garden reaches the station, but the station doesn't
reach the garden, so they're not.

It's simple, and it's correct.

## Why it's slow

But count the work. One full search for every vertex, and each search can touch the whole graph:

$$
V \text{ searches} \times O(V + E) \text{ each} = O\big(V \cdot (V + E)\big)
$$

That's the number of vertices, times the size of the graph. Eight searches here is fine. For a graph with a
million vertices, it's **a million full searches**: re-driving the whole city from every single address.

We want something much better: a fixed number of searches, so the total time grows in a straight line with
the vertices plus the edges, **O(V + E)**. Kosaraju's algorithm does it with **two searches total**.

## Key insight, part 1: start in a sink

Here's the first observation. Look at the condensation again, and start a search inside a **sink**.

No road leaves a sink, so the search explores exactly that one component, and then it stops. Start driving
in a dead-end neighborhood and you can only explore that neighborhood. That's a perfect answer.

Start in a **source** instead, and the search leaks downhill into everything. A DFS from the stadium collects
{stadium}; a DFS from the harbor collects all eight places. Useless.

```mermaid {alt="Two searches on the condensation. Left: a search started in the stadium sink stays inside it and finds exactly one component. Right: a search started in the harbor source leaks into all four components." caption="Start in a sink and you get one component. Start in a source and you get everything."}
flowchart TB
  subgraph A["start in the sink: one component"]
    direction LR
    a1["harbor · market · castle"] --> a2["garden · temple"] --> a3["station · airport"] --> a4["stadium<br/>search starts here"]
  end
  subgraph B["start in the source: it leaks"]
    direction LR
    b1["harbor · market · castle<br/>search starts here"] --> b2["garden · temple"] --> b3["station · airport"] --> b4["stadium"]
  end
  A ~~~ B
  class a4 good
  class a1,a2,a3 muted
  class b1,b2,b3,b4 bad
```

So if we always knew where a sink was, one search per component would be enough. The trouble is, we don't
know.

But a single depth-first search over the whole graph gives us something close. Record when each vertex
**finishes** (the moment the search is done with it and all its neighbors). **The vertex that finishes last
always lies in a source component.** (Why that's true comes in [Why it works](#why-it-works).)

> **Takeaway:** finish last means source.

## Key insight, part 2: flip every edge

A source, not a sink. So here's the trick: **reverse every edge**. The result is called the **transpose** or
the **reversed graph**: it's what you'd get if the city turned every one-way street around.

The components don't change: a loop driven backwards is still a loop. But every road *between* components
turns around, so **sources become sinks**.

```mermaid {alt="The condensation of the reversed city: every arrow points the other way. The stadium now points to station-airport and garden-temple, garden-temple and station-airport point to harbor-market-castle, which has become the sink." caption="Reverse every street: the neighborhoods stay, the roads between them point back uphill."}
flowchart LR
  T["stadium<br/>(now a source)"] --> S["station · airport"]
  T --> G["garden · temple"]
  S --> G
  S --> H["harbor · market · castle<br/>(now a sink)"]
  G --> H
  class H c6
  class G c2
  class S c5
  class T c1
```

The component that held the last vertex to finish is now a sink of the reversed graph. A search from that
vertex can't leak.

Collect it, set it aside, and take the next unvisited vertex in **decreasing finish order**. Among what's
left, it sits in a sink again. Repeat until every vertex is collected.

> **Takeaway:** flipping turns "finishes last" into "safe place to start".

## The algorithm in three steps

That gives us the whole algorithm, in three steps:

1. **Finish.** Run a depth-first search over the graph, and push each vertex onto a stack the moment it
   finishes.
2. **Flip.** Build the reversed graph, with every edge pointing the other way.
3. **Collect.** Pop vertices off the stack. For each one you haven't seen yet, search the reversed graph from
   it. Everything that search reaches is one component.

```mermaid {alt="Kosaraju's algorithm in three steps: Finish (DFS on the graph, push each vertex when it finishes), Flip (build the reversed graph), Collect (pop the stack; each new search in the reversed graph is one component)." caption="Finish, flip, collect."}
flowchart LR
  F["1. Finish<br/>DFS on G, push each<br/>vertex when it finishes"] --> P["2. Flip<br/>build the<br/>reversed graph"]
  P --> C["3. Collect<br/>pop the stack; each new<br/>search is one SCC"]
  class F hl
  class P c3
  class C good
```

Two searches and one reversal.

## Trace, pass 1: finish order

Let's run it on our city. We record two times per place: when it's **discovered** and when it **finishes**.
A vertex goes on the stack when it finishes, not when it's discovered.

- Pass 1 starts at the **garden**, because it's the first key in our dictionary: discovery time 1.
- From the garden we go to the **temple**, at time 2. The temple leads back to the garden, already visited, so
  we go on to the **stadium**, at time 3.
- The stadium is a dead end. It finishes at time 4, and it's the first vertex on the stack.
- Back at the temple, nothing is left, so it finishes at 5.
- The garden still has the station. **Station** at 6, **airport** at 7. The airport only leads to places
  we've already seen, so it finishes at 8. Then the station at 9, and the garden at 10.
- Nothing we've visited leads to the **harbor**. So the outer loop starts a new search there, at 11. Then the
  **market** at 12, and the **castle** at 13.
- The castle finishes at 14, the market at 15, and the harbor at 16.

```mermaid {alt="The city with discovery and finish times after pass 1: garden 1/10, temple 2/5, stadium 3/4, station 6/9, airport 7/8, harbor 11/16, market 12/15, castle 13/14. The harbor finishes last." caption="Discovery / finish times after pass 1. The harbor finishes last, at 16."}
flowchart TD
  harbor["harbor<br/>11 / 16"] --> market["market<br/>12 / 15"]
  market --> castle["castle<br/>13 / 14"]
  castle --> harbor
  castle --> garden["garden<br/>1 / 10"]
  market --> station["station<br/>6 / 9"]
  garden --> temple["temple<br/>2 / 5"]
  temple --> garden
  garden --> station
  temple --> stadium["stadium<br/>3 / 4"]
  station --> airport["airport<br/>7 / 8"]
  airport --> station
  airport --> stadium
  class harbor hl
```

| place | discovered | finished |
|---|---|---|
| garden | 1 | 10 |
| temple | 2 | 5 |
| stadium | 3 | 4 |
| station | 6 | 9 |
| airport | 7 | 8 |
| harbor | 11 | 16 |
| market | 12 | 15 |
| castle | 13 | 14 |

The stack, from bottom to top, is the finish order:
**stadium, temple, airport, station, garden, castle, market, harbor**.

```mermaid {alt="The stack after pass 1, from the top: harbor (16), market (15), castle (14), garden (10), station (9), airport (8), temple (5), stadium (4) at the bottom." caption="The stack after pass 1. Its top is the last vertex to finish."}
flowchart TB
  top["top: harbor · 16"] --- rest["market · 15<br/>castle · 14<br/>garden · 10<br/>station · 9<br/>airport · 8<br/>temple · 5<br/>bottom: stadium · 4"]
  class top hl
```

Look at the top of the stack. The harbor finished last, and it sits in the source component, **even though
the search didn't start there**. Pass 1 started in the garden on purpose: the claim "finish last means
source" doesn't depend on where you begin.

## Trace, pass 2: flip and collect

Now flip. Every street in the city turns around.

```mermaid {alt="The reversed city: every street points the other way. Market to harbor, castle to market, harbor to castle, garden to castle, station to market, temple to garden, garden to temple, station to garden, stadium to temple, airport to station, station to airport, stadium to airport. Places are coloured by component." caption="The reversed city. Same neighborhoods, every street turned around."}
flowchart TD
  market --> harbor
  castle --> market
  harbor --> castle
  garden --> castle
  station --> market
  temple --> garden
  garden --> temple
  station --> garden
  stadium --> temple
  airport --> station
  station --> airport
  stadium --> airport
  class harbor,market,castle c6
  class garden,temple c2
  class station,airport c5
  class stadium c1
```

Now pop the stack, top first:

- **Pop the harbor.** In the reversed city, it reaches the castle, and the castle reaches the market. Then
  the search runs out of roads. That's our first component: **harbor, castle, market**.
- **Pop the market, and the castle.** Both are already collected, so we skip them.
- **Pop the garden.** It reaches the temple. Its other road, back to the castle, leads into a component we've
  already collected. That's the second one: **garden, temple**.
- **Pop the station.** It reaches the airport. The garden and the market are taken. Third component:
  **station, airport**.
- **The airport and the temple** are already seen. And finally **the stadium**, all alone. Fourth component.

| popped | action | component |
|---|---|---|
| harbor | search the reversed graph | harbor, castle, market |
| market | already seen: skip | |
| castle | already seen: skip | |
| garden | search | garden, temple |
| station | search | station, airport |
| airport | already seen: skip | |
| temple | already seen: skip | |
| stadium | search | stadium |

Four searches, four components. Exactly the neighborhoods we started with. Each search in pass 2 is
exactly one SCC.

## Why it works

Why does finish order work? It all comes down to one fact (CLRS calls it Lemma 22.14 in the third edition).
Take two components, with an edge from an **upstream** component C to a **downstream** component D. Then:

> The latest finish time in C is always bigger than the latest finish time in D.

There are only two cases, depending on which component the first search enters first.

```mermaid {alt="The two cases of the lemma for an edge from upstream component C to downstream component D. Case 1: the search enters C first, follows the edge into D, and finishes all of D before the first vertex of C finishes. Case 2: the search enters D first, cannot get back to C because the condensation has no cycles, so all of D finishes before C is even discovered. Either way C finishes later." caption="Either way, upstream finishes later."}
flowchart TB
  subgraph K1["case 1: the search enters C first"]
    direction LR
    c1a["enter C"] --> c1b["follow the edge<br/>into D"] --> c1c["all of D<br/>finishes"] --> c1d["first vertex<br/>of C finishes"]
  end
  subgraph K2["case 2: the search enters D first"]
    direction LR
    c2a["enter D"] --> c2b["no way back to C<br/>(no cycles)"] --> c2c["all of D<br/>finishes"] --> c2d["C discovered<br/>later"]
  end
  K1 ~~~ K2
  class c1a,c1d,c2d c6
  class c1b,c1c,c2a,c2c c2
  class c2b warn
```

- **Case 1: the search enters upstream first.** Before that first vertex of C can finish, the search follows
  the edge and finishes everything downstream.
- **Case 2: the search enters downstream first.** It can never get back upstream, because the condensation
  has no cycles. So all of downstream finishes before upstream is even discovered.

Either way, upstream finishes later. In our city, the edge from the castle to the garden is one such road:
the harbor's neighborhood finishes at 16, the garden's at 10. Along the whole condensation the latest finish
times are **sixteen, then ten, then nine, then four**.

```mermaid {alt="The condensation labelled with the latest finish time in each component: harbor-market-castle 16, garden-temple 10, station-airport 9, stadium 4. Every arrow goes from a larger number to a smaller one." caption="Latest finish per component: 16 > 10 > 9 > 4, along every arrow."}
flowchart LR
  H["harbor · market · castle<br/>latest finish 16"] --> G["garden · temple<br/>10"]
  H --> S["station · airport<br/>9"]
  G --> S
  G --> T["stadium<br/>4"]
  S --> T
  class H c6
  class G c2
  class S c5
  class T c1
```

So **decreasing finish order walks the components in topological order** of the condensation. Two
consequences follow:

- The vertex that finishes last is in a component nothing points into: a source (the claim from part 1).
- In the reversed graph, every road out of the current component leads to one we've already collected. So
  each search in pass 2 stays inside its own component and collects all of it.

A nice bonus: Kosaraju hands you the components **in topological order** of the condensation (source first),
which is often exactly the order you need next.

## The code, pass 1 (and the recursion pitfall)

Now the code, in Python. The city is a dictionary from each place to the list of places its streets lead to.
Dictionaries keep insertion order, which is why pass 1 starts at the garden.

```python
city = {
    "garden": ["temple", "station"],
    "temple": ["garden", "stadium"],
    "harbor": ["market"],
    "market": ["castle", "station"],
    "castle": ["harbor", "garden"],
    "station": ["airport"],
    "airport": ["station", "stadium"],
    "stadium": [],
}
```

The recursive search says the idea in five lines. Visit a vertex, search each unvisited neighbor, and only
then append the vertex to the order: it finishes after everything it can reach. (It's a fragment: `graph`,
`visited` and `order` come from the enclosing code.)

```python
def dfs(v):
    visited.add(v)
    for w in graph[v]:
        if w not in visited:
            dfs(w)
    order.append(v)  # v finishes here
```

But there's a trap. Python's default recursion limit is about one thousand frames (`sys.getrecursionlimit()`
returns 1000 by default in CPython). A long chain in a big graph raises
`RecursionError: maximum recursion depth exceeded`, and your program crashes. Raising the limit with
`sys.setrecursionlimit` only moves the problem: very deep recursion can then overflow the interpreter's own
stack.

So use your own stack instead. Each entry holds a vertex and an iterator over its neighbors:

```python
def finish_order(graph):
    visited, order = set(), []
    for start in graph:
        if start in visited:
            continue
        visited.add(start)
        stack = [(start, iter(graph[start]))]
        while stack:
            v, nbrs = stack[-1]
            w = next(nbrs, None)
            if w is None:            # no neighbors left
                stack.pop()
                order.append(v)      # v finishes
            elif w not in visited:
                visited.add(w)
                stack.append((w, iter(graph[w])))
    return order
```

- Look at the top entry and ask for its next neighbor with `next(nbrs, None)`. If there's none left, the
  vertex finishes: pop it and append it to the order.
- If the neighbor is new, mark it visited and push it.

Same order as the recursion, with no recursion limit. On the city, both versions return
`['stadium', 'temple', 'airport', 'station', 'garden', 'castle', 'market', 'harbor']`.

> **Takeaway:** append on finish; use an explicit stack in Python.

## The code: transpose and pass 2

Flipping the graph takes one sweep over the edges. Every street from one place to another gets recorded the
other way around, in a new dictionary:

```python
def transpose(graph):
    rev = {v: [] for v in graph}
    for v, nbrs in graph.items():
        for w in nbrs:
            rev[w].append(v)
    return rev
```

Then the main function. Get the finish order, build the reversed graph, and walk the order backwards with
`reversed(order)`, so the vertex that finished last comes first. Every vertex we haven't seen starts a new
search in the reversed graph (`rev[u]`), and everything it collects is one component:

```python
def kosaraju(graph):
    order = finish_order(graph)
    rev = transpose(graph)
    seen, sccs = set(), []
    for v in reversed(order):
        if v in seen:
            continue
        seen.add(v)
        comp, todo = [], [v]
        while todo:
            u = todo.pop()
            comp.append(u)
            for w in rev[u]:
                if w not in seen:
                    seen.add(w)
                    todo.append(w)
        sccs.append(comp)
    return sccs
```

Pass two doesn't need a depth-first search. Any traversal works here (this one is a simple stack; a queue
would do too). What matters is the order we start from.

Run it on the city, and out come the four components, in the same order as our trace:

```python
>>> kosaraju(city)
[['harbor', 'castle', 'market'], ['garden', 'temple'], ['station', 'airport'], ['stadium']]
```

Finish, flip, collect, in about forty lines of Python.

## Complexity and common mistakes

**Time: O(V + E).** Each pass touches every vertex and every edge once, and so does building the reversed
graph. Two searches plus one sweep: linear time.

**Space: O(V + E).** The price is memory. The reversed graph is a second copy of every edge, plus O(V) for the
stack and the visited sets.

Three mistakes come up again and again. Each one breaks the city:

| mistake | what happens on the city |
|---|---|
| ✗ **discovery order** instead of finish order | The garden was discovered first. A search from it in the reversed city swallows the harbor's neighborhood too: {garden, castle, market, harbor, temple} comes out as one "component". |
| ✗ **no reversal** (pass 2 on the original graph) | A search from the harbor in the original city floods all eight places. |
| ✗ **wrong direction** (finish order forwards) | Pass 2 must go in decreasing finish time, top of the stack down. Starting from the stadium, the search in the reversed city reaches all eight places. |

```mermaid {alt="What goes wrong when one ingredient is missing: using discovery order, skipping the reversal, or walking the stack forwards each makes a pass 2 search leak across components. Finish order plus reversed edges plus decreasing finish time gives exactly one component per search." caption="All three ingredients are required."}
flowchart TD
  Q1{"Pass 1 records<br/>finish order?"} -->|"no: discovery order"| X1["garden's search swallows<br/>the harbor's neighborhood"]
  Q1 -->|yes| Q2{"Pass 2 searches<br/>the reversed graph?"}
  Q2 -->|no| X2["the harbor floods<br/>all eight places"]
  Q2 -->|yes| Q3{"Pops in decreasing<br/>finish time?"}
  Q3 -->|"no: forwards"| X3["the stadium's search<br/>reaches everything"]
  Q3 -->|yes| OK["one component<br/>per search"]
  class X1,X2,X3 bad
  class OK good
```

A related misconception: "the vertex with the latest finish time is in a *sink*." It's the other way around.
It's in a source, which is exactly why the edges have to be flipped.

## Kosaraju vs Tarjan

You'll often see Kosaraju compared with **Tarjan's algorithm** (Tarjan, 1972). It finds the same
components, in the same linear time, but in a **single** depth-first search.

Instead of reversing the graph, it tracks a **low-link** value for each vertex: the earliest vertex (lowest
discovery index) it can reach back to during the search, through its own subtree and vertices still on
Tarjan's stack. When a vertex's low-link equals its own index, that vertex is the root of a component, and
the whole component pops off its stack.

```mermaid {alt="Kosaraju versus Tarjan side by side. Kosaraju: DFS for finish order, build the reversed graph, DFS again in decreasing finish order; simple to explain and verify. Tarjan: one DFS that tracks low-link values; when low-link equals the vertex's own index, pop one component; no transpose, subtler to get right. Both find the same components in O(V + E)." caption="Same answer, same big O."}
flowchart TB
  subgraph KO["Kosaraju: two passes"]
    direction LR
    k1["DFS:<br/>finish order"] --> k2["build the<br/>reversed graph"] --> k3["DFS in decreasing<br/>finish order"]
  end
  subgraph TA["Tarjan: one pass"]
    direction LR
    t1["one DFS, tracks<br/>low-link values"] --> t2{"low-link<br/>= index?"} -->|yes| t3["pop one<br/>component"]
  end
  KO ~~~ TA
  class k1,k2,k3 c6
  class t1,t2,t3 c2
```

| | Kosaraju | Tarjan |
|---|---|---|
| passes | two DFS passes | one DFS pass |
| needs | finish order + reversed graph | low-link values |
| extra memory | a reversed copy of the graph | no transpose |
| time | O(V + E) | O(V + E) |
| difficulty | easy to explain and verify | subtler to get right |
| component order | topological (source first) | reverse topological (sink first) |

Tarjan's saves the second pass and the reversed copy, so it's often a bit faster in practice. Kosaraju's is
easier to explain and to get right. Same answer, either way.

### When to use which

```mermaid {alt="Decision flowchart: if you only need to know whether one vertex reaches another, a single BFS or DFS is enough. If you need mutual reachability for the whole graph and memory for a reversed copy is tight, or you want one pass, use Tarjan. Otherwise use Kosaraju, which is easiest to write and check." caption="Pick for clarity, or for one pass."}
flowchart TD
  Q1{"Need mutual<br/>reachability?"} -->|"no: does A reach B?"| N["one BFS or DFS<br/>is enough"]
  Q1 -->|yes| Q2{"Tight memory, or<br/>one pass wanted?"}
  Q2 -->|yes| T["Tarjan"]
  Q2 -->|no| K["Kosaraju:<br/>easiest to write and check"]
  class K good
  class T c2
  class N muted
```

Don't reach for either one when the graph is **undirected**: there, "reach" is already mutual, and plain
connected components (one BFS/DFS sweep or union-find) are enough. And skip both when you only need
one-way reachability from a single start.

## Where SCCs show up

So where do components show up? Whenever "who can reach whom, both ways" matters:

- **Dependency cycles.** Build systems and package managers look for components bigger than one. Each one is a
  cycle that has to be broken, and the condensation gives a valid build order.
- **2-SAT.** A formula with two literals per clause can't be satisfied exactly when a variable and its
  negation land in the same component of its implication graph (Aspvall, Plass and Tarjan, 1979).
- **Deadlock detection.** Threads waiting on each other in a circle form a component of the wait-for graph.
- **Clustering.** Pages that all link to each other, or groups of people who all follow each other, form tight
  communities.

For example, if package A needs B, B needs C, and C needs A, those three form one SCC, so no build order
exists until someone breaks the cycle:

```mermaid {alt="A dependency cycle: package A needs B, B needs C, C needs A. The three form one strongly connected component, so no valid build order exists." caption="One SCC of three: a cycle to break."}
flowchart LR
  A["package A"] -->|needs| B["package B"]
  B -->|needs| C["package C"]
  C -->|needs| A
  class A,B,C bad
```

## Recap

```mermaid {alt="Recap chain: finish (one DFS records finish order), flip (reverse every edge), collect (search the reversed graph in decreasing finish order; each search is one component)." caption="Finish, flip, collect."}
flowchart LR
  F["Finish<br/>record finish order"] --> P["Flip<br/>reverse every edge"] --> C["Collect<br/>one search,<br/>one component"]
  class F hl
  class P c3
  class C good
```

A strongly connected component is a group where everyone reaches everyone. Squeeze each one into a dot, and
you get a DAG.

Kosaraju's algorithm finds them all with two searches. Record finish order, reverse every edge, then search
the reversed graph in decreasing finish order. Each search is one component. Linear time.

> **Finish, flip, collect.**

## Complete code

The four blocks above, together in one runnable file:

```python
def finish_order(graph):
    visited, order = set(), []
    for start in graph:
        if start in visited:
            continue
        visited.add(start)
        stack = [(start, iter(graph[start]))]
        while stack:
            v, nbrs = stack[-1]
            w = next(nbrs, None)
            if w is None:            # no neighbors left
                stack.pop()
                order.append(v)      # v finishes
            elif w not in visited:
                visited.add(w)
                stack.append((w, iter(graph[w])))
    return order


def transpose(graph):
    rev = {v: [] for v in graph}
    for v, nbrs in graph.items():
        for w in nbrs:
            rev[w].append(v)
    return rev


def kosaraju(graph):
    order = finish_order(graph)
    rev = transpose(graph)
    seen, sccs = set(), []
    for v in reversed(order):
        if v in seen:
            continue
        seen.add(v)
        comp, todo = [], [v]
        while todo:
            u = todo.pop()
            comp.append(u)
            for w in rev[u]:
                if w not in seen:
                    seen.add(w)
                    todo.append(w)
        sccs.append(comp)
    return sccs


city = {
    "garden": ["temple", "station"],
    "temple": ["garden", "stadium"],
    "harbor": ["market"],
    "market": ["castle", "station"],
    "castle": ["harbor", "garden"],
    "station": ["airport"],
    "airport": ["station", "stadium"],
    "stadium": [],
}

print(kosaraju(city))
```

## References

- Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein. *Introduction to Algorithms*,
  3rd ed., MIT Press, 2009, §22.5 "Strongly connected components" (Lemma 22.14; §20.5 in the 4th ed., 2022).
- Micha Sharir. "A strong-connectivity algorithm and its applications in data flow analysis."
  *Computers & Mathematics with Applications* 7(1), 1981, pp. 67–72. (S. Rao Kosaraju found the same
  algorithm in 1978 but didn't publish it; it first appeared in print in Aho, Hopcroft and Ullman's
  *Data Structures and Algorithms*, Addison-Wesley, 1983.)
- Robert Tarjan. "Depth-first search and linear graph algorithms." *SIAM Journal on Computing* 1(2), 1972,
  pp. 146–160.
- Bengt Aspvall, Michael F. Plass, Robert E. Tarjan. "A linear-time algorithm for testing the truth of
  certain quantified boolean formulas." *Information Processing Letters* 8(3), 1979, pp. 121–123 (2-SAT via
  SCCs).
- Python documentation: [`sys.getrecursionlimit()`](https://docs.python.org/3/library/sys.html#sys.getrecursionlimit)
  and [`sys.setrecursionlimit()`](https://docs.python.org/3/library/sys.html#sys.setrecursionlimit).
