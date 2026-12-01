// Edit this profile and add or replace entries in projects to update the site.
export const profile = {
  name: 'Andrew Sampson',
  terminalUser: 'andrew',
  role: 'HCI & DESIGN STUDENT',
  introduction: 'I’m a human–computer interaction and design student exploring how thoughtful research and good design make technology easier to use.',
  about: [
    'I’m a human–computer interaction and design student interested in the decisions that make everyday technology feel approachable. I enjoy asking questions, listening to people, and turning what I learn into prototypes I can put back in their hands.',
    'I’m also comfortable at the command line. Linux has taught me to be curious about how tools work, to read the documentation, and to iterate when I get stuck. I bring that same curiosity to my design practice.',
  ],
  interests: ['User research', 'Interaction design', 'Prototyping', 'Linux'],
  // Put a PDF in public/ and set this to its filename, for example 'resume.pdf'.
  resumeFile: '',
};

export const projects = [
  {
    id: 'campus-wayfinding',
    title: 'Campus Wayfinding',
    category: 'Interaction Design',
    description: 'Helping students find their way around campus with a more intuitive mobile map.',
    tags: ['Mobile Design', 'Prototyping'],
    cover: 'campus',
    sample: true,
    context: 'Finding a classroom can be tricky when building names, entrances, and walking routes are unfamiliar.',
    approach: 'This example explores a mobile map with clear destination search, a prominent walking route, and short directions that are easy to glance at between classes.',
  },
  {
    id: 'focus-flow',
    title: 'Focus Flow',
    category: 'UX Research',
    description: 'Exploring how students manage distractions and build more intentional study routines.',
    tags: ['User Interviews', 'Research Synthesis'],
    cover: 'focus',
    sample: true,
    context: 'Students often switch between coursework, messages, and other demands on their attention.',
    approach: 'This example pairs interviews about study habits with a prototype for starting a focus session and reflecting on which routines help.',
  },
  {
    id: 'pantry-pal',
    title: 'Pantry Pal',
    category: 'Interaction Design',
    description: 'Making it easier to keep track of what’s in the kitchen and use food before it expires.',
    tags: ['Product Design', 'Wireframing'],
    cover: 'pantry',
    sample: true,
    context: 'It’s easy to forget what’s already in the kitchen when planning meals or shopping for groceries.',
    approach: 'This example explores a simple pantry inventory that puts food nearing its expiry date first.',
  },
  {
    id: 'accessible-by-default',
    title: 'Accessible by Default',
    category: 'Accessibility',
    description: 'Evaluating a student portal and redesigning common tasks around accessibility.',
    tags: ['Accessibility Audit', 'Usability'],
    cover: 'accessibility',
    sample: true,
    context: 'Students depend on their portal for everyday tasks, from reviewing schedules to finding information about classes.',
    approach: 'This example examines keyboard navigation, focus visibility, and content hierarchy in a common student portal workflow.',
  },
];
