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

<img width="885" height="693" alt="Screenshot 2026-12-13 150930" src="https://github.com/user-attachments/assets/3f3cd2a3-8235-403a-a683-e345e53d3009" />


* **Dedicated Onboarding:** Users register or log in by entering their Name/Cooperative/Company, Phone/Email, and District across Nepal, and selecting either **Farmer — Sell Crop Residue** or **Buyer — Industrial Biomass Buyer**.
* **One-Click Hackathon Demo Shortcuts:** Includes instant **Quick Demo: Enter as Farmer** and **Quick Demo: Enter as Buyer** buttons for smooth live testing.
* **Strict Role Separation:** Farmers see only selling tools (`Home`, `Farmer Portal`, `Climate Impact`, `About Us`), while Buyers see only sourcing tools (`Home`, `Buyer Marketplace`, `Climate Impact`, `About Us`), locked behind a read-only top-right account badge (`Account: Farmer` or `Account: Buyer`).

---

### 2. Home Dashboard & Live Supply Board

<img width="628" height="711" alt="Screenshot 2026-12-13 151511" src="https://github.com/user-attachments/assets/15af97b5-6f6b-460e-9270-88c50c64a0f4" />


* **Mission Hero & Quick Actions:** Introduces the crop-waste-to-clean-fuel workflow with direct entry buttons for farmers and industrial buyers.
* **Live Impact Counters:** Real-time cards displaying **Crop Waste Diverted (46.1 t)**, **$\text{CO}_2\text{e}$ & Black Carbon Smoke Prevented (58 t)**, **Coal / Fossil Fuel Replaced (28 t)**, and **Direct Extra Income for Farmers (Rs. 3,09,220)**.
* **Available Supply Board:** Live market summary table listing total available tonnage and lowest asking price (`Rs./kg`) across paddy straw, maize stalks, wheat husk, and sugarcane bagasse.

---

### 3. Farmer Portal — Sell Waste & AI Listing Tools

<img width="860" height="713" alt="Screenshot 2026-12-13 151306" src="https://github.com/user-attachments/assets/2534ad7a-1adb-45f2-91f8-4edbb1ecf728" />


* **AI "Snap-to-List" & Multilingual "Quick Chat":** Farmers can upload a photo of crop waste or type naturally in English, Devanagari Nepali (`०–९`), or Romanized Nepali (e.g., *"5 ropani dhan ko paral xa Chitwan ma"*) to auto-fill listing details in 30 seconds.
* **Nepal Land-Area Yield Estimator:** Converts **Ropani**, **Bigha**, **Kattha**, and **Hectare** measurements across **Terai (lowland)** and **Hills** regions into estimated collectible residue weight (e.g., `10 kattha` in Terai $\rightarrow$ `~1,421 kg` of paddy straw).
* **Condition, Dryness & Payout Preview:** Supports `Loose`, `Baled`, and `Bagged` packaging, `Grade A · dry` / `Grade B · semi-dry` quality ratings, live NPR payout previews, active listing management, and incoming buyer request approvals (`Accept`, `Decline`, `Mark Collected`).

---

### 4. Buyer Marketplace — Source Biomass & Farmer Verification

<img width="878" height="712" alt="Screenshot 2026-12-13 150823" src="https://github.com/user-attachments/assets/8c186584-a9e4-4109-b672-b074503d1c3d" />


* **Energy-Cost & Proximity Discovery:** Displays each listing's asking price (`Rs./kg`), true heat cost (`Rs./GJ`), distance from the buyer's facility (`km`), and $\text{CO}_2\text{e}$ offset potential.
* **Verified Farmer Profiles & Direct Contact:** Every card displays the farmer's direct Nepali contact number (`+977-98XXXXXXXX`), `✓ Verified farm` status, and a **View Farmer Profile** button.
* **AI Smart Batch Bundler & Shortest-Path Route Map:** Groups 3 to 5 nearby small-farm listings into a single 5-ton truckload cluster, plots the shortest route between farm and facility, calculates delivery cost vs. crop cost for the buyer and net profit for the farmer, and confirms pickups in one click.

---

### 5. Climate Impact Dashboard

<img width="506" height="713" alt="Screenshot 2026-12-13 151433" src="https://github.com/user-attachments/assets/8011578c-9183-48fc-838f-6865d359ab97" />


* **Open-Field Burning vs. KrishiCycle Conversion Chart:** Compares high emissions from open burning (red bars) against low conversion emissions (green bars) across recent transactions.
* **Booked Batches & Sustainability Reports:** Lists every confirmed batch (`KC-2026-E04B6D`, etc.) with district details, tonnage diverted, $\text{CO}_2\text{e}$ avoided, and a **View Sustainability Report** button.
* **Custom Volume Simulator & Transparent Methodology:** Interactive calculator (`Try your own volume`) for testing any crop tonnage alongside documented calorific values and IPCC 2006 / Nepal field-study emission formulas.

---

### 6. AI Carbon Offset Certificate

<img width="884" height="713" alt="Screenshot 2026-12-13 151338" src="https://github.com/user-attachments/assets/9caf987e-1f67-4055-99d4-258c14adf31b" />

* **Instant ESG & Sustainability Documentation:** Generated automatically when a buyer confirms a pickup, displaying the unique **Batch ID (`KC-YYYY-XXXXXX`)**, issuing company, participating farms and districts, estimated coal replaced (`t`), direct farmer payout (`Rs.`), and an AI-generated ESG impact summary aligned with **SDG 1, SDG 3, SDG 8, and SDG 13**.
* **Export Ready:** Includes one-click **Print / Save as PDF** and **Download** actions for buyer sustainability records.

---

### 7. About Us & Platform Mission

* **Our Aim & Vision:** Eliminating seasonal open-field crop burning across Nepal while building a reliable domestic biomass supply chain that reduces industrial reliance on imported coal.
* **How We Help Both Parties:** Clearly outlines value for **Farmers** (zero-fee listing, AI yield estimation, immediate NPR payouts, farm-gate collection) and **Industrial Buyers** (radius-filtered supply, `Rs./GJ` heat comparison, AI truckload bundling, ESG certificates).

---

## How It Works: AI & System Architecture

KrishiCycle was built for the **AI for Climate Change** hackathon to reduce friction at every step of rural biomass trading—combining image-assisted residue identification, multilingual Nepali/English parsing, local yield modeling, and spatial batch aggregation.

### Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript | Responsive role-separated marketplace, AI listing tools, route visualization, and climate charts |
| **Client Adapter** | `public/krishicycle-client.js` | Synchronizes listings, buyer offers, cluster bookings, and climate metrics with the backend API |
| **Backend** | Node.js (`server.js`) | Serves the web application, REST API endpoints, and business workflows |
| **Database** | SQLite (`node:sqlite`) | Persists users, listings, offers, bookings, and transaction history locally |
| **Testing** | Node.js Test Runner (`test.js`) | Automated end-to-end verification of API routes and marketplace workflows |

### Full-Stack Request Flow

<img width="1344" height="756" alt="image" src="https://github.com/user-attachments/assets/f0c9d164-2d57-40ac-8df2-910986a2152d" />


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

1. **Onboarding:** Open the Login/Sign Up screen and click **Quick Demo: Enter as Farmer** (or create a custom profile).
2. **Home Overview:** Review live impact metrics, the climate mission, and the crop supply board.
3. **List Residue (Farmer):** Open **Farmer Portal (Sell Waste)** and test **Snap-to-List**, **Quick Chat** (e.g., *"5 ropani dhan ko paral xa Chitwan ma"*), or the **Land-Area Yield Estimator**, then publish a listing.
4. **Switch Role:** Click **Log out** in the top-right corner and select **Quick Demo: Enter as Buyer**.
5. **Source & Bundle (Buyer):** Open **Buyer Marketplace**, filter by crop and facility radius, inspect a farmer's verified profile and contact details, and trigger **Auto-Bundle Nearby Farms** to form a 5-ton truckload cluster.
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

AI Used in This Project

KrishiCycle integrates artificial intelligence in two ways: intelligent product features built directly into the marketplace to eliminate rural supply-chain friction, and AI-assisted rapid engineering used during the hackathon build.

1. AI Features Inside the Platform

AI Capability

Where It Lives

How It Solves a Climate & Logistics Bottleneck

AI "Snap-to-List" Computer Vision

Farmer Portal (Sell Waste)

Analyzes uploaded photos of post-harvest residue piles to classify crop residue type (e.g., rice straw, maize stalks, sugarcane bagasse), assess moisture/dryness grade (Grade A vs. Grade B), estimate collectible weight (kg), and suggest fair NPR pricing—with a built-in client-side color/pixel analysis fallback for offline demos.

Multilingual NLP "Quick Chat" Parser

Farmer Portal (Sell Waste)

Parses unstructured text in English, Devanagari Nepali (including Devanagari numerals ०–९), and Romanized Nepali (e.g., "5 ropani dhan ko paral xa Chitwan ma"), extracting crop type, Nepal district, dryness state, and local land units (ropani, bigha, kattha) into structured listing fields.

AI Smart Batch Bundler

Buyer Marketplace (Source Biomass)

Solves smallholder fragmentation by clustering 3 to 5 nearby small-farm listings ($\le 2,500\text{ kg}$ each) within the same district into an optimized 5-ton truckload pickup route, minimizing empty truck miles, transport fuel emissions, and per-ton logistics costs.

Shortest-Path Route & Cost Optimizer

Booking & Order Views

Computes road-adjusted shortest paths between farm districts and industrial facilities using Haversine geospatial coordinates, outputting distance (km), driving hours, delivery cost (Rs.), and farmer net profit.

AI ESG & Carbon Offset Summarizer

Climate Impact & Certificates

Synthesizes batch-level biomass tonnage, coal displacement equivalents, and IPCC emission factors into a human-readable ESG Impact Summary aligned with UN Sustainable Development Goals (SDG 1, SDG 3, SDG 8, SDG 13) on every generated certificate.

2. AI Development Stack

Claude & Gemini (Vibe-Coding & Architecture): Used to iteratively scaffold and refine the full-stack UI, Node.js REST API (server.js), SQLite persistence layer, geospatial route visualizations, and climate calculation models.

Human-in-the-Loop Verification: Every AI-generated residue estimate, natural-language parse, and bundled route is surfaced to farmers and buyers for review and manual adjustment before a listing or pickup is confirmed.
