import React from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  alpha,
  Divider,
  Button,
  Chip,
  Link,
} from "@mui/material";
import GavelRoundedIcon from "@mui/icons-material/GavelRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import HandshakeRoundedIcon from "@mui/icons-material/HandshakeRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import BalanceRoundedIcon from "@mui/icons-material/BalanceRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { useCustomTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

const M3_EXPRESSIVE_PALETTE = {
  amber: {
    accent: "#f5d397",
    ambientGradient: "radial-gradient(ellipse at 80% 30%, rgba(110, 75, 0, 0.55) 0%, #09090b 75%)",
    light: { bg: "#FFDEA5", text: "#271900", container: "#FFF2D9", onContainer: "#765B00", badgeBg: "#F0CA85" },
    dark: { bg: "#ffefbe", text: "#271900", container: "#fff5e2", onContainer: "#d99f17", badgeBg: "#594300" },
  },
  blue: {
    accent: "#88b7f0",
    light: { bg: "#D7E3FF", text: "#001B3F", container: "#EEF2FF", onContainer: "#004785", badgeBg: "#BACDF8" },
    dark: { bg: "#d3e7ff", text: "#203362", container: "#e2f0ff", onContainer: "#457ed8", badgeBg: "#003F7D" },
  },
  emerald: {
    accent: "#8cefcb",
    light: { bg: "#A6F5BA", text: "#00210E", container: "#DBFCE3", onContainer: "#006D37" },
    dark: { bg: "#b6ffd7", text: "#21542e", container: "#e4fff0", onContainer: "#17c14d" },
  },
  purple: {
    accent: "#c8b6ff",
    light: { bg: "#EBDCFF", text: "#25005A", container: "#F6EEFF", onContainer: "#6940A5" },
    dark: { bg: "#e2d1ff", text: "#44236f", container: "#ecdeff", onContainer: "#a473ff" },
  },
  orange: {
    accent: "#ffd6b4",
    light: { bg: "#FFDBCA", text: "#341000", container: "#FFECE2", onContainer: "#984013" },
    dark: { bg: "#ffdac5", text: "#703e26", container: "#ffeae2", onContainer: "#fb712c" },
  },
};

const termsPillars = [
  {
    icon: VerifiedUserRoundedIcon,
    title: "18+ Eligibility & Accounts",
    desc: "You must be at least 18 years old with legal capacity to use BunkMates, safeguard your credentials, and maintain accurate account information.",
    palette: M3_EXPRESSIVE_PALETTE.blue,
  },
  {
    icon: HandshakeRoundedIcon,
    title: "Platform & Marketplace Role",
    desc: "BunkMates is a technology platform and marketplace facilitator; independent Providers supply and remain responsible for underlying travel services.",
    palette: M3_EXPRESSIVE_PALETTE.emerald,
  },
  {
    icon: ShieldRoundedIcon,
    title: "Safety & Risk Assumption",
    desc: "Travel and offline meetups involve inherent risks. Users exercise independent judgment and release BunkMates from offline physical harm claims as stated in Section 40.",
    palette: M3_EXPRESSIVE_PALETTE.purple,
  },
  {
    icon: BalanceRoundedIcon,
    title: "Indian Law & Grievance Desk",
    desc: "Governed by the laws of India with arbitration seated in Chittorgarh, Rajasthan and a dedicated Grievance Officer under Section 64.",
    palette: M3_EXPRESSIVE_PALETTE.orange,
  },
];

const QUICK_JUMP_PARTS = [
  { label: "1–12 Core & Accounts", targetId: "tos-section-1" },
  { label: "13–21 Content & Listings", targetId: "tos-section-13" },
  { label: "22–36 Bookings & Reviews", targetId: "tos-section-22" },
  { label: "37–49 AI, Location & Safety", targetId: "tos-section-37" },
  { label: "50–64 Liability, Arbitration & Sec. 64", targetId: "tos-section-50" },
];

const TERMS_SECTIONS = [
  {
    number: 1,
    title: "Introduction",
    paragraphs: [
      "Welcome to BunkMates.",
      'These Terms of Service ("Terms") govern your access to and use of BunkMates, including the BunkMates website, web application, mobile application, marketplace, communication features, trip-management tools, and other related services (collectively, the "Service").',
      "BunkMates is a travel, trip-planning, social collaboration, and marketplace platform that enables users to discover and organize travel, connect with other travelers, create and participate in trips, share content, communicate with other users, and, where enabled, discover, book, and purchase travel-related services offered by independent providers.",
      "By creating an account, accessing, or using BunkMates, you acknowledge that you have read, understood, and agree to these Terms.",
      "These Terms should be read together with:",
    ],
    points: [
      "1. the BunkMates Privacy Policy;",
      "2. the BunkMates Community Guidelines;",
      "3. the BunkMates Copyright & Intellectual Property Policy;",
      "4. the BunkMates Cookie & Tracking Policy; and",
      "5. the BunkMates Safety Policy.",
    ],
    closing: [
      "These documents collectively form the BunkMates legal framework where applicable.",
      "If you do not agree to these Terms, you must not use the Service.",
    ],
  },
  {
    number: 2,
    title: "Eligibility",
    paragraphs: [
      "You must be at least 18 years old to create an account or use BunkMates.",
      "By using the Service, you represent and warrant that:",
    ],
    points: [
      "a. you are at least 18 years old;",
      "b. you have the legal capacity and authority to enter into these Terms;",
      "c. the information you provide to BunkMates is accurate and not misleading;",
      "d. you have not been previously suspended or permanently removed from BunkMates for a serious violation of these Terms, unless BunkMates has expressly authorized you to return; and",
      "e. your use of the Service complies with applicable laws and regulations.",
    ],
    closing: [
      "BunkMates may request reasonable information or take reasonable measures where necessary to verify eligibility, prevent fraud, protect users, or comply with applicable law.",
    ],
  },
  {
    number: 3,
    title: "The BunkMates Service",
    paragraphs: ["BunkMates may provide functionality including:"],
    points: [
      "creation and management of trips;",
      "public and private trips;",
      "trip discovery;",
      "itinerary planning;",
      "AI-assisted itinerary and travel planning;",
      "destination information;",
      "weather and air-quality information;",
      "maps and location-based recommendations;",
      "expense recording and splitting;",
      "group communication;",
      "direct messaging;",
      "voice communication;",
      "photo and video sharing;",
      "public and private profiles;",
      "discovery of other users;",
      "public-trip participation;",
      "travel-related listings;",
      "tours and experiences;",
      "accommodation listings;",
      "guide services;",
      "paid user-created trips;",
      "bookings and reservations;",
      "payments;",
      "provider payouts;",
      "reviews and ratings; and",
      "other functionality introduced by BunkMates from time to time.",
    ],
    closing: [
      "Not all features are necessarily available in every jurisdiction or at all times.",
      "BunkMates may add, modify, suspend, restrict, or discontinue features where reasonably necessary for business, technical, legal, security, or safety reasons.",
    ],
  },
  {
    number: 4,
    title: "BunkMates' Role",
    paragraphs: [
      "BunkMates is a technology platform and marketplace facilitator.",
      "Unless expressly stated otherwise for a particular service, BunkMates does not itself provide:",
    ],
    points: [
      "transportation;",
      "accommodation;",
      "tour-guide services;",
      "travel packages;",
      "activities;",
      "excursions;",
      "insurance;",
      "medical services;",
      "emergency services; or",
      "other underlying travel services offered by independent Providers.",
    ],
    closing: [
      "BunkMates facilitates interactions and transactions between users and independent Providers.",
      "The underlying service is generally supplied by the Provider identified in the relevant Listing.",
    ],
  },
  {
    number: 5,
    title: "Definitions",
    paragraphs: ["For these Terms:"],
    points: [
      '"Traveler" means a user who accesses BunkMates to discover, communicate about, join, or purchase travel-related services.',
      '"Host" means a user who creates or administers a trip on BunkMates.',
      '"Provider" means a person or business offering a paid trip, tour, accommodation, guide service, activity, experience, or other travel-related service through BunkMates.',
      '"Organizer" means a Host or Provider responsible for organizing or offering a trip or service.',
      '"Listing" means a trip, tour, accommodation, activity, experience, package, or other service made available through the BunkMates marketplace.',
      '"Booking" means a confirmed reservation or purchase of a Listing through the Service.',
      '"User Content" means content submitted, uploaded, transmitted, created, or shared by users through BunkMates.',
      '"Platform Fee" means a fee charged by BunkMates for providing marketplace or other platform services.',
      '"Commission" means an amount charged or retained by BunkMates from a transaction with a Provider according to the applicable commercial arrangement.',
    ],
  },
  {
    number: 6,
    title: "Accounts",
    paragraphs: [
      "Certain features require an account. Supported authentication methods may include Google Sign-In, email/password authentication, username-based authentication, and other authentication methods introduced by BunkMates.",
      "You are responsible for:",
    ],
    points: [
      "maintaining the security of your account;",
      "protecting your credentials;",
      "ensuring information associated with your account remains accurate; and",
      "notifying BunkMates if you reasonably believe your account has been compromised.",
    ],
    closing: [
      "You must not: impersonate another person; use another person's account without authorization; create fraudulent accounts; create accounts to evade restrictions; or provide false identity information for an unlawful or deceptive purpose.",
    ],
  },
  {
    number: 7,
    title: "Public and Private Profiles",
    paragraphs: [
      "BunkMates may allow you to control the visibility of your profile. Depending on your settings, a public profile may display:",
    ],
    points: [
      "username;",
      "name;",
      "profile photograph;",
      "biography; and",
      "other information that you intentionally designate as public.",
    ],
    closing: [
      "You are responsible for deciding what personal information you make publicly accessible.",
      "A public profile does not constitute an endorsement, verification, or guarantee of the identity, character, qualifications, or intentions of the person operating that profile.",
    ],
  },
  {
    number: 8,
    title: "Trips",
    paragraphs: [
      "BunkMates allows users to create and participate in trips. Trips may be private or public.",
      "A Host may have administrative controls over a trip, including managing participants, settings, invitations, and other trip functionality made available by BunkMates.",
      "A Host or trip administrator acts independently and does not represent BunkMates merely by administering a trip.",
    ],
  },
  {
    number: 9,
    title: "Public Trips",
    paragraphs: [
      "A public trip may be discoverable by other BunkMates users. Depending on the Host's settings and the applicable functionality, public-trip information may include:",
    ],
    points: [
      "destination;",
      "dates;",
      "Host;",
      "participant count;",
      "current participants;",
      "itinerary;",
      "expenses;",
      "entry fees;",
      "trip descriptions; and",
      "other information designated as public.",
    ],
    closing: [
      "Users should carefully consider whether publishing travel dates, destinations, itineraries, participant information, or other travel plans could affect their privacy or safety.",
      "BunkMates does not guarantee the identity, reliability, safety, qualifications, or conduct of any Host or participant.",
    ],
  },
  {
    number: 10,
    title: "Joining Public Trips",
    paragraphs: [
      "A Traveler may discover a public trip and submit a request to join. Where approval is required:",
      "Submitting a request does not itself create a confirmed membership or booking. The request becomes effective only when approved by the applicable Host or authorized Organizer.",
      "Joining a public trip may involve interacting with people whom you have not previously met. You are responsible for independently deciding whether participation is appropriate for you.",
    ],
  },
  {
    number: 11,
    title: "User-to-User Communication",
    paragraphs: [
      "BunkMates may enable users to discover one another using usernames and request communication. Where applicable, communication requests must be accepted by the recipient before direct communication is enabled.",
      "Communication features may include:",
    ],
    points: [
      "direct messages;",
      "group chats;",
      "voice communication;",
      "media sharing; and",
      "other communication functionality.",
    ],
    closing: ["Users must comply with the Community Guidelines when using these features."],
  },
  {
    number: 12,
    title: "Reporting and Blocking",
    paragraphs: [
      "BunkMates provides in-app mechanisms for reporting users and content and blocking users. Depending on the feature, users may report messages, users, profiles, trips, photographs, videos, listings, and other User Content.",
      "Reports may be reviewed and may result in:",
    ],
    points: [
      "content removal;",
      "feature restrictions;",
      "warnings;",
      "account suspension;",
      "account termination; or",
      "other appropriate action.",
    ],
    closing: [
      "BunkMates does not guarantee that every report will result in removal or a particular outcome.",
      "False, malicious, retaliatory, or abusive reporting may itself violate these Terms.",
      "BunkMates maintains moderation procedures appropriate to the type and scale of User Content hosted on the Service.",
    ],
  },
  {
    number: 13,
    title: "User Content",
    paragraphs: [
      "Users may submit photographs, videos, text, messages, trip information, itineraries, notes, reviews, profile information, listings, and other content.",
      "You retain ownership of intellectual-property rights that you lawfully own in your User Content.",
      "By submitting User Content to BunkMates, you grant BunkMates a worldwide, non-exclusive, royalty-free license to host, store, reproduce, process, adapt as technically necessary, transmit, display, distribute to authorized recipients, and otherwise use that User Content as reasonably necessary to:",
    ],
    points: [
      "operate the Service;",
      "provide requested functionality;",
      "facilitate sharing;",
      "maintain security;",
      "perform moderation;",
      "create backups;",
      "improve and develop the Service;",
      "prevent abuse and fraud; and",
      "comply with applicable law.",
    ],
    closing: ["This license does not transfer ownership of your User Content to BunkMates."],
  },
  {
    number: 14,
    title: "Shared Media",
    paragraphs: [
      "When you share photographs, videos, or other media with a trip, group, or other users, those authorized recipients may be able to view, access, save, download, screenshot, forward, or otherwise retain copies depending on the functionality available to them.",
      "You should not upload media to BunkMates if you do not want authorized recipients to obtain or retain a copy.",
      "Deleting content from BunkMates does not necessarily delete copies previously downloaded or independently retained by other users.",
    ],
  },
  {
    number: 15,
    title: "User Content Responsibilities",
    paragraphs: [
      "You represent that you have the rights and permissions necessary to submit your User Content. You must not submit content that:",
    ],
    points: [
      "is unlawful;",
      "infringes intellectual-property rights;",
      "violates privacy rights;",
      "contains malicious software;",
      "facilitates fraud;",
      "impersonates another person;",
      "contains threats or harassment;",
      "exploits or endangers children;",
      "contains non-consensual intimate material;",
      "facilitates stalking or doxxing;",
      "promotes illegal activity; or",
      "otherwise violates the Community Guidelines.",
    ],
    closing: [
      "You are responsible for obtaining appropriate permissions before uploading identifiable images, recordings, or personal information relating to other individuals.",
    ],
  },
  {
    number: 16,
    title: "Marketplace",
    paragraphs: [
      "BunkMates may operate a marketplace through which Providers can offer Listings to Travelers. Listings may include:",
    ],
    points: [
      "user-created paid trips;",
      "organized tours;",
      "accommodation;",
      "local guide services;",
      "activities;",
      "experiences;",
      "excursions;",
      "travel packages offered by independent Providers; and",
      "other travel-related services permitted by BunkMates.",
    ],
    closing: ["BunkMates may determine which categories, Providers, Listings, and services are eligible to use the marketplace."],
  },
  {
    number: 17,
    title: "Independent Providers",
    paragraphs: ["Providers are independent third parties. Unless expressly stated otherwise:"],
    points: [
      "Providers are not employees of BunkMates;",
      "Providers are not agents of BunkMates;",
      "Providers are not representatives of BunkMates;",
      "Providers are not joint venturers with BunkMates; and",
      "a Provider's Listing does not constitute an endorsement by BunkMates.",
    ],
    closing: ["A Provider is responsible for the actual service it offers and supplies."],
  },
  {
    number: 18,
    title: "User-Created Paid Trips",
    paragraphs: [
      "A BunkMates user may create a public trip and, where the functionality is enabled, charge participants a fee. By creating a paid trip, the Organizer represents that:",
    ],
    points: [
      "1. the Organizer has the right to organize and offer the trip;",
      "2. the information provided is accurate;",
      "3. the price and applicable fees are accurately disclosed;",
      "4. the Organizer will comply with applicable laws;",
      "5. the Organizer will obtain required permits, licences, registrations, approvals, insurance, and authorizations where applicable;",
      "6. the Organizer will accurately describe what participants receive; and",
      "7. the Organizer will honor confirmed bookings subject to the disclosed cancellation terms and applicable law.",
    ],
    closing: [
      "BunkMates does not represent that a user permitted to create a paid trip is a licensed professional travel operator unless BunkMates expressly states that such verification has occurred.",
    ],
  },
  {
    number: 19,
    title: "Professional Providers",
    paragraphs: [
      "Providers offering tours, accommodation, transportation, guiding services, activities, or other regulated services are responsible for obtaining and maintaining all licences, permits, registrations, insurance, safety approvals, tax registrations, and other authorizations required for their activities.",
      "Providers must not list services they are legally prohibited from providing.",
      "BunkMates may request documentation or information reasonably necessary to verify eligibility, identity, business information, or regulatory status.",
    ],
  },
  {
    number: 20,
    title: "Listings",
    paragraphs: [
      "Providers must ensure that Listings are accurate, complete, current, and not misleading. Where applicable, Listings should clearly disclose:",
    ],
    points: [
      "Provider identity, service description, destination, date, duration, and capacity;",
      "price, taxes and applicable charges, inclusions, and exclusions;",
      "accommodation, transportation, entry fees, and meeting arrangements;",
      "cancellation terms and refund terms;",
      "eligibility restrictions and material safety requirements; and",
      "other information reasonably necessary for an informed purchasing decision.",
    ],
  },
  {
    number: 21,
    title: "Listing Content and Accuracy",
    paragraphs: ["Providers must not:"],
    points: [
      "make false claims;",
      "use misleading photographs;",
      "misrepresent availability;",
      "manipulate ratings;",
      "conceal material restrictions;",
      "advertise unavailable services;",
      "misrepresent qualifications;",
      "falsely claim government or BunkMates endorsement; or",
      "otherwise mislead Travelers.",
    ],
    closing: ["BunkMates may remove or restrict Listings that violate these Terms, applicable law, or marketplace standards."],
  },
  {
    number: 22,
    title: "Bookings",
    paragraphs: [
      "Where booking functionality is enabled, the applicable Listing will specify the process for requesting or confirming a booking. A Booking becomes confirmed only when the conditions specified by BunkMates and/or the Provider have been satisfied.",
      "Depending on the Listing, confirmation may require:",
    ],
    points: [
      "Provider acceptance;",
      "successful payment authorization;",
      "successful payment;",
      "availability confirmation; or",
      "another stated condition.",
    ],
    closing: ["The applicable Booking terms will be displayed to the Traveler before the transaction where required."],
  },
  {
    number: 23,
    title: "Payments",
    paragraphs: [
      "Where payment functionality is enabled, BunkMates may facilitate payments for Listings through BunkMates or third-party payment service providers. Available payment methods, currencies, applicable fees, taxes, payment-processing charges, and other transaction terms will be disclosed where applicable before or during checkout.",
      "BunkMates does not guarantee that every payment method will always be available. A payment may be declined, reversed, suspended, or delayed because of:",
    ],
    points: [
      "payment-provider decisions;",
      "fraud prevention and security controls;",
      "insufficient funds;",
      "technical failures;",
      "regulatory requirements; or",
      "other circumstances outside BunkMates' reasonable control.",
    ],
  },
  {
    number: 24,
    title: "Payment Providers",
    paragraphs: [
      "Payments may be processed by third-party payment service providers. You may be required to accept the payment provider's terms and privacy practices.",
      "BunkMates may receive information necessary to confirm and administer transactions, but payment credentials may be processed directly by the relevant payment provider depending on the payment architecture.",
    ],
  },
  {
    number: 25,
    title: "Platform Fees and Commissions",
    paragraphs: [
      "BunkMates may earn revenue through commissions, platform fees, booking fees, listing fees, service fees, payment-related fees, promotional fees, or other charges disclosed through the Service.",
      "Applicable fees will be disclosed to the relevant party before they become payable or will be governed by applicable Provider terms.",
      "Where technically supported, BunkMates may deduct applicable commissions and platform fees from amounts otherwise payable to a Provider. BunkMates may change its fees prospectively by providing reasonable notice where required by applicable law or contractual arrangements.",
    ],
  },
  {
    number: 26,
    title: "Provider Payouts",
    paragraphs: ["Where Providers are entitled to receive funds from completed or confirmed transactions, payouts may be subject to:"],
    points: [
      "applicable platform fees and commissions;",
      "refunds, chargebacks, and fraud investigations;",
      "payment-provider requirements;",
      "applicable taxes or withholding;",
      "regulatory requirements; and",
      "other adjustments permitted under these Terms.",
    ],
    closing: [
      "The timing and method of Provider payouts will depend on the applicable payment architecture and Provider arrangements.",
      "BunkMates does not guarantee a particular payout date where delays arise from payment processors, banks, fraud controls, regulatory requirements, or other circumstances outside BunkMates' reasonable control.",
    ],
  },
  {
    number: 27,
    title: "Taxes",
    paragraphs: [
      "Providers are responsible for determining and complying with taxes applicable to the services they supply, including applicable GST and other tax obligations, except to the extent applicable law requires BunkMates to collect, withhold, report, or pay a tax or amount in connection with a transaction.",
      "BunkMates is separately responsible for its own taxes arising from its business and platform revenue. BunkMates may request tax information from Providers where reasonably necessary for legal or regulatory purposes.",
    ],
  },
  {
    number: 28,
    title: "Cancellations",
    paragraphs: [
      "Listings may have different cancellation policies. The applicable cancellation policy should be presented to the Traveler before completing a Booking where required. Cancellation rights may depend on:",
    ],
    points: [
      "who cancels and when cancellation occurs;",
      "the Listing's disclosed policy;",
      "whether the service has commenced;",
      "applicable law;",
      "force majeure circumstances; and",
      "other circumstances stated in the Listing.",
    ],
  },
  {
    number: 29,
    title: "Provider Cancellation",
    paragraphs: [
      "If a Provider cancels a confirmed Booking, BunkMates may, depending on the circumstances and payment architecture: facilitate a refund; offer alternative arrangements; suspend the Listing; restrict the Provider's account; apply contractual consequences; or take other appropriate action.",
      "Nothing in these Terms guarantees that an alternative service will be available.",
    ],
  },
  {
    number: 30,
    title: "Traveler Cancellation",
    paragraphs: [
      "Where permitted by the applicable Listing and law, a Traveler may cancel a Booking subject to the cancellation and refund terms disclosed before purchase.",
      "Any applicable cancellation charges will be disclosed through the relevant Listing or checkout process.",
    ],
  },
  {
    number: 31,
    title: "Refunds",
    paragraphs: ["Refunds may be issued:"],
    points: [
      "under the applicable cancellation policy;",
      "because a Provider cancels;",
      "because BunkMates determines that a transaction should be refunded under an applicable marketplace policy;",
      "because a payment was duplicated or incorrectly processed; or",
      "where required by applicable law.",
    ],
    closing: ["Refund timing may depend on the payment provider and financial institution."],
  },
  {
    number: 32,
    title: "Chargebacks and Payment Disputes",
    paragraphs: [
      "You agree to first contact BunkMates or the relevant Provider regarding a transaction dispute where appropriate before initiating an unjustified chargeback.",
      "Nothing prevents a user from exercising a legitimate right to dispute an unauthorized or fraudulent transaction through their payment provider.",
      "BunkMates may suspend or restrict an account where it reasonably suspects fraudulent, abusive, or repeated unjustified chargeback activity.",
    ],
  },
  {
    number: 33,
    title: "Marketplace Disputes",
    paragraphs: [
      "Where a dispute arises between a Traveler and Provider, the parties should first attempt to resolve it directly. BunkMates may provide a dispute-resolution or support process and may request evidence from either party.",
      "Depending on the circumstances, BunkMates may investigate the issue; communicate with the parties; remove or modify a Listing; suspend a Provider; facilitate a refund where supported; adjust a transaction where legally and technically permitted; or take other appropriate marketplace action.",
      "BunkMates does not act as a court and does not guarantee that every dispute can be resolved. Statutory rights and remedies remain unaffected where they cannot legally be excluded.",
    ],
  },
  {
    number: 34,
    title: "Reviews and Ratings",
    paragraphs: ["Where reviews and ratings are enabled, users must provide honest and genuine feedback based on their actual experience. Users must not:"],
    points: [
      "create fake reviews or pay or offer incentives for misleading reviews;",
      "manipulate ratings or submit reviews on behalf of another person;",
      "threaten another user to obtain a review or retaliate against a legitimate review; or",
      "coordinate fraudulent review activity.",
    ],
    closing: ["BunkMates may remove reviews that violate these Terms or applicable law."],
  },
  {
    number: 35,
    title: "BunkMates' Marketplace Discretion",
    paragraphs: [
      "BunkMates may reject Listings, remove Listings, restrict Providers, suspend marketplace access, impose additional verification, change marketplace categories, change ranking or discovery mechanisms, investigate suspicious transactions, and take reasonable action to protect users and the integrity of the marketplace.",
      "BunkMates does not guarantee that any Listing will receive a particular amount of visibility, traffic, bookings, or revenue.",
    ],
  },
  {
    number: 36,
    title: "Ranking and Discovery",
    paragraphs: [
      "BunkMates may use various factors to determine how Listings, trips, users, or Providers are displayed or ranked, including relevance, location, availability, user preferences, engagement, quality indicators, ratings, popularity, recency, safety or policy considerations, and other platform factors.",
      "BunkMates may explain its principal ranking parameters through appropriate marketplace disclosures as required by applicable law.",
    ],
  },
  {
    number: 37,
    title: "Travel Information and Recommendations",
    paragraphs: [
      "BunkMates may provide itinerary suggestions, destination information, maps, weather information, air-quality information, nearby recommendations, and AI-generated travel assistance. Such information may be obtained from third parties or generated using automated systems and may be incomplete, inaccurate, outdated, or unavailable.",
      "You should independently verify information that could materially affect safety, travel, legal requirements, finances, visas, health, transportation, or accommodation.",
    ],
  },
  {
    number: 38,
    title: "Artificial Intelligence",
    paragraphs: [
      "BunkMates may use AI systems to provide features including itinerary generation, destination assistance, summarization, personalization, trip planning, and other travel-related functionality.",
      "AI-generated information may contain errors and is not professional legal, medical, financial, emergency, or safety advice.",
      "BunkMates may process information submitted for AI functionality through third-party AI providers where necessary to provide the relevant feature, subject to the Privacy Policy and applicable provider arrangements.",
    ],
  },
  {
    number: 39,
    title: "Location-Based Features",
    paragraphs: ["BunkMates may use location information for specific features including:"],
    points: [
      "nearby itinerary recommendations;",
      "location-based travel information;",
      "weather and air-quality functionality;",
      "map functionality; and",
      "user-selected live-location sharing.",
    ],
    closing: [
      "BunkMates does not require continuous precise-location access merely because you maintain an account. Where a feature requires precise location, BunkMates may request access to precise location for that feature.",
      "Where you voluntarily enable live-location sharing, your location may be shared with the people you select for the duration of the applicable sharing feature. Additional details are provided in the Privacy Policy.",
    ],
  },
  {
    number: 40,
    title: "Safety, Assumption of Risk and Offline Conduct",
    points: [
      "(a) No Background Verification: BunkMates does not routinely conduct comprehensive identity, employment, background, or criminal-record checks on users. Unless expressly identified as verified, information provided by users should not be treated as independently verified by BunkMates.",
      "(b) User Responsibility: You are responsible for exercising reasonable judgment when communicating with users, joining trips, hosting trips, purchasing Listings, sharing information, sharing location, meeting users offline, or travelling with people encountered through BunkMates.",
      "(c) Assumption of Risk: To the maximum extent permitted by applicable law, you acknowledge that travel and interactions with other users may involve inherent risks, including travel accidents, illness, injury, property loss, theft, fraud, emotional distress, unsafe conduct, transportation risks, accommodation risks, and unforeseen events.",
      "(d) Independent User Conduct: BunkMates does not control the independent conduct, statements, representations, qualifications, intentions, or actions of users or Providers.",
      "(e) Offline Activities: Unless expressly stated otherwise, BunkMates does not organize, supervise, insure, or guarantee the safety of offline meetings, trips, transportation, accommodation, activities, or experiences arranged between users or supplied by Providers.",
      "(f) No Safety Guarantee: BunkMates does not guarantee that a user, Host, Organizer, or Provider is trustworthy, safe, qualified, or accurately represented.",
      "(g) Mandatory Rights: Nothing in this Section excludes or limits liability or rights that cannot legally be excluded or limited under applicable law.",
      "(h) Express Release of Liability for Physical Harm: You hereby expressly release and hold harmless BunkMates, its founders, directors, employees, and agents from any and all liability, claims, causes of action, or demands arising out of personal injury, physical assault, theft, property damage, illness, mental distress, or wrongful death occurring during, or resulting from, any offline trip, meeting, excursion, or accommodation arranged through the Service.",
    ],
  },
  {
    number: 41,
    title: "BunkMates Safety Features",
    paragraphs: [
      "BunkMates may provide safety features including reporting, blocking, privacy controls, location-sharing controls, account restrictions, moderation, content removal, Provider restrictions, and other safety mechanisms.",
      "These tools reduce risk but do not guarantee that harmful conduct will never occur.",
    ],
  },
  {
    number: 42,
    title: "Intellectual Property",
    paragraphs: [
      "Except for User Content and third-party materials, BunkMates and its licensors retain all rights, title, and interest in software, source and object code, platform architecture, user interface, visual design, graphics, logos, trademarks, documentation, original content, databases and compilations to the extent legally protected, and other proprietary materials.",
      "Nothing in these Terms transfers ownership of BunkMates intellectual property to you.",
    ],
  },
  {
    number: 43,
    title: "Restrictions on Use",
    paragraphs: ["Except where permitted by law or expressly authorized by BunkMates, you must not:"],
    points: [
      "copy the Service, reverse engineer it, decompile it, or extract source code;",
      "scrape platform data or use automated access systems;",
      "create unauthorized derivative works or reproduce proprietary materials;",
      "circumvent security controls or interfere with platform operations; or",
      "exploit BunkMates intellectual property commercially without authorization.",
    ],
  },
  {
    number: 44,
    title: "Copyright Complaints",
    paragraphs: [
      "BunkMates respects intellectual-property rights. If you believe User Content infringes your copyright or other intellectual-property rights, you may submit a complaint through the process described in the BunkMates Copyright & Intellectual Property Policy.",
      "BunkMates may remove or restrict allegedly infringing content while investigating a complaint. Repeated infringement may result in account restrictions or termination.",
    ],
  },
  {
    number: 45,
    title: "Third-Party Services",
    paragraphs: [
      "BunkMates may use or integrate with third-party services relating to authentication, cloud infrastructure, maps, weather, air quality, analytics, crash reporting, performance monitoring, notifications, security, artificial intelligence, payment processing, and other functionality.",
      "Third-party services may have separate terms and privacy policies. BunkMates does not control third-party services and does not guarantee their continued availability, accuracy, or performance.",
    ],
  },
  {
    number: 46,
    title: "Prohibited Conduct",
    paragraphs: ["You must not use BunkMates to:"],
    points: [
      "1. violate applicable law; 2. harass, threaten, stalk, intimidate, or abuse another person; 3. exploit or endanger children;",
      "4. commit fraud or scams; 5. impersonate another person; 6. distribute malware; 7. gain unauthorized access;",
      "8. scrape or extract data without authorization; 9. circumvent platform restrictions; 10. infringe intellectual-property rights;",
      "11. disclose private information without authorization; 12. distribute illegal or harmful content; 13. manipulate reviews or marketplace rankings;",
      "14. create fraudulent Listings; 15. facilitate unlawful transactions; 16. misuse location information; 17. abuse payment or refund systems;",
      "18. engage in deceptive marketplace practices; 19. submit fraudulent reports; 20. evade account restrictions; or 21. otherwise misuse the Service.",
    ],
  },
  {
    number: 47,
    title: "Account Suspension and Termination",
    paragraphs: [
      "BunkMates may suspend, restrict, or terminate an account or feature where reasonably necessary because of violation of these Terms, violation of Community Guidelines, fraud, abuse, security concerns, marketplace misconduct, payment fraud, repeated policy violations, legal requirements, threats to other users, or risks to the integrity of the Service.",
      "Where appropriate, BunkMates may provide notice or an opportunity to remedy a violation. Immediate action may be taken where necessary to protect users, the platform, or comply with law.",
    ],
  },
  {
    number: 48,
    title: "Account Deletion",
    paragraphs: [
      "You may delete your BunkMates account using the account-deletion functionality made available by BunkMates. Deletion may result in deletion or anonymization of information associated with the account subject to:",
    ],
    points: [
      "legal retention requirements;",
      "security and fraud prevention;",
      "dispute resolution;",
      "backups;",
      "information independently retained by other users; and",
      "other circumstances described in the Privacy Policy.",
    ],
  },
  {
    number: 49,
    title: "Privacy",
    paragraphs: [
      "BunkMates processes personal data as described in the Privacy Policy. The Privacy Policy explains data collected, purposes of processing, location processing, User Content, third-party services, AI processing, analytics, retention, deletion, user rights, and privacy contact mechanisms.",
      "The Privacy Policy is separate from these Terms.",
    ],
  },
  {
    number: 50,
    title: "Disclaimers",
    paragraphs: [
      'TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS.',
      "BunkMates does not guarantee that: the Service will always be available or uninterrupted; information will always be accurate; Listings will be available; Providers will perform as promised; users will behave appropriately; travel recommendations will be suitable; weather or air-quality information will be accurate; or third-party services will remain available.",
      "Nothing in these Terms excludes mandatory warranties or protections that cannot legally be excluded.",
    ],
  },
  {
    number: 51,
    title: "Travel and Provider Disclaimer",
    paragraphs: [
      "BunkMates does not guarantee the safety, legality, quality, suitability, availability, or performance of a Provider's underlying service. Providers remain responsible for their own services and legal obligations.",
      "Travelers are responsible for independently verifying matters including passports, visas, entry requirements, health requirements, transportation, accommodation, local laws, safety conditions, weather, destination restrictions, and other travel requirements.",
    ],
  },
  {
    number: 52,
    title: "Limitation of Liability",
    paragraphs: [
      "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, BUNKMATES AND ITS OPERATORS, AFFILIATES, SERVICE PROVIDERS, LICENSORS, EMPLOYEES, AND REPRESENTATIVES WILL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR LOSS OF PROFITS, REVENUE, GOODWILL, BUSINESS OPPORTUNITIES, OR DATA, ARISING OUT OF OR RELATING TO YOUR USE OF, OR INABILITY TO USE, THE SERVICE.",
      "TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, BUNKMATES' TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATING TO THE SERVICE WILL NOT EXCEED THE GREATER OF: (A) THE TOTAL AMOUNT YOU PAID DIRECTLY TO BUNKMATES FOR THE SERVICE DURING THE TWELVE (12) MONTHS BEFORE THE EVENT GIVING RISE TO THE CLAIM; OR (B) INR 1,000 (ONE THOUSAND INDIAN RUPEES).",
      "NOTHING IN THESE TERMS EXCLUDES OR LIMITS LIABILITY OR STATUTORY RIGHTS THAT CANNOT LAWFULLY BE EXCLUDED OR LIMITED, INCLUDING MANDATORY CONSUMER RIGHTS.",
    ],
  },
  {
    number: 53,
    title: "Indemnification",
    paragraphs: [
      "To the extent permitted by applicable law, you agree to defend, indemnify, and hold harmless BunkMates and its operators, affiliates, service providers, licensors, employees, and representatives from third-party claims, losses, liabilities, damages, costs, and reasonable expenses arising from:",
    ],
    points: [
      "your violation of these Terms;",
      "your User Content;",
      "your infringement of another person's rights;",
      "your unlawful use of the Service;",
      "your fraudulent conduct; or",
      "your Provider activities, where applicable.",
    ],
  },
  {
    number: 54,
    title: "Changes to the Service",
    paragraphs: [
      "BunkMates may modify, suspend, or discontinue features. Material changes will be communicated where required by applicable law. BunkMates does not guarantee that any feature will remain available indefinitely.",
    ],
  },
  {
    number: 55,
    title: "Changes to These Terms",
    paragraphs: [
      "BunkMates may update these Terms. Minor changes may become effective when published. For material changes, BunkMates will provide reasonable notice where required by applicable law and may require affirmative acceptance where appropriate.",
      "The updated Terms will contain a revised Last Updated date.",
    ],
  },
  {
    number: 56,
    title: "Governing Law",
    paragraphs: [
      "These Terms are governed by the laws of India, subject to mandatory rights and protections applicable to you under law.",
      "Nothing in these Terms prevents you from exercising a statutory right or remedy that cannot legally be excluded.",
    ],
  },
  {
    number: 57,
    title: "Dispute Resolution, Binding Arbitration, and Statutory Rights",
    points: [
      "(a) Informal Resolution: Before initiating formal legal proceedings, you and BunkMates agree to make reasonable efforts to resolve the dispute informally. You may initiate this process by contacting BunkMates at team.bunkmates@gmail.com with reasonable details of the dispute. The parties will attempt in good faith to resolve the matter for a period of thirty (30) days from receipt of the notice, unless a shorter period is reasonably necessary due to the nature of the dispute.",
      "(b) Binding Arbitration: To the extent a dispute is legally capable of being referred to arbitration and is not resolved through the informal process described above, the dispute shall be referred to and finally resolved by binding arbitration in accordance with the Arbitration and Conciliation Act, 1996, as amended from time to time.",
      "(c) Arbitrator: The arbitration shall be conducted by a sole arbitrator mutually appointed by the parties, or appointed in accordance with the Arbitration and Conciliation Act, 1996 if the parties cannot agree within the period permitted by applicable law.",
      "(d) Seat and Language: The seat and legal place of arbitration shall be Chittorgarh, Rajasthan, India. The arbitration proceedings shall be conducted in English unless the parties agree otherwise or applicable law requires otherwise.",
      "(e) Individual Proceedings: To the maximum extent permitted by applicable law, arbitration shall be conducted on an individual basis and not as a class, collective, or representative proceeding.",
      "(f) Statutory and Consumer Rights: Nothing in these Terms prevents, restricts, or waives any statutory right, remedy, or forum that cannot lawfully be excluded or waived, including mandatory consumer-protection rights.",
      "(g) Interim and Ancillary Relief: Nothing prevents either party from seeking interim, urgent, injunctive, or conservatory relief, or enforcement/challenge/court assistance relating to an arbitral proceeding or award.",
      "(h) Jurisdiction: Subject to the foregoing and applicable law, the courts having jurisdiction over the seat of arbitration (Chittorgarh, Rajasthan, India) shall have jurisdiction over matters relating to the arbitration.",
    ],
  },
  {
    number: 58,
    title: "Electronic Communications",
    paragraphs: [
      "By using BunkMates, you consent to receiving electronic communications concerning your account, security, bookings, payments, legal notices, policy updates, service changes, and other communications necessary to operate the Service.",
    ],
  },
  {
    number: 59,
    title: "No Agency",
    paragraphs: [
      "Nothing in these Terms creates a partnership, employment, agency, fiduciary, or representative relationship between BunkMates and a User, Host, Traveler, or Provider.",
      "A Host or Provider does not represent BunkMates merely by using or administering a trip or Listing.",
    ],
  },
  {
    number: 60,
    title: "Severability",
    paragraphs: [
      "If any provision is determined to be invalid or unenforceable, it will be modified or interpreted to the minimum extent necessary to make it enforceable where legally permitted. The remaining provisions will remain effective.",
    ],
  },
  {
    number: 61,
    title: "No Waiver",
    paragraphs: [
      "BunkMates' failure to enforce a provision does not constitute a waiver of its right to enforce that provision later.",
    ],
  },
  {
    number: 62,
    title: "Assignment",
    paragraphs: [
      "You may not assign or transfer your rights or obligations under these Terms without BunkMates' prior written consent, except where otherwise permitted by law.",
      "BunkMates may assign or transfer these Terms in connection with a merger, acquisition, restructuring, sale of substantially all relevant assets, or similar business transaction, subject to applicable law.",
    ],
  },
  {
    number: 63,
    title: "Entire Agreement",
    paragraphs: [
      "These Terms and the policies expressly incorporated into them constitute the agreement governing your use of BunkMates, except where additional terms expressly apply to a particular feature, Listing, Provider relationship, or transaction.",
    ],
  },
  {
    number: 64,
    title: "Intermediary Framework and Grievance Redressal",
    points: [
      "(a) Intermediary Functions: To the extent BunkMates provides services that fall within the definition of an \"intermediary\" under applicable law, including hosting or facilitating access to information, User Content, communications, or other information provided by third parties, BunkMates will seek to comply with the applicable intermediary due-diligence requirements.",
      "(b) User and Third-Party Content: Users, Hosts, Organizers, Providers, and other third parties may submit or make available information, communications, Listings, photographs, videos, reviews, messages, and other content through BunkMates. BunkMates may moderate, restrict, remove, disable access to, or otherwise act upon such content in accordance with these Terms, its policies, applicable law, and its safety and moderation procedures.",
      "(c) Grievance Officer: BunkMates will maintain a designated Grievance Officer and grievance-redressal mechanism in accordance with applicable law. Grievance Officer: Jayendra Choudhary | Designation: Grievance Officer, BunkMates | Email: grievance@bunkmates.xyz | Address: Ambedkar Circle, Gangrar, Chittorgarh, Rajasthan, India. Users and affected persons may submit grievances concerning matters covered by applicable intermediary rules, including unlawful or prohibited content, safety concerns, User Content, and computer resources made available by BunkMates.",
      "(d) Acknowledgement and Resolution: Grievances will be acknowledged and addressed within the timelines prescribed by applicable law, including applicable expedited procedures for categories of content with shorter response or removal timelines.",
      "(e) Government and Court Orders: BunkMates will receive and process notices, orders, and directions issued by competent governmental authorities and courts in accordance with applicable law.",
      "(f) No Waiver of Rights: Nothing in this Section is intended to expand, restrict, or waive any rights, obligations, immunities, or liabilities available under applicable law.",
    ],
  },
];

export default function TermsOfServicePage() {
  const { isDark } = useCustomTheme();
  const navigate = useNavigate();

  const amberTheme = M3_EXPRESSIVE_PALETTE.amber;

  const colors = {
    background: isDark ? "#000000" : "#f1f3f5",
    surface: isDark ? "#0d0e12" : "#ffffff",
    surfaceInner: isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.02)",
    text: isDark ? "#ffffff" : "#09090b",
    secondaryText: isDark ? "#a1a1aa" : "#64748b",
    border: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)",
  };

  const handleScrollToPart = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: colors.background,
        color: colors.text,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      <Box
        component="main"
        sx={{
          flex: 1,
          pt: { xs: 12, sm: 14, md: 16 },
          pb: { xs: 8, md: 12 },
          px: { xs: 1.5, sm: 2.5, md: 3 },
        }}
      >
        <Container maxWidth="lg">
          {/* Header Badge & Title */}
          <Box
            sx={{
              maxWidth: 820,
              mx: "auto",
              textAlign: "center",
              mb: { xs: 5, md: 7 },
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.8,
                px: 1.6,
                py: 0.65,
                mb: 2.5,
                borderRadius: "999px",
                backgroundColor: isDark ? alpha(amberTheme.accent, 0.12) : amberTheme.light.container,
                boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.12), 0 1px 0px rgba(0,0,0,0.01)",
              }}
            >
              <AutoAwesomeRoundedIcon sx={{ fontSize: 14, color: amberTheme.accent }} />
              <Typography
                sx={{
                  fontSize: "0.76rem",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: isDark ? amberTheme.accent : amberTheme.light.onContainer,
                }}
              >
                LEGAL AGREEMENT · LAST UPDATED DECEMBER 18, 2026
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2.2rem", sm: "3rem", md: "3.6rem" },
                lineHeight: 1.1,
                fontWeight: 850,
                letterSpacing: { xs: "-0.035em", md: "-0.05em" },
                color: "#ffefbe",
                mb: 2,
              }}
            >
              Terms of Service for{" "}
              <Box
                component="span"
                sx={{
                  color: isDark ? "#a79268" : amberTheme.light.onContainer,
                }}
              >
                BunkMates.
              </Box>
            </Typography>

            <Typography
              sx={{
                maxWidth: 680,
                mx: "auto",
                fontSize: { xs: "0.95rem", md: "1.05rem" },
                lineHeight: 1.7,
                color: colors.secondaryText,
              }}
            >
              These Terms govern your access to and use of BunkMates across our website, web app, mobile app, marketplace, trip-management tools, and communication features.
            </Typography>
          </Box>

          {/* 4 Core Pillars */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr 1fr" },
              gap: 2,
              mb: 4,
            }}
          >
            {termsPillars.map((item, idx) => {
              const Icon = item.icon;
              const cardColor = isDark ? item.palette.dark : item.palette.light;

              return (
                <Box
                  key={idx}
                  sx={{
                    p: 2.5,
                    borderRadius: "22px",
                    backgroundColor: cardColor.container,
                    border: `1.2px solid ${alpha(item.palette.accent, isDark ? 0.35 : 0.45)}`,
                    boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.12)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 180,
                  }}
                >
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: "12px",
                      display: "grid",
                      placeItems: "center",
                      backgroundColor: isDark ? alpha(item.palette.accent, 0.2) : "#ffffff",
                      color: isDark ? cardColor.text : cardColor.onContainer,
                      border: `1px solid ${alpha(item.palette.accent, isDark ? 0.45 : 0.5)}`,
                      mb: 2,
                    }}
                  >
                    <Icon sx={{ fontSize: 22 }} />
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        color: isDark ? cardColor.text : cardColor.onContainer,
                        fontWeight: 800,
                        fontSize: "0.95rem",
                        letterSpacing: "-0.02em",
                        mb: 0.6,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: isDark ? alpha(cardColor.text, 0.85) : alpha(cardColor.onContainer, 0.85),
                        fontSize: "0.8rem",
                        lineHeight: 1.55,
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* Detailed Terms Card */}
          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              boxSizing: "border-box",
              width: "100%",
              p: { xs: 3, sm: 4.5, md: 5 },
              borderRadius: { xs: "32px", sm: "34px", md: "36px" },
              backgroundColor: "transparent",
              boxShadow: isDark
                ? "inset 0 1px 1px rgba(255, 255, 255, 0.08), 0 16px 40px rgba(0, 0, 0, 0.45)"
                : "inset 0 1px 1px rgba(255, 255, 255, 0.8), 0 12px 32px rgba(0, 0, 0, 0.04)",
            }}
          >
            {/* Ambient Radial Accent */}
            <Box
              sx={{
                position: "absolute",
                top: -80,
                right: -80,
                width: 260,
                height: 260,
                borderRadius: "50%",
                background: amberTheme.ambientGradient,
                filter: "blur(40px)",
                pointerEvents: "none",
                zIndex: 0,
              }}
            />

            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1.35fr)" },
                  gap: { xs: 4, md: 6 },
                  mb: 4,
                  alignItems: "start",
                }}
              >
                <Box>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: "15px",
                      mb: 2,
                      backgroundColor: isDark ? alpha(amberTheme.accent, 0.16) : amberTheme.light.container,
                      color: isDark ? amberTheme.accent : amberTheme.light.onContainer,
                      boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.11), 0 1px 0px rgba(0,0,0,0.1)",
                    }}
                  >
                    <GavelRoundedIcon sx={{ fontSize: 26 }} />
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 850,
                      letterSpacing: "-0.03em",
                      color: colors.text,
                      fontSize: { xs: "1.3rem", sm: "1.55rem" },
                      mb: 1.2,
                    }}
                  >
                    Complete 64-Section Legal Framework
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "0.9rem",
                      lineHeight: 1.7,
                      color: colors.secondaryText,
                      mb: 2.5,
                    }}
                  >
                    All 64 sections below govern eligibility, accounts, trips, marketplace bookings, payments, AI and location features, assumption of risk, liability limits, Indian law arbitration, and intermediary grievance redressal.
                  </Typography>

                  {/* Quick Jump Navigation */}
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: "18px",
                      backgroundColor: colors.surfaceInner,
                      boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.11), 0 1px 0px rgba(0,0,0,0.1)",
                      mb: 2,
                    }}
                  >
                    <Typography sx={{ fontSize: "0.82rem", fontWeight: 750, color: colors.text, mb: 1.2 }}>
                      Jump to Sections
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                      {QUICK_JUMP_PARTS.map((part) => (
                        <Chip
                          key={part.targetId}
                          label={part.label}
                          size="small"
                          onClick={() => handleScrollToPart(part.targetId)}
                          sx={{
                            cursor: "pointer",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            borderRadius: "10px",
                            backgroundColor: isDark ? alpha(amberTheme.accent, 0.14) : amberTheme.light.container,
                            color: isDark ? amberTheme.accent : amberTheme.light.onContainer,
                            "&:hover": {
                              backgroundColor: amberTheme.accent,
                              color: "#271900",
                            },
                          }}
                        />
                      ))}
                    </Box>
                  </Box>

                  {/* Grievance Officer & Dispute Box */}
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: "18px",
                      backgroundColor: colors.surfaceInner,
                      boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.11), 0 1px 0px rgba(0,0,0,0.1)",
                      mb: 2,
                    }}
                  >
                    <Typography sx={{ fontSize: "0.82rem", fontWeight: 750, color: colors.text, mb: 0.6 }}>
                      Grievance Officer (Section 64)
                    </Typography>
                    <Typography sx={{ fontSize: "0.76rem", color: colors.secondaryText, lineHeight: 1.6, mb: 1 }}>
                      <strong>Jayendra Choudhary</strong> — Grievance Officer, BunkMates
                      <br />
                      Email:{" "}
                      <Link href="mailto:grievance@bunkmates.xyz" underline="hover" sx={{ color: amberTheme.accent, fontWeight: 650 }}>
                        grievance@bunkmates.xyz
                      </Link>
                      <br />
                      Address: Ambedkar Circle, Gangrar, Chittorgarh, Rajasthan, India
                    </Typography>
                    <Typography sx={{ fontSize: "0.76rem", color: colors.secondaryText, lineHeight: 1.6, mb: 1.5 }}>
                      Informal Dispute Notice (30 days, Sec. 57):{" "}
                      <Link href="mailto:team.bunkmates@gmail.com" underline="hover" sx={{ color: amberTheme.accent, fontWeight: 650 }}>
                        team.bunkmates@gmail.com
                      </Link>
                    </Typography>
                    <Button
                      onClick={() => navigate("/contact")}
                      startIcon={<EmailRoundedIcon sx={{ fontSize: 16 }} />}
                      sx={{
                        py: 0.6,
                        px: 2,
                        borderRadius: "10px",
                        textTransform: "none",
                        fontWeight: 750,
                        fontSize: "0.8rem",
                        backgroundColor: isDark ? amberTheme.dark.bg : amberTheme.light.bg,
                        color: isDark ? amberTheme.dark.text : amberTheme.light.text,
                        "&:hover": {
                          backgroundColor: amberTheme.accent,
                          color: "#271900",
                        },
                      }}
                    >
                      Contact Support Desk
                    </Button>
                  </Box>

                  {/* Companion Policies */}
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: "18px",
                      backgroundColor: colors.surfaceInner,
                      boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.11), 0 1px 0px rgba(0,0,0,0.1)",
                    }}
                  >
                    <Typography sx={{ fontSize: "0.82rem", fontWeight: 750, color: colors.text, mb: 0.8 }}>
                      Incorporated Policies
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <Button
                        size="small"
                        onClick={() => navigate("/privacy")}
                        sx={{
                          px: 1.5,
                          py: 0.45,
                          borderRadius: "10px",
                          textTransform: "none",
                          fontWeight: 700,
                          fontSize: "0.75rem",
                          backgroundColor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.04)",
                          color: colors.text,
                        }}
                      >
                        Privacy Policy
                      </Button>
                      <Button
                        size="small"
                        onClick={() => navigate("/community-guidelines")}
                        sx={{
                          px: 1.5,
                          py: 0.45,
                          borderRadius: "10px",
                          textTransform: "none",
                          fontWeight: 700,
                          fontSize: "0.75rem",
                          backgroundColor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.04)",
                          color: colors.text,
                        }}
                      >
                        Community Guidelines
                      </Button>
                    </Stack>
                  </Box>
                </Box>

                {/* Structured 64 Sections Stack */}
                <Stack spacing={2}>
                  {TERMS_SECTIONS.map((section) => (
                    <Box
                      key={section.number}
                      id={`tos-section-${section.number}`}
                      sx={{
                        p: 2.4,
                        borderRadius: "20px",
                        backgroundColor: colors.surfaceInner,
                        boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.11), 0 1px 0px rgba(0,0,0,0.1)",
                        scrollMarginTop: "110px",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "0.95rem",
                          fontWeight: 800,
                          color: colors.text,
                          letterSpacing: "-0.02em",
                          mb: 1,
                        }}
                      >
                        {section.number}. {section.title}
                      </Typography>

                      {section.paragraphs && (
                        <Stack spacing={0.8} sx={{ mb: section.points ? 1 : 0 }}>
                          {section.paragraphs.map((para, pIdx) => (
                            <Typography key={pIdx} sx={{ color: colors.secondaryText, fontSize: "0.82rem", lineHeight: 1.6 }}>
                              {para}
                            </Typography>
                          ))}
                        </Stack>
                      )}

                      {section.points && (
                        <Stack spacing={0.7} sx={{ mb: section.closing ? 1 : 0 }}>
                          {section.points.map((point, ptIdx) => (
                            <Box key={ptIdx} sx={{ display: "grid", gridTemplateColumns: "14px 1fr", gap: 1, alignItems: "start" }}>
                              <Typography sx={{ color: amberTheme.accent, fontSize: "0.85rem", lineHeight: 1.6, fontWeight: 900 }}>
                                •
                              </Typography>
                              <Typography sx={{ color: colors.secondaryText, fontSize: "0.82rem", lineHeight: 1.6 }}>
                                {point}
                              </Typography>
                            </Box>
                          ))}
                        </Stack>
                      )}

                      {section.closing && (
                        <Stack spacing={0.8}>
                          {section.closing.map((para, cIdx) => (
                            <Typography key={cIdx} sx={{ color: colors.secondaryText, fontSize: "0.82rem", lineHeight: 1.6 }}>
                              {para}
                            </Typography>
                          ))}
                        </Stack>
                      )}
                    </Box>
                  ))}
                </Stack>
              </Box>

              <Divider sx={{ borderColor: colors.border, my: 3 }} />

              {/* Bottom Assurance Footer */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", sm: "center" },
                  gap: 2,
                }}
              >
                <Typography variant="caption" sx={{ color: colors.secondaryText, fontSize: "0.78rem" }}>
                  Last Updated: December 18, 2026 · Governed by the Laws of India (Arbitration Seat: Chittorgarh, Rajasthan).
                </Typography>

                <Box sx={{ display: "flex", gap: 1.5 }}>
                  <Button
                    onClick={() => navigate("/bm-install")}
                    startIcon={<DownloadRoundedIcon sx={{ fontSize: 16 }} />}
                    sx={{
                      px: 2,
                      py: 0.6,
                      borderRadius: "10px",
                      textTransform: "none",
                      fontWeight: 750,
                      fontSize: "0.8rem",
                      backgroundColor: "#1f1f1f",
                      color: colors.text,
                      boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.11), 0 1px 0px rgba(0,0,0,0.1)",
                      "&:hover": {
                        backgroundColor: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.04)",
                      },
                    }}
                  >
                    Install App
                  </Button>
                </Box>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
