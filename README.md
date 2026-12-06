<div align="center">

<a href="https://bigo47025.github.io/cosmic-cowboy-flavor-quiz/"><img src="docs/hero.png" alt="Cosmic Cowboy Flavor Quiz screenshot" width="100%"></a>

# Cosmic Cowboy Flavor Quiz

**Six quick questions that match you to a dry-mix jar, with a result card to share.**

<a href="https://bigo47025.github.io/cosmic-cowboy-flavor-quiz/"><img alt="Live demo" src="https://img.shields.io/badge/Live_demo-open-f5b942?style=for-the-badge&logo=githubpages&logoColor=white"></a>
<img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
<img alt="Canvas" src="https://img.shields.io/badge/Canvas-E34F26?style=for-the-badge&logo=html5&logoColor=white">
<a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-3fb950?style=for-the-badge"></a>

### [Open the live app →](https://bigo47025.github.io/cosmic-cowboy-flavor-quiz/)

</div>

**Six quick questions to find the Cosmic Cowboy dry-mix jar that's your match.**

[**Take the quiz**](https://bigo47025.github.io/cosmic-cowboy-flavor-quiz/)

## Features

- **Six fun questions** about your morning plate, campfire flavor, time, table, sky and comfort-food mood.
- **Matches you to one of 11 jars** and gives you a persona (like "The Casserole Captain"), a short blurb, what the jar is best for, a tip and a jar that pairs well with it.
- **Shows its work:** a bar chart of how your answers added up, plus the label facts for the jar.
- **Shareable result card:** share or download a 1080 x 1350 PNG, or copy the result as text.
- **Back button**, keyboard and screen-reader friendly buttons, and a layout built for phones first.
- **Nothing leaves your device.** No accounts, no tracking, no server.

## How it works

### How scoring works

Every answer gives points to the jars it fits (see `data/quiz.json`). The jar with the most points wins, and ties go to the first jar in the list. The tests check that every jar can win and that scoring is deterministic by trying all 4,320 answer combinations.

### The product data

`data/products.json` holds the dry-mix jars with names, label ingredients, allergens, sizes and label directions copied from the jar labels. The label on the jar is always the final word, and allergens are worth asking about before you serve or gift anything. No prices are included.

## Tech

- JavaScript
- HTML5 Canvas
- JSON data
- No build step, no framework, no server: static files on GitHub Pages

## Run locally

```sh
git clone https://github.com/Bigo47025/cosmic-cowboy-flavor-quiz.git
cd cosmic-cowboy-flavor-quiz
python3 -m http.server 8000   # then open http://localhost:8000
```

```bash
npm run serve          # then open http://localhost:8080
npm test               # unit tests (Node 18+)
npm run test:browser   # headless Chromium checks (needs puppeteer-core and Chrome)
```

Cosmic Cowboy is a small homestead-goods brand from Greater Cincinnati. Pickup is in Greendale, Indiana. See the [Cosmic Cowboy page](https://bigo47025.github.io/cosmic-cowboy/).

## Project structure

```text
cosmic-cowboy-flavor-quiz/
├── assets/
│   ├── css/  # styles
│   │   └── style.css
│   ├── img/  # icons and images
│   │   └── logo.png
│   └── js/  # app code
│       ├── app.js
│       ├── common.js
│       └── quiz-core.js
├── data/  # data files the app reads
│   ├── products.json
│   └── quiz.json
├── docs/
│   ├── screenshots/  # screenshots used in this README
│   │   ├── desktop-question.png
│   │   ├── desktop-result.png
│   │   ├── phone-question.png
│   │   ├── phone-result.png
│   │   └── result-card.png
│   ├── hero.png  # README hero image
│   └── social-preview.png  # 1280×640 link preview image
├── tests/  # automated tests
│   ├── browser.test.js
│   └── quiz.test.js
├── index.html  # the page (GitHub Pages serves it from the repo root)
├── LICENSE  # MIT
├── package.json
└── README.md
```

## License

Released under the [MIT License](LICENSE).

Brand marks belong to Cosmic Cowboy.
