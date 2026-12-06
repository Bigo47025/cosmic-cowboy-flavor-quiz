<div align="center">

<img src="assets/logo.png" alt="Cosmic Cowboy logo: a cowboy on a cow under a UFO" width="120">

# Cosmic Cowboy Flavor Quiz

**Six quick questions to find the Cosmic Cowboy dry-mix jar that's your match.**

[**Take the quiz**](https://bigo47025.github.io/cosmic-cowboy-flavor-quiz/)

<img src="screenshots/phone-question.png" alt="Phone screenshot of a quiz question" width="240"> &nbsp; <img src="screenshots/phone-result.png" alt="Phone screenshot of a quiz result" width="240"> &nbsp; <img src="screenshots/result-card.png" alt="Shareable result card" width="240">

</div>

## What it does

- **Six fun questions** about your morning plate, campfire flavor, time, table, sky and comfort-food mood.
- **Matches you to one of 11 jars** and gives you a persona (like "The Casserole Captain"), a short blurb, what the jar is best for, a tip and a jar that pairs well with it.
- **Shows its work:** a bar chart of how your answers added up, plus the label facts for the jar.
- **Shareable result card:** share or download a 1080 x 1350 PNG, or copy the result as text.
- **Back button**, keyboard and screen-reader friendly buttons, and a layout built for phones first.
- **Nothing leaves your device.** No accounts, no tracking, no server.

## How scoring works

Every answer gives points to the jars it fits (see `data/quiz.json`). The jar with the most points wins, and ties go to the first jar in the list. The tests check that every jar can win and that scoring is deterministic by trying all 4,320 answer combinations.

## The product data

`data/products.json` holds the dry-mix jars with names, label ingredients, allergens, sizes and label directions copied from the jar labels. The label on the jar is always the final word, and allergens are worth asking about before you serve or gift anything. No prices are included.

## Run it locally

```bash
npm run serve          # then open http://localhost:8080
npm test               # unit tests (Node 18+)
npm run test:browser   # headless Chromium checks (needs puppeteer-core and Chrome)
```

Cosmic Cowboy is a small homestead-goods brand from Greater Cincinnati. Pickup is in Greendale, Indiana. See the [Cosmic Cowboy page](https://bigo47025.github.io/cosmic-cowboy/).

## License

MIT. Brand marks belong to Cosmic Cowboy.
