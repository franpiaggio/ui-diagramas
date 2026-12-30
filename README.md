<img src="cover.png" alt="UI Diagramas: drawings that explain how something works">

# UI Diagramas

A personal tool for making drawings that explain how something works. I use it for two things: posting on my social networks and explaining things at work.

It covers the topics I work with: shaders, images, agents, server and system design. It is plain HTML and CSS: each drawing is a file you edit by hand, or ask Claude for, and export to PNG.

## The style

Flat pieces with a lot of color, on a light background that changes with the topic. Every kind of piece brings its own color: stored data is yellow, servers are green, things that wait are pink. The one to look at first is always blue.

Whatever has eyes is an agent. They have different bodies, and they look at what they are working on.

All the colors are in `tokens.json`. Change them there, run `npm run png` and every drawing follows.

## Examples

### [Shaders and 3D](examples/shaders/README.md)

| | | |
| --- | --- | --- |
| <a href="examples/shaders/vertex-to-pixel.html"><img src="examples/shaders/vertex-to-pixel.png" width="250" alt="How a triangle is drawn"></a><br>How a triangle is drawn | <a href="examples/shaders/uv.html"><img src="examples/shaders/uv.png" width="250" alt="UV coordinates"></a><br>UV coordinates | <a href="examples/shaders/curves.html"><img src="examples/shaders/curves.png" width="250" alt="Four shaping functions"></a><br>Four shaping functions |
| <a href="examples/shaders/noise.html"><img src="examples/shaders/noise.png" width="250" alt="Adding noise octaves"></a><br>Adding noise octaves | <a href="examples/shaders/bloom.html"><img src="examples/shaders/bloom.png" width="250" alt="How bloom works"></a><br>How bloom works | <a href="examples/shaders/scene.html"><img src="examples/shaders/scene.png" width="250" alt="What is in a scene"></a><br>What is in a scene |

### [Images](examples/images/README.md)

| | | |
| --- | --- | --- |
| <a href="examples/images/blur.html"><img src="examples/images/blur.png" width="250" alt="How a blur works"></a><br>How a blur works | <a href="examples/images/sizes.html"><img src="examples/images/sizes.png" width="250" alt="Resizing an image"></a><br>Resizing an image | <a href="examples/images/diffusion.html"><img src="examples/images/diffusion.png" width="250" alt="How diffusion works"></a><br>How diffusion works |

### [Agents](examples/agents/README.md)

| | | |
| --- | --- | --- |
| <a href="examples/agents/loop.html"><img src="examples/agents/loop.png" width="250" alt="How an agent works"></a><br>How an agent works | <a href="examples/agents/lead.html"><img src="examples/agents/lead.png" width="250" alt="A lead and three agents"></a><br>A lead and three agents | <a href="examples/agents/rag.html"><img src="examples/agents/rag.png" width="250" alt="How RAG works"></a><br>How RAG works |
| <a href="examples/agents/context.html"><img src="examples/agents/context.png" width="250" alt="What fills the context"></a><br>What fills the context | <a href="examples/agents/roles.html"><img src="examples/agents/roles.png" width="250" alt="What each agent does"></a><br>What each agent does | <a href="examples/agents/sorting.html"><img src="examples/agents/sorting.png" width="250" alt="Sorting notes"></a><br>Sorting notes |
| <a href="examples/agents/mcp.html"><img src="examples/agents/mcp.png" width="250" alt="How MCP works"></a><br>How MCP works |   |   |

### [Server](examples/server/README.md)

| | | |
| --- | --- | --- |
| <a href="examples/server/request.html"><img src="examples/server/request.png" width="250" alt="Loading a page"></a><br>Loading a page | <a href="examples/server/queue.html"><img src="examples/server/queue.png" width="250" alt="How a queue works"></a><br>How a queue works | <a href="examples/server/webhook.html"><img src="examples/server/webhook.png" width="250" alt="What a webhook triggers"></a><br>What a webhook triggers |
| <a href="examples/server/deploy.html"><img src="examples/server/deploy.png" width="250" alt="Deploying a commit"></a><br>Deploying a commit | <a href="examples/server/cache.html"><img src="examples/server/cache.png" width="250" alt="With and without a cache"></a><br>With and without a cache |   |

### [System design](examples/system-design/README.md)

| | | |
| --- | --- | --- |
| <a href="examples/system-design/architecture.html"><img src="examples/system-design/architecture.png" width="250" alt="Architecture of a web app"></a><br>Architecture of a web app | <a href="examples/system-design/data-model.html"><img src="examples/system-design/data-model.png" width="250" alt="Data model of a shop"></a><br>Data model of a shop | <a href="examples/system-design/sequence.html"><img src="examples/system-design/sequence.png" width="250" alt="Signing in"></a><br>Signing in |
| <a href="examples/system-design/scaling.html"><img src="examples/system-design/scaling.png" width="250" alt="Adding more servers"></a><br>Adding more servers | <a href="examples/system-design/rate-limit.html"><img src="examples/system-design/rate-limit.png" width="250" alt="How a rate limit works"></a><br>How a rate limit works | <a href="examples/system-design/layers.html"><img src="examples/system-design/layers.png" width="250" alt="Layers of an app"></a><br>Layers of an app |

## Make a drawing

You need Node 20 or later and Google Chrome.

```bash
npm install
npm run new -- server/retries --from examples/server/queue.html
npm run png -- examples/server/retries.html
```

Without `--from` it starts from the vertical template. With `--2x` the PNG comes out at twice the resolution.

| For | Format |
| --- | --- |
| Social networks | 1080 × 1350, or 1080 × 1080 if the process is short |
| Work | 1200 × 675, for slides and documents |
| System design | 1600 × 1000, for a shared screen |

To make one with Claude Code, open the repository and ask for the drawing. [CLAUDE.md](CLAUDE.md) tells it how.

## The rules

1. A drawing explains a single idea.
2. The title says what the drawing shows. It is not a slogan.
3. Pieces are flat: no outline and no shadow.
4. Every kind of piece has its color. Blue is only for the main character.
5. Each shape means something: the circle works, the cylinder stores, the diamond asks.
6. Arrows are thin, with an open head and a gap on both sides.
7. One to three words per piece.
8. The values of grids and curves are computed.

The details are in the [guide](guide/README.md), which has a section on [system design](guide/README.md#system-design).

## What is in here

| Path | What it is |
| --- | --- |
| [`guide/`](guide/README.md) | How to use the style, with reference sheets |
| [`pieces/`](pieces/README.md) | The 27 pieces, with HTML to copy |
| [`examples/`](examples/README.md) | 27 generic drawings in five topics |
| `templates/` | Two starting points: vertical and system design |
| `tokens.json` | Colors, type, stroke and sizes |
| `css/pieces.css` | The classes of the pieces |
| `css/ui-diagramas.css` | Everything together. Built with `npm run css` |

## Status

It is for personal use and it changes when I need it to.
