# [TDD MOOC](https://tdd.mooc.fi/): Legacy code

This is an exercise to practice dealing with legacy code. There are three things you need to do:

1. **Write test for the code [src/gilded_rose.mjs](src/gilded_rose.mjs), until it has 100% mutation test coverage.**
2. **Refactor the code to make it understandable.**
3. **Add the "conjured items" feature described in [Gilded Rose requirements](GildedRoseRequirements.txt).**

When writing the tests, at first use just line coverage (`npm run coverage`) to find non-tested lines. After all lines
are tested, switch to using mutation coverage (`npm run mutation`) and improve your tests. Both commands write their
reports in html format under the `coverage` directory.

(In real projects, mutation coverage typically takes many minutes to run, so for faster feedback it can be practical to
first focus on just the line coverage.)

When refactoring, first try to see how far you can get without understanding the problem domain (i.e. use mechanical,
provably correct refactorings). Then read the [Gilded Rose requirements](GildedRoseRequirements.txt) document to
understand the problem domain and get a new perspective for improving the design.

---

_This exercise is part of the [TDD MOOC](https://tdd.mooc.fi) at the University of Helsinki, brought to you
by [Esko Luontola](https://twitter.com/EskoLuontola) and [Nitor](https://nitor.com/). This exercise is based on
the [Gilded Rose Refactoring Kata](https://github.com/emilybache/GildedRose-Refactoring-Kata)
by [Emily Bache](https://twitter.com/emilybache) and [Terry Hughes](https://twitter.com/TerryHughes)._

## Prerequisites

You'll need a recent [Node.js](https://nodejs.org/) version. Then download this project's dependencies with:

    npm install

## Developing

Run tests once

    npm run test

Run tests continuously

    npm run autotest

Calculate line coverage, writes results to `coverage/lcov-report/index.html`

    npm run coverage

Calculate mutation coverage, writes results to `coverage/mutation-report/index.html`

    npm run mutation

Generate an HTML report of test results, writes results to `coverage/test-report/index.html`

    npm run test:report

Preview the test report in a browser

    npx vite preview --outDir coverage/test-report

Code reformat

    npm run format

## Allure report

Run the tests with the Allure reporter and generate an HTML report:

    npm.cmd run test:allure
    npm.cmd run allure:generate

Open the report in your browser:

    npm.cmd run allure:open

Alternatively, generate and serve a temporary report directly from test results:

    npm.cmd run test:allure
    npm.cmd run allure:serve

Allure listens on all network interfaces and automatically chooses an available
port. On your computer, open `http://localhost:PORT` using the port printed in
the terminal. To share with someone on the same network, give them
`http://YOUR-LAN-IP:PORT`; find your IPv4 address with `ipconfig` on Windows.
`0.0.0.0` is a listening address, not the address to share.

Access from other devices depends on your firewall and network allowing inbound
connections. Keep the terminal running while others view the report. You do not
need to run `allure:generate` first.

For a link accessible over the internet, generate the report with
`npm.cmd run allure:generate` and publish the complete `allure-report/` directory
to static web hosting, or use an approved tunnel for temporary access.
`allure serve` alone does not publish a public internet link.

Stop the report server with Ctrl+C. In shells other than Windows PowerShell,
you can use `npm` instead of `npm.cmd`.

The integration lives in `vitest.allure.config.mjs`. Raw test results are saved
in `allure-results/`, and the generated report is saved in `allure-report/`.
Both directories are ignored by Git. The Allure CLI is installed locally, so
these commands do not require a global installation or Java.

Allure adds new results to existing ones, so repeated runs can appear as retries.
To start fresh, delete the generated `allure-results/` directory before running
`test:allure` again. Existing test and HTML report commands work as before.

Setup reference: [Allure Vitest documentation](https://allurereport.org/docs/vitest/).

## Share the report with GitHub Pages

The workflow in `.github/workflows/allure-pages.yml` runs the tests and publishes
the generated report on every push to `main`. You can also run it manually from
the repository's **Actions** tab. Test failures are included in the published
report, and the workflow is marked as failed after publishing them.

To enable hosting for this repository:

1. Open [Settings > Pages](https://github.com/Keti-R/part4/settings/pages).
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Commit and push the workflow, Allure config, `package.json`, and
   `package-lock.json` to `main`.
4. Open [Actions](https://github.com/Keti-R/part4/actions) and wait for
   **Publish Allure report** to finish. Its deployment step shows the live URL.

With GitHub's default Pages domain, the report URL will be
[https://keti-r.github.io/part4/](https://keti-r.github.io/part4/).
It becomes available after the first successful deployment. Your computer and
local Allure server can be turned off once the report is hosted.

GitHub Pages is public by default. GitHub Free supports Pages for public
repositories; private repository support depends on your GitHub plan. This
workflow publishes only `allure-report/`. Generated results and reports stay
out of Git, and the hosted report is replaced on each deployment.

Reference: [GitHub Pages workflow setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
