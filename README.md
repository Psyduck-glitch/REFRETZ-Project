# REFRETZ-Project
Krishi Cycle
Harvest should not have to end in smoke.

After harvest, crop residue such as rice straw, wheat straw, maize stalks and sugarcane waste can be left with little immediate value to farmers. When the next planting season is approaching and collection is difficult or costly, open-field burning can become the fastest way to clear land. That turns a potentially useful resource into smoke, harmful air pollution and avoidable greenhouse-gas emissions.

KrishiCycle proposes a practical alternative: make suitable agricultural residue valuable enough to collect, trade and use. Farmers list surplus residue on a shared marketplace. Industries such as brick kilns, pellet manufacturers and biofuel plants can discover nearby supply, compare prices and energy value, and arrange purchases. Residue that might otherwise have been burned can enter a productive supply chain, while farmers earn additional income.

The project is designed for Nepal, with local crop types, districts, land units, language patterns and prices in Nepalese rupees. It addresses a challenge shared across South Asia.

Why this matters: the Punjab example
The scale of the problem is visible in Punjab, India. A 2025 Parliamentary Standing Committee report records that the Government of Punjab reported 18.63 million tonnes of paddy straw generated in 2024. The report discusses the short turnaround between paddy harvest and the next wheat sowing season, as well as the cost and logistical difficulty of removing stubble. Under these constraints, burning can become the quickest disposal option for farmers and contributes to severe seasonal air pollution.

Collected paddy straw can also be used in industrial applications, including biomass power, industrial boilers, pelletisation and compressed biogas. This demonstrates the opportunity behind KrishiCycle: crop residue does not have to be treated only as waste. With an accessible market, aggregation and dependable buyers, some of it can become an industrial input and potentially displace a portion of fossil-fuel demand.

Punjab is the motivating example, not a claim that KrishiCycle is operating there. KrishiCycle is a Nepal-focused platform applying the same farmer-to-industry marketplace approach to local supply chains.

Further reading:

Rajya Sabha Parliamentary Standing Committee, Report No. 401 (December 2025), Chapter 6
Ministry of Environment, Forest and Climate Change, Annual Report 2024–25
Press Information Bureau — Air Pollution caused by Stubble Burning (22 July 2024)
The climate pathway
KrishiCycle connects four steps that are often disconnected: surplus residue, farmer income, industrial demand and potential climate benefit.



1. Make a non-burning option practical
A farmer is more likely to collect and sell suitable surplus residue when there is a visible market, a clear price and a buyer who can arrange collection. KrishiCycle is designed to make that connection easier and reduce the economic pressure to burn residue in the field.

2. Create a biomass supply channel for industry
Industries can source residue for suitable biomass applications, including pellet production, biomass boilers, brick kilns and biofuel pathways. Where the biomass actually replaces coal or another fossil fuel, it can displace some fossil-fuel energy demand.

Biomass is not automatically carbon-neutral. Its climate benefit depends on the residue's previous fate, how it is processed and transported, the efficiency of the equipment, and which fuel is genuinely displaced.

3. Align farmer income with climate action
KrishiCycle gives farmers a way to offer suitable residue for sale rather than treating it as a disposal problem. Buyers can compare supply and request the amount they need. The intended incentive is straightforward: farmers gain a potential source of income, while industries gain access to local biomass.

4. Make potential impact visible
The Climate Impact dashboard estimates residue diverted, farmer income and potential CO₂-equivalent impact. Its coal-displacement switch lets users compare an avoided-field-burning estimate with a scenario that also assumes fossil-fuel displacement.

These are modelled estimates, not measured emissions reductions, verified carbon credits or proof that a particular field was not burned.

The AI for Climate Change connection
KrishiCycle was developed for a hackathon themed AI for Climate Change. AI-enabled and intelligent decision-support features are used to reduce friction in identifying, describing, estimating, matching and aggregating agricultural residue. The goal is to make a climate-positive supply chain easier for farmers and industrial buyers to use.

The product combines image-assisted listing, multilingual natural-language parsing, local agricultural yield estimation, supply discovery and smart pickup bundling. Suggestions are surfaced to users for review before a listing or booking is confirmed.

Features
Navigation and dual-role experience
Four-tab interface: Home, Farmer Portal (Sell Waste), Buyer Marketplace and Climate Impact.
Compact mobile navigation: Short labels keep the main sections accessible on smaller screens.
Instant role switcher: A Farmer / Industry toggle in the header takes users directly to the relevant workspace and remembers the selected role.
Home dashboard
Mission hero and quick actions: Explains the crop-waste-to-fuel workflow and directs farmers to List Crop Residue and industrial buyers to Source Biomass.
Live impact counters: Summarises tons diverted, estimated CO₂ prevented and farmer income generated (NPR) from agreed sales.
Available supply board: Shows total available metric tons and the lowest asking price (Rs./kg) for each residue type.
Farmer Portal — Sell Waste
AI Snap-to-List photo analyzer
Accepts drag-and-drop, camera and file uploads.
Includes three visual sample inputs: Rice Straw Pile, Dry Maize Stalks and Sugarcane Bagasse.
Prefills a suggested residue type, dryness grade (Grade A — dry or Grade B — semi-dry), estimated weight, suggested price, expected payout and estimated smoke prevented.
Farmers can review and edit suggested values before publishing.
Multilingual Quick Chat parser
Parses natural-language descriptions in English, Devanagari Nepali and Romanized Nepali.
Supports Devanagari numerals (०–९).
Provides one-click example prompts.
Extracts suggested crop type, district, dryness condition and quantity to prefill the listing form.
Nepal land-area yield estimator
Converts Ropani, Bigha, Kattha and Hectare measurements into estimated collectible residue weight.
Includes separate Terai (lowland) and Hills assumptions.
Uses crop-specific yield and residue-to-product ratios.
Listing form and earnings preview
Supports seven residue categories: rice straw, rice husk, wheat straw, maize stalks, maize cobs, sugarcane trash and mustard stalks.
Supports kg and metric-ton inputs.
Packaging options: Loose, Baled and Bagged.
District autocomplete across 23 Nepal districts.
Harvest-ready date and optional contact phone number.
Live earnings preview in Nepalese rupees.
Farmer listing and request management
My Active Listings view with unsold remaining weight.
Two-tap listing removal.
Incoming buyer requests with Accept, Decline and Mark Collected actions.
Buyer Marketplace — Source Biomass
Live supply and heat-cost metrics
Total matching supply in metric tons.
Quantity-weighted average asking price (Rs./kg).
Average energy cost (Rs./GJ).
Total available gigajoules of heat.
Climate impact cards that respond to booking activity.
Multi-criteria and proximity filters
Filter by crop type, listing district, maximum price and minimum quantity.
Set the buyer facility district across 24 Nepal districts.
Road-adjusted distance radius: Within 15 km, 30 km, 50 km or Any distance.
Smart sorting
Sort available biomass by:

Nearest first
Newest
Cheapest heat (Rs./GJ)
Lowest price
Largest quantity
AI Smart Batch Bundler
Groups three to five nearby small-farm listings (each at or below 2,500 kg) within the same district.
Builds a combined 5-ton truckload pickup cluster.
Calculates combined tonnage and total farmer payout.
Compares a single-route round trip with separate trips.
Estimates kilometres saved, truck CO₂ saved, truck-capacity utilisation and total potential CO₂e offset.
Pickup booking and Climate Impact Certificate
Book an individual listing or a full bundled cluster.
Choose a morning or afternoon pickup window.
Preview the step-by-step transport route and estimated driving hours.
Generate a unique Climate Impact Certificate using the format KC-YYYY-XXXXXX after booking confirmation.
Offers, tracking and export
Submit custom price and quantity offers with notes.
Track order statuses in My Supply Requests.
Export filtered supply listings as krishicycle-supply.csv.
Climate Impact dashboard
Coal-displacement toggle: Compare estimated avoided field-burning emissions alone with a scenario that also counts assumed coal replacement.
Tons Diverted by Residue: Horizontal bar chart.
Six-month CO₂e trend: Column chart showing estimated emissions prevented.
Monthly performance table: Six-month breakdown of tonnage, estimated emissions avoided and farmer income.
Custom volume simulator: Test a selected crop residue and any entered tonnage.
Methodology notes: Documents calorific values, moisture content and the IPCC 2006 / Nepal field-study emission factors used by the estimator.
Backend, testing and demo data
Node.js backend (server.js): Serves the web application and API.
Client synchronisation (public/krishicycle-client.js): Connects the frontend to the backend and keeps listings, buyer offers, cluster bookings and climate metrics in sync across sessions and browsers.
SQLite persistence: Stores application data locally in the database.
Automated test suite (test.js): Exercises backend endpoints and marketplace workflows.
Nepal demo dataset: Includes 15 sample farmer listings across Chitwan, Rupandehi, Kailali, Kavrepalanchok, Sarlahi, Bardiya, Jhapa and Nawalparasi, plus eight completed historical transactions.
Sample-data toggle: The footer's Show sample data toggle lets users view sample data alongside real entries or switch to real entries only.
Demo workflow
A useful end-to-end hackathon demonstration:

Open Home and show the climate mission, supply board and impact counters.
Switch to Farmer and use Snap-to-List, Quick Chat or the land-area estimator to prepare a listing.
Publish the listing and show the estimated payout.
Switch to Industry and filter supply by crop, district, price, quantity and distance.
Demonstrate the Smart Batch Bundler with nearby small listings.
Book a listing or cluster, choose a pickup window and show the route preview and generated certificate.
Open Climate Impact and compare the coal-displacement scenarios, residue chart, six-month trend and volume simulator.
Technology and architecture
Layer	Technology	Purpose
Frontend	HTML, CSS and JavaScript	Responsive four-tab marketplace, farmer tools, buyer workflows and climate dashboard
Client adapter	public/krishicycle-client.js	Connects frontend data operations to the backend API and syncs updates
Backend	Node.js	Serves the application and handles marketplace workflows
Database	SQLite via node:sqlite	Persists users, listings, offers, bookings and related application data
Testing	Node.js built-in test runner	Automated backend and workflow checks
Request flow
```mermaid
flowchart TD
    A[Farmer or industry browser] --> B[KrishiCycle frontend]
    B --> C[krishicycle-client.js]
    C --> D[Node.js API]
    D --> E[(SQLite database)]
    D --> C
    C --> B
```
Climate impact methodology and limitations
The Climate Impact dashboard presents estimates intended to help users understand possible climate value. It is not a full life-cycle assessment and must not be interpreted as verified carbon accounting.

The model uses residue quantities, crop-specific assumptions, moisture content and calorific values to estimate available heat. It estimates field-burning emissions avoided using the IPCC 2006 / Nepal field-study factors included in the application. When the coal-displacement option is enabled, it adds an assumed coal-replacement benefit based on energy equivalence.

Actual climate benefit depends on several conditions:

The residue would otherwise have been openly burned rather than used for fodder, soil cover, compost or another productive purpose.
The biomass is collected and delivered, not simply listed or booked.
The industrial buyer uses it in a process where it genuinely displaces a fossil fuel or another higher-emission input.
Collection, drying, processing and transport emissions are considered in a complete assessment.
Residue removal is sustainable and does not deprive soil of material needed for soil organic matter, moisture retention or nutrient cycling.
The platform's estimates do not independently verify these conditions. Figures should be treated as scenario estimates until supported by field measurements, verified delivery records and a locally validated life-cycle assessment. A Climate Impact Certificate records a platform booking and its estimated impact; it is not a certified carbon credit or third-party verification.

Contributing
Feedback, bug reports and contributions are welcome.

Describe the issue or feature request.
Keep changes focused and document API or database changes.
Run npm test before submitting a pull request.
Include screenshots or reproduction steps for interface changes.
Project status
KrishiCycle is a hackathon project built around the theme AI for Climate Change. It demonstrates how a farmer-to-industry marketplace, AI-assisted listing and supply tools, pickup aggregation and transparent impact estimates can help turn agricultural residue into an economic resource with the potential to reduce open-field burning and displace some fossil-fuel use.

The long-term ambition is not simply to move residue from one place to another. It is to make sustainable residue management practical, valuable and measurable for the people and industries involved.
