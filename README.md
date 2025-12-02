# 📘 Funda.nl Playwright Automation Framework (TypeScript)

This repository contains a Playwright + TypeScript automation framework designed to test key user journeys on Funda.nl, the Dutch real-estate platform.

The framework follows Page Object Model (POM) + Component Object Model, includes reusable workflows, environment variables, cookies for cookie-banner bypassing, and multi-browser support.

## 🚀 Key Features
✔️ Playwright Test Runner with TypeScript

✔️ Page Objects + Component Objects

✔️ Stored cookies for avoiding cookie popup

✔️ Custom User-Agent from .env

✔️ Full Dutch localization (language, timezone, headers)

✔️ Multi-browser execution (Chromium, Firefox, WebKit)

✔️ HTML report generation

✔️ Debug mode (--debug) & code generator

✔️ Parallel execution

✔️ Prettier formatting

## Project Structure
```
funda-test-automation/
│
├── configs/
│   └── cookies.json                   # Cookie consent storage
│
├── pages/
│   ├── AgentSearchPage.ts             # Page: find real-estate agents
│   ├── ContactAgentPage.ts            # Page: contact an agent form
│   ├── HomePage.ts                    # Page: Funda landing page
│   ├── PropertyDetailsPage.ts         # Page: property details page
│   ├── SearchResultComponent.ts       # Component: property card structure
│   └── SearchResultsPage.ts           # Page: results list after search
│
├── tests/
│   ├── AgentContactTest.ts            # Test: Contacting an agent
│   ├── PropertyDetailTest.ts          # Test: Property details validation
│   ├── SearchAgentTest.ts             # Test: Search for agents
│   ├── SearchPropertyTest.ts          # Test: Searching for properties
│   └── SearchResultsTest.ts           # Test: Pagination & listing checks
│
├── .env                               # Stores USER_AGENT value
├── playwright.config.ts               # Playwright global configuration
├── package.json                       # NPM scripts + Dev dependencies
└── README.md
```

## How the Framework Works (Step-by-Step)
### 1️⃣ Playwright loads configuration
Loads cookies → storageState: configs/cookies.json

Loads USER_AGENT from env

**Sets**:

baseURL = https://www.funda.nl/en

locale = nl-NL

timezone = Europe/Amsterdam

device = Desktop Chrome

language headers

### 2️⃣ Browser launches with cookie consent already applied
This avoids the cookie popup on every run.

### 3️⃣ Tests begin — they use Page Objects
Dependency injection from fixtures makes pages available inside tests:

async ({ homePage, searchResultsPage })

Each test only interacts with page classes, never raw selectors.

### 4️⃣ Page Classes handle actions
| Page                      | Responsibility                                      |
| ------------------------- | --------------------------------------------------- |
| **HomePage**              | Searching locations, typing, auto-suggestion        |
| **SearchResultsPage**     | Results list, pagination, list count, first result  |
| **SearchResultComponent** | Reads card details (image, address, price…)         |
| **PropertyDetailsPage**   | Validates price, address, agent link on detail page |
| **AgentSearchPage**       | Searching and listing agents                        |
| **ContactAgentPage**      | Contact form interactions                           |

### 5️⃣ Component Objects represent reusable UI blocks

Example:
SearchResultComponent.ts wraps ONE property card.

So tests can do:
```typescript
const firstCard = await searchResultsPage.getFirstPropertyResult();
await expect(firstCard.address).toBeVisible();
```
### 6️⃣ Tests validate functionality end-to-end
✔ SearchPropertyTest.ts

Searches for properties, validates results.

✔ SearchResultsTest.ts

Validates pagination, multi-page results, listing card structure.

✔ PropertyDetailTest.ts

Opens property → validates images, price, broker, description.

✔ SearchAgentTest.ts

Searches for real-estate agents → validates list.

✔ AgentContactTest.ts

Navigates to contact form → fills fields and validates flow.

## 🛠️ Setup Instructions
1. Install dependencies
```bash
npm install
```
2. Install Playwright browsers 
```bash
npm run install:browsers
```
3. Add .env file
   Example:
```bash
USER_AGENT=Funda Interview/1.0.0 (UUID)
```
## 🧪 Running Tests
Run all tests
```bash
npm run test
```
Run on Chromium with debugger
```bash
npm run test:debug
```
Run on all browsers
```bash
npm run test:all
```
Open HTML report
```bash
npm run test:report
```
## 🧭 Typical Test Flow — Example
HomePage → Search → SearchResultsPage → PropertyDetailsPage

Or:

AgentSearchPage → Select Agent → ContactAgentPage

## 🔍 Reports and Debugging
### HTML Reports
**Generated at:**

--> playwright-report/

**Open with:**

npm run test:report

#### Debug Mode
Step-by-step execution

Inspector window

Tracing on

##### Run:
```bash
npm run test:debug
```

## 🎯 Why This Framework Is Good for Production

**Clean POM structure**

**Reusable components**

**Reliable cookie handling**

**Parallel execution**

**Proper localization**

**Easy scaling for more tests**

**Fully typed with TypeScript**

**Clear test readability**