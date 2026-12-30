# Pieces

27 pieces. Each one has its HTML in this folder, ready to copy.

**For any drawing:** [Header](#header) · [Circle](#circle) · [Panel](#panel) · [Card](#card) · [Agent](#agent) · [Arrow](#arrow) · [Step](#step) · [Label](#label) · [Tag](#tag) · [Icon](#icon)

**Server and system design:** [Client](#client) · [Server](#server) · [Database](#database) · [Queue](#queue) · [Zone](#zone) · [Decision](#decision) · [Entity](#entity) · [Module](#module)

**Shaders, images and content:** [Grid](#grid) · [Curve](#curve) · [Picture](#picture) · [Layers](#layers) · [Code](#code) · [File](#file) · [Window](#window) · [Shelf](#shelf) · [Bar](#bar)

## Header

<img src="header.png" width="720" alt="Header">

The header sits on top of every vertical or square drawing: the topic, a title and one sentence.

**You bring:** a title of up to 24 characters that says what the drawing shows, the topic in one or two words, and a short sentence.

```html
<header class="dg-header">
  <h1 class="t-title">What each agent does</h1>
  <p class="dg-counter t-counter">Agents</p>
  <p class="t-subtitle">All four read the same notes</p>
</header>
```

- The topic goes above the title: WebGL, Queues, Agents.
- The title fits on one line. If it does not, shorten it. Do not shrink it.
- Plain titles: "How a queue works" and not "Answer now, work later".
- Landscape drawings only take the title.

File: [`header.html`](header.html)

## Circle

<img src="circle.png" width="720" alt="Circle">

A circle is something that receives, transforms or moves things: a load balancer, a filter, a shader.

**You bring:** a name of one or two words, and the color.

```html
<div class="dg-box dg-circle is-active t-node">Filter</div>
<div class="dg-box dg-circle dg-circle-lg is-active t-node">Load<br>balancer</div>
<div class="dg-box dg-circle is-off t-node">Cache</div>
```

- `dg-circle-lg` if any word has more than 7 letters.
- `t-node-lg` for acronyms like MCP.
- `is-off` if it is in the scene but takes no part.

File: [`circle.html`](circle.html)

## Panel

<img src="panel.png" width="720" alt="Panel">

A panel is a white container with rows: a list of notes, a folder, a set of files.

**You bring:** three or four rows. Each one can be empty or look like an item, with a dot and a line.

```html
<div class="dg-box dg-panel" style="width:400px; height:330px">
  <div class="dg-row dg-row-post is-active"><i class="dg-dot"></i><i class="dg-line"></i></div>
  <div class="dg-row dg-row-post"><i class="dg-dot"></i><i class="dg-line dg-line-empty"></i></div>
</div>
```

- The panel is always `paper`. With `is-active`, every row takes its own color.
- Vary the length of the lines so they look like different texts.
- The name goes outside, in `t-label`.

File: [`panel.html`](panel.html)

## Card

<img src="card.png" width="720" alt="Card">

A card is what comes out of a step: a draft, an answer, a file.

**You bring:** up to two lines of text in `t-card`.

```html
<div class="dg-box dg-card t-card">Small<br>experiments</div>
```

- It is `paper`. `is-active` is green, for a result that came out right, and `is-main` is for when the result is the main character.
- `is-pending` for something that does not exist yet.
- In a row, all the same width.

File: [`card.html`](card.html)

## Agent

<img src="agent.png" width="720" alt="Agent">

An agent is something that decides: a model with a role, a person, a team. It is a block with two eyes and a name.

**You bring:** the role, in one word of up to 10 letters.

```html
<div class="dg-agent is-active">
  <div class="dg-box dg-agent-body t-agent">Patterns</div>
  <div class="dg-box dg-agent-head"><i class="dg-eye"></i><i class="dg-eye"></i></div>
</div>
```

- One agent is a rounded square. If there are more, give each one a body and a color: `is-round`, `is-cookie`, `is-flower`, `is-clover`.
- The eyes look at the work: `looks-up`, `looks-down`, `looks-left`, `looks-right`, alone or combined.
- No mouth, no hands, no props.
- If the step decides nothing, it is a circle.

File: [`agent.html`](agent.html)

## Arrow

<img src="arrow.png" width="720" alt="Arrow">

An arrow joins two pieces: it leaves near the first one and ends in an open head, with a gap on both sides. All the arrows of a drawing live in a single SVG layer that uses the coordinates of the canvas.

**You bring:** the start, the end and how much it bends.

```html
<svg class="dg-arrows" width="1080" height="1350">
  <!-- the defs with #dg-tip: copy them from templates/vertical.html -->
  <g marker-end="url(#dg-tip)">
    <path d="M487.2 493 Q570.9 415.1 676.4 445.1"/>
  </g>
</svg>
```

How to work out the coordinates:

- **Start:** 10px away from the edge of the first piece. `M x y`.
- **End:** 14px away from the edge of the second one.
- **Side by side:** `Q` with the control point in the middle, 40 to 90px above the start.
- **One above the other:** `V`, no curve.
- **One to many:** go down with `V`, turn with a `Q` of 28px, run with `H`, turn again and come in with `V`. All the arrows share the first stretch.
- **Back to itself:** `C`, with both control points 150px to the side. See [the sequence example](../examples/system-design/sequence.html).
- **There and back:** two curves with the control point 35px outward, or two straight lines 64px apart if there is little room.

The note (`t-note`) goes above a curve or to the right of a straight line, at least 24px away.

File: [`arrow.html`](arrow.html)

## Step

<img src="step.png" width="720" alt="Step">

A number on the arrow says in which order things happen.

**You bring:** the number, centered on the line.

```html
<span class="dg-step t-chip" style="left:344px; top:118px">1</span>
```

- `left` and `top` are the center of the number.
- Use them if there are more than three arrows or if the order is not obvious.
- Start at 1 and do not skip. The way back counts as a step too.

File: [`step.html`](step.html)

## Label

<img src="label.png" width="720" alt="Label">

Two kinds of text live outside the pieces. `t-label` says what a piece is and `t-note` says what happens along an arrow.

**You bring:** a noun for the label, a verb for the note.

```html
<p class="t-label">Notes</p>
<p class="t-note">Sends</p>
```

- The label is centered below, `gap-caption` away from the piece, or to the side if an arrow leaves from the bottom.
- The note goes above a curve or to the right of a straight line.
- If the name is already inside the piece, do not repeat it outside.

File: [`label.html`](label.html)

## Tag

<img src="tag.png" width="720" alt="Tag">

The dashed tag warns that something in the drawing does not exist yet.

**You bring:** one or two words.

```html
<div class="dg-box dg-tag t-bubble">Up next</div>
```

- If the whole drawing is about the future, use a single tag near the missing piece.
- If it is only one piece, `is-pending` on that piece is enough.
- Do not use it as decoration or for categories.

File: [`tag.html`](tag.html)

## Icon

<img src="icon.png" width="720" alt="Icon">

Ten icons with the same stroke as everything else: access, time, right, wrong, retry, event, monitoring, mail, search and message.

**You bring:** the icon inside a circle, or to the left of the text in a card with `dg-icon-card`.

- The name is always written, next to it or below.
- If the word works on its own, drop the icon.
- A new one is drawn at 48 × 48, with a stroke of 4, round ends and no fill.

File: [`icon.html`](icon.html)

## Client

<img src="client.png" width="720" alt="Client">

The client is where the request comes from: a browser or a phone.

**You bring:** two or three rows inside. It does not need to look like your interface.

```html
<div class="dg-box dg-phone">
  <div class="dg-row is-active"></div><div class="dg-row"></div><div class="dg-row"></div>
</div>
```

- The browser is the Window piece with rows inside.
- One is enough, unless the drawing is about the differences.

File: [`client.html`](client.html)

## Server

<img src="server.png" width="720" alt="Server">

A server is a program that is running and answers requests: an API, a worker, a service.

**You bring:** the name of the service, up to 9 letters.

```html
<div class="dg-box dg-server is-active">
  <span class="dg-server-name t-agent">API</span>
  <span class="dg-server-rack"><i class="dg-dot is-active"></i><i class="dg-dot is-main"></i><i class="dg-line"></i></span>
</div>
```

- If it only splits, filters or transforms, a circle is enough.
- Several copies of the same service: three servers in a row with the same name.

File: [`server.html`](server.html)

## Database

<img src="database.png" width="720" alt="Database">

A cylinder is a place where data stays: a database, a cache, a bucket of files.

**You bring:** what it stores, in one word.

```html
<div class="dg-box dg-db is-active t-agent">Users</div>
```

- Name what it stores before the brand: Users says more than Postgres. If the technology is the topic, use it.
- To show what is inside, use a panel or an entity.
- `is-off` for a replica or a backup that takes no part.

File: [`database.html`](database.html)

## Queue

<img src="queue.png" width="720" alt="Queue">

A queue is a cylinder lying down with dots inside: jobs, messages or requests that wait.

**You bring:** 3 to 6 dots. They go in on the left and come out on the right.

```html
<div class="dg-box dg-queue is-main">
  <i class="dg-dot"></i><i class="dg-dot"></i><i class="dg-dot"></i>
</div>
```

- It works just as well for an event bus or a log.
- The name goes outside, in `t-label`.

File: [`queue.html`](queue.html)

## Zone

<img src="zone.png" width="720" alt="Zone">

A zone is a light background that groups pieces: what runs on your server, what belongs to a third party, what lives in the browser.

**You bring:** the name of the place and the pieces on top.

```html
<div class="dg-zone" style="left:64px; top:40px; width:440px; height:340px"><p class="t-label">Your server</p></div>
```

- It goes first in the HTML, so it stays at the back.
- It is background, not a piece. It never takes `is-active` or `is-main`.
- Do not put a zone inside another one. Up to four per drawing.
- Arrows can cross from one zone to another. That is the part worth showing.

File: [`zone.html`](zone.html)

## Decision

<img src="decision.png" width="720" alt="Decision">

A diamond is a question answered with yes or no.

**You bring:** the question in two short lines, and a Yes or No note on each way out.

```html
<div class="dg-shape is-main t-agent" style="width:260px; height:220px">
  <!-- the SVG with the shape is in the file of the piece -->
  <span>Is it<br>valid?</span>
</div>
```

- One or two per drawing. Any more and it is a flowchart that should be split.
- The happy path goes down or to the right.

File: [`decision.html`](decision.html)

## Entity

<img src="entity.png" width="720" alt="Entity">

An entity shows the fields of a table, a type or an event.

**You bring:** the name in singular and 2 to 5 fields, each with its type.

```html
<div class="dg-entity">
  <div class="dg-box dg-module-head is-active t-node">Customer</div>
  <div class="dg-box dg-module-body t-card">
    <div class="dg-entity-row"><span>ID</span><span>UUID</span></div>
    <div class="dg-entity-row"><span>Email</span><span>Text</span></div>
  </div>
</div>
```

- Only the fields that matter for what you are explaining.
- A relation is an arrow with One or Many at each end.

File: [`entity.html`](entity.html)

## Module

<img src="module.png" width="720" alt="Module">

A module is a system with a name and a short list of what it can do.

**You bring:** the name in the head and 2 to 4 functions in the body.

```html
<div class="dg-module">
  <div class="dg-box dg-module-head is-active t-module">Library</div>
  <div class="dg-box dg-module-body t-card">
    <span>Search books</span><span>Read a page</span>
  </div>
</div>
```

- The color goes on the head. The body stays in `paper`.
- The functions of an app start with a verb. The parts of an object are nouns. Do not mix them.

File: [`module.html`](module.html)

## Grid

<img src="grid.png" width="720" alt="Grid">

A grid shows pixels, a texture or a kernel. Each cell holds a value from 0 to 1. The ramp is the same idea in a single row.

**You bring:** how many columns (`--n`) and the value of each cell (`--v`). The `on` class with `is-main` paints the ones that matter.

```html
<div class="dg-box dg-grid is-active" style="width:380px; height:380px; --n:8">
  <i style="--v:.2"></i><i class="on is-main" style="--v:.9"></i>
</div>
<div class="dg-box dg-ramp is-active"><i style="--v:0"></i><i style="--v:.5"></i><i style="--v:1"></i></div>
```

- Between 5 and 10 columns. Any more turns into texture and stops being readable.
- 0 is the color of the canvas and 1 is almost `ink`. In a `main` cell, 1 is the main color.
- Compute the real values. People notice a made up grid.

File: [`grid.html`](grid.html)

## Curve

<img src="curve.png" width="720" alt="Curve">

A curve draws what a function does: an easing, a smoothstep, a noise. With a color class, the line takes it.

**You bring:** the points of the curve, computed. Input goes along the bottom, output is the height.

- The axis is thin, in `rule`. The curve has the same stroke as the arrows, in `ink`.
- Fill below it (`dg-area`) only if the area means something.
- One curve per panel. To compare, use several equal panels.

File: [`curve.html`](curve.html)

## Picture

<img src="picture.png" width="720" alt="Picture">

A small landscape that stands for any image: a photo, a frame, a texture.

**You bring:** the size. If the drawing shows a change, change only one thing between one image and the next.

- It is always the same landscape, so people can tell it is the same image after some processing.
- To talk about pixels, use Grid.
- No real photos inside the drawing.

File: [`picture.html`](picture.html)

## Layers

<img src="layers.png" width="720" alt="Layers">

Layers are plates stacked in perspective: render passes, the layers of an app, a stack.

**You bring:** 2 to 5 plates and the name of each one on the right, level with its corner.

- From top to bottom: what people see first goes on top.
- The color goes on the top face. The side is the same color, darker, and it comes from the CSS.
- It is the only piece in perspective. Do not tilt the others.

File: [`layers.html`](layers.html)

## Code

<img src="code.png" width="720" alt="Code">

A block of code with the lines that explain the idea.

**You bring:** up to 5 lines that work, and one highlighted with `is-main`.

```html
<div class="dg-box dg-code">
  <div class="dg-window-bar">…</div>
  <div class="dg-code-lines t-code">
    <span>float d = length(uv);</span>
    <span class="is-main">float edge = smoothstep(.5, .48, d);</span>
  </div>
</div>
```

- It is set in Geist Mono and has no syntax colors. This is a drawing, not an editor.
- Up to 40 characters per line. If it does not fit, the code belongs in the text.

File: [`code.html`](code.html)

## File

<img src="file.png" width="720" alt="File">

A file is a sheet with a folded corner.

**You bring:** the extension, or a word of up to 6 letters.

- Use it when the file moves: it gets uploaded, converted, downloaded.
- If the content is what matters, use Code or Picture.

File: [`file.html`](file.html)

## Window

<img src="window.png" width="720" alt="Window">

A window shows that someone is using something: a chat, a browser, a terminal.

**You bring:** the content. For a chat, an `is-active` bubble on the right with the question and one without a color on the left with the answer.

```html
<div class="dg-box dg-window" style="width:840px; height:330px">
  <div class="dg-window-bar">
    <i class="dg-dot dg-dot-sm"></i><i class="dg-dot dg-dot-sm"></i><i class="dg-dot dg-dot-sm"></i>
  </div>
</div>
<div class="dg-box dg-bubble is-active t-bubble">What is left for this week?</div>
```

- One question per window, up to 32 characters.
- The answer is drawn with pieces. Do not write fake text.
- Do not imitate the real interface of a product.

File: [`window.html`](window.html)

## Shelf

<img src="shelf.png" width="720" alt="Shelf">

A shelf shows many units already sorted into groups.

**You bring:** up to 6 columns. Each one has a chip with its name and 3 to 9 dots.

```html
<div class="dg-box dg-shelf" style="width:952px; height:262px">
  <div class="dg-shelf-col is-active">
    <div class="dg-chip t-chip">Ideas</div>
    <div class="dg-dots"><i class="dg-dot"></i><i class="dg-dot"></i></div>
  </div>
</div>
```

- Every column takes its own color from the CSS.
- If there are more groups than room, the last column is `is-paper` and says how many are left: 9 more.
- The dots give a sense of proportion. This is not a bar chart: if the number matters, write it in the label.

File: [`shelf.html`](shelf.html)

## Bar

<img src="bar.png" width="720" alt="Bar">

A bar cut into segments shows how something with a limit gets shared out: the context of a model, the 16 ms of a frame, memory.

**You bring:** 3 to 5 segments with their percentage. They have to add up to 100.

```html
<div class="dg-box dg-bar dg-bar-row t-agent">
  <span class="is-active" style="width:24%">Script</span>
  <span class="is-main" style="width:36%">Render</span>
</div>
```

- Without `dg-bar-row` it stands upright and each segment takes a `height`.
- It is a rough proportion. If the exact figure matters, write it down or use a data chart.

File: [`bar.html`](bar.html)
