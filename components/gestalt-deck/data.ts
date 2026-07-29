export type QuizOption = {
  label: string
  correct: boolean
  explain: string
}

export type Principle = {
  n: string
  slug: string
  name: string
  short: string // compressed name for the chip nav
  definition: string
  demoLabel: string // aria-label for the demo svg
  mockLabel: string // aria-label for the mock svg
  quizQuestion: string
  options: QuizOption[]
  eyeAsks: string
  eli10: {
    definition: string
    story: string
    real: string
    ui: string
  }
  realLife: string[]
  uiDesign: string[]
}

export const principles: Principle[] = [
  {
    n: '01',
    slug: 'proximity',
    name: 'Proximity',
    short: 'Proximity',
    definition:
      'Elements placed near one another are read as a group — no matter their colour or shape.',
    demoLabel: 'Eight dots that regroup into four pairs when spacing is uneven.',
    mockLabel:
      'A login form where labels hug their fields and a wider gap separates the email group from the password group.',
    quizQuestion:
      'A form has First Name and Last Name close together, a gap, then Email. What does the user submit as “name”?',
    options: [
      {
        label: 'First and Last only',
        correct: true,
        explain:
          'The gap before Email drew the boundary — spacing did the labelling nobody wrote.',
      },
      {
        label: 'All three fields',
        correct: false,
        explain: 'Only if the spacing were uniform. The gap is what excludes Email.',
      },
      {
        label: "Can't tell without labels",
        correct: false,
        explain: 'The layout already answered this before any label was read.',
      },
    ],
    eyeAsks: "What's huddled together?",
    eli10: {
      definition:
        'Your eyes think things sitting close together are friends on the same team. Push them apart and they suddenly feel like strangers. The empty space works like an invisible fence.',
      story:
        'Picture a playground. Four kids huddle by the swings, four more huddle by the slide. Nobody put up a sign, but you instantly know there are two teams — just from who\u2019s standing near who.',
      real:
        'Walk down a supermarket aisle. All the shampoos sit together, all the soaps sit together. No one labels a “shampoo zone” — the gap between the groups quietly tells you where one ends and the next begins.',
      ui:
        'On a sign-up form, the word “Email” sits snug on top of its box, then a bigger gap, then “Password” on top of its box. That little gap is the only reason you know which label owns which field.',
    },
    realLife: [
      'Letters bunching into words, spaces splitting them',
      'Books grouped shelf by shelf',
      'Forks, knives and spoons in a drawer tray',
      'Friend-clusters at a party',
      'Remote buttons grouped by job',
      'Shopping-list items sorted by aisle',
      'Keyboard keys spaced into sections',
      'The gap before the total on a receipt',
      'Chairs pulled together for one chat',
      'Blank lines splitting paragraphs',
    ],
    uiDesign: [
      'A label sitting tight above its input',
      'Form fields split into sections by whitespace',
      'Nav links spaced away from the logo',
      'Icon clusters on a toolbar',
      'Padding that keeps cards apart',
      'Footer links sorted into columns',
      'Settings grouped under headings',
      'Related buttons placed side by side',
      'A caption hugging its image',
      'List rows split by gaps, not lines',
    ],
  },
  {
    n: '02',
    slug: 'similarity',
    name: 'Similarity',
    short: 'Similarity',
    definition:
      'Things that share a visual trait — colour, shape, size — belong together, even scattered across a layout.',
    demoLabel:
      'A grid of dots that reads as columns when alternate columns are coloured ochre.',
    mockLabel:
      'A formatting toolbar where one colour groups the text tools and another groups the align tools.',
    quizQuestion:
      'Every button on a settings page is grey except one, which is red. What does a user assume before reading it?',
    options: [
      {
        label: "It's the featured action",
        correct: false,
        explain: 'Red reads as a warning colour before it reads as emphasis.',
      },
      {
        label: "It's dangerous or destructive",
        correct: true,
        explain: 'One trait — colour — carried the meaning. No label required.',
      },
      {
        label: "It's simply disabled",
        correct: false,
        explain:
          'Disabled states usually desaturate, not stand out — the opposite move.',
      },
    ],
    eyeAsks: 'What looks alike?',
    eli10: {
      definition:
        'Your brain scoops up things that look the same into one team — same colour, same shape, same size. Even if they\u2019re scattered far apart, matching looks make them feel connected.',
      story:
        'Imagine a soccer match. One team wears red, the other wears blue. Players run everywhere, yet you never lose track of who\u2019s on whose side — your eyes follow the colours, not the spots on the field.',
      real:
        'Dump a box of crayons on the floor and you can still spot “all the reds” in a second, even though they\u2019re mixed up everywhere. Your eyes sort by looks, not by location.',
      ui:
        'In an app, every button you can tap is the same blue. You learn “blue means I can click it” without anyone telling you. The matching colour is a secret rule your eyes picked up.',
    },
    realLife: [
      'Sports team jerseys',
      'Traffic lights (red means the same everywhere)',
      'School uniforms',
      'Sale tags all the same colour',
      'Matching socks in a drawer',
      'Same-shape road signs',
      'LEGO bricks sorted by colour',
      'Coins of the same value',
      'All the yellow emoji faces',
      'Identical fence posts read as one fence',
    ],
    uiDesign: [
      'Every link the same blue',
      'Primary buttons sharing one colour',
      'Destructive actions all in red',
      'Icons drawn in one consistent style',
      'Same-size avatars down a list',
      'Tags and chips styled alike',
      'Disabled items all greyed out',
      'Headings all the same size and weight',
      'Selected items sharing a highlight',
      'A colour legend tying a chart together',
    ],
  },
  {
    n: '03',
    slug: 'closure',
    name: 'Closure',
    short: 'Closure',
    definition:
      'Handed an incomplete shape, the mind supplies the missing edges to perceive a whole.',
    demoLabel:
      'A dashed circle and a corner-bracket square that break into arcs and corners when the gaps widen.',
    mockLabel:
      'A gapped ring logomark beside a wordmark, where the eye finishes the ring.',
    quizQuestion:
      'A logo is built from a few disconnected shapes with visible white gaps between them. What does the eye do?',
    options: [
      {
        label: 'Sees fragments and hesitates',
        correct: false,
        explain: 'Only past a certain gap width — small gaps get bridged instantly.',
      },
      {
        label: 'Completes the outline itself',
        correct: true,
        explain:
          'This is exactly what makes minimal marks feel clever instead of broken.',
      },
      {
        label: "Assumes the file didn't load",
        correct: false,
        explain:
          'That reading needs a much bigger break in the shape than closure tolerates.',
      },
    ],
    eyeAsks: "What's the whole here?",
    eli10: {
      definition:
        'When a shape has small gaps in it, your brain quietly fills them in so you see the whole thing. You don\u2019t even notice you\u2019re doing the drawing yourself.',
      story:
        'Think of a dot-to-dot puzzle before you connect it. Even with the lines missing, you can often already “see” the puppy hiding in the dots. Your brain sketches the rest for you.',
      real:
        'A cookie with a bite taken out is still a “round cookie” in your head — you picture the missing piece automatically instead of seeing a broken shape.',
      ui:
        'Loads of famous logos are built from separate pieces with gaps between them, yet you still see one clean shape. The gaps are exactly what make those logos feel clever.',
    },
    realLife: [
      'Dotted lines you read as one line',
      "A bitten cookie still seen as 'round'",
      'Constellations you turn into shapes',
      'A cat behind a picket fence (still whole)',
      'A jigsaw missing one piece',
      'A word with one smudged letter',
      'A circle drawn with dashes',
      'Skywriting fading but still readable',
      'A torn poster you can still read',
      'Footprints implying a whole path',
    ],
    uiDesign: [
      'The IBM striped-letter logo',
      'The WWF panda made of blobs',
      'A progress ring with a gap, still a ring',
      'Outline icons with tiny stroke breaks',
      'A donut-chart slice completing the circle',
      'A dashed drop-zone border read as a box',
      "An ellipsis '…' implying more text",
      'A skeleton loader read as a coming card',
      'Segmented activity rings read as whole',
      "A dotted 'cut here' line",
    ],
  },
  {
    n: '04',
    slug: 'continuation',
    name: 'Continuation',
    short: 'Continuation',
    definition:
      'The eye follows the smoothest available path and reads a line as continuing, never abruptly reversing.',
    demoLabel:
      'Five dots that the eye reads as one smooth curve rather than a jagged out-of-order path.',
    mockLabel:
      'A horizontal card rail with the last card clipped at the frame edge, implying more to scroll.',
    quizQuestion:
      'A chart line dips sharply, then keeps climbing. Does the reader mentally smooth over the dip?',
    options: [
      {
        label: 'Yes — reads it as one trend',
        correct: true,
        explain:
          'The eye prefers the smoothest continuation over the sharpest bend, every time.',
      },
      {
        label: 'No — reads two unrelated trends',
        correct: false,
        explain: 'That parse needs an actual break in the line, not just a dip.',
      },
      {
        label: 'Ignores the line entirely',
        correct: false,
        explain:
          "Continuation is exactly why that doesn't happen — the eye can't help but follow it.",
      },
    ],
    eyeAsks: 'Where was I going?',
    eli10: {
      definition:
        'Your eyes love following smooth lines. When two lines cross, you glide straight through along the gentle path instead of making a sharp turn.',
      story:
        'Imagine a waterslide. Once you\u2019re sliding you follow the smooth twists all the way down — you\u2019d never suddenly leap onto a different slide halfway. Your eyes ride a line the exact same way.',
      real:
        'On a road, even when another road crosses yours, you always know which way “your” road keeps going. You follow the smooth path, not the turn-off.',
      ui:
        'A row of cards where the last one is sliced off at the screen edge whispers “there\u2019s more this way — keep scrolling.” Your eye wants to follow the line right off the edge.',
    },
    realLife: [
      'Roads and highways',
      'A twisty waterslide',
      'Train tracks',
      'A river winding through hills',
      'Reading along a line of text',
      'A queue of people',
      'Rows of cinema seats',
      'A garden hose you trace with your eye',
      'Power lines strung between poles',
      'A hiking trail',
    ],
    uiDesign: [
      'A card row clipped at the edge',
      'A line chart you trace with your eye',
      'A carousel peeking the next slide',
      'An underline leading across a link',
      "A stepper's connecting line",
      'A vertical timeline',
      'Text columns guiding the eye down',
      "A scrollbar hinting there's more",
      'A breadcrumb trail',
      "A 'next' arrow pulling you onward",
    ],
  },
  {
    n: '05',
    slug: 'common-fate',
    name: 'Common Fate',
    short: 'Common Fate',
    definition:
      'Elements moving the same way are perceived as one unit, even when they look nothing alike.',
    demoLabel:
      'Scattered dots where a subset drifts together as one flock until the motion stops.',
    mockLabel:
      'A multi-select list where the three chosen rows drag together as one, with motion chevrons.',
    quizQuestion:
      'Eight loading dots pulse in a rolling wave, one after another. What does the user read?',
    options: [
      {
        label: 'Eight separate broken elements',
        correct: false,
        explain: 'Shared motion overrides that — nothing here looks broken.',
      },
      {
        label: 'One system, working',
        correct: true,
        explain: 'Shared motion is the tell. Identical dots, one perceived cause.',
      },
      {
        label: 'Random flickering',
        correct: false,
        explain: "The wave has a clear direction — that's what reads as intent, not noise.",
      },
    ],
    eyeAsks: 'What moves together?',
    eli10: {
      definition:
        'Things that move the same way at the same time look like they belong together — even if they look nothing alike.',
      story:
        'Picture a flock of birds. One is big, one is small, but the moment they all swoop left together, they melt into one shape in the sky — a single flock, not a bunch of separate birds.',
      real:
        'At a stadium, when a whole section stands up together for “the wave,” all those different people turn into one moving thing for a second.',
      ui:
        'When loading dots bounce in the same rhythm, you read “one thing is loading,” not eight separate dots panicking on their own.',
    },
    realLife: [
      'A flock of birds turning together',
      'A school of fish darting as one',
      "The stadium 'wave'",
      'A marching band in step',
      'Leaves all blown the same way',
      'Backup dancers doing one move',
      'Cars all braking at a red light',
      'A rowing crew pulling together',
      'A synchronised swim team',
      'Confetti drifting down together',
    ],
    uiDesign: [
      'Loading dots pulsing in rhythm',
      'Multi-selected rows dragged together',
      'A parallax layer moving as one',
      'List items sliding in together on load',
      'Carousel slides moving in unison',
      'Notifications stacking with one motion',
      'Cards reordering with the same animation',
      'A shimmer sweeping across a skeleton',
      'Selected rows sliding together when dragged',
      'Toggles animating on together',
    ],
  },
  {
    n: '06',
    slug: 'figure-ground',
    name: 'Figure / Ground',
    short: 'Figure / Ground',
    definition:
      'The eye splits any scene into a subject and its background — and can flip which is which.',
    demoLabel:
      'A Rubin vase that flips between a goblet and two facing profiles when the fill swaps.',
    mockLabel:
      'A modal dialog floating over a dimmed page, where the bright card is figure and the greyed page is ground.',
    quizQuestion:
      "A modal opens and the page behind it dims to 40% opacity. What happens to the reader's attention?",
    options: [
      {
        label: 'Splits evenly between both',
        correct: false,
        explain: 'Dimming exists precisely to prevent that split.',
      },
      {
        label: 'Locks onto the modal as the only live layer',
        correct: true,
        explain: 'Dimming demotes the page to ground — the modal becomes the sole figure.',
      },
      {
        label: 'Moves to the dimmed page',
        correct: false,
        explain: "That's the opposite of what the dimming is designed to do.",
      },
    ],
    eyeAsks: "What's on top?",
    eli10: {
      definition:
        'Your brain splits every scene into two parts: the main thing (the figure) and everything behind it (the ground). Sometimes you can flip which is which.',
      story:
        'Imagine a picture that looks like a vase. But stare at the empty space around it and — pop! — two faces appear, looking at each other. Same picture; your brain just picked a different “main thing.”',
      real:
        'When you spot your friend in a big crowd, your friend jumps out as the figure and the whole crowd fades into background. Your brain decides what matters and pushes the rest back.',
      ui:
        'When a pop-up appears, the screen behind it goes dark and blurry. That shoves the page into the background so the pop-up becomes the only thing your eyes care about.',
    },
    realLife: [
      'The vase-or-two-faces picture',
      'Spotting your friend in a crowd',
      'Black words on white paper',
      'A sticker on a window',
      'The duck-or-rabbit drawing',
      'Camouflage hiding an animal',
      'The moon against the night sky',
      'A ball standing out on the grass',
      'A shadow puppet on a wall',
      'A spotlight on a dark stage',
    ],
    uiDesign: [
      'A modal over a dimmed page',
      'Your cursor over a busy screen',
      'Subtitles sitting over video',
      'A tooltip popping above content',
      'A focused input with a glowing ring',
      'A floating action button over a list',
      'A toast sliding over the page',
      'A selected row lifted from the list',
      'Hero text over a photo overlay',
      'A dropdown opening over the page',
    ],
  },
  {
    n: '07',
    slug: 'symmetry',
    name: 'Symmetry & Order',
    short: 'Symmetry',
    definition:
      'The mind favours balanced arrangements and pairs symmetrical elements into single, tidy objects.',
    demoLabel:
      'Three chevron pairs that fuse when mirrored and dissolve when mismatched.',
    mockLabel:
      'A balanced, mirrored two-panel layout around a dashed centre axis.',
    quizQuestion:
      'A price tag reads [ $12 ] with a bracket on each side. Do readers parse “$12” alone, or the whole bracketed unit?',
    options: [
      {
        label: 'The whole bracketed unit, as one object',
        correct: true,
        explain:
          'Mirrored brackets fuse into a single enclosing shape before the digits are even read.',
      },
      {
        label: 'Just the digits',
        correct: false,
        explain: "The brackets aren't decoration to the eye — they're structurally part of the unit.",
      },
      {
        label: 'Just the brackets',
        correct: false,
        explain: 'Symmetry groups the whole, not just its frame.',
      },
    ],
    eyeAsks: "What's balanced?",
    eli10: {
      definition:
        'Your brain loves balance. When two things mirror each other, you grab them as one neat pair instead of two separate bits.',
      story:
        'Think of a butterfly. Its left wing and right wing match perfectly, so you don\u2019t see “two wings” — you see one whole butterfly. The mirror-match makes it feel complete.',
      real:
        'Your own face is roughly symmetrical: two eyes, two ears, evenly matched. That balance is a big reason faces feel “right” and friendly to us.',
      ui:
        'A price shown as [ $12 ] uses two matching brackets. Your eye grabs the whole “[ $12 ]” as one tidy chunk, because the brackets mirror each other around the middle.',
    },
    realLife: [
      'Butterfly wings',
      'Most animal faces (and yours)',
      'A heart shape',
      'Snowflakes',
      'Buildings with matching sides',
      'A balanced see-saw',
      'Reflections in still water',
      'A place setting: fork left, knife right',
      'Matching curtains on a window',
      'A Rorschach inkblot',
    ],
    uiDesign: [
      'A price shown as [ $12 ]',
      'A centred, symmetric hero section',
      'A two-column compare layout',
      'Matching open and close quote marks',
      'Three mirrored pricing cards',
      'Paired prev / next arrows',
      'A split-screen login page',
      'Centred nav with the logo in the middle',
      'A before / after slider',
      'Even padding on both sides of a button',
    ],
  },
  {
    n: '08',
    slug: 'common-region',
    name: 'Common Region',
    short: 'Common Region',
    definition:
      'Elements inside a shared boundary group together — strong enough to override proximity.',
    demoLabel:
      'Seven evenly-spaced dots that regroup three, two and two when enclosing regions are drawn.',
    mockLabel:
      'A bordered profile card grouping an avatar, name and Message button — the frame does the grouping.',
    quizQuestion:
      'An avatar, name and “Message” button sit inside one bordered card. Remove the border — do you still group them the same way?',
    options: [
      {
        label: 'Yes, spacing alone is enough',
        correct: false,
        explain: 'Spacing helps, but the border was doing real, measurable work.',
      },
      {
        label: 'Less confidently — the border mattered',
        correct: true,
        explain:
          'A shared boundary often overrides proximity alone — though a connecting line (connectedness) is still the strongest glue overall.',
      },
      {
        label: 'No difference at all',
        correct: false,
        explain: "If that were true, cards wouldn't need borders in the first place.",
      },
    ],
    eyeAsks: "What's fenced in together?",
    eli10: {
      definition:
        'Draw a box around some things and your brain instantly says “these belong together” — even if other things are actually sitting closer.',
      story:
        'Toys are scattered on the floor. You drop a hula hoop over three of them. Now those three are “the chosen team,” just because they\u2019re inside the ring. The fence made the group.',
      real:
        'A picnic blanket does this. Whatever\u2019s on the blanket is “our stuff,” and the grass outside isn\u2019t — the edge of the blanket is the fence that groups everything on it.',
      ui:
        'A profile card puts a photo, a name, and a button inside one bordered box. The border glues them into a single “person,” even when other things sit nearby.',
    },
    realLife: [
      'A hula hoop dropped over toys',
      'A picnic blanket',
      'A fence around a yard',
      'A placemat at the table',
      'Country borders on a map',
      'A frame around a photo',
      'The painted lines of a parking space',
      'A corral holding animals',
      'A rug marking a seating area',
      'A tray holding a set of items',
    ],
    uiDesign: [
      'A bordered card grouping avatar, name, button',
      'A section on its own background block',
      'A form fieldset with a border',
      'A modal container',
      'A highlighted table row',
      'A boxed group of settings',
      'A comment thread indented in a box',
      'An alert or toast box',
      'A sidebar panel',
      "A tab's outlined content area",
    ],
  },
  {
    n: '09',
    slug: 'connectedness',
    name: 'Connectedness',
    short: 'Connectedness',
    definition:
      'Elements joined by a line or shared element are grouped — the most decisive cue of them all.',
    demoLabel:
      'Six alternating-colour dots where connecting lines group pairs across colour.',
    mockLabel:
      'A four-node stepper joined by a line, turning four dots into one path.',
    quizQuestion:
      'A stepper shows 4 circles joined by a line, versus 4 unconnected circles at the same spacing. Which reads as “one path”?',
    options: [
      {
        label: 'Only the connected version',
        correct: true,
        explain:
          'Connectedness beats proximity, colour, everything. A single line settles the question.',
      },
      {
        label: 'Both, equally',
        correct: false,
        explain: 'Without the line, four circles are just four circles — no path implied.',
      },
      {
        label: 'Neither',
        correct: false,
        explain: 'The line is doing real work here, not decoration.',
      },
    ],
    eyeAsks: "What's wired to what?",
    eli10: {
      definition:
        'Draw a line between two things and your brain ties them together — and this is the strongest glue of all. Stronger than colour, stronger than distance.',
      story:
        'Imagine two dogs on one leash. Even if one is huge and one is tiny and they wander apart, you know they\u2019re on the same walk. The leash connects them, so they\u2019re a pair.',
      real:
        'Connect-the-dots! The instant a line joins the dots, they stop being lonely dots and become one drawing. The line does all the work.',
      ui:
        'A step tracker like “Cart → Address → Pay → Done” draws a line through the steps. That line turns four little circles into one path you\u2019re walking.',
    },
    realLife: [
      'Two dogs on one leash',
      'Connect-the-dots pictures',
      'The lines in a family tree',
      'Train cars linked together',
      'Beads on one necklace string',
      'A subway map line',
      'A kite and its string',
      'Paperclips linked into a chain',
      'A dot-to-dot maze',
      'Power lines linking towers',
    ],
    uiDesign: [
      "A stepper's connecting line",
      "A flowchart's arrows",
      'A line linking a label to its data point',
      'Org-chart connectors',
      'A chain icon between linked fields',
      'A thread line joining replies',
      'A Gantt dependency line',
      'Nodes joined in a mind-map',
      'A leader line from tooltip to element',
      'A path connecting map pins',
    ],
  },
]
