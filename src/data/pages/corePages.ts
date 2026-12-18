import { SITE } from '../../config/site';
import type { PageData } from '../../types/site';

export const CORE_PAGES: PageData[] = [
  {
    id: 1,
    name: 'Home',
    slug: '/',
    category: 'home',
    heroType: 'A',
    imageKey: 'emergency',
    metaTitle: 'Towing Service Near Me | Ironhook Towing',
    metaDescription:
      'Need a towing service near me? Ironhook Towing delivers 24/7 roadside assistance, flatbed towing, and recovery in Columbus, OH. Call (614) 555-0194 now.',
    primaryKeyword: 'towing service near me',
    secondaryKeywords: ['24/7 roadside assistance', 'tow truck', 'roadside help', 'emergency towing'],
    schemaType: 'LocalBusiness',
    breadcrumbs: [{ label: 'Home', slug: '/' }],
    h1: '24/7 Towing Service Near Me in Columbus, OH',
    heroKicker: 'Live Dispatch — Available Now',
    heroSubtitle:
      'Immediate tow truck deployment, flatbed vehicle transport, heavy-duty recovery, and mobile roadside help across Columbus, OH, Dublin, Westerville, and Grove City. Direct phone dispatch with upfront rate confirmation before any hook is dropped.',
    heroStats: [
      { label: 'Average ETA', value: SITE.averageResponseTime, note: 'Confirm live on call' },
      { label: 'Dispatch Desk', value: '24/7/365', note: 'Nights & holidays' },
      { label: 'Licensed & Insured', value: SITE.licensedAndInsured, note: SITE.licenseNumber },
    ],
    quickAnswerQuestion: 'How do I get a reliable towing service near me right now?',
    quickAnswerText:
      'Call (614) 555-0194 to reach Ironhook Towing dispatch directly without an automated phone tree. Share your exact street, highway exit, or mile marker, your vehicle type, and whether the wheels roll freely. Our dispatcher assigns the nearest equipped flatbed, wrecker, or roadside truck, confirms the upfront rate, and texts your driver ETA immediately.',
    explanationHeading: 'What You Can Expect From Our Towing Service Near Me',
    explanationParagraphs: [
      'When a transmission slips in rush-hour traffic, a tire shreds on the interstate shoulder, or an engine refuses to turn over after midnight, searching for a towing service near me should connect you straight to a real local dispatcher who knows the streets of Columbus, OH. At Ironhook Towing, we stage rollback flatbeds, wheel-lift wreckers, and stocked roadside service trucks for rapid response across primary commuter arteries, downtown parking garages, and rural connector roads.',
      'Not every disabled car requires the same rig. Low-clearance sports cars, electric vehicles, and all-wheel-drive crossovers need zero-drag flatbed loading to protect drivetrains and battery enclosures. Tight underground decks call for low-profile wheel-lift units with hydraulic boom reach. Commercial box trucks, delivery vans, and tractor-trailers demand rated heavy-duty equipment operated by trained recovery personnel. Every call starts with matching the right truck to your exact situation before rolling out.',
      'Transparency drives how we quote and operate. Before our driver turns a wheel, dispatch walks through the hookup fee, loaded mileage calculation, and any specialized winching or recovery rigging required if your vehicle left the pavement. You stay informed from the moment you call (614) 555-0194 until your vehicle rests safely in your driveway, dealership bay, or chosen repair facility.',
    ],
    explanationCallouts: [
      {
        heading: 'Direct Local Dispatch',
        body: 'Speak directly with the dispatcher coordinating trucks in Columbus, OH instead of a distant national call center quoting vague third-party windows.',
      },
      {
        heading: 'No-Guesswork Equipment Matching',
        body: 'We ask three quick vehicle questions up front so we send a flatbed, soft-strap motorcycle rig, wheel-lift, or heavy rotator on the very first trip.',
      },
    ],
    processHeading: 'How Our 24/7 Dispatch Process Works',
    processIntro:
      'Four straightforward steps take you from a stressful roadside breakdown to confirmed recovery and safe drop-off.',
    processSteps: [
      {
        number: '01',
        title: 'Call Dispatch or Submit Location',
        detail: 'Dial (614) 555-0194 or use the request form above with your cross street, exit marker, vehicle make/model, and what happened.',
        icon: 'phone',
      },
      {
        number: '02',
        title: 'Confirm Upfront Rate & ETA',
        detail: 'We match the correct truck type, quote your transparent hookup and mileage rate, and share an honest arrival window.',
        icon: 'clock',
      },
      {
        number: '03',
        title: 'Scene Protection & Safe Loading',
        detail: 'Your operator arrives with amber safety lighting, positions warning markers as needed, and secures the vehicle using soft wheel straps.',
        icon: 'shield',
      },
      {
        number: '04',
        title: 'Verified Drop-Off & Receipt',
        detail: 'We deliver your vehicle to your home, shop, or preferred facility, snap unloading confirmation, and issue an itemized receipt for insurance.',
        icon: 'check',
      },
    ],
    benefitsHeading: 'Why Local Drivers Call Ironhook Towing First',
    benefits: [
      {
        title: 'Round-the-Clock Availability',
        body: 'Real operators monitor dispatch lines 24 hours a day, including weekends, late-night shifts, and severe weather travel advisories.',
        metricLabel: '24/7 Dispatch',
      },
      {
        title: 'Flatbed-First Damage Protection',
        body: 'Modern rollback decks keep all four tires off the pavement, protecting AWD transfer cases, EV motors, and low front splitters.',
        metricLabel: 'Full Deck Load',
      },
      {
        title: 'Clear Upfront Pricing',
        body: 'Hookup charges, loaded miles, and optional recovery rigging are explained clearly before dispatch confirms the truck.',
        metricLabel: 'No Hidden Fees',
      },
      {
        title: 'Licensed & Insured Operation',
        body: `Business licensing status: ${SITE.licensedAndInsured}. Operating authority: ${SITE.licenseNumber}.`,
        metricLabel: 'Licensed & Insured',
      },
      {
        title: 'Multi-City Coverage Footprint',
        body: 'Active dispatch reach covers Columbus, OH, Dublin, Westerville, and Grove City plus connecting highway corridors.',
        metricLabel: '4 Core Cities',
      },
      {
        title: 'Complete Roadside Toolbox',
        body: 'Many breakdowns do not need a tow. Jump starts, flat tire swaps, lockouts, and fuel drops get you rolling on the spot.',
        metricLabel: 'On-Site Fixes',
      },
    ],
    tableHeading: 'Vehicles & Equipment We Tow and Service',
    tableIntro:
      'Compare the vehicle classes handled across our towing and roadside fleet before calling dispatch.',
    tableHeaders: ['Vehicle Category', 'Recommended Truck', 'Securement Method', 'Typical Situations'],
    tableRows: [
      { label: 'Sedans & Compacts', col1: 'Rollback Flatbed / Wheel-Lift', col2: '4-point wheel basket straps', col3: 'No-start, overheating, blown tire' },
      { label: 'AWD / 4WD SUVs & Crossovers', col1: 'Rollback Flatbed', col2: 'All-wheel deck tie-downs', col3: 'Transmission fault, accident tow' },
      { label: 'Electric Vehicles & Hybrids', col1: 'Rollback Flatbed + Skates', col2: 'Non-conductive soft straps', col3: 'Depleted battery, drivetrain lock' },
      { label: 'Luxury & Low-Clearance Cars', col1: 'Low-Angle Flatbed + Ramps', col2: 'Over-the-tire nylon harnesses', col3: 'Dealer transport, flat tire' },
      { label: 'Motorcycles & Cruisers', col1: 'Chock-Equipped Flatbed', col2: 'Front wheel chock + soft loops', col3: 'Mechanical stall, shop delivery' },
      { label: 'Box Trucks & Commercial Vans', col1: 'Medium / Heavy-Duty Wrecker', col2: 'Under-reach frame forks', col3: 'Fleet breakdown, highway recovery' },
    ],
    localHeading: 'Serving Columbus, OH and Surrounding Highway Corridors',
    localParagraphs: [
      'Operating across Columbus, OH means preparing for tight downtown curb lanes, steep residential driveways, multi-level commuter ramps, and fast-moving regional highways connecting Dublin, Westerville, and Grove City. Our dispatchers track recurring congestion zones, school-zone restrictions, and construction lane closures so trucks route around gridlock rather than sitting trapped behind it.',
      'Whether you are commuting between suburban neighborhoods and industrial parks or passing through on an interstate trip, our local footprint keeps towing mileage short and drop-off coordination seamless with local repair shops, body centers, and dealerships. Our yard at 1840 Harmon Ave, Suite B, Columbus, OH 43223 keeps flatbed and roadside trucks minutes from the downtown split.',
    ],
    localHighlights: [
      { label: 'Primary Hub', detail: 'Columbus, OH metro area & business district' },
      { label: 'Nearby Coverage', detail: 'Dublin, Westerville, and Grove City' },
      { label: 'Years Serving Locally', detail: '14 years serving central Ohio' },
      { label: 'Dispatch Base', detail: '1840 Harmon Ave, Suite B, Columbus, OH 43223' },
    ],
    reviewsHeading: 'Verified Customer Customer Reviews',
    reviewsIntro:
      'Sample feedback reflecting everyday calls across Columbus, Dublin, Westerville, and Grove City.',
    reviews: [
      {
        id: 'home-r1',
        sourceLabel: 'Google Review',
        quote: 'Transmission let go right near the I-70/I-71 split during Friday traffic. Ironhook got a flatbed to me in 22 minutes, loaded cleanly, and dropped the SUV at my shop before closing.',
        author: 'Derek M.',
        vehicleOrService: 'Emergency Flatbed Tow',
        location: 'Columbus, OH',
      },
      {
        id: 'home-r2',
        sourceLabel: 'Google Review',
        quote: 'Quoted $135 flat over the phone at 1:30 a.m. for a dead starter in Dublin and charged the exact penny quoted. Zero surprises and super calm dispatcher.',
        author: 'Hannah K.',
        vehicleOrService: 'Roadside Jump Start',
        location: 'Dublin',
      },
      {
        id: 'home-r3',
        sourceLabel: 'Google Review',
        quote: 'Appreciated that the operator used soft wheel straps on my AWD crossover instead of yanking on the lower control arms. Dropped off neatly in our driveway.',
        author: 'Trevor P.',
        vehicleOrService: 'Accident Recovery',
        location: 'Westerville',
      },
    ],
    faqHeading: 'Frequently Asked Questions About Towing Near Me',
    faqs: [
      {
        question: 'How fast can a tow truck arrive in Columbus, OH?',
        answer:
          'Our target average response time is 25 minutes, though real arrival depends on traffic density, weather alerts, highway closures, and distance from the nearest available unit. When you call (614) 555-0194, dispatch checks live truck positions and gives you a realistic ETA before you commit to the tow.',
      },
      {
        question: 'How much does a standard local tow cost?',
        answer:
          'Local towing rates typically combine a base hookup fee with a per-mile charge from pickup to drop-off, plus any optional after-hours or specialized winching fees. Visit our Towing Prices Guide for planning ranges, or call dispatch directly so we can quote your exact route before dispatching a driver.',
      },
      {
        question: 'Do I need to ride inside the tow truck with my car?',
        answer:
          'Riding with the operator depends on cab seating availability, safety policies, and drop-off distance. If your destination is nearby, we can confirm passenger space when you call. You can also arrange a rideshare directly from the pickup location and receive text confirmation once your car is unloaded.',
      },
      {
        question: 'What payment methods does Ironhook Towing accept?',
        answer:
          `We accept ${SITE.paymentMethods}. Every completed tow or roadside service includes an itemized receipt listing service date, pickup and drop-off locations, mileage, and total charges so you can easily submit reimbursement claims to your auto insurance or roadside motor club if covered.`,
      },
      {
        question: 'Can you tow all-wheel-drive vehicles and electric cars safely?',
        answer:
          'Yes. All-wheel-drive SUVs, four-wheel-drive pickups, and electric vehicles must be transported on a rollback flatbed deck with all four tires off the pavement to avoid differential or regenerative motor damage. Tell dispatch your vehicle drivetrain when calling so we assign a flatbed equipped with low-friction skates if needed.',
      },
      {
        question: 'Should I call a tow truck if my car is blocking a live traffic lane?',
        answer:
          'If your vehicle blocks an active highway lane or creates an immediate collision hazard, turn on your hazard flashers, move safely behind the guardrail if possible, and call 911 first so police can control traffic. Once the scene is secured, ask for Ironhook Towing at (614) 555-0194 for priority clearing.',
      },
    ],
    relatedHeading: 'Explore Core Towing & Roadside Services',
    relatedLinks: [
      { label: 'Emergency Towing', slug: '/emergency-towing/', description: 'Immediate 24-hour dispatch for stranded vehicles and highway breakdowns.' },
      { label: 'Flatbed Towing', slug: '/flatbed-towing/', description: 'Zero-drag rollback transport for AWD, EV, classic, and luxury vehicles.' },
      { label: 'Roadside Assistance Hub', slug: '/roadside-assistance/', description: 'On-site jump starts, flat tire changes, lockouts, and fuel delivery.' },
      { label: 'Towing Prices Guide', slug: '/towing-prices/', description: 'Plain-language breakdown of hookup fees, mileage rates, and cost factors.' },
    ],
    hubLinks: [
      { label: 'Emergency Towing', slug: '/emergency-towing/', description: 'Priority 24/7 dispatch for sudden stalls, overheating, and highway shoulders.' },
      { label: 'Flatbed Towing', slug: '/flatbed-towing/', description: 'Full-deck hydraulic rollback towing with soft-strap wheel securement.' },
      { label: 'Heavy-Duty Towing', slug: '/heavy-duty-towing/', description: 'Semi-trucks, buses, box trucks, and commercial fleet recovery.' },
      { label: 'Accident Recovery & Winching', slug: '/accident-recovery-winching/', description: 'Ditch extractions, off-road mud pulls, and collision clearing.' },
      { label: 'Roadside Assistance', slug: '/roadside-assistance/', description: 'Fast mobile jump starts, spare tire swaps, lockouts, and fuel delivery.' },
      { label: 'Long-Distance Towing', slug: '/long-distance-towing/', description: 'Interstate and regional single-vehicle transport without multi-stop delays.' },
    ],
    ctaHeading: 'Stranded Right Now? Call Live 24/7 Dispatch',
    ctaSubtext: 'Skip automated menus. Talk straight to our local dispatcher in Columbus, OH and get an honest ETA plus upfront pricing.',
  },

  {
    id: 2,
    name: 'About Us',
    slug: '/about/',
    category: 'company',
    heroType: 'B',
    imageKey: 'flatbed',
    metaTitle: 'Local Towing Company Columbus, OH | Ironhook Towing',
    metaDescription:
      'Meet Ironhook Towing, a local towing company serving Columbus, OH for 14 years. Learn about our fleet, operators, and standards. Call (614) 555-0194.',
    primaryKeyword: 'local towing company',
    secondaryKeywords: ['licensed and insured tow company', 'our drivers', 'our fleet'],
    schemaType: 'AboutPage',
    breadcrumbs: [
      { label: 'Home', slug: '/' },
      { label: 'About Us', slug: '/about/' },
    ],
    h1: 'A Local Towing Company Built for Real Roadside Urgency',
    heroKicker: 'About Ironhook Towing',
    heroSubtitle:
      'Serving drivers, families, and commercial fleets across Columbus, OH for 14 years. Clear communication, well-maintained hydraulic equipment, and straightforward local accountability.',
    heroStats: [
      { label: 'Years Operating', value: `${SITE.yearsInBusiness} Years`, note: 'Serving central Ohio' },
      { label: 'Licensed & Insured', value: SITE.licensedAndInsured, note: SITE.licenseNumber },
      { label: 'Service Model', value: '24/7 Local', note: 'Columbus, OH region' },
    ],
    quickAnswerQuestion: 'What makes Ironhook Towing a dependable local towing company?',
    quickAnswerText:
      'Ironhook Towing is a locally operated towing and roadside assistance company serving Columbus, OH, Dublin, Westerville, and Grove City. For 14 years, our focus has remained simple: answer the phone directly 24/7, quote clear rates before rolling out, send properly rated trucks for each vehicle type, and document every recovery safely.',
    explanationHeading: 'Who Stands Behind Our Local Towing Company',
    explanationParagraphs: [
      'A towing company earns trust during the worst hour of someone’s week. Whether a commuter blows a tire on an unlit off-ramp or a delivery contractor loses a serpentine belt with perishable cargo onboard, the difference between chaos and calm comes down to preparation, operator composure, and clear expectations. That is the operating philosophy guiding every shift at Ironhook Towing.',
      'Rather than outsourcing calls to distant brokers who tack on surprise dispatch margins, our team runs local equipment tailored to the mix of passenger cars, crossovers, electric vehicles, motorcycles, and commercial rigs traveling around Columbus, OH. Every operator follows consistent pre-trip inspection routines covering winch cables, synthetic wheel straps, hydraulic deck cylinders, LED warning bars, and first-scene safety gear.',
      'We keep business facts transparent for drivers, property managers, and insurance adjusters alike. Our active operating credentials—USDOT #3849201 · PUCO #441892-T—and 14 years serving central Ohio are displayed clearly so drivers, dealerships, and fleet managers know exactly who handles their vehicle.',
    ],
    explanationCallouts: [
      {
        heading: 'Our Drivers & Training Approach',
        body: 'Operators focus on safe roadside traffic positioning, low-angle rollback loading, soft-strap tie-down angles, and clear verbal walkthroughs with vehicle owners before moving anything.',
      },
      {
        heading: 'Our Fleet Readiness Standard',
        body: 'Hydraulic rollbacks, wheel-lift units, roadside jump packs, air compressors, and non-destructive lockout kits are inspected routinely to prevent mid-job delays.',
      },
    ],
    processHeading: 'How Our Team Handles Every Recovery Job',
    processIntro:
      'Consistent standards separate a licensed and insured tow company from improvised hook-and-go operators.',
    processSteps: [
      {
        number: '01',
        title: 'Accurate Intake & Safety Check',
        detail: 'Dispatch confirms whether passengers are out of traffic lanes, checks exact landmarks, and notes special drivetrain or clearance requirements.',
        icon: 'phone',
      },
      {
        number: '02',
        title: 'Right-Truck Assignment',
        detail: 'Instead of forcing every job onto a sling or undersized rig, we match deck capacity, boom rating, and soft accessories to your vehicle.',
        icon: 'truck',
      },
      {
        number: '03',
        title: 'Methodical Loading & Strapping',
        detail: 'Operators protect rims, bumpers, rocker panels, and oil pans using tire baskets, frame skates, or soft-loop nylon harnesses.',
        icon: 'shield',
      },
      {
        number: '04',
        title: 'Documented Handover',
        detail: 'We drop keys in the shop night-drop slot or hand them to you directly with a clean, itemized invoice showing exact mileage and charges.',
        icon: 'check',
      },
    ],
    benefitsHeading: 'Standards That Define Our Operations',
    benefits: [
      {
        title: 'Direct Accountability',
        body: 'Local ownership means every inquiry, billing question, or feedback note goes directly to decision makers in Columbus, OH.',
        metricLabel: 'Local Team',
      },
      {
        title: 'Honest Capability Boundaries',
        body: 'If a job requires crane rigging or a specialized escort outside our scope, we tell you immediately rather than improvising unsafe pulls.',
        metricLabel: 'Safety First',
      },
      {
        title: 'Transparent Documentation',
        body: 'Clear receipts list hookup fees, distance, vehicle details, and service descriptions so insurance reimbursements process cleanly.',
        metricLabel: 'Itemized Billing',
      },
      {
        title: 'Multi-Vehicle Versatility',
        body: 'From compact sedans and motorcycles to commercial box trucks and fleet vans, our fleet scales cleanly to the call.',
        metricLabel: 'Full Fleet',
      },
      {
        title: 'Respect for Property & Shops',
        body: 'Drivers avoid blocking repair bay doors, leak-check sensitive driveways, and coordinate neatly with service advisors on arrival.',
        metricLabel: 'Clean Drops',
      },
      {
        title: 'Zero Fake Claims',
        body: 'Clear operating authority, honest arrival windows, and straightforward equipment specs on every call.',
        metricLabel: 'Verified Copy',
      },
    ],
    tableHeading: 'Our Fleet Overview & Equipment Roles',
    tableIntro:
      'Replace row counts and specs below with your exact active truck inventory prior to launch.',
    tableHeaders: ['Equipment Class', 'Fleet Allocation', 'Primary Strength', 'Best Use Cases'],
    tableRows: [
      { label: 'Light-Duty Rollback Flatbeds', col1: '14 Units', col2: 'Zero-drag full-deck transport', col3: 'AWD, EV, luxury, accident tows' },
      { label: 'Wheel-Lift Wreckers', col1: '14 Units', col2: 'Tight clearance & garage access', col3: 'Parking decks, urban parallel spots' },
      { label: 'Medium / Heavy-Duty Wreckers', col1: '14 Units', col2: 'High-GVWR towing & winching', col3: 'Box trucks, vans, semi tractors' },
      { label: 'Roadside Service Vans / Trucks', col1: '14 Units', col2: 'Rapid non-tow mobile rescue', col3: 'Jump starts, tires, lockouts, fuel' },
      { label: 'Motorcycle Gear Kits', col1: '14 Kits', col2: 'Front wheel chock + soft loops', col3: 'Cruisers, sport bikes, touring rigs' },
    ],
    localHeading: 'Rooted in Columbus, OH and Neighboring Communities',
    localParagraphs: [
      'Local geography shapes how a towing company works. Commuters moving between Columbus, OH, Dublin, Westerville, and Grove City rely on rapid clearance along narrow bridges, steep neighborhood grades, commercial loading docks, and high-speed beltways. Understanding which repair shops open early, which dealerships require flatbed drops at side gates, and which lots restrict low-clearance vehicles saves precious time.',
      'We encourage local fleet managers, independent mechanics, and property administrators to reach out before an emergency occurs. Knowing a reliable local towing company on speed dial eliminates guesswork when a company van stalls during peak deliveries.',
    ],
    localHighlights: [
      { label: 'Legal Business Entity', detail: 'Ironhook Towing' },
      { label: 'Operating Model', detail: '1840 Harmon Ave, Suite B, Columbus, OH 43223' },
      { label: 'Years Active', detail: '14 years in operation' },
      { label: 'Carrier / Permit Ref', detail: 'USDOT #3849201 · PUCO #441892-T' },
    ],
    reviewsHeading: 'Recent Customer & Partner Reviews',
    reviewsIntro:
      'Add verified testimonials from local drivers and partner repair shops here once exported from your Google Business Profile.',
    reviews: [
      {
        id: 'about-r1',
        sourceLabel: 'Verified Customer',
        quote: 'Driver took the time to move my family behind the guardrail first, explained every step of the hookup, and billed honestly when we reached the Broad St garage.',
        author: 'Naomi B.',
        vehicleOrService: 'Local Tow Service',
        location: 'Columbus, OH',
      },
      {
        id: 'about-r2',
        sourceLabel: 'Shop Partner',
        quote: 'We refer stranded customers to Ironhook every week. Their rollbacks show up on time, cars arrive unscraped, and night-drop keys are always clearly tagged.',
        author: 'Ray Kowalski, Kowalski Auto',
        vehicleOrService: 'Commercial Account',
        location: 'Dublin',
      },
      {
        id: 'about-r3',
        sourceLabel: 'Verified Customer',
        quote: 'Called during a freezing January sleet storm on I-270. Dispatch gave a realistic 30-minute ETA and beat it by five minutes.',
        author: 'Gina L.',
        vehicleOrService: '24/7 Emergency Assist',
        location: 'Westerville',
      },
    ],
    faqHeading: 'Questions About Our Towing Company & Fleet',
    faqs: [
      {
        question: 'Is Ironhook Towing licensed and insured?',
        answer:
          `Licensing and insurance status: ${SITE.licensedAndInsured}. Operating authority: ${SITE.licenseNumber}. Commercial vehicle owners, dealerships, and property managers may request a current Certificate of Insurance directly through dispatch by calling (614) 555-0194 or emailing ${SITE.email}.`,
      },
      {
        question: 'Do you subcontract calls to out-of-area tow companies?',
        answer:
          'Primary coverage throughout Columbus, OH, Dublin, Westerville, and Grove City is coordinated directly through our dispatch desk. During rare extreme weather spikes or specialty crane requests beyond our fleet rating, we disclose upfront before coordinating any partner equipment.',
      },
      {
        question: 'Can you tow directly to my preferred mechanic or dealership?',
        answer:
          'Yes. You always choose the drop-off destination—whether that is your home driveway, an independent repair garage, a collision center, or a factory dealership. If the shop is closed, we follow its posted key-drop procedures and confirm exact parking placement.',
      },
      {
        question: 'What information should I have ready before calling dispatch?',
        answer:
          'Sharing five details speeds up truck matching: your exact location or highway mile marker, the vehicle year/make/model, drivetrain (FWD, RWD, AWD, or EV), whether the wheels turn and shift into neutral, and your preferred drop-off address.',
      },
      {
        question: 'How do I leave a review or share feedback after my tow?',
        answer:
          'You can share honest feedback directly through our Google Business Profile link listed in the footer or call our office directly during business hours. Real reviews help fellow drivers in Columbus, OH know what to expect when calling for roadside help.',
      },
    ],
    relatedHeading: 'Learn More About Working With Us',
    relatedLinks: [
      { label: 'Services Hub', slug: '/services/', description: 'Browse every towing, recovery, and roadside service in one place.' },
      { label: 'How It Works', slug: '/how-it-works/', description: 'Walk through the exact call-to-drop-off process step by step.' },
      { label: 'Fleet & Commercial Accounts', slug: '/fleet-commercial-towing/', description: 'See how local businesses set up priority towing agreements.' },
      { label: 'Reviews & Case Studies', slug: '/reviews/', description: 'View customer feedback slots and detailed recovery case logs.' },
    ],
    ctaHeading: 'Need a Local Tow Team You Can Reach Right Now?',
    ctaSubtext: 'Call (614) 555-0194 day or night to speak directly with Ironhook Towing dispatch in Columbus, OH.',
  },

  {
    id: 3,
    name: 'Services Hub',
    slug: '/services/',
    category: 'hub',
    heroType: 'C',
    imageKey: 'heavyDuty',
    metaTitle: 'Towing & Roadside Assistance Services | Ironhook Towing',
    metaDescription:
      'Explore all towing and roadside assistance services from Ironhook Towing in Columbus, OH: flatbed, heavy-duty, recovery, jump starts, and more.',
    primaryKeyword: 'towing and roadside assistance services',
    secondaryKeywords: ['all services overview', 'tow truck services', 'mobile roadside help'],
    schemaType: 'CollectionPage',
    breadcrumbs: [
      { label: 'Home', slug: '/' },
      { label: 'Services', slug: '/services/' },
    ],
    h1: 'Towing and Roadside Assistance Services in Columbus, OH',
    heroKicker: 'Full Service Directory',
    heroSubtitle:
      'Every towing, recovery, and mobile roadside capability organized in one dispatch console. Select your situation below for direct equipment specs, step-by-step workflows, and upfront pricing guidance.',
    heroStats: [
      { label: 'Core Services', value: '11 Services', note: 'Towing & roadside' },
      { label: 'Availability', value: '24/7 Live', note: 'Direct phone dispatch' },
      { label: 'Coverage Radius', value: '4 Cities+', note: 'Local & long-distance' },
    ],
    quickAnswerQuestion: 'What towing and roadside assistance services does Ironhook Towing offer?',
    quickAnswerText:
      'Ironhook Towing provides 24/7 emergency towing, flatbed transport, heavy-duty towing, long-distance hauling, motorcycle transport, accident recovery and winching, and fleet accounts. We also offer mobile roadside assistance including jump starts, battery checks, flat tire changes, non-destructive lockouts, and emergency fuel delivery across Columbus, OH, Dublin, Westerville, and Grove City.',
    explanationHeading: 'Choosing the Right Towing and Roadside Assistance Service',
    explanationParagraphs: [
      'A flat battery in a grocery lot requires a compact roadside unit with a high-output jump pack—not a multi-ton wrecker. Meanwhile, a hydroplaned SUV sitting sideways down a wet embankment demands steel winch rigging, directional snatch blocks, and a flatbed waiting at the road crest. Picking the right category saves you time, protects your vehicle hardware, and keeps total cost tightly controlled.',
      'This hub maps out every capability our team dispatches across Columbus, OH. Light-duty towing covers passenger sedans, coupes, hybrids, electric vehicles, and SUVs. Specialty transport handles motorcycles, classics, lowered cars, and interstate long-distance hauls. Commercial and heavy-duty divisions support delivery vans, box trucks, buses, and tractor-trailers along major freight routes.',
      'If you are unsure which service fits your breakdown, call (614) 555-0194 and describe what you see. Our dispatcher asks plain-language questions about warning lights, wheel damage, parking overhead clearance, and fuel gauge readings, then sends the exact rig required.',
    ],
    processHeading: 'How to Match Your Breakdown to the Right Service',
    processIntro:
      'Use this quick triage framework before dialing dispatch to speed up accurate unit assignment.',
    processSteps: [
      {
        number: '01',
        title: 'Check Mobility & Safety',
        detail: 'If the car will not move, lost a wheel, or suffered collision damage, request towing or accident recovery rather than roadside repair.',
        icon: 'shield',
      },
      {
        number: '02',
        title: 'Verify Drivetrain & Clearance',
        detail: 'AWD, 4WD, EV, lowered, and motorcycle calls automatically route to flatbed decks with soft wheel straps or chocks.',
        icon: 'truck',
      },
      {
        number: '03',
        title: 'Isolate Simple No-Go Issues',
        detail: 'Clicking starter, dead dome lights, locked keys, punctured tire with a good spare, or an empty fuel tank qualify for mobile roadside help.',
        icon: 'wrench',
      },
      {
        number: '04',
        title: 'Confirm Destination Distance',
        detail: 'Local repair drops differ from multi-state long-distance moves; tell us your end ZIP code so we quote accurately right away.',
        icon: 'map',
      },
    ],
    benefitsHeading: 'One Dispatch Line for Every Vehicle Emergency',
    benefits: [
      { title: 'Towing + Roadside Under One Roof', body: 'If a roadside jump start reveals a failed alternator, we can transition directly to flatbed towing without calling a second company.', metricLabel: 'Unified Desk' },
      { title: 'Light, Medium & Heavy Ratings', body: 'Equipment tiers span compact passenger vehicles, cargo vans, motorcycles, and commercial semi-tractors.', metricLabel: 'Multi-Class' },
      { title: 'Clear Service Pages & Specs', body: 'Every service page spells out exact loading steps, safety hardware, and realistic FAQs with zero vague sales fluff.', metricLabel: 'Plain Facts' },
      { title: 'Upfront Quote Structure', body: 'Hookup fees, loaded mileage, and specialty rigging add-ons are reviewed before truck rollout.', metricLabel: 'Clear Pricing' },
      { title: 'Fast Regional Routing', body: 'Coverage links Columbus, OH, Dublin, Westerville, and Grove City through direct highway dispatch corridors.', metricLabel: 'Regional Reach' },
      { title: 'Commercial Account Ready', body: 'Businesses with multiple vans or service trucks can set up consolidated invoicing and priority dispatch protocols.', metricLabel: 'Fleet Support' },
    ],
    tableHeading: 'Side-by-Side Service Comparison Matrix',
    tableIntro:
      'Quickly compare which division solves your issue and whether a tow away from the scene is necessary.',
    tableHeaders: ['Service Category', 'Tow Required?', 'Primary Equipment', 'Typical Vehicle Fit'],
    tableRows: [
      { label: 'Emergency & Flatbed Towing', col1: 'Yes', col2: 'Hydraulic rollback deck', col3: 'Cars, SUVs, AWD, EVs, classics' },
      { label: 'Heavy-Duty Towing', col1: 'Yes', col2: 'Heavy wrecker / rotator', col3: 'Semis, buses, box trucks, RVs' },
      { label: 'Long-Distance Towing', col1: 'Yes', col2: 'Dedicated flatbed carrier', col3: 'Regional & interstate moves' },
      { label: 'Motorcycle Towing', col1: 'Yes', col2: 'Chocked deck + soft loops', col3: 'Cruisers, sport bikes, touring' },
      { label: 'Accident Recovery & Winching', col1: 'Often', col2: 'Dual-line hydraulic winches', col3: 'Ditches, mud, rollovers, crashes' },
      { label: 'Mobile Roadside Assistance', col1: 'No', col2: 'Service van + jump/tire kits', col3: 'Dead battery, flat, lockout, fuel' },
    ],
    localHeading: 'Local Dispatch Across Columbus, OH & Beyond',
    localParagraphs: [
      'Every service listed in this hub operates across our core footprint including Columbus, OH, Dublin, Westerville, and Grove City. Long-distance transport extends beyond regional county lines to neighboring metros and out-of-state destinations on scheduled or urgent timelines.',
      'Not sure whether your street sits inside our core dispatch zone? Check our Service Areas Hub or call (614) 555-0194 with your cross street or highway exit for an instant confirmation.',
    ],
    localHighlights: [
      { label: 'Primary Market', detail: 'Columbus, OH' },
      { label: 'Secondary Cities', detail: 'Dublin, Westerville, Grove City' },
      { label: 'Roadside Hours', detail: '24/7 including holidays' },
      { label: 'Commercial Contracts', detail: 'Available for local fleets' },
    ],
    reviewsHeading: 'Service Customer Reviews',
    reviewsIntro: 'Populate these slots with verified reviews spanning towing, recovery, and roadside calls.',
    reviews: [
      { id: 'srv-r1', sourceLabel: 'Google Review', quote: 'Quick rollback pickup after my radiator hose blew heading north on US-33. Clean cab ride back to the dealership and emailed receipt within two minutes.', author: 'Brett S.', vehicleOrService: 'Flatbed Towing', location: 'Columbus, OH' },
      { id: 'srv-r2', sourceLabel: 'Google Review', quote: 'Locked my purse and fob inside a running hatchback at Polaris. Tech opened the door cleanly in under five minutes with zero marks on the weatherstripping.', author: 'Alicia D.', vehicleOrService: 'Roadside Assistance', location: 'Dublin' },
      { id: 'srv-r3', sourceLabel: 'Fleet Review', quote: 'They towed our loaded Sprinter van straight to our diesel bay off Harmon Ave so our morning service route only slipped by an hour.', author: 'Keith Nolan, Mid-Ohio HVAC', vehicleOrService: 'Heavy-Duty / Fleet', location: 'Westerville' },
    ],
    faqHeading: 'Services Hub Frequently Asked Questions',
    faqs: [
      { question: 'What if I ask for a jump start but my car actually needs a tow?', answer: 'Our roadside technicians test voltage and starter behavior on scene first. If the battery holds no charge or the alternator fails, dispatch seamlessly upgrades your call to a flatbed tow and applies clear pricing toward the transport so you never start from scratch with another company.' },
      { question: 'Do you tow vehicles out of low-clearance parking garages?', answer: 'Yes. Standard rollback beds require high ceilings, so we dispatch compact wheel-lift wreckers with dollies and low-profile clearance for underground garages and tight multi-story decks. Let dispatch know the posted height limit when calling (614) 555-0194 so we assign a truck that fits cleanly.' },
      { question: 'Can I book a scheduled flatbed tow in advance?', answer: 'Certainly. Scheduled appointments work well for dealership drop-offs, repair shop transfers, project cars, motorcycles, and long-distance moves. Call ahead to lock in your preferred pickup window and confirm any drop-off instructions with the receiving shop manager.' },
      { question: 'Do you haul vehicles without working keys or stuck in Park?', answer: 'Yes. When keys are lost, electronic shifters lock dead, or steering columns bind up, operators use polymer wheel skates and careful winch angles to slide the vehicle onto the flatbed deck without dragging locked tires across concrete or asphalt.' },
      { question: 'Are heavy-duty commercial services available 24/7 too?', answer: 'Yes. Freight routes and delivery schedules do not stop at 5:00 PM. Call (614) 555-0194 anytime for commercial van, box truck, bus, or tractor-trailer towing availability and confirm current heavy unit positioning along your highway corridor.' },
    ],
    relatedHeading: 'Quick Jump to High-Demand Pages',
    relatedLinks: [
      { label: 'Emergency Towing', slug: '/emergency-towing/', description: '24/7 urgent dispatch when a vehicle breaks down in traffic.' },
      { label: 'Roadside Assistance Hub', slug: '/roadside-assistance/', description: 'Fast mobile jump starts, tires, lockouts, and fuel drops.' },
      { label: 'Towing Prices Guide', slug: '/towing-prices/', description: 'Understand base fees, mileage calculations, and quotes.' },
      { label: 'Service Areas Hub', slug: '/service-areas/', description: 'Interactive regional coverage directory and local routes.' },
    ],
    hubLinks: [
      { label: 'Emergency Towing', slug: '/emergency-towing/', description: 'Urgent 24-hour breakdown & shoulder clearing.' },
      { label: 'Flatbed Towing', slug: '/flatbed-towing/', description: 'All-wheel-drive, luxury, EV, and low-clearance rollback service.' },
      { label: 'Heavy-Duty Towing', slug: '/heavy-duty-towing/', description: 'Semi-trucks, box trucks, buses, and heavy commercial recovery.' },
      { label: 'Long-Distance Towing', slug: '/long-distance-towing/', description: 'Direct regional and interstate vehicle transport.' },
      { label: 'Motorcycle Towing', slug: '/motorcycle-towing/', description: 'Chocked flatbed transport with soft-loop frame straps.' },
      { label: 'Accident Recovery & Winching', slug: '/accident-recovery-winching/', description: 'Off-road winch outs, ditch pulls, and crash clearing.' },
      { label: 'Jump Start & Battery Service', slug: '/jump-start-battery-service/', description: 'High-output jump starts and mobile battery checks.' },
      { label: 'Flat Tire Change', slug: '/flat-tire-change/', description: 'Safe roadside spare installation and torque checks.' },
      { label: 'Lockout Service', slug: '/lockout-service/', description: 'Non-destructive entry for keys locked inside cabins.' },
      { label: 'Fuel Delivery', slug: '/fuel-delivery/', description: 'Emergency gasoline and diesel drops when you run dry.' },
      { label: 'Fleet & Commercial Accounts', slug: '/fleet-commercial-towing/', description: 'Priority dispatch contracts and billing for local fleets.' },
    ],
    ctaHeading: 'Not Sure Which Service You Need? Ask Dispatch',
    ctaSubtext: 'Describe your vehicle and issue in 30 seconds at (614) 555-0194. We assign the exact right truck immediately.',
  },

  {
    id: 4,
    name: 'Emergency Towing',
    slug: '/emergency-towing/',
    category: 'towing',
    heroType: 'E',
    imageKey: 'emergency',
    metaTitle: '24 Hour Towing Service | Ironhook Towing',
    metaDescription:
      'Stranded and need a 24 hour towing service now? Call (614) 555-0194 for urgent emergency tow truck dispatch in Columbus, OH with honest ETAs.',
    primaryKeyword: '24 hour towing service',
    secondaryKeywords: ['emergency tow truck near me', 'tow truck now', 'highway breakdown towing'],
    schemaType: 'Service',
    breadcrumbs: [
      { label: 'Home', slug: '/' },
      { label: 'Services', slug: '/services/' },
      { label: 'Emergency Towing', slug: '/emergency-towing/' },
    ],
    h1: 'Emergency 24 Hour Towing Service in Columbus, OH',
    heroKicker: 'Priority Breakdown Dispatch',
    heroSubtitle:
      'When your engine quits on an interstate shoulder, stalls at an intersection, or overheats after midnight, call (614) 555-0194 for immediate emergency tow truck deployment and direct scene protection.',
    heroStats: [
      { label: 'Dispatch Status', value: 'OPEN 24/7', note: 'Live human operator' },
      { label: 'Target ETA', value: SITE.averageResponseTime, note: 'Traffic dependent' },
      { label: 'Primary Unit', value: 'Flatbed / Lift', note: 'Safety-lit trucks' },
    ],
    quickAnswerQuestion: 'How do I request a 24 hour towing service for an urgent breakdown?',
    quickAnswerText:
      'First turn on your hazard lights and move safely away from moving traffic behind a guardrail if available. Call (614) 555-0194 directly to request an urgent tow truck now. Give our dispatcher your mile marker, cross street, or exit sign plus your vehicle type and destination so we immediately dispatch the closest available truck with an upfront quote.',
    explanationHeading: 'Rapid Response From Our 24 Hour Towing Service',
    explanationParagraphs: [
      'Breakdowns rarely wait for clear weather or open shop hours. A radiator hose bursts on a Friday commute, a starter fails in a dim office lot at 11:00 PM, or heavy rain turns a routine stall into a high-stress shoulder hazard. Our 24 hour towing service exists specifically for urgent, unscheduled moments where rapid scene arrival and calm operator judgment matter most.',
      'Priority dispatch begins the second you call. Rather than putting you on hold while searching regional spreadsheets, our local desk locates the nearest available truck equipped with high-visibility amber lightbars, traffic cones, wheel dollies, and winch lines. We pay special attention to live-lane stalls, blind curves, bridges, and extreme heat or freezing temperatures where waiting outside a vehicle becomes dangerous quickly.',
      'Once on scene, your operator prioritizes personal safety before attaching a single strap. After verifying everyone is clear of passing traffic, the driver loads your vehicle onto a hydraulic flatbed or wheel-lift, secures all four anchor points, and transports your vehicle straight to your chosen repair shop, home driveway, or secure drop lot while keeping you updated.',
    ],
    processHeading: 'What Happens When You Call for an Emergency Tow Truck',
    processIntro:
      'Knowing these four steps keeps you calm and safe while waiting for our truck.',
    processSteps: [
      { number: '01', title: 'Secure Yourself First', detail: 'Engage hazard lights, steer as far onto the right shoulder as possible, and step well away from oncoming traffic if safe.', icon: 'shield' },
      { number: '02', title: 'Call (614) 555-0194 With Landmarks', detail: 'Share highway direction, nearest exit or milepost, street sign, vehicle color, and whether passengers or children are on scene.', icon: 'phone' },
      { number: '03', title: 'Immediate Unit Dispatch', detail: 'We assign the nearest equipped truck, confirm the estimated arrival time, and review your clear upfront towing rate.', icon: 'clock' },
      { number: '04', title: 'Lit Arrival & Direct Transport', detail: 'Your operator arrives with amber beacons active, loads quickly without vehicle damage, and delivers to your chosen location.', icon: 'truck' },
    ],
    benefitsHeading: 'Built for High-Stress Breakdowns Day or Night',
    benefits: [
      { title: 'True Overnight Staffing', body: 'Real dispatchers handle 2:00 AM calls just as promptly as noon calls—no rollover answering machine telling you to call back tomorrow.', metricLabel: '365 Days' },
      { title: 'High-Visibility Scene Lighting', body: 'Trucks carry bright amber lightbars, rear work floods, and reflective safety gear for poor visibility and storm conditions.', metricLabel: 'Safety Lit' },
      { title: 'Fast Location Pinpointing', body: 'Use your smartphone map pin, highway exit numbers, or nearby business names so drivers locate you with zero wasted laps.', metricLabel: 'Pin Ready' },
      { title: 'Direct-to-Shop Night Drops', body: 'If repair shops are closed, we safely unload inside designated lots and place keys inside their drop box per instructions.', metricLabel: 'Night Drops' },
      { title: 'Damage-Free Wheel Loading', body: 'Modern hydraulic rollbacks prevent drivetrain stress on AWD, hybrid, electric, and low-clearance cars even in urgent clearings.', metricLabel: 'Zero Drag' },
      { title: 'Clear Insurance Receipts', body: 'Immediate itemized invoices help you claim roadside reimbursement from your insurer without chasing paperwork later.', metricLabel: 'Claim Ready' },
    ],
    tableHeading: 'Emergency Situations We Handle Around the Clock',
    tableIntro:
      'Review urgent roadside triggers and how our dispatch team prioritizes each call type.',
    tableHeaders: ['Emergency Situation', 'Priority Handling', 'Recommended Equipment', 'Important Safety Tip'],
    tableRows: [
      { label: 'Live-Lane Stall / Highway Shoulder', col1: 'Top Priority', col2: 'Amber-lit flatbed / lift', col3: 'Call 911 if traffic cannot pass safely' },
      { label: 'Engine Overheating / Smoke', col1: 'Urgent', col2: 'Rollback flatbed', col3: 'Turn engine off; do not open hot radiator cap' },
      { label: 'Severe Tire Blowout (No Spare)', col1: 'Urgent', col2: 'Flatbed with deck winch', col3: 'Do not drive on rim across busy lanes' },
      { label: 'Sudden Transmission Failure', col1: 'Standard Urgent', col2: 'Rollback flatbed', col3: 'Shift to Neutral only when parked level' },
      { label: 'Late-Night Parking Lot No-Start', col1: 'Standard Urgent', col2: 'Roadside van or flatbed', col3: 'Wait inside locked car in lit area if safe' },
      { label: 'Storm / Flooded Roadway Stall', col1: 'Weather Priority', col2: 'Winch-equipped flatbed', col3: 'Never restart a flooded engine' },
    ],
    localHeading: 'Emergency Highway & Arterial Coverage in Columbus, OH',
    localParagraphs: [
      'Most urgent breakdowns happen along busy commuter merges, construction tapers, and unlit edge roads linking Columbus, OH with Dublin, Westerville, and Grove City. Staging trucks near major intersections keeps response paths direct when minute-by-minute visibility matters.',
      'Whether you stalled leaving a downtown event or ran into mechanical failure on an early-morning freight bypass, our operators know the safest turnaround exits and closest 24-hour service hubs so you never sit exposed longer than necessary.',
    ],
    localHighlights: [
      { label: 'Emergency Hotline', detail: '(614) 555-0194 (24/7)' },
      { label: 'Average Response', detail: SITE.averageResponseTime },
      { label: 'Primary Corridor', detail: 'Columbus, OH metro highways' },
      { label: 'Surrounding Cities', detail: 'Dublin, Westerville, Grove City' },
    ],
    reviewsHeading: 'Emergency Towing Customer Reviews',
    reviewsIntro: 'Insert verified customer stories from late-night, storm, or highway breakdown rescues here.',
    reviews: [
      { id: 'emg-r1', sourceLabel: 'Google Review', quote: 'Alternator quit after dark on I-71 near Stringtown Rd. Having those yellow beacons positioned behind me on the shoulder was a massive relief.', author: 'Owen H.', vehicleOrService: 'Emergency Highway Tow', location: 'Columbus, OH' },
      { id: 'emg-r2', sourceLabel: 'Google Review', quote: 'Engine started overheating fast in the left lane. Dispatch stayed on the line until I pulled over safely and had a truck moving toward my exit right away.', author: 'Priya N.', vehicleOrService: '24/7 Breakdown Tow', location: 'Dublin' },
      { id: 'emg-r3', sourceLabel: 'Google Review', quote: 'Broke down at 2 a.m. coming back from a late shift in Westerville. Fair after-hours rate explained upfront and paid right on the driver tablet.', author: 'Caleb T.', vehicleOrService: 'After-Hours Flatbed', location: 'Westerville' },
    ],
    faqHeading: 'Emergency Towing Frequently Asked Questions',
    faqs: [
      { question: 'Should I call 911 or a tow truck first after a highway breakdown?', answer: 'Call 911 immediately if your vehicle sits inside an active travel lane, someone is injured, smoke or fire is visible, or a collision occurred. Once law enforcement confirms safety or directs clearing, call (614) 555-0194 so our emergency tow truck responds directly to your lane position.' },
      { question: 'Is 24 hour towing service more expensive at night?', answer: 'Many towing companies charge a modest after-hours dispatch differential for overnight, weekend, or holiday calls to keep operators staffed around the clock. We always state any applicable after-hours rate clearly during your phone call before sending the truck—never as a surprise bill after unloading.' },
      { question: 'Can you stay on the phone while I wait in an unsafe spot?', answer: 'Our dispatch desk prioritizes safety checks on every emergency call. While our operator routes toward your pin, let us know if you feel unsafe or if traffic passes close to your shoulder. For immediate physical danger, always stay in touch with local 911 dispatch simultaneously.' },
      { question: 'What if I do not know the exact street address?', answer: 'No problem. Share your highway name, direction of travel, last exit passed, nearby mile marker, or a visible store sign. You can also check your phone maps app for GPS coordinates and read them directly to our dispatcher at (614) 555-0194.' },
      { question: 'Can you tow my car straight to my driveway after hours?', answer: 'Yes. If your trusted repair shop is closed overnight, we frequently tow directly to your home driveway or residential curb (checking HOA or street parking rules first) so your vehicle sits securely until morning.' },
    ],
    relatedHeading: 'Related Urgent Towing & Recovery Services',
    relatedLinks: [
      { label: 'Flatbed Towing', slug: '/flatbed-towing/', description: 'Safe full-deck transport for AWD, EV, and low-clearance breakdowns.' },
      { label: 'Accident Recovery & Winching', slug: '/accident-recovery-winching/', description: 'Extraction from ditches, embankments, medians, and crash scenes.' },
      { label: 'Roadside Assistance Hub', slug: '/roadside-assistance/', description: 'Check if a fast jump start, tire swap, or fuel drop solves your issue.' },
      { label: 'Towing Prices Guide', slug: '/towing-prices/', description: 'Review typical hookup, mileage, and after-hours pricing factors.' },
    ],
    ctaHeading: 'Need an Emergency Tow Truck Now?',
    ctaSubtext: 'Call (614) 555-0194 immediately for 24/7 dispatch across Columbus, OH, Dublin, Westerville, and Grove City.',
  },

  {
    id: 5,
    name: 'Flatbed Towing',
    slug: '/flatbed-towing/',
    category: 'towing',
    heroType: 'B',
    imageKey: 'flatbed',
    metaTitle: 'Flatbed Towing Service | Ironhook Towing',
    metaDescription:
      'Protect your AWD, EV, or luxury vehicle with our flatbed towing service in Columbus, OH. Damage-free rollback loading 24/7. Call (614) 555-0194.',
    primaryKeyword: 'flatbed towing service',
    secondaryKeywords: ['flatbed tow truck near me', 'luxury and AWD car towing', 'rollback towing'],
    schemaType: 'Service',
    breadcrumbs: [
      { label: 'Home', slug: '/' },
      { label: 'Services', slug: '/services/' },
      { label: 'Flatbed Towing', slug: '/flatbed-towing/' },
    ],
    h1: 'Flatbed Towing Service for AWD, EV & Luxury Cars',
    heroKicker: 'Rollback Zero-Drag Transport',
    heroSubtitle:
      'All four tires completely off the road. Low-angle aluminum rollback decks, soft nylon wheel straps, and trained operators serving Columbus, OH around the clock.',
    heroStats: [
      { label: 'Deck Protection', value: '4 Wheels Off', note: 'Zero road drag' },
      { label: 'Best For', value: 'AWD / EV / Low', note: 'Drivetrain safe' },
      { label: 'Availability', value: '24/7 Rollback', note: 'Local & regional' },
    ],
    quickAnswerQuestion: 'When should I request a flatbed towing service instead of a wheel-lift?',
    quickAnswerText:
      'Choose a flatbed towing service for all-wheel-drive or 4WD vehicles, electric cars, hybrids, low-clearance sports cars, classic collectibles, vehicles with broken suspension, or long-distance trips. Keeping all four wheels elevated on a hydraulic steel or aluminum deck eliminates transmission wear, differential heat, bumper scraping, and road debris exposure.',
    explanationHeading: 'Why Our Flatbed Towing Service Protects Modern Vehicles',
    explanationParagraphs: [
      'Today’s vehicles pack sensitive mechanical and electronic assemblies close to the road surface: permanent all-wheel-drive differentials, lithium-ion underbody battery packs, low carbon aero splitters, active air suspensions, and multi-sensor front bumpers. Towing those vehicles with two wheels rolling on the asphalt can trigger costly internal drivetrain damage or void manufacturer warranties.',
      'A rollback flatbed towing service eliminates rolling friction completely. Our operator hydraulically slides and tilts the full deck down to a gentle approach angle, attaches a soft synthetic bridle or approved factory recovery eyelet, and smoothly winches your vehicle up into place—using low-clearance race ramps whenever ground clearance is tight. Once seated, four-point over-the-tire straps lock the vehicle down via tire tread contact only, leaving painted rims and suspension geometry untouched.',
      'Flatbeds also excel after severe accidents, seized parking brakes, missing wheels, or dead steering locks where conventional dolly rigs struggle. Polymer skate glides under locked tires allow smooth loading and unloading without gouging asphalt or chewing tire sidewalls.',
    ],
    processHeading: 'Our Damage-Free Rollback Loading Procedure',
    processIntro:
      'Four controlled steps keep bumpers, wheels, and drivetrains spotless from pickup to drop-off.',
    processSteps: [
      { number: '01', title: 'Clearance & Anchor Inspection', detail: 'Operator checks approach slope, spoiler clearance, factory tow-hook port, and underbody battery or exhaust height before tilting the deck.', icon: 'shield' },
      { number: '02', title: 'Low-Angle Deck Deployment', detail: 'Hydraulic deck lowers gently to ground level, supplemented with extended transition ramps for lowered or performance vehicles.', icon: 'truck' },
      { number: '03', title: 'Soft Winch Loading', detail: 'Vehicle is winched smoothly into neutral balance using soft bridle straps or frame skates if wheels are locked or transmission cannot shift.', icon: 'wrench' },
      { number: '04', title: 'Four-Point Tire Tie-Down', detail: 'Safety-yellow nylon wheel straps secure the vehicle strictly across the tires, maintaining clearance around alloy rims and painted bodywork.', icon: 'check' },
    ],
    benefitsHeading: 'Advantages of Dedicated Flatbed Rollback Transport',
    benefits: [
      { title: 'Zero Drivetrain Stress', body: 'AWD transfer cases, EV regenerative motors, and automatic transmissions never spin unlubricated against highway miles.', metricLabel: 'EV & AWD Safe' },
      { title: 'No Metal Hooks on Paint', body: 'We anchor via factory recovery points and over-the-tire nylon baskets instead of steel J-hooks against fragile control arms.', metricLabel: 'Soft Straps' },
      { title: 'Ideal for Luxury & Classics', body: 'Low approach angles and smooth hydraulic tilt protect vintage chrome, splitters, side skirts, and custom coilover setups.', metricLabel: 'Low Angle' },
      { title: 'Handles Locked or Wrecked Cars', body: 'Bent axles, detached tires, and dead electronic shifters ride cleanly on deck glides instead of scraping the pavement.', metricLabel: 'All Conditions' },
      { title: 'Cleaner Long-Distance Hauls', body: 'Keeping your vehicle elevated reduces undercarriage road grime, pebble impact, and rear-bumper exhaust heat on highway stretches.', metricLabel: 'Elevated Ride' },
      { title: 'Approved by Most Automakers', body: 'Most owner manuals for modern AWD, hybrid, and EV models specify flatbed transport as the only warranty-safe towing method.', metricLabel: 'OEM Preferred' },
    ],
    tableHeading: 'Flatbed vs. Wheel-Lift Towing Comparison',
    tableIntro:
      'Use this side-by-side table to decide whether your vehicle requires a rollback flatbed truck.',
    tableHeaders: ['Vehicle / Condition', 'Flatbed Tow', 'Wheel-Lift Tow', 'Recommended Choice'],
    tableRows: [
      { label: 'AWD / 4WD SUVs & Crossovers', col1: 'All 4 tires elevated', col2: 'Requires dollies (extra setup)', col3: 'Flatbed Towing' },
      { label: 'Electric Vehicles (EV) & Hybrids', col1: 'Zero motor regeneration risk', col2: 'Unsafe without full dollies', col3: 'Flatbed Towing' },
      { label: 'Luxury, Classic & Lowered Cars', col1: 'Extended ramps protect bumper', col2: 'Higher scraping angle risk', col3: 'Flatbed Towing' },
      { label: 'Accident / Bent Wheel / Frame Damage', col1: 'Skates lift damaged corner cleanly', col2: 'Unsafe if axle cannot track', col3: 'Flatbed Towing' },
      { label: 'FWD Sedan in Low-Ceiling Garage', col1: 'Deck height may not fit inside', col2: 'Fits under tight 6.5–7 ft beams', col3: 'Wheel-Lift (then Flatbed if long)' },
      { label: 'Long-Distance Moves (30+ miles)', col1: 'Maximum chassis protection', col2: 'Increased tire & road wear', col3: 'Flatbed Towing' },
    ],
    localHeading: 'Flatbed Tow Truck Near Me Across Columbus, OH',
    localParagraphs: [
      'Local drivers searching for a flatbed tow truck near me across Columbus, OH, Dublin, Westerville, and Grove City count on Ironhook Towing for dealership transfers, European luxury service drops, EV charging-station rescues, and driveway-to-shop repairs. Our drivers routinely coordinate directly with dealership service lanes to unload carefully inside marked intake bays.',
      'Need a scheduled flatbed pickup for a classic weekend car or a non-running restoration project? Call (614) 555-0194 to reserve a time slot with clear pickup and drop-off instructions.',
    ],
    localHighlights: [
      { label: 'Flatbed Availability', detail: '24/7 dispatch & scheduled runs' },
      { label: 'Specialty Gear', detail: 'Extended ramps, soft loops & skates' },
      { label: 'Core Areas', detail: 'Columbus, OH, Dublin, Westerville, Grove City' },
      { label: 'Direct Phone', detail: '(614) 555-0194' },
    ],
    reviewsHeading: 'Flatbed Transport Customer Reviews',
    reviewsIntro: 'Replace with verified customer reviews from luxury, EV, AWD, and classic vehicle owners.',
    reviews: [
      { id: 'flt-r1', sourceLabel: 'Google Review', quote: 'First towing company that actually asked if my EV needed transport mode before dispatching a rollback. Used four-point tire straps and zero undercarriage hooks.', author: 'Lydia C.', vehicleOrService: 'EV Flatbed Transport', location: 'Columbus, OH' },
      { id: 'flt-r2', sourceLabel: 'Google Review', quote: 'My lowered coupe clears almost no ramps, yet their operator used deck extensions and timber transitions without brushing the front splitter once.', author: 'Devon R.', vehicleOrService: 'Luxury Flatbed Tow', location: 'Dublin' },
      { id: 'flt-r3', sourceLabel: 'Google Review', quote: 'Dropped my Audi directly at the Sawmill Rd service drive and texted three confirmation photos once the keys hit the drop box.', author: 'Samir A.', vehicleOrService: 'Scheduled Rollback', location: 'Westerville' },
    ],
    faqHeading: 'Flatbed Towing Frequently Asked Questions',
    faqs: [
      { question: 'How much does a flatbed tow cost compared to a standard tow?', answer: 'Flatbed towing typically carries a slightly higher base hookup rate than a basic wheel-lift tow because the hydraulic deck requires larger equipment and additional tie-down time. However, preventing drivetrain or bumper damage saves far more than the small rate difference. Call (614) 555-0194 for an exact quote.' },
      { question: 'Can you load a car with no tow hook or dead battery?', answer: 'Yes. Many modern sedans and electric vehicles hide a screw-in eyelet behind a small bumper cover—if missing, we use approved soft V-bridles around rated lower chassis slots and polymer wheel skates to glide stuck wheels smoothly onto the deck without scraping.' },
      { question: 'Will flatbed straps scratch my alloy rims?', answer: 'We use soft nylon over-the-tire wheel straps and padded sleeves rather than bare steel chains near your wheel spokes. Positioning tension against tire tread and approved frame anchor points protects custom powder-coated, chrome, and machined alloy finishes during transport.' },
      { question: 'Can a flatbed tow truck fit inside a residential driveway?', answer: 'Most rollback flatbeds handle standard residential driveways easily, though steep hills, narrow alley turns, or low-hanging tree branches can restrict full deck tilting. Mention tight gates, sharp bends, or low branches when calling so our driver positions safely at the curb if necessary.' },
      { question: 'Is flatbed towing safe for electric vehicles with low range?', answer: 'Yes. EVs such as Tesla, Rivian, Hyundai Ioniq, and Ford Mustang Mach-E models require flatbed transport with all four tires off the road to prevent spinning permanent-magnet motors without cooling flow. We tow stranded EVs directly to fast-charging stations, homes, or certified service centers.' },
    ],
    relatedHeading: 'More Specialized Transport Services',
    relatedLinks: [
      { label: 'Emergency Towing', slug: '/emergency-towing/', description: 'Urgent 24/7 dispatch when your car breaks down unexpectedly.' },
      { label: 'Long-Distance Towing', slug: '/long-distance-towing/', description: 'Dedicated flatbed transport across counties and state lines.' },
      { label: 'Motorcycle Towing', slug: '/motorcycle-towing/', description: 'Wheel-chock flatbed hauling tailored for two- and three-wheel bikes.' },
      { label: 'Accident Recovery & Winching', slug: '/accident-recovery-winching/', description: 'Controlled extraction before loading onto our hydraulic deck.' },
    ],
    ctaHeading: 'Book a Damage-Free Flatbed Tow Now',
    ctaSubtext: 'Protect your AWD, EV, or specialty vehicle with soft-strap rollback transport. Call (614) 555-0194 24/7.',
  },
];
