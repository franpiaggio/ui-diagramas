# Shaders and 3D

## How a triangle is drawn

<img src="vertex-to-pixel.png" width="480" alt="How a triangle is drawn">

How a triangle gets to the screen. It works for explaining the pipeline or any short process that goes and comes back.

- The top row goes right and the bottom row comes back, so it fits in a square.
- The dark pixels are the ones the triangle covers. The fragment shader mixes the colors of the three vertices.

File: [`vertex-to-pixel.html`](vertex-to-pixel.html). Format: square.

## UV coordinates

<img src="uv.png" width="480" alt="UV coordinates">

What a UV is: the address of each pixel. The marked cell is the sixth column and the fifth row from the bottom, and that is where its numbers come from.

- The values are those of the center of the cell: 5.5 / 8 and 4.5 / 8.
- The colors are the usual UV map: U adds coral, V adds green.
- The code is a single line, without the window bar.

File: [`uv.html`](uv.html). Format: square.

## Four shaping functions

<img src="curves.png" width="480" alt="Four shaping functions">

Four equal panels with one function each. It works for comparing easings, noises or filters.

- The curves are computed, not drawn by hand.
- The main color marks the one you will use the most. The other three have no fill.

File: [`curves.html`](curves.html). Format: vertical.

## Adding noise octaves

<img src="noise.png" width="480" alt="Adding noise octaves">

How fbm is built: three layers of noise added up. It works for any signal made of parts.

- The curves are real noise and the bottom one is the sum of the other three.
- Each octave has its color. Size and strength are written on the side.

File: [`noise.html`](noise.html). Format: vertical.

## How bloom works

<img src="bloom.png" width="480" alt="How bloom works">

An effect made of passes. It works for any post process that uses the original image again at the end.

- The same image shows up three times with one change each time.
- The scene has two ways out, and that is what the drawing wants to show.

File: [`bloom.html`](bloom.html). Format: vertical.

## What is in a scene

<img src="scene.png" width="480" alt="What is in a scene">

A tree of what a scene contains. It works for hierarchies: components, folders, types.

- Each level sits at the same height.
- Mesh is the branch that is explained all the way down.

File: [`scene.html`](scene.html). Format: vertical.
