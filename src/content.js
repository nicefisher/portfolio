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
    id: 'sony-playstation',
    title: 'Sony PlayStation',
    category: 'Interaction Design',
    description: 'A project exploring the Sony PlayStation experience.',
    tags: ['PlayStation', 'Design'],
    cover: 'campus',
    sample: true,
    context: 'Exploring the Sony PlayStation experience.',
    approach: 'A design project focused on Sony PlayStation.',
  },
  {
    id: 'twitch-hype-trains',
    title: 'Twitch Hype Trains',
    category: 'UX Research',
    description: 'A project exploring Twitch Hype Trains.',
    tags: ['Twitch', 'Research'],
    cover: 'focus',
    sample: true,
    context: 'Exploring how Twitch Hype Trains shape the viewer experience.',
    approach: 'A research project focused on Twitch Hype Trains.',
  },
  {
    id: 'meta-group-chats',
    title: 'Meta Group Chats',
    category: 'Interaction Design',
    description: 'A project exploring Meta group chats.',
    tags: ['Meta', 'Product Design'],
    cover: 'pantry',
    sample: true,
    context: 'Exploring the experience of group chats across Meta products.',
    approach: 'A design project focused on Meta group chats.',
  },
  {
    id: 'petspot-cleaner-robot',
    title: 'Petspot Cleaner Robot',
    category: 'Accessibility',
    description: 'A project exploring the Petspot cleaner robot.',
    tags: ['Petspot', 'Robotics'],
    cover: 'accessibility',
    sample: true,
    context: 'Exploring the Petspot cleaner robot experience.',
    approach: 'A design project focused on the Petspot cleaner robot.',
  },
];
