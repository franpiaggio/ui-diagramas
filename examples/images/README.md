# Images

## How a blur works

<img src="blur.png" width="480" alt="How a blur works">

A blur explained with a 3 × 3 window. It works for any kernel: blur, edges, emboss.

- The values are real: the hard edge on the left gives one third and two thirds on the right.
- The window and the resulting pixel take the main color. The rest go from light to dark.

File: [`blur.html`](blur.html). Format: square.

## Resizing an image

<img src="sizes.png" width="760" alt="Resizing an image">

One image goes in and three come out. It works for thumbnails, exports or any batch conversion.

- The three outputs are the same image at different scales. There is no need to write the pixels.

File: [`sizes.html`](sizes.html). Format: landscape.

## How diffusion works

<img src="diffusion.png" width="760" alt="How diffusion works">

How a diffusion model gets to an image. It works for showing any process as a strip of moments.

- The four frames are the same mix of noise and shape in different proportions: 0, 45, 75 and 100 percent.
- The last one takes the main color because it is the result.

File: [`diffusion.html`](diffusion.html). Format: landscape.
