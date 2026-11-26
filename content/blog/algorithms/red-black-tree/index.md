---
title: "Red-Black Trees"
slug: "red-black-tree"
description: "Red-black trees from scratch: binary search trees, the five rules, rotations, every insertion and deletion case traced step by step, with Python code."
summary: "Why a search tree can lean into a line, and how two promises (red can't stack, black must match) keep it short: every rule, rotation and case, with Python code and a narrated video."
date: 2026-11-25T00:00:00-05:00
lastmod: 2026-11-25T00:00:00-05:00
draft: false
weight: 50
categories: ["Algorithms"]
tags: ["data-structures", "trees", "balanced-trees", "red-black-tree", "python"]
contributors: []
pinned: false
homepage: false
params:
  seo:
    title: "Red-Black Trees Explained: Rules, Rotations, Every Case in Python"
    description: "Red-black trees for beginners: the five rules, why they keep the tree short, rotations, and every insertion and deletion case traced in Python."
    canonical: ""
    robots: ""
---

{{< lesson-video youtube="HC7lbZow5vE" title="Red-Black Trees" >}}

## The leaning tree

Here's a small puzzle. We'll put seven numbers into a search tree: 10, 20, 30, and so on up to 70, in that
order.

Each new number is bigger than everything before it, so it always goes to the right. The tree turns into a
long, leaning line. To find 70, we have to visit every single node.

With seven numbers, that's fine. With a million numbers arriving in sorted order, one search could take a
million steps. Sorted input isn't a strange corner case, either: IDs, timestamps and dates often arrive in
order.

The same seven numbers could also sit in a short tree, where every number is at most three steps away:

```mermaid {alt="Left: inserting 10, 20, 30, 40, 50, 60, 70 in order builds a line of seven nodes, each the right child of the one before. Right: the same keys in a tree of height three, 40 at the root, 20 and 60 below it, and 10, 30, 50, 70 at the bottom." caption="Same seven keys, two shapes: a line seven levels tall, or a tree three levels tall."}
flowchart TD
  h1@{ shape: text, label: "sorted inserts: height 7" }
  h1 ~~~ a10
    a10((10)) --> a20((20)) --> a30((30)) --> a40((40)) --> a50((50)) --> a60((60)) --> a70((70))
  h2@{ shape: text, label: "same keys: height 3" }
  h2 ~~~ b40
    b40((40)) --> b20((20))
    b40 --> b60((60))
    b20 --> b10((10))
    b20 --> b30((30))
    b60 --> b50((50))
    b60 --> b70((70))
  class a70,b70 hl
```

So how do we get the short tree automatically, whatever order the numbers arrive in? One famous answer is
the **red-black tree**. By the end of this article you'll know every rule and every case, for insertion and
for deletion, with the Python code for all of it.

**A search tree is only as fast as it is short.**

## Binary search trees

First, the tree itself. A **binary search tree** is made of nodes. Each node holds a key and has up to two
children: a left one and a right one. The node at the top is the **root**.

There's one rule. Everything in a node's **left subtree is smaller** than it, and everything in its **right
subtree is bigger**.

That rule makes searching fast. To find 40 in the tree below, start at the root, 30. Forty is bigger than 30,
so we go right. Forty is smaller than 50, so we go left. Found it. **Every step throws away a whole subtree.**

Inserting works the same way. Search for the new key, and when you fall off the bottom of the tree, hang the
new node right there. To insert 35: bigger than 30, smaller than 50, smaller than 40, and 40's left spot is
empty, so 35 goes there.

```mermaid {alt="Binary search tree with root 30; 20 and 50 below it; 10 under 20 on the left; 40 and 60 under 50. The search path for 40 (30, 50, 40) is highlighted, and the newly inserted 35 hangs as 40's left child." caption="Find 40: right, then left. Insert 35: follow the same path and hang it where the search falls off."}
flowchart TD
  n30((30)) --> n20((20))
  n30 --> n50((50))
  n20 --> n10((10))
  n20 --> e1[empty]
  n50 --> n40((40))
  n50 --> n60((60))
  n40 --> n35((35))
  n40 --> e2[empty]
  class n30,n50,n40 hl
  class n35 good
  class e1,e2 muted
```

And if you read the keys from left to right, they come out sorted: 10, 20, 30, 35, 40, 50, 60. (This
left-to-right reading is called an **in-order traversal**.) Keep that in mind: it's why we'll be able to
reshape a tree without breaking it.

## Height is everything

The cost of a search is the **height** of the tree: the number of nodes on the longest path from the root
down. The leaning line above has height 7; the short tree has height 3.

The gap grows fast. A well-balanced tree with a million keys is only about 20 levels tall (2²⁰ is just over a
million). The leaning line would be a million levels tall.

So why not keep the tree perfectly balanced? Because restoring perfect balance after every insert is
expensive: sometimes you'd have to move almost every node.

Red-black trees make a smarter deal. They don't promise perfect balance. They promise that **no path from the
root is more than twice as long as any other**, and that's enough to keep every operation fast.

## The road trip and the five rules

Here's a picture to keep in your head. Think of every path from the root down to the bottom as a **road
trip**.

- Some stops on the road are **toll booths**. We paint those **black**.
- Other stops are **rest areas**. We paint those **red**.
- At the very bottom, every road ends at an **exit**. These empty spots are called **nil leaves**. They hold
  no key, but they count as black.

Now, the rules:

1. Every node is either red or black.
2. The root is black. (Every trip starts at a toll booth.)
3. Every nil leaf is black.
4. A red node never has a red child. (You never get two rest areas in a row.)
5. Every road from a node down to an exit passes the **same number of toll booths**.

Here's a red-black tree, built by inserting 40, 20, 60, 10, 30, 50, 70, 25 and 55. In the diagrams, **red
nodes are coral and black nodes are grey**; nil leaves are the small `nil` boxes (also black). Most diagrams
draw a nil leaf only where it matters, such as an empty spot next to a single child.

```mermaid {alt="Red-black tree: black root 40; red 20 and red 60 below it; under 20, black 10 and black 30; under 30, red 25 on the left and a nil leaf on the right; under 60, black 50 and black 70; under 50, a nil leaf on the left and red 55 on the right. Every road from the root passes two black nodes." caption="Every road from 40 down to an exit passes two black nodes: black height 2."}
flowchart TD
  r40((40)) --> r20((20))
  r40 --> r60((60))
  r20 --> r10((10))
  r20 --> r30((30))
  r30 --> r25((25))
  r30 --> n1[nil]
  r60 --> r50((50))
  r60 --> r70((70))
  r50 --> n2[nil]
  r50 --> r55((55))
  class r40,r10,r30,r50,r70,n1,n2 muted
  class r20,r60,r25,r55 c3
```

Let's check rule 5. The road 40 → 20 → 10 passes two black nodes before its exit. So does 40 → 20 → 30 → 25,
and so does 40 → 60 → 50 → 55. Every road, the same count. That count is called the **black height**.

All five rules boil down to two short promises:

**Red can't stack. Black must match.**

## Why the rules keep the tree short

Why do these rules keep the tree short? Look at the **shortest possible road**. It has only toll booths: all
black.

The **longest road** can't have more toll booths, because black must match. It can only squeeze in rest
areas. And since red can't stack, at most one rest area fits after each toll booth. So the longest road is at
most **twice as long** as the shortest.

```mermaid {alt="Two roads with the same black height of two. The shortest road is two toll booths (black) and then the exit. The longest possible road alternates toll booth, rest area (red), twice, then the exit: four stops, twice as many." caption="Same number of toll booths; red can only fit between them, one at a time."}
flowchart LR
  h1@{ shape: text, label: "shortest" }
  h1 ~~~ s1
    s1((toll)) --> s2((toll)) --> s4[exit]
  h2@{ shape: text, label: "longest" }
  h2 ~~~ l1
    l1((toll)) --> l2((rest)) --> l3((toll)) --> l4((rest)) --> l7[exit]
  class s1,s2,s4,l1,l3,l7 muted
  class l2,l4 c3
```

There's a second fact. If every road below a node passes *b* toll booths, then that node's subtree holds at
least **2<sup>b</sup> − 1 real nodes**: the black nodes alone form a complete tree *b* levels deep (with
b = 2, that's a black node with two black children: three nodes).

Put the two facts together. A tree with *n* keys has 2<sup>b</sup> − 1 ≤ *n*, so *b* ≤ log₂(*n* + 1), and the
height is at most 2*b*:

$$h \le 2\log_2(n+1)$$

In numbers: with a million keys, every search, insert and delete takes **at most about forty steps**
(2 · log₂ 1,000,001 ≈ 39.9). Never a million.

## Rotations

When an insert or a delete breaks a rule, we need a move that changes the tree's shape **without breaking the
search order**. That move is called a **rotation**.

Here's a node *x* with a right child *y*. Three subtrees hang below them; we'll call them *a*, *b* and *c*. A
**left rotation** lifts *y* up, and *x* goes down to the left. The middle subtree, *b*, switches sides: it
moves from *y* over to *x*.

```mermaid {alt="Left rotation. Before: x at the top with subtree a on the left and y on the right; y has subtrees b and c. After: y at the top with x on the left and c on the right; x has subtrees a and b. Subtree b moved from y to x. A right rotation turns the after picture back into the before picture." caption="Left rotation at x (and, read backwards, right rotation at y). In-order stays a, x, b, y, c."}
flowchart TD
  h1@{ shape: text, label: "before" }
  h1 ~~~ bx
    bx((x)) --> ba[/a\]
    bx --> by((y))
    by --> bb[/b\]
    by --> bc[/c\]
  bc ~~~ h2
  h2@{ shape: text, label: "after rotate_left(x)" }
  h2 ~~~ ay
    ay((y)) --> ax((x))
    ay --> ac[/c\]
    ax --> aa[/a\]
    ax --> ab[/b\]
  class bb,ab hl
```

Read everything from left to right, before and after: **a, x, b, y, c**. The same order, so the search rule
still holds. A **right rotation** is the exact mirror image. Either one changes only three links (plus their
parent pointers), so it takes the same tiny, constant amount of time however big the tree is.

Here's the left rotation in Python. *y* takes *x*'s place under *x*'s parent, *b* (`y.left`) moves across to
*x*, and *x* becomes *y*'s left child. The `self.nil` checks are explained in the insertion code below: every
empty spot points to one shared nil node.

```python
def rotate_left(self, x):
    y = x.right
    x.right = y.left
    if y.left is not self.nil:
        y.left.parent = x
    y.parent = x.parent
    if x.parent is self.nil:
        self.root = y
    elif x is x.parent.left:
        x.parent.left = y
    else:
        x.parent.right = y
    y.left = x
    x.parent = y
```

**Reshape without breaking the order.**

## Inserting: start red

Now let's insert. Step one is the plain search-tree insert we already know. Step two: **paint the new node
red**.

Why red? Because a red node isn't a toll booth. Adding a rest area doesn't change any road's toll count, so
"black must match" stays safe.

The only thing that can break is "red can't stack". If the new node's parent is black, nothing is broken and
we're done. Insert 25 into a tree of three black nodes (20 with children 10 and 30): 25 lands under the black
30, and every road still passes two toll booths.

But if the parent is red, we have two reds in a row. Insert 5 into 20 (black) with red children 10 and 30: 5
lands under the red 10. Repairing that is the job of the **fix-up**.

To decide what to do, we look at three relatives of the new node *z*: its **parent**, its **grandparent**, and
its **uncle**, which is the parent's sibling.

```mermaid {alt="Two insertions. Left: inserting red 25 under black 30 in the tree 20 (black) with black children 10 and 30: the parent is black, so nothing breaks. Right: inserting red 5 under red 10 in the tree 20 (black) with red children 10 and 30: red under red. Labels: 5 is z, 10 is the parent, 20 the grandparent (grand), 30 the uncle." caption="A black parent: done. A red parent: red under red, so we look at the parent, grandparent and uncle."}
flowchart TD
  h1@{ shape: text, label: "insert 25: parent black, done" }
  h1 ~~~ p20
    p20((20)) --> p10((10))
    p20 --> p30((30))
    p30 --> p25((25))
    p30 --> pn[nil]
  h2@{ shape: text, label: "insert 5: red under red" }
  h2 ~~~ q20
    q20(("20<br/>grand")) --> q10(("10<br/>parent"))
    q20 --> q30(("30<br/>uncle"))
    q10 --> q5(("5<br/>z"))
    q10 --> qn[nil]
  class p20,p10,p30,pn,q20,qn muted
  class p25,q10,q30,q5 c3
```

**New nodes are red.**

## Insertion case 1: red uncle

**Case 1: the uncle is red.** That's the tree we just met: we inserted 5 under 10. Ten is red, and so is its
sibling, 30.

The fix is just paint. The parent and the uncle turn black, and the grandparent turns red.

Count the toll booths: every road still passes the same number, because each road lost a black at the parent
level and gained one at the grandparent level. But the grandparent is red now, and its own parent might be red
too. So the problem may have moved **two levels up**, and we repeat the fix-up from the grandparent.

Here, the grandparent is the root, so we simply paint it black. (Painting the root black adds one toll booth
to every road at once, so the counts still match.)

```mermaid {alt="Case 1 continued. After recoloring: 20 is red, 10 and 30 are black, 5 is still red under 10. Then the root 20 is painted black: 20, 10 and 30 black, 5 red." caption="Red uncle: recolor, move up. At the root, paint it black."}
flowchart TD
  h1@{ shape: text, label: "recolor: parent and uncle black, grandparent red" }
  h1 ~~~ a20
    a20((20)) --> a10((10))
    a20 --> a30((30))
    a10 --> a5((5))
    a10 --> an[nil]
  h2@{ shape: text, label: "the root turns black" }
  h2 ~~~ b20
    b20((20)) --> b10((10))
    b20 --> b30((30))
    b10 --> b5((5))
    b10 --> bn[nil]
  class a10,a30,an,b20,b10,b30,bn muted
  class a20,a5,b5 c3
```

**Red uncle: recolor and move up.**

## Insertion cases 3 and 2: black uncle

Now the uncle is black. Insert 5 under 10, under 20, where 20 is black and 10 is red. The uncle is an empty
nil leaf, and nil leaves count as black. The three nodes 20, 10 and 5 form a **straight line**. That's
**case 3**.

Paint alone can't fix this. So first we swap colors: the parent turns black and the grandparent turns red.
Then we **rotate at the grandparent**, toward the uncle's side (here, a right rotation at 20). The black parent
rises to the top.

```mermaid {alt="Case 3, the line. Before: black 20 with red left child 10, which has red left child 5; 20's right child, the uncle, is a nil leaf. After recoloring and a right rotation at 20: black 10 at the top with red 5 on the left and red 20 on the right." caption="Black uncle, line: recolor, rotate at the grandparent, done."}
flowchart TD
  h1@{ shape: text, label: "line: 20, 10, 5" }
  h1 ~~~ b20
    b20((20)) --> b10((10))
    b20 --> bu["nil<br/>uncle"]
    b10 --> b5((5))
    b10 --> bn[nil]
  h2@{ shape: text, label: "recolor, rotate right at 20" }
  h2 ~~~ a10
    a10((10)) --> a5((5))
    a10 --> a20((20))
  class b20,bu,bn,a10 muted
  class b10,b5,a5,a20 c3
```

Red can't stack: fixed. Black must match: every road still passes one toll booth. And we're done. **Case 3
never loops.**

**Case 2 is the bent version.** Insert 15 instead. Now the new node is a right child, but its parent is a left
child. Together they form a **triangle**. One rotation at the parent (a left rotation at 10) straightens the
triangle into a line. Now it's case 3, and case 3 finishes the job.

```mermaid {alt="Case 2, the triangle. First: black 20, red left child 10, and red 15 as 10's right child; the uncle is a nil leaf. After a left rotation at 10: a line, black 20, red 15, red 10. After case 3 (recolor and right rotation at 20): black 15 with red 10 on the left and red 20 on the right." caption="Black uncle, triangle: rotate it into a line, then case 3."}
flowchart TD
  h1@{ shape: text, label: "triangle: 20, 10, 15" }
  h1 ~~~ t20
    t20((20)) --> t10((10))
    t20 --> tu["nil<br/>uncle"]
    t10 --> tn[nil]
    t10 --> t15((15))
  h2@{ shape: text, label: "rotate left at 10: a line" }
  h2 ~~~ l20
    l20((20)) --> l15((15))
    l20 --> lu[nil]
    l15 --> l10((10))
    l15 --> ln[nil]
  ln ~~~ h3
  h3@{ shape: text, label: "case 3: recolor, rotate right at 20" }
  h3 ~~~ d15
    d15((15)) --> d10((10))
    d15 --> d20((20))
  class t20,tu,tn,l20,lu,ln,d15 muted
  class t10,t15,l15,l10,d10,d20 c3
```

When the parent is a **right child** instead, everything is mirrored: left and right swap places, but the
moves are the same. Insert 20, 30, 40: 40 is a red right child of the red 30, which is the right child of 20.
That's a mirrored line, so we recolor and rotate *left* at 20, and get 30 (black) with red 20 and red 40.

So insertion has three cases:

```mermaid {alt="Insertion fix-up decision flowchart. A new red node z: if its parent is black, paint the root black and stop. If the parent is red and the uncle is red, case 1: recolor the parent and uncle black and the grandparent red, move z up to the grandparent and check again. If the uncle is black and z, parent and grandparent form a triangle, case 2: rotate at the parent into a line, then case 3. In a line, case 3: recolor and rotate at the grandparent, then paint the root black." caption="Red uncle: recolor. Black uncle: rotate (a triangle first becomes a line)."}
flowchart TD
  z["insert z, painted red"] --> q1{"is z's parent red?"}
  q1 -->|no| done["paint the root black: done"]
  q1 -->|yes| q2{"is the uncle red?"}
  q2 -->|yes| k1["case 1: parent and uncle black,<br/>grandparent red; z = grandparent"]
  k1 --> q1
  q2 -->|no| q3{"triangle?"}
  q3 -->|yes| k2["case 2: rotate at the parent<br/>into a line"]
  k2 --> k3["case 3: recolor,<br/>rotate at the grandparent"]
  q3 -->|"no, a line"| k3
  k3 --> done
  class k1 c1
  class k2 c5
  class k3 c6
  class done good
```

- **Red uncle:** recolor, and move up.
- **Black uncle in a triangle:** rotate it into a line.
- **Black uncle in a line:** recolor, and rotate.

**Black uncle: rotate (triangle first into a line).**

## Watching every insertion case

Let's build a whole tree and watch every case happen. We'll insert **20, 80, 70, 30, 10, 60, 50 and 40**.
("Mirror" means the parent is a right child.)

| Insert | What happens | Case |
|---|---|---|
| 20 | goes in red as the root; the root must be black, so we paint it | root |
| 80 | goes right of 20; its parent is black, nothing to fix | none |
| 70 | left of 80: red under red; the uncle is a nil leaf (black); 70, 80, 20 form a triangle. Rotate at 80 to make a line, recolor, rotate at 20. Seventy ends up on top, with a red child on each side | 2 + 3 (mirror) |
| 30 | under 20: red under red, but the uncle, 80, is red. Recolor. The grandparent, 70, turned red, but it's the root, so we paint it black again | 1, then root |
| 10 | slides in next to 30, under 20; its parent is black, done | none |
| 60 | right of 30: red under red, and the uncle, 10, is red. Thirty and 10 turn black, 20 turns red. Twenty's parent is black, so we stop | 1 (mirror) |
| 50 | left of 60: the uncle is a nil leaf, and we have a triangle. Rotate to make a line, then recolor and rotate again. Fifty moves up | 2 + 3 (mirror) |
| 40 | right of 30: red under red, with a red uncle, 60. Recolor: 30 and 60 black, 50 red. But 50's parent, 20, is red too: the problem moved up two levels. Up there the uncle is 80 (black), and 50, 20, 70 form a triangle. Rotate at 20 to make a line, then recolor and rotate at 70 | 1, then 2 + 3 |

The last insert is the interesting one, because the fix-up climbs:

```mermaid {alt="The last insert. Before inserting 40: black root 70 with red 20 and black 80; under 20, black 10 and black 50; under 50, red 30 and red 60. After inserting 40 and fixing up (case 1, then cases 2 and 3 two levels higher): black root 50; red 20 and red 70 below it; under 20, black 10 and black 30, with red 40 as 30's right child; under 70, black 60 and black 80." caption="Inserting 40: case 1 pushes the problem up two levels, then cases 2 and 3 make 50 the new root."}
flowchart TD
  h1@{ shape: text, label: "before inserting 40" }
  h1 ~~~ b70
    b70((70)) --> b20((20))
    b70 --> b80((80))
    b20 --> b10((10))
    b20 --> b50((50))
    b50 --> b30((30))
    b50 --> b60((60))
  h2@{ shape: text, label: "after inserting 40" }
  h2 ~~~ a50
    a50((50)) --> a20((20))
    a50 --> a70((70))
    a20 --> a10((10))
    a20 --> a30((30))
    a30 --> an[nil]
    a30 --> a40((40))
    a70 --> a60((60))
    a70 --> a80((80))
  class b70,b80,b10,b50,a50,a10,a30,an,a60,a80 muted
  class b20,b30,b60,a20,a40,a70 c3
```

Fifty is the new root. Check the rules: no red node has a red child, and every road passes the same number of
toll booths (two). **All rules hold.**

## The insertion code

Here's insertion in Python. A node stores a key, a color, two children and a parent. Every empty spot points
to **one shared nil node**, which is black. (That shared node is called a *sentinel*: it means the code can
read `uncle.color` even when the uncle is "missing", without a special case for `None`.)

```python
class Node:
    def __init__(self, key, color=RED, nil=None):
        self.key = key
        self.color = color
        self.left = self.right = self.parent = nil


class RBTree:
    def __init__(self):
        self.nil = Node(None, BLACK)
        self.root = self.nil
```

`insert` walks down like a normal search, hangs the new red node at the bottom, and then calls the fix-up:

```python
def insert(self, key):
    z = Node(key, RED, self.nil)
    parent, x = self.nil, self.root
    while x is not self.nil:
        parent = x
        x = x.left if key < x.key else x.right
    z.parent = parent
    if parent is self.nil:
        self.root = z
    elif key < parent.key:
        parent.left = z
    else:
        parent.right = z
    self.insert_fixup(z)
```

The fix-up loops while the parent is red. This half handles a parent that's a **left child**. A red uncle is
case 1: three color changes, and *z* jumps up to the grandparent. Otherwise, a triangle is case 2: one rotation
turns it into a line. Then case 3 recolors and rotates at the grandparent.

```python
def insert_fixup(self, z):
    while z.parent.color == RED:
        grand = z.parent.parent
        if z.parent is grand.left:
            uncle = grand.right
            if uncle.color == RED:            # case 1: red uncle
                z.parent.color = BLACK
                uncle.color = BLACK
                grand.color = RED
                z = grand
            else:
                if z is z.parent.right:       # case 2: triangle
                    z = z.parent
                    self.rotate_left(z)
                z.parent.color = BLACK        # case 3: line
                grand.color = RED
                self.rotate_right(grand)
```

The other half of the loop (the `else:` branch, for a parent that's a right child) is the same code, mirrored:
`left` and `right` swap, and so do `rotate_left` and `rotate_right`. And the last line paints the root black.
That's all of insertion.

```python
        self.root.color = BLACK
```

Each insert does **at most two rotations** (case 2 then case 3, and case 3 ends the loop). Recoloring in case 1
can climb the tree, but only as far as the root, two levels at a time, so the total work still grows with the
height: **O(log n)**.

## Deleting: carry the debt

Now the harder half: deletion. Again, we start with the plain search-tree version. There are three shapes,
shown here on the tree 30, 20, 50, 10, 40, 60 (root 30; 20 with left child 10; 50 with children 40 and 60):

| Shape | What happens | Example |
|---|---|---|
| no children | just remove it | delete 60 |
| one child | that child moves up into its place | delete 20: 10 moves up |
| two children | find the **successor** (the smallest key in its right subtree); it moves into the node's spot and leaves its own spot behind | delete 30: the successor 40 takes its place |

The successor never has a left child (anything smaller would be the successor), so leaving its old spot is one
of the easy shapes.

So in every case, **exactly one node really leaves its place**, and at most one child, which we'll call **x**,
moves up into the hole. If nothing moves up, *x* is the nil leaf that fills the empty spot.

Now the colors. Take the red-black tree 20 (black) with black children 10 and 30, where 30 has a red right
child, 40.

- **If the node that left was red, we're done.** Delete 40: taking out a rest area never changes a toll count.
- **If x itself is red, we're done too.** Delete 30: its red child 40 moves up. We paint *x* black, and it
  replaces the missing toll booth.
- **The hard part is when a black node leaves, and x is black as well.** Delete 10: a nil leaf takes its
  place, and every road through *x* is now one toll booth short.

```mermaid {alt="After a node leaves its place: if the node that left was red, done. Otherwise, if x, the child that moved into the hole, is red, paint x black and stop. Otherwise x is doubly black and the delete fix-up runs." caption="Only a black node leaving, replaced by a black x, needs the fix-up."}
flowchart TD
  s["one node leaves; x moves into the hole"] --> q1{"was the node<br/>that left red?"}
  q1 -->|yes| d1["done: no toll count changed"]
  q1 -->|no| q2{"is x red?"}
  q2 -->|yes| d2["paint x black: done"]
  q2 -->|no| db["x is doubly black:<br/>run the fix-up"]
  class d1,d2 good
  class db warn
```

So we pretend that *x* carries an **extra black, like a debt**. We call *x* **doubly black**. The fix-up has to
pay off that debt, or push it up the tree.

To decide how, we look at relatives again: *x*'s **sibling**, which we call **w**, and *w*'s two children, the
**nephews**. The **near nephew** is the one on *x*'s side; the **far nephew** is the one on the outside.

```mermaid {alt="Deleting 10 from the tree 20 (black) with black children 10 and 30, where 30 has a red right child 40. Afterwards a doubly black nil leaf x sits where 10 was; its sibling w is the black 30; 30's left child, a nil leaf, is the near nephew; its right child, red 40, is the far nephew." caption="Delete 10: x is doubly black (gold). w is its sibling; 30's children are the nephews."}
flowchart TD
  h1@{ shape: text, label: "before: delete 10" }
  h1 ~~~ b20
    b20((20)) --> b10((10))
    b20 --> b30((30))
    b30 --> bn[nil]
    b30 --> b40((40))
  h2@{ shape: text, label: "after: x owes one black" }
  h2 ~~~ a20
    a20((20)) --> ax["x<br/>doubly black"]
    a20 --> a30(("30<br/>w"))
    a30 --> an["nil<br/>near"]
    a30 --> a40(("40<br/>far"))
  class b20,b10,b30,bn,a20,a30,an muted
  class b40,a40 c3
  class ax warn
```

**If a black node leaves, carry the debt.**

## Deletion cases 2 and 1

**Case 2 is the gentle one.** The sibling is black, and both of its children are black.

We take one black away from both sides at once. The sibling turns red, and the **debt moves up to the
parent**. If the parent was red, it simply turns black and absorbs the debt. Done. If the parent was black,
the parent becomes doubly black, and we repeat one level higher.

Here, we delete 10 from 20 (black) with black children 10 and 30. Its sibling, 30, is black, with two nil
children. Thirty turns red, and the debt moves up to 20. Twenty is the root, so the debt simply disappears:
every road now passes one fewer toll booth, but all of them together.

```mermaid {alt="Case 2. Before: black root 20 with a doubly black nil x on the left and black 30, with nil children, on the right. After: 30 is red and the debt has moved up to the root 20, where it disappears." caption="Black nephews: push the debt up. At the root, it simply disappears."}
flowchart TD
  h1@{ shape: text, label: "x doubly black, w = 30" }
  h1 ~~~ b20
    b20((20)) --> bx[x]
    b20 --> b30(("30<br/>w"))
  h2@{ shape: text, label: "30 turns red; debt to 20, the root" }
  h2 ~~~ a20
    a20((20)) --> an[nil]
    a20 --> a30((30))
  class b20,b30,a20,an muted
  class a30 c3
  class bx warn
```

**Case 1: the sibling is red.** Then the parent must be black (red can't stack), and so must the sibling's
children. We **swap the colors of the parent and the sibling, and rotate at the parent, toward x**.

Nothing is fixed yet. But now *x* has a **black** sibling (one of the old sibling's children). So case 1 always
hands over to case 2, 3 or 4.

Here, we build a tree by inserting 10, 20, 30, 40, 50 and 60, then delete 10. That leaves a debt, and its
sibling, 40, is red. Swap colors, and rotate.

```mermaid {alt="Case 1. Before: black 20 with doubly black x on the left and red 40 on the right; 40 has black children 30 and 50, and 50 has a red right child 60. After swapping the colors of 20 and 40 and rotating left at 20: black 40 at the top, red 20 on the left with x and black 30 (the new sibling) below it, black 50 on the right with red 60." caption="Red sibling: swap colors and rotate toward x. Now x has a black sibling."}
flowchart TD
  h1@{ shape: text, label: "1. w = 40 is red" }
  h1 ~~~ a20
    a20((20)) --> ax[x]
    a20 --> a40(("40<br/>w"))
    a40 --> a30((30))
    a40 --> a50((50))
    a50 --> an[nil]
    a50 --> a60((60))
  an ~~~ h2
  h2@{ shape: text, label: "2. swap, rotate left at 20" }
  h2 ~~~ b40
    b40((40)) --> b20((20))
    b40 --> b50((50))
    b20 --> bx[x]
    b20 --> b30(("30<br/>new w"))
    b50 --> bn[nil]
    b50 --> b60((60))
  class a20,a30,a50,an,b40,b30,b50,bn muted
  class a40,a60,b20,b60 c3
  class ax,bx warn
```

Now the new sibling, 30, is black, with black children: that's case 2. And the parent, 20, is red, so it
absorbs the debt.

```mermaid {alt="Case 2 after case 1: the new sibling 30 turns red and the debt moves up to the red parent 20, which turns black and absorbs it. Result: black 40 with black 20 and black 50; 20 has a nil left child and red 30 on the right; 50 has a nil left child and red 60 on the right." caption="Then case 2, and the red parent absorbs the debt."}
flowchart TD
  h3@{ shape: text, label: "3. case 2: 30 turns red, red 20 absorbs the debt" }
  h3 ~~~ c40
    c40((40)) --> c20((20))
    c40 --> c50((50))
    c20 --> cn1[nil]
    c20 --> c30((30))
    c50 --> cn2[nil]
    c50 --> c60((60))
  class c40,c20,c50,cn1,cn2 muted
  class c30,c60 c3
```

**Black nephews: push the debt up.**

## Deletion cases 4 and 3

**Case 4 is the one that ends everything.** The sibling is black, and its **far** child, the outer nephew, is
red.

The sibling takes the parent's color. The parent and the far nephew turn black. Then we **rotate at the parent,
toward x**. That black parent now sits above *x*, so *x*'s roads get back the toll booth they were missing.
The debt is paid, and the loop ends.

Here, deleting 10 from the tree we met above leaves a debt. Its sibling, 30, is black, and the far nephew, 40,
is red. Recolor, rotate, done.

```mermaid {alt="Case 4. Before: black 20 with doubly black x on the left and black 30 on the right; 30 has a nil near nephew and a red far nephew 40. After recoloring (30 takes 20's black, 20 and 40 black) and rotating left at 20: black 30 at the top with black 20 and black 40 as children." caption="Red far nephew: recolor, rotate, done."}
flowchart TD
  h1@{ shape: text, label: "w = 30, far nephew 40 is red" }
  h1 ~~~ b20
    b20((20)) --> bx[x]
    b20 --> b30(("30<br/>w"))
    b30 --> bn[nil]
    b30 --> b40(("40<br/>far"))
  h2@{ shape: text, label: "recolor, rotate left at 20: paid" }
  h2 ~~~ a30
    a30((30)) --> a20((20))
    a30 --> a40((40))
  class b20,b30,bn,a30,a20,a40 muted
  class b40 c3
  class bx warn
```

**Case 3 is the warm-up for case 4.** The sibling is black, its **near** child is red, and its far child is
black. We swap the colors of the sibling and that near nephew, and **rotate at the sibling, away from x**. Now
the far nephew is red. That's case 4.

Here, we build 20 (black) with black children 10 and 40, where 40 has a red left child, 30, and delete 10. The
sibling, 40, has a red near child, 30. Recolor and rotate at 40, and 30 becomes the sibling, with a red far
child. Then case 4 finishes the job, with the same result as before.

```mermaid {alt="Case 3 then case 4. First: black 20 with doubly black x and black 40, whose near child 30 is red and far child is a nil leaf. After swapping colors and rotating right at 40: black 30 is the sibling, with a nil near child and red far child 40. Case 4 then recolors and rotates left at 20, giving black 30 with black 20 and black 40." caption="Red near nephew: rotate it outward. Then case 4."}
flowchart TD
  h1@{ shape: text, label: "w = 40, near nephew 30 is red" }
  h1 ~~~ a20
    a20((20)) --> ax[x]
    a20 --> a40(("40<br/>w"))
    a40 --> a30(("30<br/>near"))
    a40 --> an[nil]
  h2@{ shape: text, label: "case 3: swap, rotate right at 40" }
  h2 ~~~ b20
    b20((20)) --> bx[x]
    b20 --> b30(("30<br/>new w"))
    b30 --> bn[nil]
    b30 --> b40(("40<br/>far"))
  h3@{ shape: text, label: "case 4: done" }
  h3 ~~~ c30
    c30((30)) --> c20((20))
    c30 --> c40((40))
  class a20,a40,an,b20,b30,bn,c30,c20,c40 muted
  class a30,b40 c3
  class ax,bx warn
```

So deletion has four cases:

```mermaid {alt="Deletion fix-up decision flowchart. While x is doubly black and not the root: if the sibling w is red, case 1: swap the colors of w and the parent, rotate at the parent toward x, and look at the new sibling. If both nephews are black, case 2: paint w red and move x up to the parent, then check again. If only the near nephew is red, case 3: swap colors of w and the near nephew, rotate at w away from x, then case 4. If the far nephew is red, case 4: w takes the parent's color, the parent and the far nephew turn black, rotate at the parent toward x, done. When the loop ends, paint x black." caption="Red sibling: rotate. Black nephews: push the debt up. Red near nephew: rotate it outward. Red far nephew: recolor, rotate, done."}
flowchart TD
  q0{"x doubly black<br/>and not the root?"} -->|no| end1["paint x black: done"]
  q0 -->|yes| q1{"is the sibling w red?"}
  q1 -->|yes| k1["case 1: swap colors of w and parent,<br/>rotate at parent toward x"]
  k1 --> q2
  q1 -->|no| q2{"are both nephews black?"}
  q2 -->|yes| k2["case 2: w red, x = parent"]
  k2 --> q0
  q2 -->|no| q3{"is the far nephew black?"}
  q3 -->|"yes (near is red)"| k3["case 3: swap colors of w<br/>and the near nephew;<br/>rotate at w away from x"]
  k3 --> k4
  q3 -->|"no (far is red)"| k4["case 4: w takes the parent's color;<br/>parent and far nephew black;<br/>rotate at parent toward x"]
  k4 --> end1
  class k1 c1
  class k2 c2
  class k3 c5
  class k4 c6
  class end1 good
```

- **Red sibling:** rotate, so the sibling turns black.
- **Black nephews:** recolor, and push the debt up.
- **Red near nephew:** rotate it outward.
- **Red far nephew:** recolor, rotate, done.

And just like insertion, when *x* is a **right child**, every move is mirrored.

**Red far nephew: recolor, rotate, done.**

## Watching the deletion cases

Back to our big tree from the insertion trace (root 50). Let's delete **80, 70 and 60**, and watch the cases.

| Delete | What happens | Case |
|---|---|---|
| 80 | a black leaf: it leaves, and a nil leaf takes its place, carrying the debt. Its sibling, 60, is black with two nil children. Sixty turns red and the debt moves up to 70; 70 is red, so it absorbs the debt by turning black | 2 (mirror) |
| 70 | one child, 60, which moves up. Sixty is red, so it just turns black | red x |
| 60 | a black leaf with no red to save it. The debt sits on the empty spot, and its sibling, 20, is red | 1, 3, 4 (mirror) |

Deleting 60 runs three cases in a row. Swap colors and rotate at 50, toward the debt: 20 goes up and turns
black, and 50 turns red. The new sibling is 30. Thirty is black, but its near child, 40, is red, and its far
child is a nil leaf. Case 3: recolor, and rotate at 30. Now 40 is the sibling, with a red far child (30). Case
4: 40 takes 50's color, 50 and 30 turn black, and we rotate at 50. The debt is paid.

```mermaid {alt="Deleting 60. 1: black root 50 with red 20 on the left and the doubly black x on the right; 20 has black children 10 and 30; 30 has a red right child 40. 2: after case 1 (swap colors, rotate right at 50): black 20 at the top with black 10 and red 50; under 50, black 30 (the new sibling) and x; 30 has red 40 on the right." caption="Delete 60, part one: the red sibling 20 rotates up (case 1)."}
flowchart TD
  h1@{ shape: text, label: "1. delete 60: w = 20 is red" }
  h1 ~~~ a50
    a50((50)) --> a20(("20<br/>w"))
    a50 --> ax[x]
    a20 --> a10((10))
    a20 --> a30((30))
    a30 --> an[nil]
    a30 --> a40((40))
  h2@{ shape: text, label: "2. case 1: swap, rotate right at 50" }
  h2 ~~~ b20
    b20((20)) --> b10((10))
    b20 --> b50((50))
    b50 --> b30(("30<br/>new w"))
    b50 --> bx[x]
    b30 --> bn[nil]
    b30 --> b40(("40<br/>near"))
  class a50,a10,a30,an,b20,b10,b30,bn muted
  class a20,a40,b50,b40 c3
  class ax,bx warn
```

```mermaid {alt="Deleting 60, continued. 3: after case 3 (swap colors of 30 and 40, rotate left at 30): black 20 with black 10 and red 50; under 50, black 40 (the sibling) with red 30 on its left, and x on the right. 4: after case 4 (40 takes 50's red, 50 and 30 black, rotate right at 50): black 20 with black 10 and red 40; under 40, black 30 and black 50." caption="Delete 60, part two: case 3 turns the near nephew outward, case 4 pays the debt."}
flowchart TD
  h1@{ shape: text, label: "3. case 3: swap, rotate left at 30" }
  h1 ~~~ c20
    c20((20)) --> c10((10))
    c20 --> c50((50))
    c50 --> c40(("40<br/>w"))
    c50 --> cx[x]
    c40 --> c30(("30<br/>far"))
    c40 --> cn[nil]
  h2@{ shape: text, label: "4. case 4: recolor, rotate right at 50" }
  h2 ~~~ d20
    d20((20)) --> d10((10))
    d20 --> d40((40))
    d40 --> d30((30))
    d40 --> d50((50))
  class c20,c10,c40,cn,d20,d10,d30,d50 muted
  class c50,c30,d40 c3
  class cx warn
```

Every rule holds again. No red node has a red child, and every road from the root passes two toll booths.

## The deletion code

Here's deletion in Python. `transplant` is a small helper: it replaces one subtree with another, under the
same parent. (It sets `v.parent` even when `v` is the shared nil node; the fix-up relies on that to find *x*'s
parent when *x* is a nil leaf.)

```python
def transplant(self, u, v):
    if u.parent is self.nil:
        self.root = v
    elif u is u.parent.left:
        u.parent.left = v
    else:
        u.parent.right = v
    v.parent = u.parent
```

`delete` handles the three shapes. **y** is the node that really leaves its place, and we remember its color in
`y_color`. **x** is the child that moves into the hole. With two children, *y* is the successor
(`self.minimum(z.right)`, which walks left from `z.right`). It moves into *z*'s place and takes *z*'s color, so
the color that really disappears is *y*'s original color. And only if that color was black do we call the
fix-up.

```python
def delete(self, z):
    y, y_color = z, z.color
    if z.left is self.nil:
        x = z.right
        self.transplant(z, z.right)
    elif z.right is self.nil:
        x = z.left
        self.transplant(z, z.left)
    else:
        y = self.minimum(z.right)
        y_color = y.color
        x = y.right
        if y.parent is z:
            x.parent = y
        else:
            self.transplant(y, y.right)
            y.right = z.right
            y.right.parent = y
        self.transplant(z, y)
        y.left = z.left
        y.left.parent = y
        y.color = z.color
    if y_color == BLACK:
        self.delete_fixup(x)
```

The fix-up loops while *x* is doubly black and isn't the root (a red *x* ends the loop at once):

- **Case 1:** a red sibling. Recolor, rotate, and pick up the new sibling.
- **Case 2:** both nephews are black. Paint the sibling red, and move *x* up.
- **Case 3** turns a red near nephew into a red far nephew.
- **Case 4** recolors, rotates, and sets *x* to the root, which ends the loop.

This is the half where *x* is a left child; the `else:` branch is the mirror image.

```python
def delete_fixup(self, x):
    while x is not self.root and x.color == BLACK:
        if x is x.parent.left:
            w = x.parent.right
            if w.color == RED:                # case 1: red sibling
                w.color = BLACK
                x.parent.color = RED
                self.rotate_left(x.parent)
                w = x.parent.right
            if w.left.color == BLACK and w.right.color == BLACK:
                w.color = RED                 # case 2: black nephews
                x = x.parent
            else:
                if w.right.color == BLACK:    # case 3: near nephew red
                    w.left.color = BLACK
                    w.color = RED
                    self.rotate_right(w)
                    w = x.parent.right
                w.color = x.parent.color      # case 4: far nephew red
                x.parent.color = BLACK
                w.right.color = BLACK
                self.rotate_left(x.parent)
                x = self.root
```

The last line paints *x* black. That's how a red *x* absorbs the debt, and how the root drops it.

```python
        x.color = BLACK
```

Each delete does **at most three rotations** (case 1, then case 3, then case 4; after case 1, case 2 ends at a
red parent). Case 2 can climb, but only to the root, so deletion also grows with the height: **O(log n)**.

## In practice: AVL trees, libraries, when to use one

Red-black trees are often compared with **AVL trees** (Adelson-Velsky and Landis, 1962), another kind of
self-balancing search tree.

| | AVL tree | Red-black tree |
|---|---|---|
| balance | stricter: sibling subtrees differ in height by at most 1 | looser: no path more than twice another |
| height bound | about 1.44 · log₂ n | 2 · log₂(n + 1) |
| lookups | slightly faster (a little shorter) | a little taller |
| updates | more rotations (deletion can rotate at every level) | fewer: at most 2 per insert, 3 per delete |

AVL trees keep a stricter balance, so they're a little shorter, and lookups are slightly faster. But they
rotate more often when you insert and delete. Red-black trees accept a bit more height in exchange for fewer
rotations. That's why so many standard libraries use them:

- **Java's `TreeMap` and `TreeSet`** are red-black trees (the `TreeMap` documentation says so in its first
  line; `TreeSet` is backed by a `TreeMap`).
- **C++'s ordered `std::map`** (and `std::set`) is a red-black tree in the major standard libraries (GCC's
  libstdc++, LLVM's libc++ and Microsoft's STL). The standard itself only requires logarithmic operations.
- **The Linux kernel** uses them all over, including to **schedule processes**: the scheduler keeps its
  runnable tasks in a red-black tree.

**Use one when:**

- keys must stay in sorted order,
- inserts and deletes are frequent,
- you need ranges, the next bigger key, or the smallest key.

**Skip it when:**

- you only look up exact keys: a hash map is usually simpler and faster;
- your language already has an ordered map: use it, instead of writing your own.

### A realistic example: the next free booking

A meeting room's bookings are kept by start time. The question you ask all day is "what's the next booking at
or after 12:00?" A hash map can't answer that without scanning every key. A search tree can, in one walk down:
whenever the current key is big enough, remember it and look left for a smaller one; otherwise go right.

```python
def ceiling(tree, key):
    """Smallest key >= key in the tree, or None."""
    x, best = tree.root, None
    while x is not tree.nil:
        if x.key >= key:
            best = x.key
            x = x.left
        else:
            x = x.right
    return best


bookings = RBTree()
for start in ["09:00", "13:30", "10:30", "15:00", "11:15", "16:45"]:
    bookings.insert(start)

print(ceiling(bookings, "12:00"))   # 13:30
print(ceiling(bookings, "17:00"))   # None
```

Because the tree is a red-black tree, that walk is at most about 2 · log₂(n + 1) steps, no matter what order
the bookings were made in. In Java the same query is `TreeMap.ceilingKey`; in C++ it's `std::map::lower_bound`.
Python's standard library has no ordered map, so in real Python code the usual choice is the third-party
[`sortedcontainers`](https://grantjenks.com/docs/sortedcontainers/) package (which, interestingly, uses sorted
lists rather than a tree).

**Use your language's ordered map.**

## Recap

1. A plain search tree can lean into a line, and then every search walks the whole thing.
2. A red-black tree paints each node red or black, and keeps two promises. That keeps it at most about twice as
   tall as a perfect tree.
3. Rotations reshape the tree without breaking the search order.
4. To insert, add a red node, then fix red under red: recolor when the uncle is red, rotate when it's black.
5. To delete, if a black node leaves, carry the debt: recolor, rotate, or push it up until it's paid.

And here are our seven sorted numbers again, 10 to 70, inserted into a red-black tree. Short, every time.

```mermaid {alt="Inserting 10, 20, 30, 40, 50, 60, 70 in order. Left: a plain search tree becomes a line of seven nodes. Right: a red-black tree with black root 20; black 10 on the left; red 40 on the right with black children 30 and 60; 60 has red children 50 and 70. Height four instead of seven." caption="Sorted inserts: a line seven levels tall, or a red-black tree four levels tall."}
flowchart TD
  h1@{ shape: text, label: "plain search tree: height 7" }
  h1 ~~~ a10
    a10((10)) --> a20((20)) --> a30((30)) --> a40((40)) --> a50((50)) --> a60((60)) --> a70((70))
  h2@{ shape: text, label: "red-black tree: height 4" }
  h2 ~~~ b20
    b20((20)) --> b10((10))
    b20 --> b40((40))
    b40 --> b30((30))
    b40 --> b60((60))
    b60 --> b50((50))
    b60 --> b70((70))
  class b20,b10,b30,b60 muted
  class b40,b50,b70 c3
```

**Red can't stack. Black must match.**

## Common misconceptions

**"A red-black tree is perfectly balanced."** It isn't, and that's the point. It only promises that no road is
more than twice as long as another. The sorted-insert tree above has height 4, where a perfect tree of seven
keys has height 3. That looser promise is what keeps the repairs cheap.

**"Red means something is wrong."** Red nodes are normal and permanent; a valid tree can be full of them. Only
a red node with a red *child* is a problem, and only for a moment, while a fix-up is running.

**"Nil leaves don't count."** They do: they're the exits every road ends at, and they're black. Rule 5 is a
statement about roads that end at nil leaves, and the code reads `color` on the nil node all the time (an
empty uncle is a black uncle).

**"Recoloring is enough; rotations are rare tricks."** Recoloring alone can't fix a black uncle (insert case 3)
or a red far nephew (delete case 4). Every insert does at most two rotations and every delete at most three,
but those rotations are what actually rebalance the shape.

## FAQ

**Where do the colors come from?** Rudolf Bayer invented the structure in 1972 as *symmetric binary B-trees*.
Leonidas Guibas and Robert Sedgewick reframed it with red and black links in 1978, and the name stuck.

**Is a red-black tree secretly a B-tree?** Yes: glue each black node to its red children and you get a node with
two, three or four children, a *2-3-4 tree* (a B-tree of order 4). Every road through it has the same length,
which is rule 5 in disguise. Sedgewick's *left-leaning* red-black trees (2008) use the same idea with fewer
cases, by allowing red links only on the left.

**Why does deletion have more cases than insertion?** An insert adds a red node, which can only break "red can't
stack". A delete can remove a black node, which breaks "black must match" on every road through the hole, and
that debt has to be paid or pushed up.

**My textbook counts the black height differently.** Some books (CLRS among them) count from just *below* a node
down to and including the nil leaf; this article counts the black nodes on the road, not counting the exit. For
the black root both give the same number, and rule 5 is the same rule either way.

**What about B-trees and skip lists?** They solve the same "ordered keys, fast updates" problem with different
trade-offs: B-trees pack many keys per node, which suits disks and databases; skip lists balance by coin flips
rather than rules. For an in-memory ordered map, red-black trees remain the common library choice.

## Complete code

The whole implementation, `rbt.py`: the same code the video runs to produce every tree it shows.

```python
RED, BLACK = "red", "black"


class Node:
    def __init__(self, key, color=RED, nil=None):
        self.key = key
        self.color = color
        self.left = self.right = self.parent = nil


class RBTree:
    def __init__(self):
        self.nil = Node(None, BLACK)
        self.root = self.nil

    def search(self, key):
        x = self.root
        while x is not self.nil and key != x.key:
            x = x.left if key < x.key else x.right
        return x

    def rotate_left(self, x):
        y = x.right
        x.right = y.left
        if y.left is not self.nil:
            y.left.parent = x
        y.parent = x.parent
        if x.parent is self.nil:
            self.root = y
        elif x is x.parent.left:
            x.parent.left = y
        else:
            x.parent.right = y
        y.left = x
        x.parent = y

    def rotate_right(self, x):
        y = x.left
        x.left = y.right
        if y.right is not self.nil:
            y.right.parent = x
        y.parent = x.parent
        if x.parent is self.nil:
            self.root = y
        elif x is x.parent.right:
            x.parent.right = y
        else:
            x.parent.left = y
        y.right = x
        x.parent = y

    def insert(self, key):
        z = Node(key, RED, self.nil)
        parent, x = self.nil, self.root
        while x is not self.nil:
            parent = x
            x = x.left if key < x.key else x.right
        z.parent = parent
        if parent is self.nil:
            self.root = z
        elif key < parent.key:
            parent.left = z
        else:
            parent.right = z
        self.insert_fixup(z)

    def insert_fixup(self, z):
        while z.parent.color == RED:
            grand = z.parent.parent
            if z.parent is grand.left:
                uncle = grand.right
                if uncle.color == RED:            # case 1: red uncle
                    z.parent.color = BLACK
                    uncle.color = BLACK
                    grand.color = RED
                    z = grand
                else:
                    if z is z.parent.right:       # case 2: triangle
                        z = z.parent
                        self.rotate_left(z)
                    z.parent.color = BLACK        # case 3: line
                    grand.color = RED
                    self.rotate_right(grand)
            else:
                uncle = grand.left
                if uncle.color == RED:            # case 1 (mirror)
                    z.parent.color = BLACK
                    uncle.color = BLACK
                    grand.color = RED
                    z = grand
                else:
                    if z is z.parent.left:        # case 2 (mirror)
                        z = z.parent
                        self.rotate_right(z)
                    z.parent.color = BLACK        # case 3 (mirror)
                    grand.color = RED
                    self.rotate_left(grand)
        self.root.color = BLACK

    def transplant(self, u, v):
        if u.parent is self.nil:
            self.root = v
        elif u is u.parent.left:
            u.parent.left = v
        else:
            u.parent.right = v
        v.parent = u.parent

    def minimum(self, x):
        while x.left is not self.nil:
            x = x.left
        return x

    def delete(self, z):
        y, y_color = z, z.color
        if z.left is self.nil:
            x = z.right
            self.transplant(z, z.right)
        elif z.right is self.nil:
            x = z.left
            self.transplant(z, z.left)
        else:
            y = self.minimum(z.right)
            y_color = y.color
            x = y.right
            if y.parent is z:
                x.parent = y
            else:
                self.transplant(y, y.right)
                y.right = z.right
                y.right.parent = y
            self.transplant(z, y)
            y.left = z.left
            y.left.parent = y
            y.color = z.color
        if y_color == BLACK:
            self.delete_fixup(x)

    def delete_fixup(self, x):
        while x is not self.root and x.color == BLACK:
            if x is x.parent.left:
                w = x.parent.right
                if w.color == RED:                # case 1: red sibling
                    w.color = BLACK
                    x.parent.color = RED
                    self.rotate_left(x.parent)
                    w = x.parent.right
                if w.left.color == BLACK and w.right.color == BLACK:
                    w.color = RED                 # case 2: black nephews
                    x = x.parent
                else:
                    if w.right.color == BLACK:    # case 3: near nephew red
                        w.left.color = BLACK
                        w.color = RED
                        self.rotate_right(w)
                        w = x.parent.right
                    w.color = x.parent.color      # case 4: far nephew red
                    x.parent.color = BLACK
                    w.right.color = BLACK
                    self.rotate_left(x.parent)
                    x = self.root
            else:
                w = x.parent.left
                if w.color == RED:                # case 1 (mirror)
                    w.color = BLACK
                    x.parent.color = RED
                    self.rotate_right(x.parent)
                    w = x.parent.left
                if w.right.color == BLACK and w.left.color == BLACK:
                    w.color = RED                 # case 2 (mirror)
                    x = x.parent
                else:
                    if w.left.color == BLACK:     # case 3 (mirror)
                        w.right.color = BLACK
                        w.color = RED
                        self.rotate_left(w)
                        w = x.parent.left
                    w.color = x.parent.color      # case 4 (mirror)
                    x.parent.color = BLACK
                    w.left.color = BLACK
                    self.rotate_right(x.parent)
                    x = self.root
        x.color = BLACK
```

## References

- Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein. *Introduction to Algorithms*,
  4th ed., MIT Press, 2022. Chapter 13, "Red-Black Trees" (the rules, the height bound, and the case numbering
  used here).
- Rudolf Bayer. "Symmetric binary B-Trees: Data structure and maintenance algorithms." *Acta Informatica* 1(4),
  1972, pp. 290–306.
- Leonidas J. Guibas, Robert Sedgewick. "A dichromatic framework for balanced trees." *19th Annual Symposium on
  Foundations of Computer Science (FOCS)*, 1978, pp. 8–21.
- Robert Sedgewick. "Left-leaning Red-Black Trees." 2008. And Robert Sedgewick, Kevin Wayne. *Algorithms*,
  4th ed., Addison-Wesley, 2011, §3.3 "Balanced Search Trees".
- G. M. Adelson-Velsky, E. M. Landis. "An algorithm for the organization of information." *Soviet Mathematics
  Doklady* 3, 1962, pp. 1259–1263 (AVL trees).
- Oracle. [`java.util.TreeMap`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html)
  API documentation ("A Red-Black tree based NavigableMap implementation").
- The Linux kernel documentation. [Red-black Trees (rbtree) in Linux](https://docs.kernel.org/core-api/rbtree.html).
