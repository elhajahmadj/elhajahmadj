<div align="center">

<a href="https://ahmadelhaj.dev">
  <img src="./assets/header.svg" width="100%" alt="Ahmad Elhaj — Software Development Engineer in Test" />
</a>

<a href="https://ahmadelhaj.dev">
  <img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&weight=500&size=20&duration=2600&pause=900&color=2D8CEE&center=true&vCenter=true&width=720&lines=await+expect(ahmad).toBeHired()%3B;Playwright+%2B+C%23+%2B+.NET+test+architectures;Coding+agents+for+test+design+%26+self-healing;CI%2FCD+quality+gates+that+stakeholders+trust;Building+in+public+%E2%86%92+ahmadelhaj.dev" alt="typing" />
</a>

<br/><br/>

<a href="https://ahmadelhaj.dev"><img src="https://img.shields.io/badge/ahmadelhaj.dev-Visit_my_site-2D8CEE?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=0b0f14" alt="Website" /></a>
<a href="mailto:ElhajAhmadJ@gmail.com"><img src="https://img.shields.io/badge/Email-ElhajAhmadJ@gmail.com-2D8CEE?style=for-the-badge&logo=gmail&logoColor=white&labelColor=0b0f14" alt="Email" /></a>
<a href="https://github.com/elhajahmadj?tab=followers"><img src="https://img.shields.io/github/followers/elhajahmadj?label=Followers&style=for-the-badge&logo=github&logoColor=white&labelColor=0b0f14&color=2D8CEE" alt="Followers" /></a>
<img src="https://komarev.com/ghpvc/?username=elhajahmadj&label=Profile%20views&style=for-the-badge&color=2D8CEE&labelColor=0b0f14" alt="Profile views" />

</div>

<img src="./assets/divider.svg" width="100%" />

## `$ npx playwright test profile.spec.ts`

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/terminal-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/terminal-light.svg" />
  <img src="./assets/terminal-dark.svg" width="100%" alt="Animated Playwright test run — all profile tests pass" />
</picture>

<details>
<summary><b>📄 Open <code>profile.spec.ts</code></b></summary>

```ts
import { test, expect } from '@playwright/test';
import profile from './profile.json';

test('Engineer profile', async ({ page }) => {
  expect(profile.name).toBe('Ahmad Elhaj');
  expect(profile.role).toBe('SDET');
  expect(profile.stack).toEqual(expect.arrayContaining(['Playwright', 'C#', '.NET']));
  expect(profile.focus).toBe('AI-first automation');

  await page.goto('https://ahmadelhaj.dev');
  await expect(page.getByTestId('text-name')).toHaveText('Ahmad Elhaj.');
});
```

</details>

<details>
<summary><b>🧾 Open <code>profile.json</code></b></summary>

```json
{
  "name": "Ahmad Elhaj",
  "role": "Software Development Engineer in Test",
  "location": "Corona, California",
  "website": "https://ahmadelhaj.dev",
  "stack": ["Playwright", "C#", ".NET", "TypeScript"],
  "focus": "AI-first automation",
  "ai_tools": ["GitHub Copilot", "Codex", "Claude Code", "ChatGPT", "Pi"],
  "currently": "Teaching coding agents to write, triage and repair tests"
}
```

</details>

<img src="./assets/divider.svg" width="100%" />

## 🧪 Test suites &nbsp;<sub><sup>— click a suite to run it</sup></sub>

<details>
<summary><b>▶ architecture.spec.ts</b> &nbsp;<code>8 passed</code></summary>
<br/>

| | Check | What it covers |
|:-:|---|---|
| ✅ | **UI & end-to-end** | Large-scale Playwright suites in C# / .NET. Shared browser interactions keep a screen change local to one component. |
| ✅ | **API & data** | REST endpoints with Postman and Swagger/OpenAPI, GraphQL with Banana Cake Pop — contract failures isolated from browser behavior. |
| ✅ | **Shared libraries** | Reusable C# / .NET components as a common foundation, with xUnit, NUnit and MSTest for unit & integration coverage. |
| ✅ | **Test infrastructure** | Microservices and REST endpoints built *specifically for testing*, so suites plug into any environment and scale independently. |
| ✅ | **Performance** | JMeter load & stress suites against REST APIs to isolate bottlenecks and retest under comparable traffic. |
| ✅ | **Build & delivery** | CI/CD with Azure DevOps, Azure Pipelines, Jenkins, Docker, MSBuild and Git — reports that turn failures into release risk. |
| ✅ | **Release leadership** | Application-wide regression and release smoke tests, bug triage & fixes, user stories and feature work. |
| ✅ | **Team practice** | Training QA engineers in Playwright through hands-on examples, 1:1 code reviews and mob reviews. |

<sub>→ Full write-up: <a href="https://ahmadelhaj.dev/architecture">ahmadelhaj.dev/architecture</a></sub>
</details>

<details>
<summary><b>▶ ai-automation.spec.ts</b> &nbsp;<code>4 passed</code></summary>
<br/>

```text
  ✓ test design         acceptance criteria → scenario matrix → agent-proposed boundary cases,
                        verified against the story before any Playwright steps are generated
  ✓ framework gen       agent gets a working C# example + module conventions; generated fixtures
                        and helpers are reviewed for duplication before new abstractions land
  ✓ self-healing        compare a failed locator to the live page and propose a replacement —
                        a green rerun isn't enough, it must still be the same user action
  ✓ review loop         AI summarizes failure evidence & suggests smaller repros; fixes are
                        validated with targeted checks before broad regression runs
```

<sub>→ Full write-up: <a href="https://ahmadelhaj.dev/ai-automation">ahmadelhaj.dev/ai-automation</a></sub>
</details>

<details>
<summary><b>▶ certifications.spec.ts</b> &nbsp;<code>4 passed</code></summary>
<br/>
<div align="center">

**EdChart Certified Subject Matter Expert**

<a href="https://ahmadelhaj.dev/certifications"><img src="./assets/badges/playwright-sme.png" height="120" alt="Playwright SME" /></a>
<a href="https://ahmadelhaj.dev/certifications"><img src="./assets/badges/nunit-sme.png" height="120" alt="NUnit SME" /></a>
<a href="https://ahmadelhaj.dev/certifications"><img src="./assets/badges/postman-sme.png" height="120" alt="Postman SME" /></a>
<a href="https://ahmadelhaj.dev/certifications"><img src="./assets/badges/sqa-sme.png" height="120" alt="Software Quality Assurance SME" /></a>

</div>
</details>

<details>
<summary><b>▶ stack.spec.ts</b> &nbsp;<code>passed</code></summary>
<br/>
<div align="center">

**Testing & languages**<br/>
<img src="https://skillicons.dev/icons?i=cs,dotnet,ts,js,py,java&theme=dark" />
<br/>
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![xUnit](https://img.shields.io/badge/xUnit-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![NUnit](https://img.shields.io/badge/NUnit-22A33F?style=for-the-badge&logo=dotnet&logoColor=white)
![MSTest](https://img.shields.io/badge/MSTest-5C2D91?style=for-the-badge&logo=dotnet&logoColor=white)
![JMeter](https://img.shields.io/badge/JMeter-D22128?style=for-the-badge&logo=apachejmeter&logoColor=white)

**APIs & data**<br/>
![Postman](https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger%20%2F%20OpenAPI-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)
![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)
![Entity Framework](https://img.shields.io/badge/EF%20Core%20%2F%20LINQ-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)

**CI/CD & tooling**<br/>
<img src="https://skillicons.dev/icons?i=azure,docker,jenkins,git,github,githubactions,visualstudio,vscode,angular,react&theme=dark" />

**AI pair-programmers**<br/>
![Copilot](https://img.shields.io/badge/GitHub%20Copilot-000000?style=for-the-badge&logo=githubcopilot&logoColor=white)
![Claude Code](https://img.shields.io/badge/Claude%20Code-D97757?style=for-the-badge&logo=anthropic&logoColor=white)
![Codex](https://img.shields.io/badge/Codex-412991?style=for-the-badge&logo=openai&logoColor=white)
![ChatGPT](https://img.shields.io/badge/ChatGPT-10A37F?style=for-the-badge&logo=openai&logoColor=white)

</div>
</details>

<img src="./assets/divider.svg" width="100%" />

## 🚀 Deployed projects

| | Project | What it is | Links |
|:-:|---|---|---|
| 🆘 | **[Sine Nexu](https://sine-nexu.fly.dev)** <br/> <img src="https://img.shields.io/github/stars/elhajahmadj/offline-emergency-library?style=flat-square&logo=github&labelColor=0b0f14&color=2D8CEE" /> | A complete **offline, no-internet emergency library** — local AI (CPU/GPU), document Q&A, full Wikipedia, offline maps, survival / repair / medical archives. Built for no internet and no power grid. | [Live](https://sine-nexu.fly.dev) · [Repo](https://github.com/elhajahmadj/offline-emergency-library) |
| 🎬 | **[Memento](https://memento-playwright.fly.dev)** <br/> <img src="https://img.shields.io/github/stars/elhajahmadj/memento?style=flat-square&logo=github&labelColor=0b0f14&color=2D8CEE" /> | Open-source **Playwright recorder & test builder** — turns browser interactions into runnable page-object suites for C#, Python, Node.js and Java. | [Live](https://memento-playwright.fly.dev) · [Repo](https://github.com/elhajahmadj/memento) |
| 🧭 | **[SDLCskill](https://github.com/elhajahmadj/SDLCskill)** <br/> <img src="https://img.shields.io/github/stars/elhajahmadj/SDLCskill?style=flat-square&logo=github&labelColor=0b0f14&color=2D8CEE" /> | Portable **Claude Code skill bundle**: an SDLC conductor + full-stack scaffolder (.NET microservices, Angular, React Native/Expo) running plan → build → test → review → docs. | [Repo](https://github.com/elhajahmadj/SDLCskill) |
| 👁️ | **[NBEO Part I ABS Simulator](https://nbeo-abs-simulator.fly.dev)** | High-fidelity practice environment for the NBEO Part I Applied Basic Science exam, built on entirely original questions. | [Live](https://nbeo-abs-simulator.fly.dev) |
| 🔐 | **[Nexus — Identity Provider](https://nexus-identity-provider.fly.dev)** | Identity provider & auth service handling sign-in and account identity across the Nexus ecosystem. | [Live](https://nexus-identity-provider.fly.dev) |
| 🗳️ | **[Elige](https://elige.fly.dev)** | Client web app in the Nexus ecosystem, authenticating against a Nexus account or a local test account. | [Live](https://elige.fly.dev) |

<div align="center"><sub>Every card on <a href="https://ahmadelhaj.dev/links">ahmadelhaj.dev/links</a> links to a live app.</sub></div>

<img src="./assets/divider.svg" width="100%" />

## 🐛 Bug hunt &nbsp;<sub><sup>— can you spot the flaky test?</sup></sub>

```csharp
[Test]
public async Task Checkout_Shows_Confirmation()
{
    await Page.GotoAsync("/cart");
    await Page.ClickAsync("div.cart > div:nth-child(3) > button");   // #1
    await Page.WaitForTimeoutAsync(3000);                            // #2
    var text = await Page.InnerTextAsync(".toast");                  // #3
    Assert.That(text, Is.EqualTo("Order placed!"));                  // #4
}
```

<details>
<summary><b>💡 Hint</b></summary>

> More than one line is guilty. Think: *"what happens on a slow CI agent?"* and *"what happens when a designer moves a div?"*

</details>

<details>
<summary><b>✅ Reveal the answer</b></summary>

| Line | Smell | Fix |
|:-:|---|---|
| `#1` | Brittle structural CSS locator — breaks on any layout change | `Page.GetByRole(AriaRole.Button, new() { Name = "Checkout" })` |
| `#2` | Hard sleep — too slow locally, too short on a busy CI agent | Delete it. Playwright auto-waits. |
| `#3`/`#4` | Reads the text once, no retry — races the toast animation | `await Expect(Page.GetByRole(AriaRole.Status)).ToHaveTextAsync("Order placed!")` |

```csharp
[Test]
public async Task Checkout_Shows_Confirmation()
{
    await Page.GotoAsync("/cart");
    await Page.GetByRole(AriaRole.Button, new() { Name = "Checkout" }).ClickAsync();
    await Expect(Page.GetByRole(AriaRole.Status)).ToHaveTextAsync("Order placed!");
}
```

**3 / 3 found?** You'd fit right in — [say hi](mailto:ElhajAhmadJ@gmail.com?subject=I%20found%20the%20flaky%20test%20%F0%9F%90%9B). 🎉

</details>

<img src="./assets/divider.svg" width="100%" />

## 📈 Telemetry

<div align="center">

<img width="49%" src="https://github-readme-streak-stats.herokuapp.com/?user=elhajahmadj&theme=tokyonight&hide_border=true&background=0D1117&stroke=2D8CEE&ring=2D8CEE&fire=6eb4ff&currStreakLabel=2D8CEE&sideLabels=c9d1d9&dates=7d8b99" />
<img width="49%" src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=elhajahmadj&theme=tokyonight" />

</div>

<details>
<summary><b>📊 More stats</b></summary>
<div align="center">

<img width="100%" src="https://github-readme-activity-graph.vercel.app/graph?username=elhajahmadj&bg_color=0d1117&color=6eb4ff&line=2D8CEE&point=f2f6fa&area=true&area_color=2D8CEE&hide_border=true" />

<img src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=elhajahmadj&theme=github_dark" />
<img src="https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=elhajahmadj&theme=github_dark" />
<img src="https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=elhajahmadj&theme=github_dark&utcOffset=-8" />

</div>
</details>

<div align="center">

### 🐍 Regression snake — eating my contribution graph

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/elhajahmadj/elhajahmadj/output/snake-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/elhajahmadj/elhajahmadj/output/snake.svg" />
  <img alt="contribution snake" src="https://raw.githubusercontent.com/elhajahmadj/elhajahmadj/output/snake-dark.svg" />
</picture>

</div>

<img src="./assets/divider.svg" width="100%" />

<div align="center">

**Building a test framework or exploring AI-assisted automation?**<br/>
Email me about the engineering problem you're working on.

<a href="https://ahmadelhaj.dev/contact"><img src="https://img.shields.io/badge/Get_in_touch-→-2D8CEE?style=for-the-badge&labelColor=0b0f14" alt="Get in touch" /></a>

<sub>📍 Corona, California · <a href="https://ahmadelhaj.dev">ahmadelhaj.dev</a></sub>

</div>
