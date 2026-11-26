# chat-widgets

Two quiz widgets for Claude's Visualizer (`show_widget`), served by jsDelivr.

Why: a widget in the chat can load code only from a few CDNs, so its whole code used to be written out before every question, and the student waited. Loaded from here, a question takes only its data.

1. `fils-a-relier.js`: an association question, two lists joined by coloured, elastic wires; « Envoyer » sends « 1b 2c 3a ».
2. `cases-a-cocher.js`: a « cases à cocher » question, boxes to tick; « Envoyer » sends « A C ».

```html
<div id="widget"></div>
<script src="https://cdn.jsdelivr.net/gh/ulysseGagne/chat-widgets@1.0.0/fils-a-relier.js"></script>
<script>fils(["The previous verdict, one paragraph per line"], {"T": "Header", "Q": ["Statement"], "L": ["Statement 1", "Statement 2"], "R": ["Choice a", "Choice b"], "UNIQUE": true})</script>
```

`cases(V, {"T", "Q", "R", "LETTRES"})` works the same way. In `V` and `Q`: one paragraph per line, « - » before a bullet, `**…**` for bold, a line « ``` » opening and closing a monospace block. `UNIQUE: true` lets each choice take one wire only.

Each version is a tag, and jsDelivr serves a tag forever: a change gets a new tag, so a widget already in a chat keeps working.
