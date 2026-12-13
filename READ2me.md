# KrishiCycle — AI Agricultural Residue Marketplace

**Turning Post-Harvest Crop Waste Into Clean Industrial Fuel Across Nepal**

KrishiCycle is a full-stack circular biomass marketplace built for the Climate Change Hackathon. It bridges the supply-chain gap between smallholder farmers who have leftover crop residues and industrial energy consumers—such as brick kilns, pellet manufacturers, and biofuel plants—that currently rely on expensive imported coal and fossil fuels.

---

## Table of Contents

* [Why KrishiCycle?](#why-krishicycle)
  * [Why This Matters: The Punjab Example](#why-this-matters-the-punjab-example)
  * [The Climate Pathway](#the-climate-pathway)
* [Core Features & Visual Tour](#core-features--visual-tour)
  * [1. Role-Based Login & Workspace Separation](#1-role-based-login--workspace-separation)
  * [2. Home Dashboard & Live Supply Board](#2-home-dashboard--live-supply-board)
  * [3. Farmer Portal — Sell Waste & AI Listing Tools](#3-farmer-portal--sell-waste--ai-listing-tools)
  * [4. Buyer Marketplace — Source Biomass & Farmer Verification](#4-buyer-marketplace--source-biomass--farmer-verification)
  * [5. Climate Impact Dashboard](#5-climate-impact-dashboard)
  * [6. AI Carbon Offset Certificate](#6-ai-carbon-offset-certificate)
  * [7. About Us & Platform Mission](#7-about-us--platform-mission)
* [AI Implementation & New Features](#ai-implementation--new-features)
  * [1. AI Buyer Matching Assistant](#1-ai-buyer-matching-assistant)
  * [2. Bilingual English / Nepali (नेपाली) Localization](#2-bilingual-english--nepali-नेपाली-localization)
  * [3. Live Map of Regional Supply](#3-live-map-of-regional-supply)
  * [4. Two-Way Market (Buyer Demand Posting & Farmer Response)](#4-two-way-market-buyer-demand-posting--farmer-response)
  * [5. Farmer AI Tools (Snap-to-List, Quick Chat, Price Tip & Smart Batch Bundler)](#5-farmer-ai-tools-snap-to-list-quick-chat-price-tip--smart-batch-bundler)
* [How It Works: AI & System Architecture](#how-it-works-ai--system-architecture)
  * [Technology Stack](#technology-stack)
  * [Full-Stack Request Flow](#full-stack-request-flow)
* [Quick Start & Demo Workflow](#quick-start--demo-workflow)
  * [Run Locally](#run-locally)
  * [End-to-End Hackathon Demo Workflow](#end-to-end-hackathon-demo-workflow)
* [Climate Impact Methodology & Limitations](#climate-impact-methodology--limitations)
* [Contributing & Project Status](#contributing--project-status)

---

## Why KrishiCycle?

After harvest, crop residue such as **rice straw, wheat straw, maize stalks, and sugarcane waste** is often left with little immediate value to farmers. When the next planting season is approaching and collection is difficult or costly, open-field burning becomes the fastest way to clear land—turning a useful resource into smoke, harmful air pollution, and avoidable greenhouse-gas emissions.

**KrishiCycle** makes agricultural residue valuable enough to collect, trade, and use:

* **Farmers** list surplus residue on a shared marketplace using local land units (*ropani*, *bigha*, *kattha*), Nepali/English text, or photo estimation.
* **Industries**—such as brick kilns, pellet manufacturers, and biofuel plants—discover nearby supply, compare prices (`Rs./kg`) and energy value (`Rs./GJ`), and arrange pickups.
* **Both sides win:** Residue that would otherwise be burned enters a productive supply chain, farmers earn extra income in Nepalese rupees (NPR), and industries access affordable local biomass.

### Why This Matters: The Punjab Example

The scale of agricultural stubble burning across South Asia is starkly visible in Punjab, India:

* A **2025 Parliamentary Standing Committee report** records that the Government of Punjab reported **18.63 million tonnes** of paddy straw generated in 2024.
* Short turnaround windows between paddy harvest and wheat sowing, combined with high collection costs, push farmers toward open burning—causing severe seasonal air pollution.
* Yet collected paddy straw can power **biomass plants, industrial boilers, pelletisation units, and compressed biogas (CBG)** facilities.

> **Scope Note:** Punjab serves as the motivating regional example, not a claim that KrishiCycle operates there. KrishiCycle is a **Nepal-focused platform** applying this farmer-to-industry marketplace model to Nepal's districts, crop yields, and local supply chains.
>
> **Further Reading:**
> * *Rajya Sabha Parliamentary Standing Committee, Report No. 401 (December 2025), Chapter 6*
> * *Ministry of Environment, Forest and Climate Change, Annual Report 2024–25*
> * *Press Information Bureau — Air Pollution caused by Stubble Burning (22 July 2024)*

### The Climate Pathway

KrishiCycle connects four steps that are normally disconnected: **surplus residue**, **farmer income**, **industrial demand**, and **potential climate benefit**.

```mermaid
flowchart TD
    A[Crop harvest] --> B[Surplus agricultural residue]
    B --> C[Farmer lists residue on KrishiCycle]
    C --> D[Buyer discovers nearby biomass supply]
    D --> E[Buyer requests or books a pickup]
    E --> F[Residue is collected and supplied]
    F --> G[Industry uses biomass as fuel or feedstock]
    G --> H[Potential open-field burning avoided]
    G --> I[Potential fossil-fuel displacement]
    C --> J[Additional income for farmers]
```

1. **Make a non-burning option practical:** A visible market, transparent NPR pricing, and buyer-arranged pickup reduce the economic pressure to burn fields.
2. **Create a biomass supply channel for industry:** Supplies pellet mills, boilers, brick kilns, and biofuel plants with local feedstock that can displace coal or diesel.
3. **Align farmer income with climate action:** Farmers convert disposal costs into direct post-harvest cash earnings.
4. **Make potential impact visible:** Quantifies residue diverted, farmer earnings, and modeled $\text{CO}_2\text{e}$ savings—complete with a coal-displacement toggle to compare scenarios transparently.

---

## Core Features & Visual Tour

### 1. Role-Based Login & Workspace Separation

> **[ADD IMAGE HERE: Paste `Screenshot 2026-12-13 150930.png` — The "Welcome to KrishiCycle" Login / Sign Up screen]**

* **Dedicated Onboarding:** Users register or log in by entering their Name/Cooperative/Company, Phone/Email, and District across Nepal, and selecting either **Farmer — Sell Crop Residue** or **Buyer — Industrial Biomass Buyer**.
* **One-Click Hackathon Demo Shortcuts:** Includes instant **Quick Demo: Enter as Farmer** and **Quick Demo: Enter as Buyer** buttons for smooth live testing.
* **Strict Role Separation:** Farmers see only selling tools (`Home`, `Farmer Portal`, `Climate Impact`, `About Us`), while Buyers see only sourcing tools (`Home`, `Buyer Marketplace`, `Climate Impact`, `About Us`), locked behind a read-only top-right account badge (`Account: Farmer` or `Account: Buyer`).

---

### 2. Home Dashboard & Live Supply Board

> **[ADD IMAGE HERE: Paste `Screenshot 2026-12-13 151511.png` — The Home Dashboard showing the green/amber hero banner, 4 impact cards, and "Available now by crop" table]**

* **Mission Hero & Quick Actions:** Introduces the crop-waste-to-clean-fuel workflow with direct entry buttons for farmers and industrial buyers.
* **Live Impact Counters:** Real-time cards displaying **Crop Waste Diverted (46.1 t)**, **$\text{CO}_2\text{e}$ & Black Carbon Smoke Prevented (58 t)**, **Coal / Fossil Fuel Replaced (28 t)**, and **Direct Extra Income for Farmers (Rs. 3,09,220)**.
* **Available Supply Board:** Live market summary table listing total available tonnage and lowest asking price (`Rs./kg`) across paddy straw, maize stalks, wheat husk, and sugarcane bagasse.

---

### 3. Farmer Portal — Sell Waste & AI Listing Tools

> **[ADD IMAGE HERE: Paste `Screenshot 2026-12-13 151306.png` — The Farmer Portal showing the "Estimate from land area" calculator, listing form, and Rs. 8,120 payout preview]**

* **AI "Snap-to-List" & Multilingual "Quick Chat":** Farmers can upload a photo of crop waste or type naturally in English, Devanagari Nepali (`०–९`), or Romanized Nepali (e.g., *"5 ropani dhan ko paral xa Chitwan ma"*) to auto-fill listing details in 30 seconds.
* **Nepal Land-Area Yield Estimator:** Converts **Ropani**, **Bigha**, **Kattha**, and **Hectare** measurements across **Terai (lowland)** and **Hills** regions into estimated collectible residue weight (e.g., `10 kattha` in Terai $\rightarrow$ `~1,421 kg` of paddy straw).
* **Condition, Dryness & Payout Preview:** Supports `Loose`, `Baled`, and `Bagged` packaging, `Grade A · dry` / `Grade B · semi-dry` quality ratings, live NPR payout previews, active listing management, and incoming buyer request approvals (`Accept`, `Decline`, `Mark Collected`).

---

### 4. Buyer Marketplace — Source Biomass & Farmer Verification

> **[ADD IMAGE HERE: Paste `Screenshot 2026-12-13 150823.png` — The Buyer Marketplace grid showing verified farmer cards, phone numbers, Rs./GJ heat costs, and "Book Pickup" buttons]**

* **Energy-Cost & Proximity Discovery:** Displays each listing's asking price (`Rs./kg`), true heat cost (`Rs./GJ`), distance from the buyer's facility (`km`), and $\text{CO}_2\text{e}$ offset potential.
* **Verified Farmer Profiles & Direct Contact:** Every card displays the farmer's direct Nepali contact number (`+977-98XXXXXXXX`), `✓ Verified farm` status, and a **View Farmer Profile** button.
* **AI Smart Batch Bundler & Shortest-Path Route Map:** Groups 3 to 5 nearby small-farm listings into a single 5-ton truckload cluster, plots the shortest route between farm and facility, calculates delivery cost vs. crop cost for the buyer and net profit for the farmer, and confirms pickups in one click.

---

### 5. Climate Impact Dashboard

> **[ADD IMAGE HERE: Paste `Screenshot 2026-12-13 151433.png` — The full Climate Impact page showing the red vs. green comparison bar chart, booked batches list, and custom volume simulator]**

* **Open-Field Burning vs. KrishiCycle Conversion Chart:** Compares high emissions from open burning (red bars) against low conversion emissions (green bars) across recent transactions.
* **Booked Batches & Sustainability Reports:** Lists every confirmed batch (`KC-2026-E04B6D`, etc.) with district details, tonnage diverted, $\text{CO}_2\text{e}$ avoided, and a **View Sustainability Report** button.
* **Custom Volume Simulator & Transparent Methodology:** Interactive calculator (`Try your own volume`) for testing any crop tonnage alongside documented calorific values and IPCC 2006 / Nepal field-study emission formulas.

---

### 6. AI Carbon Offset Certificate

> **[ADD IMAGE HERE: Paste `Screenshot 2026-12-13 151338.jpg` — The "AI Carbon Offset Certificate" modal showing 10.35 t CO₂e avoided, Batch ID KC-2026-E04B6D, and the ESG summary]**

* **Instant ESG & Sustainability Documentation:** Generated automatically when a buyer confirms a pickup, displaying the unique **Batch ID (`KC-YYYY-XXXXXX`)**, issuing company, participating farms and districts, estimated coal replaced (`t`), direct farmer payout (`Rs.`), and an AI-generated ESG impact summary aligned with **SDG 1, SDG 3, SDG 8, and SDG 13**.
* **Export Ready:** Includes one-click **Print / Save as PDF** and **Download** actions for buyer sustainability records.

---

### 7. About Us & Platform Mission

* **Our Aim & Vision:** Eliminating seasonal open-field crop burning across Nepal while building a reliable domestic biomass supply chain that reduces industrial reliance on imported coal.
* **How We Help Both Parties:** Clearly outlines value for **Farmers** (zero-fee listing, AI yield estimation, immediate NPR payouts, farm-gate collection) and **Industrial Buyers** (radius-filtered supply, `Rs./GJ` heat comparison, AI truckload bundling, ESG certificates).

---

## AI Implementation & New Features

To make KrishiCycle accessible to rural Nepali farmers and efficient for industrial buyers, we implemented a comprehensive suite of AI-driven tools and localized workflows across the platform:

### 1. AI Buyer Matching Assistant

> **[ADD NEW IMAGE HERE: Paste `Screenshot 2026-12-13 165522.jpg` — The Buyer Marketplace showing the "AI Buyer Matching Assistant" card and "Live Map of Regional Supply"]**

* **Natural-Language Sourcing (EN & नेपाली):** Buyers type what their kiln or plant needs in plain English or Nepali (e.g., *"I need 6 tons of straw under Rs 6/kg near Parsa"* or *"पर्सा नजिकै रु ६ भित्र ५ टन पराल चाहियो"*).
* **Intelligent Multi-Constraint Ranking:** Parses crop type, target weight (`kg`/`tons`/`quintals`), maximum price cap (`Rs./kg`), and facility district, scoring open listings by proximity and price efficiency.
* **Explainable AI Recommendation & One-Click Booking:** Displays a transparent rationale explaining why the selected farms or district cluster were chosen, complete with weighted average pricing and a **Book Recommended Batch** button.

---

### 2. Bilingual English / Nepali (नेपाली) Localization

> **[ADD NEW IMAGE HERE: Paste `Screenshot 2026-12-13 165543.png` — The Home Dashboard switched to Nepali (`नेपाली`) showing translated navigation, hero banner, stats, and crop board]**

* **Instant Header Language Switcher (`EN` / `नेपाली`):** Translates the entire interface—navigation bars, hero banners, impact counters, crop tables, Farmer Portal forms, Buyer Marketplace filters, and AI explanations—in real time with persistent browser storage.
* **Devanagari & Romanized Nepali NLP Support:** Understands Nepali numerals (`०–९`), Devanagari crop/district names (e.g., `धानको पराल`, `उखुको बगास`, `चितवन`, `मोरङ`), and Romanized Nepali (`"5 ropani dhan ko paral xa Chitwan ma"`).

---

### 3. Live Map of Regional Supply

* **Interactive District Clustering:** Plots all active biomass listings by district across Nepal using Leaflet maps (`Streets` and `Terrain` layers) with an automatic offline **Nepal Vector** schematic fallback.
* **Click-to-Filter District Pins:** Each cluster pin displays the district name, number of participating farms, and total available tonnage. Clicking any pin filters the marketplace directly to that district.

---

### 4. Two-Way Market (Buyer Demand Posting & Farmer Response)

* **Buyer Demand Broadcasting:** Industrial buyers can post active procurement demands specifying residue type, target tonnage, max price (`Rs./kg`), delivery district, and needed-by date.
* **Direct Farmer Fulfillment:** Active demands appear directly inside the **Farmer Portal** under *Buyer Demands Looking for Supply*, allowing farmers to click **Respond & Supply** and submit a matching offer in one step.

---

### 5. Farmer AI Tools (Snap-to-List, Quick Chat, Price Tip & Smart Batch Bundler)

* **Snap-to-List Computer Vision:** Analyzes uploaded crop residue photos to detect crop type, dryness grade (`Grade A` vs. `Grade B`), and estimated weight (`kg`), auto-filling the listing form.
* **AI Price Tip:** Evaluates live open market listings for the chosen crop and suggests a competitive asking price range (`Rs./kg`) with market context.
* **AI Smart Batch Bundler:** Automatically groups 3 to 5 smallholder listings within a single district into a 5-ton truckload cluster, calculating total route distance saved and truck $\text{CO}_2$ reductions.

---

## How It Works: AI & System Architecture

KrishiCycle was built for the **AI for Climate Change** hackathon to reduce friction at every step of rural biomass trading—combining image-assisted residue identification, multilingual Nepali/English parsing, local yield modeling, and spatial batch aggregation.

### Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript, Leaflet.js | Responsive bilingual (`EN`/`नेपाली`) marketplace, AI matching & listing tools, interactive maps, and climate charts |
| **Client Adapter** | `public/krishicycle-client.js` | Synchronizes listings, buyer offers, cluster bookings, and climate metrics with the backend API |
| **Backend** | Node.js (`server.js` & `/api/ai`) | Serves the web application, AI inference endpoints (`photo`, `parse`, `price`, `match`, `esg`), and business workflows |
| **Database** | SQLite (`node:sqlite`) | Persists users, listings, offers, bookings, and transaction history locally |
| **Testing** | Node.js Test Runner (`test.js`) | Automated end-to-end verification of API routes and marketplace workflows |

### Full-Stack Request Flow

> **[ADD IMAGE HERE: Paste the generated Architecture & Climate Pathway Flowchart image (`KRISHICYCLE: FULL-STACK REQUEST FLOW & CLIMATE PATHWAY`) here]**

```mermaid
flowchart TD
    A[Farmer or Industry Browser] --> B[KrishiCycle Frontend UI]
    B --> C[krishicycle-client.js]
    C --> D[Node.js API - server.js]
    D <--> E[(SQLite Database - node:sqlite)]
    D --> C
    C --> B
```

---

## Quick Start & Demo Workflow

### Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/krishicycle-backend.git
   cd krishicycle-backend
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run the automated backend test suite:**
   ```bash
   npm test
   ```
4. **Start the server:**
   ```bash
   node server.js
   ```
5. **Open in your browser:**
   Visit `http://localhost:3000`.

### End-to-End Hackathon Demo Workflow

1. **Onboarding:** Open the Login/Sign Up screen and click **Quick Demo: Enter as Farmer** (or create a custom profile). Toggle between **EN** and **नेपाली** in the top-right header.
2. **Home Overview:** Review live impact metrics, the climate mission, and the crop supply board.
3. **List Residue (Farmer):** Open **Farmer Portal (Sell Waste)** and test **Snap-to-List**, **Quick Chat** (e.g., *"5 ropani dhan ko paral xa Chitwan ma"*), **Ask AI for a price tip**, or respond to a **Buyer Demand**, then publish a listing.
4. **Switch Role:** Click **Log out** in the top-right corner and select **Quick Demo: Enter as Buyer**.
5. **Source, Map & AI Match (Buyer):** Open **Buyer Marketplace**, test the **AI Buyer Matching Assistant** (e.g., *"I need 6 tons of straw under Rs 6/kg near Parsa"*), click a district cluster on the **Live Map of Regional Supply**, or trigger **Auto-Bundle Nearby Farms** to form a 5-ton truckload cluster.
6. **Book & Verify Impact:** Book a pickup window, review the shortest-path transport route and delivery cost breakdown, and open **Climate Impact** to view the updated charts and printable **AI Carbon Offset Certificate**.

---

## Climate Impact Methodology & Limitations

The Climate Impact dashboard provides scenario estimates to illustrate potential environmental value. **It is not a full life-cycle assessment (LCA) and does not issue audited carbon credits.**

* **Heat Content:** $\text{Available Heat (GJ/t)} = \text{Dry Net Calorific Value} \times (1 - \text{Moisture Fraction})$.
* **Avoided Open-Field Burning:** Modeled using IPCC 2006 default emission factors and Nepal field-study parameters for methane ($\text{CH}_4$), nitrous oxide ($\text{N}_2\text{O}$), and black carbon smoke.
* **Coal Displacement (Optional Toggle):** When enabled, adds assumed $\text{CO}_2$ savings based on energy-equivalent replacement of bituminous coal ($24\text{ GJ/t}$).

**Key Real-World Conditions:**
1. The residue would otherwise have been openly burned rather than used for livestock fodder, mulching, or composting.
2. The listed biomass is physically collected, delivered, and combusted in equipment that genuinely displaces fossil fuel.
3. Sustainable soil-cover thresholds are respected so fields are not stripped of essential organic matter.

---

## Contributing & Project Status

### Project Status
KrishiCycle is a functional hackathon prototype built around **AI for Climate Change**, demonstrating how localized digital infrastructure, AI-assisted onboarding, and smallholder logistics bundling can turn agricultural waste into clean industrial energy across Nepal.

### Contributing
1. Open an issue describing the bug or proposed enhancement.
2. Keep changes focused and document any API or SQLite schema updates.
3. Run `npm test` before submitting a pull request.
4. Include screenshots or reproduction steps for UI changes.