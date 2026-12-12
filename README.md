# chat-widgets

Three quiz widgets for Claude's Visualizer (`show_widget`), served by jsDelivr.

Why: a widget in the chat can load code only from a few CDNs, so its whole code used to be written out before every question, and the student waited. Loaded from here, a question takes only its data.

1. `fils-a-relier.js`: an association question, two lists joined by coloured, elastic wires; « Envoyer » sends « 1b 2c 3a ».
2. `cases-a-cocher.js`: a « cases à cocher » question, boxes to tick; « Envoyer » sends « A C ».
3. `champs-a-remplir.js`: a « réponse courte » question, fields to fill inline on a figure, an exchange between two vertical lines or a table; « Envoyer » sends « (1) … (2) … ».

```html
<div id="widget"></div>
<script src="https://cdn.jsdelivr.net/gh/ulysseGagne/chat-widgets@1.1.0/fils-a-relier.js"></script>
<script>fils(["The previous verdict, one paragraph per line"], {"T": "Header", "Q": ["Statement"], "L": ["Statement 1", "Statement 2"], "R": ["Choice a", "Choice b"], "UNIQUE": true})</script>
```

`cases(V, {"T", "Q", "R", "LETTRES"})` works the same way. In `V` and `Q`: one paragraph per line, « - » before a bullet, `**…**` for bold, a line « ``` » opening and closing a monospace block. `UNIQUE: true` lets each choice take one wire only.

`champs(V, {"T", "Q", "F", "N"})` too, with the figure in `F`, one line each:

```js
champs([], {"T": "Header", "Q": ["Statement"], "N": ["Host A", "Host B"],
  "F": ["Caption", "> SEQ=(1), ACK=(2)", "< SEQ=(3), ACK=(4)"]})
champs([], {"T": "Header", "Q": ["Statement"],
  "F": ["| Field | Fragment 1 | Fragment 2", "| Length | (1) | (2)", "| Offset | (3) | (4)"]})
```

« > » is a segment sent to the right, « < » one sent to the left, between two vertical lines that `N` names; « | » starts a table row, the first one its header; any other line is a caption. `(7)` is field 7, unless a letter or digit comes right before it, as in `D(2)`; `\(7)` stays text (`"\\(7)"` in JSON). A field widens as it's typed in, and Enter goes to the next one.

Each version is a tag, and jsDelivr serves a tag forever: a change gets a new tag, so a widget already in a chat keeps working. Each script also works pasted inline in place of its `src`, which is why its comments never close the script tag.
