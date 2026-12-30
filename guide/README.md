# Guide

How to make a drawing that looks like part of this family. If you came for system design, go straight to [that section](#system-design).

## The rules, in short

1. A drawing explains a single idea. If you need two titles, you have two drawings.
2. The title says what the drawing shows. It is not a slogan.
3. Pieces are flat. No outline, no shadow, no gradient.
4. Every kind of piece has its color. Blue is only for the main character.
5. Circles do things. Rectangles hold things. Whatever has eyes decides.
6. Arrows leave a gap on both sides and end in an open head.
7. Inside a piece, one to three words. Only the first one starts with a capital.
8. It has to make sense on a phone without zooming in.

## Color

Every kind of piece brings its own color, so a drawing is colorful without choosing anything. Use `is-active` and the CSS picks it.

| Color | Pieces |
| --- | --- |
| `violet` | Agents, modules and tables |
| `sky` | Circles: things that do a job |
| `green` | Servers, and results that came out right |
| `yellow` | Stored data, and the question in a chat |
| `coral` | Decisions and warnings |
| `pink` | Queues: things that wait |
| `main` | The main character, whatever its shape |

- One or two `is-main` nodes per drawing. In "How a queue works" the queue is blue, because the queue is what the drawing is about.
- Several pieces of the same kind keep the same color. Three workers are three circles in `sky`.
- If they are different from each other, like four agents with four jobs or four tables, give each one a color by hand: `is-violet`, `is-sky`, `is-green`, `is-yellow`, `is-coral`, `is-pink`.
- Color goes along with a written name. It is never the only difference between two pieces.
- Whatever is in the scene but takes no part is turned off with `is-off`.
- White is for what holds other pieces and for plain results.
- `ink` is the only color for text and arrows. Notes and subtitles use `ink-soft`.

The background takes the color of the topic, with a class on the canvas: `on-violet` for agents, `on-green` for servers, `on-sky` for system design, `on-pink` for shaders and `on-yellow` for images. Without a class it is a warm white.

## Type

Everything is set in Instrument Sans, from Google Fonts: 700 for titles and names, 600 for chips and bubbles, 500 for content and for what is said on the side. Code is set in Geist Mono.

| What you are writing | Style |
| --- | --- |
| The title of the drawing | `t-title` |
| The topic, above the title | `t-counter` |
| The sentence below the title | `t-subtitle` |
| The name of a circle | `t-node`, or `t-node-lg` for an acronym |
| The name of an agent | `t-agent` |
| What a piece is, from the outside | `t-label` |
| What happens along an arrow | `t-note` |
| The content of a card | `t-card` |

`t-chip` (23px) is the floor. At 1080 wide, anything smaller cannot be read in the feed.

## Shape

Each shape means something. Pick it for what the thing does, not for how it looks.

<img src="shapes.png" width="720" alt="What each shape means">

| Shape | Meaning | Example |
| --- | --- | --- |
| Circle | Something that does a job | Load balancer, filter, shader |
| Agent | Something that decides. It has eyes | A model with a role, a person |
| Server | A program that runs and answers | API, worker |
| Diamond | A question with two ways out | Did the tests pass? |
| Panel | A place with things inside | A list, a folder |
| Cylinder standing up | Stored data | Database, cache, bucket |
| Cylinder lying down | Things that wait | Queue, event bus |
| Card | A result | Drafts, answers |
| Module and entity | A system or a table with named parts | An app and its functions, an order and its fields |
| File, picture, code | The content itself | .glsl, a photo, three lines |
| Grid and curve | Values and functions | Pixels, an easing |
| Layers | Things on top of each other | Render passes, a stack |
| Zone | What lives in the same place | Client, edge, data |
| Dot | One unit | A note, a vertex |
| Dashed outline | Does not exist yet | What comes next |

## How a piece is built

Three decisions, in this order: the shape, the color and the name.

<img src="recipe.png" width="720" alt="How a piece is built, in three steps">

The shape comes from the table above and it brings its color. Only one or two pieces are `is-main`. The name goes inside, centered.

Every color has a second tone, like `yellow-side`, for the part that faces another way: the lid of a cylinder or the side of a layer. Grids go from `canvas` to `ink`, because their cells hold a value.

## Agents

An agent is a body with two eyes and a name. If there is only one, it is a rounded square. If there are more, each one gets its own body and color, so you can follow them: `is-round`, `is-cookie`, `is-flower` and `is-clover`.

The eyes look at the work: `looks-up` if the input comes from above, `looks-left` if it reads something on the left. They can be combined, `looks-up looks-right`. The name never moves.

## Arrows

- They leave a gap of about 12px on both sides. They never touch a piece.
- A soft curve if the pieces are side by side or on a diagonal. A straight line if one is above the other.
- One to many: a single trunk that splits, with rounded corners.
- There and back is two arrows, curved outward or straight if they are short.
- If the order matters and there are more than three arrows, number them with Step.
- Leave at least `gap-arrow` between connected pieces.
- No arrow crosses a piece, a text or another arrow. If it happens, move the pieces.

## Text

The drawing uses the language you will publish or present in.

- The title is plain: "How a queue works", "Resizing an image", "Data model of a shop". No slogans, no wordplay and no two halves with a comma. "Answer now, work later" sounds good and does not say what the drawing is about.
- The subtitle adds one fact, in a normal sentence: "The API answers right away and the job runs later".
- Concrete names: "Resize", not "Image processing layer".
- The notes on arrows are verbs: Reads, Sorts, Saves it.
- No hyphens or dashes. No emoji. No exclamation marks.
- A number shows up only if it is real and you can share it.
- Whatever is not done yet has a dashed outline and the "Up next" tag.

## Layout

<img src="formats.png" width="720" alt="The four formats and their areas">

| Format | Size | Use |
| --- | --- | --- |
| Vertical | 1080 × 1350 | Social networks: a post or a carousel. The default format |
| Square | 1080 × 1080 | A short process, 3 to 5 pieces |
| Landscape | 1200 × 675 | Work: slides and documents. Also for comparing two cases |
| Wide | 1600 × 1000 | System design: a shared screen and documents. Not for social networks |

The header takes the first 280px and the drawing starts at 336. Landscape and wide only have a title, and the drawing starts around 180. Keep `margin-canvas` free on all four sides.

Up to 8 large pieces, or 12 in the wide format if they are grouped in zones. It reads from top to bottom or from left to right. Align the centers of the pieces that share a row or a column.

The pieces have the same size in all four formats. If you need another size, build it in one of these and scale the whole thing. Do not shrink the text on its own.

## By topic

Which pieces to use and which example to start from.

| Topic | Pieces | Start from |
| --- | --- | --- |
| Shaders and 3D | Grid, Curve, Picture, Layers, Code | [shaders/uv](../examples/shaders/uv.html) for coordinates, [shaders/bloom](../examples/shaders/bloom.html) for passes, [shaders/noise](../examples/shaders/noise.html) for adding signals |
| Images | Picture, Grid, File | [images/blur](../examples/images/blur.html) for kernels, [images/sizes](../examples/images/sizes.html) for conversions |
| Agents | Agent, Circle, Panel, Bar | [agents/loop](../examples/agents/loop.html) for loops, [agents/lead](../examples/agents/lead.html) for work in parallel, [agents/rag](../examples/agents/rag.html) for search |
| Server | Server, Queue, Database, Decision, Step | [server/request](../examples/server/request.html) for paths, [server/queue](../examples/server/queue.html) for deferred work |
| System design | Zone, Server, Database, Entity, Layers | [system-design/architecture](../examples/system-design/architecture.html) for an architecture, [system-design/sequence](../examples/system-design/sequence.html) for the detail of one step |

In shaders and images the values are computed. A curve or a grid drawn by eye is easy to spot, and people who know the topic will stop trusting the rest.

## System design

One drawing is not enough to design a system. It takes four, from the most general to the most detailed, and each one answers a question.

| Order | Question | Example |
| --- | --- | --- |
| 1 | What parts are there and where do they live? | [system-design/architecture](../examples/system-design/architecture.html) |
| 2 | What data gets stored? | [system-design/data-model](../examples/system-design/data-model.html) |
| 3 | What happens, step by step, in the most important case? | [system-design/sequence](../examples/system-design/sequence.html) |
| 4 | What changes when it grows or when it fails? | [system-design/scaling](../examples/system-design/scaling.html), [system-design/rate-limit](../examples/system-design/rate-limit.html), [server/queue](../examples/server/queue.html) |

For the first one:

1. Place the zones: client, edge, app, data. Remove the ones you do not use.
2. Place the pieces. One per responsibility, not one per technology.
3. Connect only what really talks to each other. An arrow is a call.
4. Number a single path, the one you are going to tell.
5. Make the piece under discussion `is-main`.

Which shape goes with what:

| Component | Piece |
| --- | --- |
| Browser, phone | Client |
| CDN, DNS, load balancer, gateway | Circle |
| API, worker, service, cron | Server |
| Database, cache, storage, index | Database |
| Queue, events, log | Queue |
| Limit, permission, feature flag | Decision |
| A third party you do not control | Circle in `paper`, in a zone of its own |
| Replica, backup, previous version | The same piece with `is-off` |

The brand of the technology goes in the text around the drawing. Put it in the drawing only if that technology is the topic.

## How to make a new one

1. Write the idea in one sentence. That is the base of the subtitle.
2. List the nouns and the verbs. Nouns are pieces, verbs are arrows.
3. Pick the shape of each piece with the table in Shape, and the closest example as a base.
4. Decide which one is `is-main`. The others are `is-active`, or `is-paper` if they only hold something.
5. Place the pieces first and the arrows last.
6. Look at it 360px wide. If something cannot be read, remove pieces before you shrink anything.

To ask Claude for one, this is enough:

> Read CLAUDE.md. I want a vertical drawing that explains [the idea in one sentence]. Pieces: [list]. The main character is [one].

### Starting point

One piece, one arrow and another piece. This is the content of [`templates/vertical.html`](../templates/vertical.html). The classes are in `css/pieces.css` and the `t-` styles come from `tokens.json`.

```html
<div class="dg" style="width:1080px; height:1350px">
  <header class="dg-header">
    <h1 class="t-title">How the reader works</h1>
    <p class="dg-counter t-counter">Agents</p>
    <p class="t-subtitle">It reads a note and writes an answer</p>
  </header>

  <div class="dg-box dg-circle is-active t-node"
       style="position:absolute; left:452px; top:400px">Reader</div>
  <div class="dg-box dg-card t-card"
       style="position:absolute; left:435px; top:660px">Answers</div>

  <svg class="dg-arrows" width="1080" height="1350">
    <defs>
      <marker id="dg-tip" viewBox="0 0 32 32" markerWidth="32" markerHeight="32" markerUnits="userSpaceOnUse" refX="25" refY="16" orient="auto"><path class="dg-tip" d="M13 5 L25 16 L13 27"/></marker>
    </defs>
    <g marker-end="url(#dg-tip)">
      <path d="M540 588 L540 645.9"/>
    </g>
  </svg>
</div>
```

On a Claude Design canvas it is better to use one SVG per arrow and keep each piece as a separate element, so they can be moved on their own.

## Do and don't

<img src="do-and-dont.png" width="720" alt="Six pairs of what to do and what to avoid">

## Before you publish

- The alt text of the image tells the path: "The phone sends a job, the API answers right away and leaves it in a queue".
- The text around it makes sense without the image.
- Export it with `npm run png -- path/to/drawing.html`. Add `--2x` for twice the resolution.
