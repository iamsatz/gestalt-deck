import type { QuizOption } from './data'

export type QuizVisual = {
  kind: 'mock' | 'abstract'
  slug: string
  demoIndex: number
  broken?: boolean
}

export type QuizItem = {
  q: string
  options: QuizOption[]
  visual?: QuizVisual
}

const ok = (label: string, explain: string): QuizOption => ({ label, correct: true, explain })
const no = (label: string, explain: string): QuizOption => ({ label, correct: false, explain })
const vis = (kind: 'mock' | 'abstract', slug: string, demoIndex: number, broken = false): QuizVisual => ({
  kind,
  slug,
  demoIndex,
  broken,
})

/* 10 questions per principle. Correct answer position varies.
   Spatial questions carry a visual keyed to a practice mock/abstract. */

export const QUIZZES: Record<string, QuizItem[]> = {
  proximity: [
    {
      q: 'Six chips sit in three tight pairs with wide gaps between. How many groups?',
      visual: vis('abstract', 'proximity', 0),
      options: [
        no('Two', 'Count the gaps — there are two wide ones, making three clusters.'),
        ok('Three', 'Each tight pair is one group; the wide gaps draw the boundaries.'),
        no('One', 'The gaps split them into separate clusters.'),
      ],
    },
    {
      q: 'Which cue is doing the grouping here?',
      visual: vis('abstract', 'proximity', 1),
      options: [no('Colour', 'All dots share a colour.'), ok('Spacing', 'Distance alone made the groups.'), no('Shape', 'Every shape is identical.')],
    },
    {
      q: 'You want two form fields to feel unrelated. What do you change?',
      visual: vis('mock', 'proximity', 1),
      options: [ok('Increase the gap', 'Space is the fence.'), no('Recolour one', 'That is similarity, not proximity.'), no('Add a border', 'That is common region.')],
    },
    {
      q: 'Nav links sit after a larger gap from the logo. How does the logo read?',
      visual: vis('mock', 'proximity', 2),
      options: [no('Part of the links', 'Even spacing would fuse them.'), ok('As its own item', 'A larger gap sets it apart.'), no('Hidden', 'Spacing does not hide it.')],
    },
    {
      q: 'Footer links in three tight columns with wide gutters read as…',
      visual: vis('mock', 'proximity', 4),
      options: [ok('Three groups', 'Gutters separate the columns.'), no('One long list', 'The gutters break that up.'), no('Unrelated links', 'Within a column they group.')],
    },
    {
      q: 'List rows clump into sections with wider gaps between clumps. A row belongs to…',
      visual: vis('mock', 'proximity', 3),
      options: [no('Every section', 'It sits inside one clump.'), ok('Its nearest section', 'Proximity assigns ownership.'), no('Neither', 'It clearly hugs one.')],
    },
    {
      q: 'The same six dots, now evenly spaced. How many groups?',
      visual: vis('abstract', 'proximity', 0, true),
      options: [ok('One group', 'No gap means no split.'), no('Three pairs', 'That needs uneven spacing.'), no('Two halves', 'Nothing marks a middle.')],
    },
    {
      q: 'Toolbar chips: three tight pairs with gaps between. The user reads…',
      visual: vis('mock', 'proximity', 0),
      options: [
        no('Six unrelated tools', 'The gaps group them.'),
        ok('Three tool sets', 'Each pair is a set; spacing sorts them.'),
        no('One toolbar blob', 'The gaps prevent that.'),
      ],
    },
    {
      q: 'Which is the cheapest way to show two settings are related?',
      options: [ok('Put them close', 'Proximity needs no ink.'), no('Box each one', 'More work than needed.'), no('Colour-code them', 'Overkill for relatedness.')],
    },
    {
      q: 'Paragraph breaks work because…',
      options: [no('Of indentation only', 'The blank line does most work.'), ok('Blank space groups lines', 'Space bundles each block.'), no('Of font changes', 'Font is unchanged.')],
    },
  ],
  similarity: [
    {
      q: 'Left tools share one colour; right tools share another. Readers see…',
      visual: vis('mock', 'similarity', 0),
      options: [
        no('Six unrelated buttons', 'Matching colour binds each side.'),
        ok('Two tool sets', 'Shared colour is the grouping cue.'),
        no('One toolbar blob', 'Colour splits them.'),
      ],
    },
    {
      q: 'Alternating column colours in a grid make you read…',
      visual: vis('abstract', 'similarity', 0),
      options: [ok('Columns', 'Shared colour binds each column.'), no('Rows', 'Colour runs down, not across.'), no('One blob', 'Colour splits it.')],
    },
    {
      q: 'All links share one blue. The user learns…',
      options: [no('Blue is decorative', 'It becomes meaningful.'), ok('Blue means clickable', 'Repetition teaches the rule.'), no('Nothing', 'Consistency does teach.')],
    },
    {
      q: 'Which trait is NOT a similarity cue?',
      options: [no('Colour', 'Colour is a classic cue.'), no('Size', 'Size groups too.'), ok('Distance', 'Distance is proximity.')],
    },
    {
      q: 'Matching colour badges still read as a set because…',
      visual: vis('abstract', 'similarity', 3),
      options: [ok('They match', 'Similarity beats location.'), no('They touch', 'They can be spread out.'), no('They are boxed', 'No boundary needed.')],
    },
    {
      q: 'To break a similarity group, you…',
      visual: vis('mock', 'similarity', 0, true),
      options: [no('Move one closer', 'That mixes in proximity.'), ok('Change one trait', 'Differ colour/shape/size.'), no('Add a caption', 'Text does not regroup them.')],
    },
    {
      q: 'Same-size icons in a toolbar read as…',
      visual: vis('mock', 'similarity', 1),
      options: [ok('Peers of one kind', 'Shared size equalises them.'), no('A ranking', 'Nothing implies order.'), no('Unrelated', 'Matching binds them.')],
    },
    {
      q: 'Hollow vs filled icons in a menu feel…',
      visual: vis('mock', 'similarity', 2),
      options: [no('Random', 'Consistency prevents that.'), ok('Like two families', 'Shared fill mode groups them.'), no('Clickable only', 'Style is not affordance.')],
    },
    {
      q: 'Which is stronger for grouping scattered items, similarity or proximity?',
      visual: vis('abstract', 'similarity', 3),
      options: [ok('Similarity, when spread out', 'Looks win over distance here.'), no('Proximity always', 'Distance fails when far.'), no('Neither works', 'Similarity still binds.')],
    },
    {
      q: 'Two heading sizes on a page signal…',
      options: [no('One level', 'Two sizes imply two.'), ok('Two levels of hierarchy', 'Size encodes rank.'), no('A bug', 'It is intentional structure.')],
    },
  ],
  closure: [
    {
      q: 'A logo of disconnected shapes with small gaps reads as…',
      visual: vis('mock', 'closure', 0),
      options: [no('Broken pieces', 'Small gaps get bridged.'), ok('One whole shape', 'The eye completes it.'), no('A loading error', 'Needs a far bigger break.')],
    },
    {
      q: 'When does closure fail?',
      visual: vis('abstract', 'closure', 0, true),
      options: [ok('When gaps get too wide', 'Past a threshold it breaks.'), no('When colour changes', 'Colour is unrelated.'), no('On small shapes', 'Size is not the limit.')],
    },
    {
      q: 'A progress ring with a gap still reads as…',
      visual: vis('mock', 'closure', 2),
      options: [no('A broken arc', 'The eye closes it.'), ok('A full ring', 'Closure fills the gap.'), no('Two arcs', 'It reads as one.')],
    },
    {
      q: 'The WWF panda works because your mind…',
      options: [ok('Adds the missing edges', 'You supply the outline.'), no('Sees only blobs', 'You see a panda.'), no('Ignores it', 'It reads instantly.')],
    },
    {
      q: 'Four corner brackets around empty space imply…',
      visual: vis('abstract', 'closure', 1),
      options: [no('Four separate marks', 'They fuse into one.'), ok('A rectangle', 'Closure builds the box.'), no('Nothing', 'A frame is perceived.')],
    },
    {
      q: 'An ellipsis "…" makes readers expect…',
      options: [ok('More to come', 'It implies continuation of thought.'), no('A full stop', 'It is not a period.'), no('An error', 'It is intentional.')],
    },
    {
      q: 'A skeleton loader is read as…',
      visual: vis('mock', 'closure', 3),
      options: [no('A blank page', 'Its shape implies content.'), ok('A card about to load', 'You complete the layout.'), no('A design flaw', 'It sets expectation.')],
    },
    {
      q: 'Closure lets minimal logos feel…',
      visual: vis('mock', 'closure', 0),
      options: [ok('Clever, not broken', 'The gaps become the wit.'), no('Cheap', 'Restraint reads as craft.'), no('Unfinished', 'The eye finishes them.')],
    },
    {
      q: 'A dashed "cut here" line reads as…',
      visual: vis('mock', 'closure', 1),
      options: [no('Random dots', 'They line up as one.'), ok('One continuous line', 'Closure joins the dashes.'), no('Two lines', 'It reads as a single cut.')],
    },
    {
      q: 'To keep closure working, keep gaps…',
      options: [ok('Small relative to the shape', 'Small gaps get bridged.'), no('As large as possible', 'That breaks the shape.'), no('Coloured', 'Colour is irrelevant.')],
    },
  ],
  continuation: [
    {
      q: 'A chart line dips then climbs. Readers see…',
      visual: vis('mock', 'continuation', 3),
      options: [ok('One trend', 'The eye smooths the dip.'), no('Two trends', 'That needs a real break.'), no('No trend', 'The line pulls the eye.')],
    },
    {
      q: 'A card row clipped at the screen edge suggests…',
      visual: vis('mock', 'continuation', 0),
      options: [no('The end', 'A clip implies more.'), ok('Scroll for more', 'The line continues off-screen.'), no('An error', 'It is a deliberate cue.')],
    },
    {
      q: 'When two lines cross, the eye…',
      visual: vis('abstract', 'continuation', 0),
      options: [ok('Follows the smooth path', 'Gentle beats sharp.'), no('Takes the sharp turn', 'The eye avoids it.'), no('Stops', 'It glides through.')],
    },
    {
      q: 'A stepper’s connecting line makes dots read as…',
      visual: vis('mock', 'continuation', 2),
      options: [
        no('Separate steps', 'The line unifies them.'),
        ok(
          'One ordered path',
          'The line binds the steps (connectedness) and your eye rides that path in sequence (continuation).',
        ),
        no('A decoration', 'It carries meaning.'),
      ],
    },
    {
      q: 'Which layout best guides the eye downward?',
      visual: vis('mock', 'continuation', 1),
      options: [ok('Aligned columns of text', 'Alignment makes a path.'), no('Scattered blocks', 'No line to follow.'), no('Random sizes', 'That fights flow.')],
    },
    {
      q: 'A carousel peeking the next slide invites…',
      visual: vis('mock', 'continuation', 0),
      options: [ok('Swiping onward', 'The partial slide continues.'), no('Closing it', 'It pulls you forward.'), no('Ignoring it', 'The hint is strong.')],
    },
    {
      q: 'Continuation prefers…',
      visual: vis('abstract', 'continuation', 3),
      options: [no('The sharpest angle', 'It avoids sharp turns.'), ok('The smoothest route', 'Gentle paths win.'), no('The shortest line', 'Smoothness beats length.')],
    },
    {
      q: 'An underline under a link does what for the eye?',
      options: [ok('Leads it across the word', 'A line to follow.'), no('Hides the word', 'It underlines, not hides.'), no('Breaks the word', 'It connects letters.')],
    },
    {
      q: 'A vertical timeline reads as…',
      visual: vis('mock', 'continuation', 1),
      options: [no('Unrelated dates', 'The spine links them.'), ok('One connected sequence', 'The line orders time.'), no('A list of errors', 'It is a path.')],
    },
    {
      q: 'To imply "there is more", designers often…',
      visual: vis('mock', 'continuation', 0),
      options: [ok('Clip content at the edge', 'The cut continues the line.'), no('Center everything', 'That signals completeness.'), no('Add whitespace', 'Space separates, not continues.')],
    },
  ],
  'common-fate': [
    {
      q: 'Eight dots pulse in a rolling wave. Readers see…',
      visual: vis('abstract', 'common-fate', 0),
      options: [no('Eight broken bits', 'Shared motion unifies them.'), ok('One system loading', 'Motion is the tell.'), no('Random flicker', 'It has direction.')],
    },
    {
      q: 'A big bird and a small bird swoop left together. They read as…',
      visual: vis('abstract', 'common-fate', 1),
      options: [ok('One flock', 'Shared motion beats looks.'), no('Two species', 'Motion overrides difference.'), no('Nothing', 'They fuse in motion.')],
    },
    {
      q: 'Common fate groups by…',
      options: [no('Colour', 'That is similarity.'), ok('Shared movement', 'Same motion, one unit.'), no('Enclosure', 'That is common region.')],
    },
    {
      q: 'Three selected rows drag together. They feel like…',
      visual: vis('mock', 'common-fate', 0),
      options: [ok('One bundle', 'Joint motion binds them.'), no('Three separate rows', 'Motion merged them.'), no('A glitch', 'It reads as intent.')],
    },
    {
      q: 'A parallax layer moving as one implies…',
      visual: vis('mock', 'common-fate', 1),
      options: [no('Broken scrolling', 'It reads as depth.'), ok('A single plane', 'Unified motion, one layer.'), no('Random drift', 'The motion is coherent.')],
    },
    {
      q: 'Which stops a common-fate group?',
      visual: vis('mock', 'common-fate', 0, true),
      options: [ok('Stopping the motion', 'No shared motion, no group.'), no('Changing colour', 'Motion still binds.'), no('Adding a border', 'Different mechanism.')],
    },
    {
      q: 'Stadium "wave" turns a crowd into…',
      options: [ok('One moving thing', 'Shared motion, one unit.'), no('Many strangers', 'Motion unifies them.'), no('Chaos', 'It is coordinated.')],
    },
    {
      q: 'List items sliding in together on load feel…',
      visual: vis('mock', 'common-fate', 1),
      options: [no('Unrelated', 'Shared motion links them.'), ok('Like one set arriving', 'They move as a group.'), no('Buggy', 'It is intentional.')],
    },
    {
      q: 'Direction matters because…',
      visual: vis('abstract', 'common-fate', 2),
      options: [ok('A clear direction reads as intent', 'Aimless motion looks like noise.'), no('It does not', 'It clearly does.'), no('It hides items', 'It groups them.')],
    },
    {
      q: 'Identical dots moving differently read as…',
      visual: vis('abstract', 'common-fate', 3, true),
      options: [no('One group', 'Different motion splits them.'), ok('Separate things', 'Fate, not looks, decides.'), no('A flock', 'No shared motion.')],
    },
  ],
  'figure-ground': [
    {
      q: 'A modal opens; the page dims. Attention…',
      visual: vis('mock', 'figure-ground', 0),
      options: [no('Splits evenly', 'Dimming prevents that.'), ok('Locks on the modal', 'The page becomes ground.'), no('Goes to the page', 'Opposite of intent.')],
    },
    {
      q: 'The Rubin vase can be read as…',
      visual: vis('abstract', 'figure-ground', 0),
      options: [ok('Vase or two faces', 'Figure and ground flip.'), no('Only a vase', 'Faces appear too.'), no('Only faces', 'A vase appears too.')],
    },
    {
      q: 'Spotting a friend in a crowd: the crowd becomes…',
      options: [ok('Background', 'Your friend is figure.'), no('Figure', 'The friend is figure.'), no('Invisible', 'It just recedes.')],
    },
    {
      q: 'A glowing focus ring makes an input the…',
      visual: vis('mock', 'figure-ground', 4),
      options: [ok('Figure', 'It lifts above the rest.'), no('Ground', 'It stands forward.'), no('Border', 'It signals focus.')],
    },
    {
      q: 'Camouflage works by…',
      options: [no('Making the figure brighter', 'Opposite — it blends.'), ok('Blending figure into ground', 'No figure/ground split.'), no('Adding a border', 'That would reveal it.')],
    },
    {
      q: 'Subtitles over video stay readable because they read as…',
      options: [ok('Figure over the ground', 'They sit on a layer above.'), no('Part of the scene', 'They stay separate.'), no('Background', 'They are foreground.')],
    },
    {
      q: 'To make text pop over a busy photo, add…',
      visual: vis('mock', 'figure-ground', 0),
      options: [ok('A darkening overlay', 'It pushes the photo to ground.'), no('More photos', 'That adds noise.'), no('Smaller text', 'That weakens the figure.')],
    },
    {
      q: 'A toast sliding over the page is perceived as…',
      visual: vis('mock', 'figure-ground', 2),
      options: [no('Part of the page', 'It floats above.'), ok('A layer on top', 'Clear figure over ground.'), no('The background', 'It is foreground.')],
    },
    {
      q: 'Figure/ground is fundamentally about…',
      options: [ok('Subject vs background', 'The eye splits the scene.'), no('Colour matching', 'That is similarity.'), no('Motion', 'That is common fate.')],
    },
    {
      q: 'A dropdown opening over content becomes the…',
      visual: vis('mock', 'figure-ground', 1),
      options: [ok('Active figure', 'It sits above, in focus.'), no('New background', 'It is the foreground.'), no('Part of the list', 'It overlays it.')],
    },
  ],
  symmetry: [
    {
      q: 'A price shown as [ $12 ] is read as…',
      options: [ok('One bracketed unit', 'Mirrored brackets fuse.'), no('Just the digits', 'Brackets are structural.'), no('Just the brackets', 'The whole groups.')],
    },
    {
      q: 'Butterfly wings read as one butterfly because…',
      visual: vis('abstract', 'symmetry', 0),
      options: [ok('They mirror each other', 'Symmetry unifies them.'), no('They are the same colour', 'Mirroring does the work.'), no('They touch', 'It is the balance.')],
    },
    {
      q: 'Faces feel "right" partly due to…',
      options: [no('Asymmetry', 'Opposite — balance helps.'), ok('Rough symmetry', 'Two matched sides.'), no('Random features', 'Balance reads as order.')],
    },
    {
      q: 'A centred hero with balanced sides feels…',
      visual: vis('mock', 'symmetry', 0),
      options: [ok('Stable and ordered', 'Symmetry signals calm.'), no('Chaotic', 'Balance avoids that.'), no('Broken', 'It reads intentional.')],
    },
    {
      q: 'Mismatched chevrons (both point right) read as…',
      visual: vis('abstract', 'symmetry', 0, true),
      options: [no('A mirrored pair', 'They no longer mirror.'), ok('Two separate marks', 'Broken symmetry splits them.'), no('One arrow', 'They do not fuse.')],
    },
    {
      q: 'Matching open/close quotes group the quote because…',
      options: [ok('They mirror around the text', 'Symmetry frames it.'), no('They are bold', 'Weight is irrelevant.'), no('They are large', 'Mirroring does it.')],
    },
    {
      q: 'Symmetry tends to signal…',
      options: [ok('Order and formality', 'Balance reads as composed.'), no('Playfulness', 'Asymmetry does that more.'), no('Error', 'It reads intentional.')],
    },
    {
      q: 'A before/after slider relies on…',
      visual: vis('mock', 'symmetry', 2),
      options: [ok('A balanced split', 'Two mirrored halves.'), no('Random layout', 'It is deliberately even.'), no('One panel', 'It shows two.')],
    },
    {
      q: 'Even padding on both sides of a button makes it feel…',
      visual: vis('mock', 'symmetry', 1),
      options: [ok('Balanced and finished', 'Symmetry reads as polish.'), no('Cramped', 'Even padding avoids that.'), no('Broken', 'It reads correct.')],
    },
    {
      q: 'Three mirrored pricing cards read as…',
      visual: vis('mock', 'symmetry', 3),
      options: [no('Three unrelated blocks', 'Symmetry ties them.'), ok('One balanced set', 'Mirroring groups them.'), no('A single card', 'Three are distinct.')],
    },
  ],
  'common-region': [
    {
      q: 'Remove a profile card’s border. Grouping becomes…',
      visual: vis('mock', 'common-region', 0, true),
      options: [no('Exactly the same', 'The border did real work.'), ok('Weaker', 'Common region was strong.'), no('Stronger', 'You removed a cue.')],
    },
    {
      q: 'A hula hoop over three toys makes them…',
      visual: vis('abstract', 'common-region', 0),
      options: [ok('One chosen group', 'The ring is the fence.'), no('Unrelated', 'Enclosure binds them.'), no('Invisible', 'They stay visible.')],
    },
    {
      q: 'Common region can override…',
      visual: vis('abstract', 'common-region', 1),
      options: [ok('Proximity', 'A border beats mere closeness.'), no('Nothing', 'It is a strong cue.'), no('Only colour', 'It beats proximity too.')],
    },
    {
      q: 'A fieldset border groups inputs by…',
      visual: vis('mock', 'common-region', 3),
      options: [ok('Enclosing them', 'Shared boundary, one set.'), no('Colouring them', 'That is similarity.'), no('Moving them', 'That is proximity.')],
    },
    {
      q: 'Two dots far apart but inside one box read as…',
      visual: vis('abstract', 'common-region', 2),
      options: [ok('A group', 'The box overrides distance.'), no('Separate', 'Enclosure binds them.'), no('An error', 'It is intentional.')],
    },
    {
      q: 'A picnic blanket groups objects because it…',
      options: [ok('Draws a shared region', 'On-blanket vs off.'), no('Colours them', 'It is the boundary.'), no('Moves them', 'Position is static.')],
    },
    {
      q: 'A section on its own background block reads as…',
      visual: vis('mock', 'common-region', 1),
      options: [no('Part of the page flow', 'The block sets it apart.'), ok('A distinct zone', 'Shared background groups it.'), no('Hidden', 'It stands out.')],
    },
    {
      q: 'Which cue often beats proximity alone on a crowded page?',
      options: [
        ok('Common region', 'A shared boundary frequently overrides spacing.'),
        no('Similarity', 'Colour helps, but a fence is often stronger than distance.'),
        no('Closure', 'Closure completes shapes — it does not override spacing like a boundary does.'),
      ],
    },
    {
      q: 'A highlighted table row groups its cells via…',
      visual: vis('mock', 'common-region', 2),
      options: [ok('A shared region', 'The tint fences them.'), no('A connecting line', 'That is connectedness.'), no('Motion', 'That is common fate.')],
    },
    {
      q: 'To split one card into two ideas, you can…',
      visual: vis('mock', 'common-region', 3),
      options: [ok('Add an inner divider/box', 'New regions, new groups.'), no('Recolour the text', 'That will not regroup.'), no('Shrink it', 'Size will not split it.')],
    },
  ],
  connectedness: [
    {
      q: '4 circles joined by a line vs 4 loose circles: which is "one path"?',
      visual: vis('mock', 'connectedness', 0),
      options: [ok('The connected version', 'A line beats spacing.'), no('Both equally', 'Loose ones imply no path.'), no('Neither', 'The line does real work.')],
    },
    {
      q: 'Connectedness is generally…',
      options: [ok('The strongest grouping cue', 'It beats colour and distance.'), no('The weakest', 'It is the most decisive.'), no('Irrelevant', 'It dominates.')],
    },
    {
      q: 'Two dots of different colours joined by a line read as…',
      visual: vis('abstract', 'connectedness', 3),
      options: [ok('A pair', 'The line beats colour.'), no('Two unrelated dots', 'The line binds them.'), no('One dot', 'They stay two, but paired.')],
    },
    {
      q: 'A flowchart’s arrows do what?',
      visual: vis('abstract', 'connectedness', 0),
      options: [ok('Tie nodes into a sequence', 'Lines create the flow.'), no('Decorate the boxes', 'They carry meaning.'), no('Separate the boxes', 'They connect them.')],
    },
    {
      q: 'A leader line from a tooltip to an element…',
      visual: vis('mock', 'connectedness', 2),
      options: [ok('Links the two explicitly', 'Connection removes doubt.'), no('Hides the element', 'It points to it.'), no('Groups by colour', 'It is a line, not colour.')],
    },
    {
      q: 'Beads on one string read as…',
      visual: vis('mock', 'connectedness', 1),
      options: [ok('One necklace', 'The string connects them.'), no('Loose beads', 'The string unifies.'), no('Two groups', 'It is one strand.')],
    },
    {
      q: 'Connectedness can beat which cues?',
      options: [ok('Colour, size, and distance', 'A line overrides them all.'), no('None', 'It overrides many.'), no('Only distance', 'It beats more than that.')],
    },
    {
      q: 'A line linking a label to its data point…',
      visual: vis('abstract', 'connectedness', 3),
      options: [ok('Assigns the label clearly', 'The line resolves ownership.'), no('Confuses the chart', 'It clarifies it.'), no('Colours the point', 'It is a connector.')],
    },
    {
      q: 'Org-chart connectors turn boxes into…',
      visual: vis('mock', 'connectedness', 3),
      options: [ok('A hierarchy', 'Lines encode relationships.'), no('A random grid', 'Lines impose order.'), no('One big box', 'They stay linked, not merged.')],
    },
    {
      q: 'To imply two fields are linked, the clearest cue is…',
      visual: vis('mock', 'connectedness', 0),
      options: [ok('A connecting line or chain', 'Connection is decisive.'), no('Same colour', 'Weaker than a line.'), no('Closer spacing', 'A line is stronger.')],
    },
  ],
}
