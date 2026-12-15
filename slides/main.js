import Reveal from "reveal.js";
import RevealMarkdown from "reveal.js/plugin/markdown";
import RevealHighlight from "reveal.js/plugin/highlight";

import "reveal.js/reveal.css";
import "reveal.js/theme/simple.css";
import "highlight.js/styles/github-dark.css";
import "./style.css";

let deck = new Reveal({
  plugins: [RevealMarkdown, RevealHighlight],
});

deck.initialize({
  width: 960,
  height: 720,
  center: false,
  hash: true,
  slideNumber: true,
  showSlideNumber: "print",
  pdfSeparateFragments: false,
  markdown: {
    smartypants: true,
  },
});
