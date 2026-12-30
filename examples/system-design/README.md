# System design

## Architecture of a web app

<img src="architecture.png" width="760" alt="Architecture of a web app">

A full architecture in four zones. This is the starting point for system design: change the pieces and keep the structure.

- It reads from left to right: who asks, who receives, who works, where it is stored.
- The numbers follow a single path, loading a page. The other arrows have no number.
- The main color goes on the piece you are going to talk about. Move it to fit the conversation.

File: [`architecture.html`](architecture.html). Format: wide.

## Data model of a shop

<img src="data-model.png" width="480" alt="Data model of a shop">

A data model with four tables. It works for discussing relations before writing the migration.

- The arrow goes from One to Many and both ends have a note.
- Only the fields that explain the relation. The rest is in the code.

File: [`data-model.html`](data-model.html). Format: square.

## Signing in

<img src="sequence.png" width="480" alt="Signing in">

A sequence diagram: time goes down and each column is someone. It works for login, payments, webhooks and any back and forth between services.

- The number sits on the column the message leaves from.
- A step that one of them does alone is an arrow that comes back to the same line.
- Up to four columns and eight messages. Any more and it should be split in two.

File: [`sequence.html`](sequence.html). Format: vertical.

## Adding more servers

<img src="scaling.png" width="760" alt="Adding more servers">

Before and after scaling. It works for showing what gets added and what stays the same.

- There is still only one database. That tells you where the next problem will be.
- The three copies are identical and share the same name.

File: [`scaling.html`](scaling.html). Format: landscape.

## How a rate limit works

<img src="rate-limit.png" width="480" alt="How a rate limit works">

A rule that decides who gets through. It works for limits, permissions, validation and feature flags.

- The happy path goes down. The rejection leaves on the side with the code it returns.
- The counter is a cylinder: it gets checked, but it decides nothing.

File: [`rate-limit.html`](rate-limit.html). Format: vertical.

## Layers of an app

<img src="layers.png" width="480" alt="Layers of an app">

The layers of an app, from what people see to what gets stored. It works for explaining responsibilities without getting into folders.

- Each label sits level with the right corner of its plate.
- The main color goes on the layer where the important decision lives.

File: [`layers.html`](layers.html). Format: square.
