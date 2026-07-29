/**
 * Genuine app screenshots (sourced via Refero) used in the "Live example"
 * panel and the "Seen in the wild" gallery. Falls back to the drawn SVG
 * Mock for any slug/device not listed here.
 *
 * `pins` are small numbered markers overlaid on the image (percentage
 * position from the top-left) pointing at the specific groups that
 * demonstrate the principle in that particular screen.
 */

export type Pin = { n: number; xPct: number; yPct: number; why?: string }

export type RealScreen = {
  src: string
  width: number
  height: number
  alt: string
  app: string
  /** The real product's own domain, shown in the fake browser address bar (web shots only). */
  domain?: string
  sourceUrl: string
  note: string
  pins?: Pin[]
}

export const REAL_SCREENS: Partial<Record<string, { web?: RealScreen; mobile?: RealScreen }>> = {
  proximity: {
    web: {
      src: '/screens/proximity/square-location-details.jpg',
      width: 1280,
      height: 1004,
      alt: 'Square location-details form: Basic Information, Business Address, and Contact Information each form a tight block of rows, separated by section headings and gaps.',
      app: 'Square',
      domain: 'squareup.com',
      sourceUrl: 'https://refero.design/pages/29cfaaf6-80e3-4fab-bbc6-6fffb160c18e',
      note: 'Each section’s rows sit flush against each other — no gap inside a group — then a heading and real whitespace mark the start of the next one. Three groups, made by spacing and headings alone.',
      pins: [
        { n: 1, xPct: 8, yPct: 28, why: 'Basic Information rows sit flush together — one group.' },
        { n: 2, xPct: 8, yPct: 68, why: 'Business Address forms its own tight block after a gap.' },
        { n: 3, xPct: 8, yPct: 90, why: 'Contact Information starts a third group, same trick again.' },
      ],
    },
    mobile: {
      src: '/screens/proximity/hims-sign-in.jpg',
      width: 488,
      height: 1056,
      alt: 'Hims app sign-in screen: email and password fields sit tight together, then a bigger gap opens before the Sign in button and social login options.',
      app: 'Hims',
      sourceUrl: 'https://refero.design/screens/60f4955a-44bf-432d-b429-719d04679b70',
      note: 'Email and password sit tight to their own fields; a bigger gap opens before "Forgot your password?" and Sign in, and again before the Google/Apple buttons — three groups made entirely by spacing, no lines or boxes.',
      pins: [
        { n: 1, xPct: 10, yPct: 22, why: 'Email + password sit tight — read as one "credentials" group.' },
        { n: 2, xPct: 10, yPct: 31, why: 'A bigger gap opens here, starting the sign-in-actions group.' },
      ],
    },
  },
  similarity: {
    web: {
      src: '/screens/similarity/web-candidate-dropbox.jpg',
      width: 1120,
      height: 629,
      alt: 'Dropbox admin console members table: the "Manage access" link is styled identically on every row, so it reads as the same kind of action wherever it appears.',
      app: 'Dropbox',
      domain: 'dropbox.com',
      sourceUrl: 'https://refero.design/pages/c3e50548-7421-4c7d-a721-3611243d25f0',
      note: 'Different names, different avatars, different rows — but "Manage access" is styled exactly the same every time. That repeated look is what tells you it is always the same kind of action, before you even read the words.',
      pins: [
        { n: 1, xPct: 77, yPct: 51, why: '"Manage access" styled identically here...' },
        { n: 2, xPct: 77, yPct: 63, why: '...and here — same style says "same action," any row.' },
      ],
    },
    mobile: {
      src: '/screens/similarity/planny-tags.jpg',
      width: 488,
      height: 1056,
      alt: 'Planny task app: small coloured tag dots on a task card match the colour of the larger tag tiles in the tag picker below.',
      app: 'Planny',
      sourceUrl: 'https://refero.design/screens/0b87539b-894d-4fe0-a593-b49498218d9d',
      note: 'Every tag tile shares the same rounded-card shape, so you instantly recognise them all as "tags" — then colour tells them apart. The tiny dots on the task card reuse the exact same colours, so you can match a task to its tags at a glance.',
      pins: [
        { n: 1, xPct: 25, yPct: 30, why: 'Tag tiles share one shape — colour alone tells them apart.' },
        { n: 2, xPct: 50, yPct: 66, why: 'These dots reuse the same colours to match task ↔ tag.' },
      ],
    },
  },
  closure: {
    web: {
      src: '/screens/closure/web-medium-skeleton.jpg',
      width: 1120,
      height: 629,
      alt: 'Medium skeleton loading screen: grey placeholder bars stand in for an avatar and paragraphs of text that have not loaded yet.',
      app: 'Medium',
      domain: 'medium.com',
      sourceUrl: 'https://refero.design/pages/2e13c86a-5192-4333-8ed0-5cd8ca57c28a',
      note: 'None of this has actually loaded — it is just grey rectangles. But your brain closes the gap between "grey bar" and "line of text," so you read a whole headline, a byline, and paragraphs before a single word exists.',
      pins: [
        { n: 1, xPct: 27, yPct: 26, why: 'A grey bar reads as a headline before any text has loaded.' },
        { n: 2, xPct: 49, yPct: 43, why: 'Grey lines read as paragraph text — your brain fills the words.' },
      ],
    },
    mobile: {
      src: '/screens/closure/mobile-netflix-progress.jpg',
      width: 488,
      height: 1057,
      alt: 'Netflix episode list: a small ring next to each episode is only partially drawn, yet reads instantly as a circular progress indicator.',
      app: 'Netflix',
      sourceUrl: 'https://refero.design/screens/e80dd747-d43e-484f-9665-55c3fee3a44b',
      note: 'Each ring is missing a slice — it is not a complete circle. Your brain closes that gap automatically and reads "circular progress control" anyway, the same way a dashed line still reads as one continuous line.',
      pins: [
        { n: 1, xPct: 94, yPct: 24, why: 'This ring is missing a slice, yet reads as one full circle.' },
        { n: 2, xPct: 94, yPct: 34, why: 'Same trick, next episode down — closure isn\'t a one-off.' },
      ],
    },
  },
  continuation: {
    web: {
      src: '/screens/continuation/web-typefully-linechart.jpg',
      width: 1280,
      height: 720,
      alt: 'Typefully follower-growth chart: a smooth line stays flat, then curves sharply upward to the final point.',
      app: 'Typefully',
      domain: 'typefully.com',
      sourceUrl: 'https://refero.design/pages/aef6b9ab-df0a-4af9-a03c-0280f77eae55',
      note: 'Your eye starts at the flat left edge and rides the curve all the way to the top-right point without ever stopping — that smooth path is exactly what makes the sudden growth spike feel like one continuous story instead of a jump.',
      pins: [
        { n: 1, xPct: 64, yPct: 67, why: 'The flat stretch is where your eye first picks up the path.' },
        { n: 2, xPct: 72, yPct: 42, why: 'The curve carries your eye straight up into the spike.' },
      ],
    },
    mobile: {
      src: '/screens/continuation/mobile-netflix-carousel.jpg',
      width: 488,
      height: 1057,
      alt: 'Netflix "My List" row: the last poster card is sliced off at the right edge of the screen, implying more titles to scroll to.',
      app: 'Netflix',
      sourceUrl: 'https://refero.design/screens/5d4aa3b0-6e9b-4fa1-9557-4304d24535f2',
      note: 'That last poster is deliberately cut in half by the screen edge. Your eye reads the row as continuing past the visible edge — a wordless "swipe for more" that a hard stop wouldn\'t give you.',
      pins: [{ n: 1, xPct: 97, yPct: 51, why: 'Cut clean in half — your eye reads "more, keep scrolling."' }],
    },
  },
  'common-fate': {
    web: {
      src: '/screens/common-fate/web-resend-bulk.jpg',
      width: 1120,
      height: 804,
      alt: 'Resend audience table: five non-adjacent rows are checked, and a sticky bottom bar reads "5 selected · Edit · Delete."',
      app: 'Resend',
      domain: 'resend.com',
      sourceUrl: 'https://refero.design/pages/f3d27ddd-f531-4538-bc82-9432e65e48f0',
      note: 'These five rows aren\'t next to each other, don\'t share a colour, and aren\'t in the same segment — the only thing linking them is that they were all checked, so they now share a fate: they\'ll all be edited or deleted together. That shared destiny is common fate acting through a checkbox instead of motion.',
      pins: [
        { n: 1, xPct: 22, yPct: 41, why: 'Checked here, far from row 2 — nothing links them visually.' },
        { n: 2, xPct: 74, yPct: 68, why: 'The sticky bar proves it: both rows now share one fate.' },
      ],
    },
    mobile: {
      src: '/screens/common-fate/mobile-dropbox-select.jpg',
      width: 488,
      height: 1056,
      alt: 'Dropbox photo picker: two non-adjacent photos are checked, and a bottom sheet reads "2 Selected items · Export · Delete."',
      app: 'Dropbox',
      sourceUrl: 'https://refero.design/screens/36480e27-c367-4c0d-b61f-b99a55d2c083',
      note: 'The two checked photos sit in completely different rows with unrelated images between them — but because they were selected together, they now share one fate: export or delete happens to both, as a single group.',
      pins: [
        { n: 1, xPct: 55, yPct: 33, why: 'First photo checked — nothing links it to #2 visually.' },
        { n: 2, xPct: 80, yPct: 45, why: 'Second photo, different row — same shared fate as #1.' },
        { n: 3, xPct: 50, yPct: 77, why: 'The bottom sheet confirms: one action for both, together.' },
      ],
    },
  },
  'figure-ground': {
    web: {
      src: '/screens/figure-ground/web-fourmula-modal.jpg',
      width: 1120,
      height: 629,
      alt: 'Fourmula.ai "Remove asset" confirmation modal, sharp and in focus, over a heavily blurred and dimmed product gallery.',
      app: 'Fourmula.ai',
      domain: 'fourmula.ai',
      sourceUrl: 'https://refero.design/pages/b10f2e7d-85f9-4cf8-8c74-50ec4f46950c',
      note: 'The gallery behind the modal isn\'t just dimmed — it\'s fully blurred out of focus. That extra push makes the "ground" reading completely unambiguous: there is no question which layer you\'re meant to act on right now.',
      pins: [
        { n: 1, xPct: 50, yPct: 50, why: 'Sharp, undimmed, dead centre — this reads as the figure.' },
        { n: 2, xPct: 9, yPct: 48, why: 'Blurred and dimmed — demoted to ground, not competing for focus.' },
      ],
    },
    mobile: {
      src: '/screens/figure-ground/mobile-applebooks-dimming.jpg',
      width: 488,
      height: 1057,
      alt: 'Apple Books reading screen with a "Background Dimming" bottom sheet open, set to Medium, over visibly dimmed page text.',
      app: 'Apple Books',
      sourceUrl: 'https://refero.design/screens/02e88598-549e-421b-b3c5-5158e5816009',
      note: 'This one is almost too perfect: the control panel is literally titled "Background Dimming," and you can see the page text behind it actually dimmed to Medium — the app is showing you figure/ground while also being a figure/ground example.',
      pins: [
        { n: 1, xPct: 50, yPct: 74, why: 'The slider is literally titled "Background Dimming."' },
        { n: 2, xPct: 50, yPct: 28, why: 'Text behind the sheet is visibly dimmed to Medium — that\'s ground.' },
      ],
    },
  },
  symmetry: {
    web: {
      src: '/screens/symmetry/web-epidemic-split.jpg',
      width: 1120,
      height: 629,
      alt: 'Epidemic Sound login page: an exact 50/50 split between a dark login form on the left and a colourful image panel on the right.',
      app: 'Epidemic Sound',
      domain: 'epidemicsound.com',
      sourceUrl: 'https://refero.design/pages/0a8875f7-5bb9-4c68-b22a-cb5ea24232a4',
      note: 'Two halves that share almost nothing visually — dark form, bright surreal photo — still read as one balanced, deliberate whole purely because they\'re split exactly down the middle.',
      pins: [
        { n: 1, xPct: 25, yPct: 50, why: 'Dark login form — half the balance, unlike the right in every way.' },
        { n: 2, xPct: 75, yPct: 50, why: 'Bright photo panel — the opposite half, still perfectly balanced.' },
      ],
    },
    mobile: {
      src: '/screens/symmetry/mobile-tinder-grid.jpg',
      width: 488,
      height: 1056,
      alt: 'Tinder onboarding screen: an even 2-column, 3-row grid of identical dashed photo placeholders.',
      app: 'Tinder',
      sourceUrl: 'https://refero.design/screens/649df736-92d4-4ed6-9106-b8b7055308db',
      note: 'Six identical placeholders in a perfectly even grid — no single tile draws the eye more than another, so the whole block reads as one calm, balanced unit rather than six separate boxes.',
      pins: [{ n: 1, xPct: 50, yPct: 44, why: 'Six identical placeholders — no tile outweighs another.' }],
    },
  },
  'common-region': {
    web: {
      src: '/screens/common-region/web-netflix-profile.jpg',
      width: 1120,
      height: 629,
      alt: 'Netflix Edit Profile page: unbordered name/gender fields at the top, versus a bordered "Contact Info" card fencing the Name and Email rows below.',
      app: 'Netflix',
      domain: 'netflix.com',
      sourceUrl: 'https://refero.design/pages/36cfa4c4-6cbc-4353-92ea-a423b408b9e9',
      note: 'Compare the top of the page (fields just floating in space) with the "Contact Info" card lower down: the border is the only thing telling you Name and Email are one related group, not two random rows.',
      pins: [
        { n: 1, xPct: 55, yPct: 28, why: 'No border here — fields just float, not clearly grouped.' },
        { n: 2, xPct: 50, yPct: 89, why: 'A border fences Name + Email into one obvious group.' },
      ],
    },
    mobile: {
      src: '/screens/common-region/mobile-sora-settings.jpg',
      width: 488,
      height: 1057,
      alt: 'Sora app settings screen: three separately-bordered rounded cards grouping Account options, a single Privacy row, and About/legal links.',
      app: 'Sora',
      sourceUrl: 'https://refero.design/screens/3d8e4693-2226-46c2-8c97-64fc60714bb8',
      note: 'Account, Cameo Access, Data controls and Parental controls share one rounded border and read as one group. Drop down to "About" and a second border starts a completely new group — the fence is doing all the organising, not the (identical) spacing.',
      pins: [
        { n: 1, xPct: 50, yPct: 27, why: 'One rounded border fences four settings into a single group.' },
        { n: 2, xPct: 50, yPct: 70, why: 'A new border starts here — a second, separate group begins.' },
      ],
    },
  },
  connectedness: {
    web: {
      src: '/screens/connectedness/web-relume-sitemap.jpg',
      width: 1280,
      height: 720,
      alt: 'Relume sitemap editor: a "Home" node connects downward via thin lines to "About Us," "Services," and "Contact" child nodes.',
      app: 'Relume',
      domain: 'relume.io',
      sourceUrl: 'https://refero.design/pages/abe0e3bc-c06d-4989-a9ee-8427b2b0eedb',
      note: 'Home and its three subpages don\'t touch, don\'t share a colour, and aren\'t boxed together — but the thin line running from Home down to About Us, Services, and Contact reads as a stronger bond than any of that. A line beats proximity or colour every time.',
      pins: [
        { n: 1, xPct: 51, yPct: 10, why: '"Home" — the parent every line below traces back to.' },
        { n: 2, xPct: 51, yPct: 75, why: 'The line splits three ways here — one bond, three children.' },
        { n: 3, xPct: 51, yPct: 82, why: 'Services\' own line branches again to its two sub-pages.' },
      ],
    },
    mobile: {
      src: '/screens/connectedness/mobile-paypal-tracking.jpg',
      width: 488,
      height: 1056,
      alt: 'PayPal package-tracking card: four checkmark dots joined by one continuous green line, ending at "Delivered!"',
      app: 'PayPal',
      sourceUrl: 'https://refero.design/screens/33637751-edc5-48c0-a83a-bcf0db183e6e',
      note: 'Four identical green dots, evenly spaced — nothing about their shape or colour ranks them. The line drawn through all four is what tells you they\'re one journey, in order, ending at "Delivered!" Remove the line and you\'d just have four unrelated dots.',
      pins: [
        { n: 1, xPct: 11, yPct: 34, why: 'First checkpoint — the line starts its journey here.' },
        { n: 2, xPct: 49, yPct: 34, why: 'Middle link — nothing special, just part of the chain.' },
        { n: 3, xPct: 92, yPct: 34, why: '"Delivered!" — the line\'s endpoint, not just a label.' },
      ],
    },
  },
}
