/**
 * "Teardowns" — full real product screens (sourced via Refero), each graded
 * across several Gestalt principles at once: what the screen does well, and
 * where a principle is weak or missing. This is the applied counterpart to the
 * "Learn" tab: the nine rules, seen working (and failing) in the wild.
 *
 * Each verdict.slug matches a principle slug in data.ts, so the UI can link a
 * critique straight back to the lesson that explains it.
 */

export type Rating = 'good' | 'mixed' | 'bad'

export type Verdict = {
  slug: string // one of the nine principle slugs
  rating: Rating
  note: string // what THIS screen does with THIS principle, concretely
  pin?: { xPct: number; yPct: number } // optional marker on the screenshot
}

export type CaseStudy = {
  id: string
  title: string
  app: string
  domain: string
  category: string
  platform: 'web' | 'mobile'
  src: string
  width: number
  height: number
  sourceUrl: string
  summary: string
  verdicts: Verdict[]
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'calendly-landing',
    title: 'Marketing-teams landing page',
    app: 'Calendly',
    domain: 'calendly.com',
    category: 'Landing page',
    platform: 'web',
    src: '/screens/teardowns/landing-calendly.jpg',
    width: 1280,
    height: 720,
    sourceUrl: 'https://refero.design/pages/6ddd297e-7634-4e9d-b28d-e3411fff1e03',
    summary:
      'A textbook conversion hero — one tight message column, one clear subject — let down slightly by two near-identical blue buttons competing for "the main action."',
    verdicts: [
      {
        slug: 'proximity',
        rating: 'good',
        note:
          'The whole left column — eyebrow, headline, subtext, and both buttons — huddles into one tight block with real whitespace around it. Your eye reads it as a single "here\'s the pitch" unit before you\'ve read a word.',
        pin: { xPct: 20, yPct: 44 },
      },
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'The smiling photo and its floating scheduling cards lift clean off the white page as the figure, while the green organic blob sits quietly behind as ground. No border needed — depth alone sorts the layers.',
        pin: { xPct: 74, yPct: 46 },
      },
      {
        slug: 'similarity',
        rating: 'mixed',
        note:
          'Same-shaped buttons in two fills is smart: solid blue "Sign up for free" reads as primary, outlined "Get a demo" as secondary. But the top-right "Get started" is ALSO solid blue — two identical-looking primaries make the eye ask "which is the real one?"',
        pin: { xPct: 90, yPct: 10 },
      },
      {
        slug: 'continuation',
        rating: 'good',
        note:
          'The headline, subtext and button row share a left edge, so the eye rides one clean vertical line straight down to the call-to-action — the alignment does the guiding.',
        pin: { xPct: 6, yPct: 60 },
      },
    ],
  },
  {
    id: 'intercom-checkout',
    title: 'Subscription checkout',
    app: 'Intercom',
    domain: 'intercom.com',
    category: 'Checkout',
    platform: 'web',
    src: '/screens/teardowns/checkout-intercom.jpg',
    width: 1280,
    height: 992,
    sourceUrl: 'https://refero.design/pages/9155e632-e1cc-475d-8fad-bc1381133374',
    summary:
      'Clean field grouping and one unmistakable action button — but a multi-step checkout with no stepper, and card-vs-billing fields left in one undifferentiated stack.',
    verdicts: [
      {
        slug: 'proximity',
        rating: 'good',
        note:
          'Every label sits snug on top of its own field, and Card number / Expiration / CVC cluster tightly as "card details." Spacing alone tells you which label owns which box — no lines required.',
        pin: { xPct: 32, yPct: 30 },
      },
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'The solid-black "Pay now" button is the single strongest figure on the page — pure black against white pulls your eye to the one action that matters, exactly where it should.',
        pin: { xPct: 71, yPct: 43 },
      },
      {
        slug: 'common-region',
        rating: 'mixed',
        note:
          'The Card / Google Pay tabs are correctly fenced — the selected tab gets a blue border. But below, card fields and billing-address fields share one identical, undivided stack; a fieldset or divider would fence "payment" apart from "address" instead of leaning entirely on spacing.',
        pin: { xPct: 24, yPct: 22 },
      },
      {
        slug: 'connectedness',
        rating: 'bad',
        note:
          'The header says "Build your plan" — this is a step inside a multi-step checkout — yet there\'s no stepper or connecting line showing which step you\'re on or how many remain. The one cue that would tie the flow together is missing.',
        pin: { xPct: 8, yPct: 3 },
      },
    ],
  },
  {
    id: 'arcade-pricing',
    title: 'Pricing tiers',
    app: 'Arcade',
    domain: 'arcade.software',
    category: 'Pricing',
    platform: 'web',
    src: '/screens/teardowns/pricing-arcade.jpg',
    width: 1120,
    height: 629,
    sourceUrl: 'https://refero.design/pages/c040107c-d7f7-49c0-94fa-245e6838d218',
    summary:
      'Four cleanly-matched cards that align beautifully for comparison — but nothing is elevated as the recommended plan, so the eye is never steered to a choice.',
    verdicts: [
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'All four cards share one template — name, description, price, button, feature list, in the same order and style. That repetition is what makes them read instantly as "four versions of the same thing," ready to compare.',
        pin: { xPct: 50, yPct: 62 },
      },
      {
        slug: 'continuation',
        rating: 'good',
        note:
          'Prices sit on one shared baseline and the CTA buttons on another, so the eye rides straight across each row to compare tiers side by side. Alignment turns four separate cards into a scannable table.',
        pin: { xPct: 50, yPct: 83 },
      },
      {
        slug: 'figure-ground',
        rating: 'mixed',
        note:
          'Most pricing pages push one plan forward as the recommended figure (a "Most popular" badge, a raised card). Here all four carry near-equal weight — only the blue buttons stand out — so nothing is elevated to steer an undecided visitor toward a choice.',
        pin: { xPct: 38, yPct: 58 },
      },
      {
        slug: 'common-region',
        rating: 'mixed',
        note:
          'Each card sits on its own faint tinted panel — the right idea — but the fill is so pale the fence barely reads. Proximity and the solid buttons are doing most of the grouping; a hair more contrast on the card background would let common region pull its weight.',
        pin: { xPct: 15, yPct: 60 },
      },
    ],
  },
  {
    id: 'hume-language-picker',
    title: 'Voice library language filter',
    app: 'Hume',
    domain: 'hume.ai',
    category: 'Locale picker',
    platform: 'web',
    src: '/screens/teardowns/langpicker-hume.jpg',
    width: 1120,
    height: 629,
    sourceUrl: 'https://refero.design/pages/974495f0-9193-414e-a815-5ed6b313b6e8',
    summary:
      'A flag-and-name list that\'s effortless to scan — but each voice\'s language tag is stranded on the far right, a wide empty gap from the voice it belongs to.',
    verdicts: [
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'Every row in the open dropdown is the same flag-then-name pattern, and the voice rows repeat the same flag-and-language tag. That relentless repetition is what lets you scan a long list of languages in one pass — sameness of form is doing the work.',
        pin: { xPct: 8, yPct: 60 },
      },
      {
        slug: 'common-region',
        rating: 'good',
        note:
          'The open "All Languages" list sits inside its own white bordered panel, fencing the options into one clear region that plainly belongs to the Language filter — not loose items floating over the page.',
        pin: { xPct: 8, yPct: 31 },
      },
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'Two things lift cleanly off the white page as figures: the dropdown panel (via its shadow) and the dark "Create or clone a voice" pill up top. Both read as "above" the list, exactly as intended.',
        pin: { xPct: 88, yPct: 12 },
      },
      {
        slug: 'proximity',
        rating: 'mixed',
        note:
          'Each voice\'s name sits far left while its language tag is pushed to the far right, with a wide empty gap between. On a screen this wide, proximity is fighting you — the eye has to travel to bind a voice to its language instead of reading them as one unit.',
        pin: { xPct: 63, yPct: 35 },
      },
    ],
  },
  {
    id: 'fingerprint-dashboard',
    title: 'Analytics overview',
    app: 'Fingerprint',
    domain: 'fingerprint.com',
    category: 'Dashboard',
    platform: 'web',
    src: '/screens/teardowns/dashboard-fingerprint.jpg',
    width: 1120,
    height: 629,
    sourceUrl: 'https://refero.design/pages/d3c44dd4-9da8-40fd-9724-bce2d783ca9a',
    summary:
      'Crisply-fenced cards and clean aligned metrics make a dense dashboard scannable — but the loudest figure on the page is an "Upgrade now" upsell, not the user\'s own data.',
    verdicts: [
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'The three insight cards — Usage, Average RPS, Events per visitor — are one identical template: label, caret, info dot, big number. That sameness instantly reads them as "three metrics of the same kind," ready to compare at a glance.',
        pin: { xPct: 33, yPct: 43 },
      },
      {
        slug: 'common-region',
        rating: 'good',
        note:
          'Every block sits in its own bordered white region on the grey canvas — the status strip, each metric card, the chart. The fences cleanly separate "account status" from "insights" from "the chart" with no ambiguity.',
        pin: { xPct: 25, yPct: 18 },
      },
      {
        slug: 'continuation',
        rating: 'good',
        note:
          'The chart is continuation at work — two smooth lines the eye rides across time — and the three cards share one baseline, so your gaze sweeps straight across to compare their numbers.',
        pin: { xPct: 78, yPct: 80 },
      },
      {
        slug: 'figure-ground',
        rating: 'mixed',
        note:
          'The saturated-orange "Upgrade now" button is the single loudest figure on an otherwise calm grey page — but it\'s an upsell, not the user\'s task. The eye is pulled to "buy" before it reaches the data the person actually came to read.',
        pin: { xPct: 9, yPct: 88 },
      },
    ],
  },
  {
    id: 'kitchenstories-empty',
    title: 'Empty shopping list',
    app: 'Kitchen Stories',
    domain: 'kitchenstories.com',
    category: 'Empty state',
    platform: 'mobile',
    src: '/screens/teardowns/empty-kitchenstories.jpg',
    width: 488,
    height: 1056,
    sourceUrl: 'https://refero.design/screens/7d32c89d-57e5-4234-a9b4-c52f9ddf8c6c',
    summary:
      'A warm empty state that spotlights the one thing to do — held back only by a title that sits on a different alignment axis from everything below it.',
    verdicts: [
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'The yellow spotlight circle around the "+" is textbook figure/ground: it lifts one control clean out of the illustration so there\'s zero doubt about where to act next. A dim empty screen is given a single, glowing figure.',
        pin: { xPct: 60, yPct: 53 },
      },
      {
        slug: 'proximity',
        rating: 'good',
        note:
          'The bold headline and its lighter subtext sit tight together, centered under the picture, so they read as one "here\'s what\'s going on, here\'s what to do" message rather than two stray sentences.',
        pin: { xPct: 50, yPct: 71 },
      },
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'The bottom bar is five identical icon-and-label tabs, evenly matched — then the active "Shopping" tab deliberately breaks that sameness with orange to say "you are here." Similarity sets the baseline; one break carries the meaning.',
        pin: { xPct: 50, yPct: 94 },
      },
      {
        slug: 'symmetry',
        rating: 'mixed',
        note:
          'The "Shopping List" title hugs the top-left, but the illustration, message, and button are all centered. Two different alignment axes means the eye has no single line to travel down — the screen feels slightly off-balance for want of one shared edge.',
        pin: { xPct: 22, yPct: 14 },
      },
    ],
  },
  {
    id: 'foodllama-onboarding',
    title: 'Personal-plan setup',
    app: 'Foodllama',
    domain: 'foodllama.com',
    category: 'Onboarding',
    platform: 'mobile',
    src: '/screens/teardowns/onboarding-foodllama.jpg',
    width: 1280,
    height: 2775,
    sourceUrl: 'https://refero.design/screens/97b3a5ee-e2b5-4bcb-99e0-9f7432870494',
    summary:
      'A charming setup screen that groups its three steps beautifully — but never visually chains them into an ordered 1-2-3 sequence, so the order is only implied by position.',
    verdicts: [
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'The three setup steps share one template — coloured label above a coloured progress bar with a status marker. That sameness makes them instantly read as "three parts of one process," not three unrelated widgets.',
        pin: { xPct: 40, yPct: 52 },
      },
      {
        slug: 'common-region',
        rating: 'good',
        note:
          'All three progress rows sit inside one rounded card, fencing them together as "the setup checklist" and cleanly separating them from the mascot and title above.',
        pin: { xPct: 50, yPct: 50 },
      },
      {
        slug: 'common-fate',
        rating: 'good',
        note:
          'The rainbow dots ring the mascot in one shared circular sweep, so they read as a single orbiting halo — one celebratory object — rather than a scatter of loose dots.',
        pin: { xPct: 45, yPct: 20 },
      },
      {
        slug: 'connectedness',
        rating: 'mixed',
        note:
          'The steps are stacked and boxed together, but nothing chains them — no connecting line or number marks them as an ordered 1 → 2 → 3 sequence. You infer the order purely from vertical position; a stepper line would make the progression explicit.',
        pin: { xPct: 22, yPct: 46 },
      },
    ],
  },
  {
    id: 'skyscanner-settings',
    title: 'Account settings',
    app: 'Skyscanner',
    domain: 'skyscanner.com',
    category: 'Settings',
    platform: 'web',
    src: '/screens/teardowns/settings-skyscanner.jpg',
    width: 1120,
    height: 629,
    sourceUrl: 'https://refero.design/pages/ac4835ba-7345-4b46-8262-8347d5daa87f',
    summary:
      'Clear filled section-bars fence the settings into tidy groups — but the actual buttons are grey-on-white and barely lift off the page as things you can click.',
    verdicts: [
      {
        slug: 'common-region',
        rating: 'good',
        note:
          'The filled grey header bars — "General info", "Subscriptions" — fence the form into clearly-labelled regions. You can see at a glance which fields belong to which group without reading a word.',
        pin: { xPct: 48, yPct: 60 },
      },
      {
        slug: 'proximity',
        rating: 'good',
        note:
          'Each label sits directly on top of its field, and the two left-nav rows (Price Alerts, Account) stack tightly as one navigation group, set apart from the "Log out" button below by a clear gap.',
        pin: { xPct: 18, yPct: 52 },
      },
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'The Flights / Hotels / Car Hire pills share one identical style, and the two nav rows repeat one row-with-chevron pattern. Matching form quietly bundles each set into "the same kind of thing."',
        pin: { xPct: 23, yPct: 13 },
      },
      {
        slug: 'figure-ground',
        rating: 'mixed',
        note:
          'Both real actions — "Add airport" and "Log out" — are light grey on white, so neither lifts off the page as a figure. The one thing you\'re meant to click recedes into the background instead of standing forward.',
        pin: { xPct: 18, yPct: 66 },
      },
    ],
  },
  {
    id: 'calm-signup',
    title: 'Create a free account',
    app: 'Calm',
    domain: 'calm.com',
    category: 'Sign-up',
    platform: 'web',
    src: '/screens/teardowns/signup-calm.jpg',
    width: 1280,
    height: 720,
    sourceUrl: 'https://refero.design/pages/a8129610-1dc8-4de5-9e8b-04e0c668ef8f',
    summary:
      'A calm, perfectly centered form that cleanly splits "email" from "social" — but two of its three fields are tinted and one is white, so identical controls don\'t look identical.',
    verdicts: [
      {
        slug: 'symmetry',
        rating: 'good',
        note:
          'Everything is mirrored around one vertical axis — heading, fields, button, divider all centered. On a meditation brand, that balance isn\'t just tidy, it\'s on-message: the layout itself feels calm.',
        pin: { xPct: 50, yPct: 25 },
      },
      {
        slug: 'proximity',
        rating: 'good',
        note:
          'The three fields sit tight as one "sign up with email" group, then a clear gap and an OR divider open before the social buttons. Spacing alone tells you these are two different ways in — no headings needed.',
        pin: { xPct: 50, yPct: 47 },
      },
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'The green Continue button is the single saturated element on an otherwise white page, so it reads instantly as the primary figure — the obvious next step your eye lands on.',
        pin: { xPct: 50, yPct: 67 },
      },
      {
        slug: 'similarity',
        rating: 'mixed',
        note:
          'The first two fields are tinted pale blue while the password field is plain white. They\'re the same kind of control, but the mismatched fill quietly suggests they behave differently — similarity broken for no real reason.',
        pin: { xPct: 50, yPct: 38 },
      },
    ],
  },
  {
    id: 'ivory-feed',
    title: 'Home timeline',
    app: 'Ivory',
    domain: 'tapbots.com',
    category: 'Feed',
    platform: 'mobile',
    src: '/screens/teardowns/feed-ivory.jpg',
    width: 488,
    height: 1056,
    sourceUrl: 'https://refero.design/screens/528ca4e2-c585-48bd-879b-520e5cfcec1e',
    summary:
      'A textbook feed where every post is the same scannable skeleton — let down only by a floating badge that sits closer to the wrong thing.',
    verdicts: [
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'Every post is the identical skeleton — avatar, name and handle, text, media, then the action row. Because the shape repeats exactly, you always know where the reply and boost buttons will be without hunting.',
        pin: { xPct: 50, yPct: 77 },
      },
      {
        slug: 'proximity',
        rating: 'good',
        note:
          'Inside each post the avatar, name and time cluster together, the text hugs beneath, and the action icons group at the bottom — while generous gaps between posts keep them from bleeding into each other.',
        pin: { xPct: 28, yPct: 34 },
      },
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'Purple is rationed — the compose button and the one status pill — so those few accents pop as figures against a deliberately quiet grey-and-white feed. Colour is reserved for what you can act on.',
        pin: { xPct: 90, yPct: 85 },
      },
      {
        slug: 'proximity',
        rating: 'mixed',
        note:
          'The "FILTER DISABLED" badge floats between the filter row and the first post — but it sits closer to LA Legault\'s post than to the filters it actually describes. Proximity misfiles it, so it reads as if it belongs to the post.',
        pin: { xPct: 55, yPct: 28 },
      },
    ],
  },
  {
    id: 'instacart-search',
    title: 'Grocery search results',
    app: 'Instacart',
    domain: 'instacart.com',
    category: 'Search results',
    platform: 'web',
    src: '/screens/teardowns/search-instacart.jpg',
    width: 1120,
    height: 651,
    sourceUrl: 'https://refero.design/pages/641625da-2884-4918-8b9e-b4dddce0d899',
    summary:
      'Identical product cards and a cleanly-fenced filter popover make results easy to compare — but the promo bar and the Add buttons share one green, blurring "upsell" with "your task."',
    verdicts: [
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'The product cards are one identical template — image, price, name, rating, stock — so three very different meals become directly comparable at a glance. The filter chips likewise share one pill style.',
        pin: { xPct: 34, yPct: 52 },
      },
      {
        slug: 'common-region',
        rating: 'good',
        note:
          'The open Dietary popover is a white bordered panel fencing its checkbox and its Reset / Show buttons, and the left sidebar is its own region. Filter controls stay clearly separated from the results they act on.',
        pin: { xPct: 42, yPct: 28 },
      },
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'The green "+ Add" buttons sit forward as the action figures on each busy product photo, and the Dietary popover lifts off the page on a shadow — the two things you\'re meant to act on are the two things that pop.',
        pin: { xPct: 68, yPct: 34 },
      },
      {
        slug: 'similarity',
        rating: 'mixed',
        note:
          'The promotional "Cart Cash" bar top-right is the same green as the "+ Add" buttons. One colour is carrying two unrelated meanings — a marketing upsell and the core add-to-cart action — so the eye can\'t use green as a reliable "this is how you buy" signal.',
        pin: { xPct: 85, yPct: 8 },
      },
    ],
  },
  {
    id: 'adidas-product',
    title: 'Product detail',
    app: 'adidas',
    domain: 'adidas.com',
    category: 'Product detail',
    platform: 'web',
    src: '/screens/teardowns/product-adidas.jpg',
    width: 1120,
    height: 629,
    sourceUrl: 'https://refero.design/pages/dca975c6-c0d0-4aca-abd0-992cbf035d5b',
    summary:
      'A confident buy panel with a clear selected-size state — but the size chips fold two different measurements into one undifferentiated wall of near-identical pills.',
    verdicts: [
      {
        slug: 'proximity',
        rating: 'good',
        note:
          'The right column groups the title, price, description, sizes and CTA into one tight "buy this" panel, clearly set apart from the large image gallery on the left. You know exactly where the decision-making lives.',
        pin: { xPct: 80, yPct: 45 },
      },
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'The black "Added" CTA is the heaviest, darkest element on the page — no competition for what the primary action is. It reads as figure the instant your eye reaches the panel.',
        pin: { xPct: 84, yPct: 94 },
      },
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'The size chips are one uniform set, so the single filled-black chip ("M 3") jumps out as your current selection purely by breaking the pattern — similarity sets the field, one deliberate break carries the state.',
        pin: { xPct: 89, yPct: 67 },
      },
      {
        slug: 'similarity',
        rating: 'mixed',
        note:
          'Look closer and the chips actually encode two things at once — size and a 3-inch vs 4-inch inseam — but every chip is styled identically with no grouping between the two families. Similarity flattens a two-part choice into one confusing wall to scan.',
        pin: { xPct: 82, yPct: 76 },
      },
    ],
  },
  {
    id: 'amie-calendar',
    title: 'Weekly calendar',
    app: 'Amie',
    domain: 'amie.so',
    category: 'Calendar',
    platform: 'web',
    src: '/screens/teardowns/calendar-amie.jpg',
    width: 1280,
    height: 720,
    sourceUrl: 'https://refero.design/pages/75b8c7e9-91e3-4a00-8131-3eb29a9169e4',
    summary:
      'Colour-coded events and strong grid rails make a packed week readable at a glance — but tiny grid markers reuse the exact green of real events, blurring marker and meeting.',
    verdicts: [
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'Events are colour-coded by calendar — green, blue, pink, yellow — so your eye groups "the same kind of thing" across the whole week instantly, without reading a single label.',
        pin: { xPct: 82, yPct: 26 },
      },
      {
        slug: 'common-region',
        rating: 'good',
        note:
          'The month picker floats as a fenced white card, the task list is its own left region, and every event is a filled coloured block. Three clearly-bounded regions keep navigation, tasks and schedule from bleeding together.',
        pin: { xPct: 32, yPct: 20 },
      },
      {
        slug: 'continuation',
        rating: 'good',
        note:
          'The seven day-columns and horizontal hour-lines form strong rails the eye rides to read time, and the red "now" line is one continuous sweep across the week — continuation turns a grid of cells into a readable timeline.',
        pin: { xPct: 90, yPct: 44 },
      },
      {
        slug: 'similarity',
        rating: 'mixed',
        note:
          'The little green pill-markers dotted through the grid are the same green as the Yoga events. Because colour is the grouping cue, a quick glance can\'t tell a lightweight marker from a real green event — one hue is overloaded with two meanings.',
        pin: { xPct: 39, yPct: 47 },
      },
    ],
  },
  {
    id: 'ytmusic-player',
    title: 'Now playing',
    app: 'YouTube Music',
    domain: 'music.youtube.com',
    category: 'Media player',
    platform: 'mobile',
    src: '/screens/teardowns/player-ytmusic.jpg',
    width: 1280,
    height: 2775,
    sourceUrl: 'https://refero.design/screens/a016dd65-6516-4b9a-8de2-463e37211dbd',
    summary:
      'A beautifully balanced player where the white play button commands attention — but the album-tinted background it leans on also swallows the outer controls.',
    verdicts: [
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'The album art is the hero figure and the white circular play button is the one bright mark on a warm-brown ground — so your eye goes exactly where the designers want it, to the art and the single most important control.',
        pin: { xPct: 50, yPct: 25 },
      },
      {
        slug: 'symmetry',
        rating: 'good',
        note:
          'The player is mirrored around one vertical axis — centered art, centered play button, symmetric shuffle-prev-play-next-repeat row. That balance feels calm and finished, keeping focus on the music rather than the chrome.',
        pin: { xPct: 50, yPct: 57 },
      },
      {
        slug: 'common-region',
        rating: 'good',
        note:
          'Each engagement action sits in its own rounded pill — like, dislike, comment, save, share — so the icon and its count read as one tappable unit rather than loose symbols and numbers.',
        pin: { xPct: 20, yPct: 49 },
      },
      {
        slug: 'figure-ground',
        rating: 'mixed',
        note:
          'The background is tinted from the album art — atmospheric, but it drops the contrast on everything except the play button. The shuffle and repeat icons nearly dissolve into the brown ground, so the secondary controls are hard to find.',
        pin: { xPct: 12, yPct: 57 },
      },
    ],
  },
  {
    id: 'nike-cart',
    title: 'Shopping bag',
    app: 'Nike',
    domain: 'nike.com',
    category: 'Cart',
    platform: 'web',
    src: '/screens/teardowns/cart-nike.jpg',
    width: 1120,
    height: 629,
    sourceUrl: 'https://refero.design/pages/15ae817b-facb-42dd-9c6d-fe279a9c0db9',
    summary:
      'A clean two-column bag with an obvious Checkout — undercut only by a PayPal button of equal weight sitting right beneath it, so two CTAs compete for "the way forward."',
    verdicts: [
      {
        slug: 'proximity',
        rating: 'good',
        note:
          'Each bag item clusters its image, name, price and quantity controls into one block, and the whole item list sits clearly apart from the Summary column. Spacing alone tells you "these are the things" versus "here\'s the total."',
        pin: { xPct: 30, yPct: 35 },
      },
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'The black Checkout button is the darkest, heaviest mark in the summary, so it reads instantly as the primary figure — the eye lands on it the moment it enters that column.',
        pin: { xPct: 77, yPct: 72 },
      },
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'The summary rows all share one label-left, value-right pattern, so Subtotal, Shipping and Tax line up as a scannable set and the eye can run straight down to the Total.',
        pin: { xPct: 82, yPct: 37 },
      },
      {
        slug: 'figure-ground',
        rating: 'mixed',
        note:
          'Checkout (black) and PayPal (outlined) are the same pill size, stacked directly on top of each other. Two near-equal figures compete, so the single primary path is less obvious than it should be at the most important moment.',
        pin: { xPct: 77, yPct: 82 },
      },
    ],
  },
  {
    id: 'monodesk-kanban',
    title: 'Task board',
    app: 'MonoDesk',
    domain: 'monodesk.com',
    category: 'Kanban board',
    platform: 'web',
    src: '/screens/teardowns/kanban-monodesk.jpg',
    width: 1120,
    height: 653,
    sourceUrl: 'https://refero.design/pages/17159488-2265-4567-a217-dafee8df5dec',
    summary:
      'Nested regions and identical cards make the board effortless to read — but the three columns are styled so alike that nothing signals work actually flows left to right.',
    verdicts: [
      {
        slug: 'common-region',
        rating: 'good',
        note:
          'A kanban board is common region twice over: each column is a fenced region (To Do / Doing / Done) and each card is a fenced region inside it. That nesting is the entire reason you read "this task is in this stage" at a glance.',
        pin: { xPct: 20, yPct: 25 },
      },
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'Every task card is the identical template — title, time estimate, calendar icon — so a card in Doing is unmistakably the same kind of object as one in To Do. That sameness is what lets you mentally drag a task across columns.',
        pin: { xPct: 46, yPct: 33 },
      },
      {
        slug: 'proximity',
        rating: 'good',
        note:
          'Cards stack tight with even gaps inside each column, while the "+ Add Task" action sits slightly separated at the bottom — spacing bundles the real tasks and sets the create action apart.',
        pin: { xPct: 20, yPct: 42 },
      },
      {
        slug: 'continuation',
        rating: 'mixed',
        note:
          'The three columns are styled identically — same header, same background, no arrows or colour gradient — so nothing visually signals that work flows To Do → Doing → Done. You rely entirely on the labels and convention to feel the direction.',
        pin: { xPct: 50, yPct: 23 },
      },
    ],
  },
  {
    id: 'polar-table',
    title: 'Discounts table',
    app: 'Polar',
    domain: 'polar.sh',
    category: 'Data table',
    platform: 'web',
    src: '/screens/teardowns/table-polar.jpg',
    width: 1120,
    height: 629,
    sourceUrl: 'https://refero.design/pages/85ceb767-a546-49ad-89ab-cb9c716a66de',
    summary:
      'Column rails and uniform rows make this table instantly scannable — but two headers are rendered a lighter grey than the rest, implying a hierarchy that isn\'t really there.',
    verdicts: [
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'Every row shares one identical structure, so you read the header once and each row maps to it — Name here, Amount there. That relentless sameness is the only reason a wall of records is scannable at all.',
        pin: { xPct: 30, yPct: 42 },
      },
      {
        slug: 'continuation',
        rating: 'good',
        note:
          'Tight column alignment forms vertical rails: the eye rides straight down the Amount column to compare -30, -50, -15, -20 without the numbers ever wandering off-line. The row dividers guide it across.',
        pin: { xPct: 44, yPct: 50 },
      },
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'The row-action popover floats above the table on a shadow, and inside it the red "Delete Discount" pops against the neutral menu — colour marks the one destructive action as a distinct figure you won\'t hit by accident.',
        pin: { xPct: 90, yPct: 48 },
      },
      {
        slug: 'similarity',
        rating: 'mixed',
        note:
          'Two of the column headers (Amount, Redemptions) are a lighter grey than the others. That break in the uniform header row implies some columns matter less than the rest — a hierarchy that doesn\'t actually exist, so it just reads as accidental inconsistency.',
        pin: { xPct: 47, yPct: 26 },
      },
    ],
  },
  {
    id: 'whatsapp-chat',
    title: 'Chat conversation',
    app: 'WhatsApp',
    domain: 'whatsapp.com',
    category: 'Chat',
    platform: 'mobile',
    src: '/screens/teardowns/chat-whatsapp.jpg',
    width: 1280,
    height: 2775,
    sourceUrl: 'https://refero.design/screens/80c9b1a4-04d2-49eb-bae5-fc94187235bb',
    summary:
      'Messages read cleanly over a busy wallpaper and sort themselves by sender at a glance — but two media messages get two different container treatments, so "what counts as a bubble" is defined inconsistently.',
    verdicts: [
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'Every message lifts clearly off the doodle wallpaper as a figure while the doodles stay faint ground. It\'s a hard case — a patterned background — handled well, so content always reads on top.',
        pin: { xPct: 55, yPct: 24 },
      },
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'Sent messages are green and right-aligned; received are white or framed and left-aligned. Colour plus side groups every message by who sent it — you never need a name label to know which is which.',
        pin: { xPct: 82, yPct: 37 },
      },
      {
        slug: 'proximity',
        rating: 'good',
        note:
          'The composer controls — plus, field, sticker, camera, mic — cluster tightly along the bottom as one "compose" group, clearly separated from the message thread above.',
        pin: { xPct: 50, yPct: 61 },
      },
      {
        slug: 'common-region',
        rating: 'mixed',
        note:
          'The round video note floats frameless directly on the wallpaper, while the other video sits inside a rounded frame. Two media messages, two different container treatments — so the boundary of "a message" is defined inconsistently from one to the next.',
        pin: { xPct: 65, yPct: 48 },
      },
    ],
  },
  {
    id: 'poppy-map',
    title: 'Route preview',
    app: 'Poppy',
    domain: 'getpoppy.app',
    category: 'Map & route',
    platform: 'mobile',
    src: '/screens/teardowns/map-poppy.jpg',
    width: 1280,
    height: 2775,
    sourceUrl: 'https://refero.design/screens/d4df7e13-a530-4c18-be6c-770cf2c0e949',
    summary:
      'A route line does the heavy lifting of tying start to destination — but the two bottom actions are styled identically, so "order a ride" (spends money) looks the same as "dismiss."',
    verdicts: [
      {
        slug: 'connectedness',
        rating: 'good',
        note:
          'The blue route line literally connects Start to Destination — the strongest grouping cue there is. It turns two far-apart pins on a busy map into one unmistakable journey, no matter what sits between them.',
        pin: { xPct: 45, yPct: 26 },
      },
      {
        slug: 'similarity',
        rating: 'good',
        note:
          'The three-stat row (Duration, Distance, Flat) shares one icon-value-label template, and the Driving/Walking/Transit toggle repeats one pill — so both instantly parse as "compare these three / pick one."',
        pin: { xPct: 40, yPct: 46 },
      },
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'The orange "Open in Maps" button is the one saturated element below the map, and the red Destination pin pops against the muted streets — the goal and the primary action are exactly the two things that stand forward.',
        pin: { xPct: 50, yPct: 64 },
      },
      {
        slug: 'similarity',
        rating: 'mixed',
        note:
          '"Order ride instead" and "Dismiss" sit side by side in the identical plain-text style. One spends money and one is harmless, but similarity flattens them into peers — so a consequential action looks like a throwaway one.',
        pin: { xPct: 30, yPct: 71 },
      },
    ],
  },
  {
    id: 'deel-404',
    title: 'Lost in space',
    app: 'Deel',
    domain: 'deel.com',
    category: '404 error',
    platform: 'web',
    src: '/screens/teardowns/notfound-deel.jpg',
    width: 1280,
    height: 720,
    sourceUrl: 'https://refero.design/pages/8ae06356-6017-4e0d-befa-21b21b61e843',
    summary:
      'A clever, balanced error page where you still read "404" even though an alien replaces the zero — but the illustration is so large it shoves the actual "Go home" button below the fold.',
    verdicts: [
      {
        slug: 'closure',
        rating: 'good',
        note:
          'The alien stands exactly where the "0" of 404 should be, holding the flag. Your brain closes the gap and reads "404" anyway — the missing digit is supplied for you. It\'s closure used as a joke.',
        pin: { xPct: 50, yPct: 44 },
      },
      {
        slug: 'symmetry',
        rating: 'good',
        note:
          'The whole composition is balanced around a central vertical axis — 4, character, 4, with the heading centered beneath. That symmetry makes an error state feel calm and deliberate rather than broken.',
        pin: { xPct: 30, yPct: 45 },
      },
      {
        slug: 'figure-ground',
        rating: 'good',
        note:
          'The character reads as a crisp figure floating on a soft grey cloud that clearly sits back as ground. The playful figure comes forward and takes the sting out of hitting a dead end.',
        pin: { xPct: 55, yPct: 42 },
      },
      {
        slug: 'figure-ground',
        rating: 'mixed',
        note:
          'But the illustration is so large it fills the viewport and pushes the one useful control — the "Go home" button — below the fold. The decorative figure outranks the functional one, so recovery is the hardest thing to find.',
        pin: { xPct: 50, yPct: 91 },
      },
    ],
  },
]

/** Case studies grouped by category, preserving first-seen order. */
export function caseStudiesByCategory(): { category: string; items: CaseStudy[] }[] {
  const order: string[] = []
  const map = new Map<string, CaseStudy[]>()
  for (const cs of CASE_STUDIES) {
    if (!map.has(cs.category)) {
      map.set(cs.category, [])
      order.push(cs.category)
    }
    map.get(cs.category)!.push(cs)
  }
  return order.map((category) => ({ category, items: map.get(category)! }))
}
