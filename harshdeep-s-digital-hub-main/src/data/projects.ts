export const filters = ['All Projects', 'Full Stack', 'Frontend', 'Freelance'] as const;
export type Filter = (typeof filters)[number];
export interface Project {
  id: string;
  title: string;
  category: string;
  filters: Filter[];
  repo: string;
  live?: string;
  stack: string[];
  description: string;
  problem: string;
  solution: string;
  role: string;
  architecture: string[];
  features: string[];
  implementation: string;
  challenge: string;
  outcome: string;
}
export const projects: Project[] = [
  {
    id: 'perfume',
    title: 'Perfume E‑Commerce Website',
    category: 'Full stack development',
    filters: ['Full Stack'],
    repo: 'Perfume-website-best',
    description:
      'A perfume store with a responsive shopping cart, checkout and a dedicated dashboard for managing products and orders.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'HTML', 'CSS', 'REST APIs'],
    problem:
      'Shoppers need to compare fragrances and place an order. Store staff need to keep product information up to date and manage those orders.',
    solution:
      'I connected a customer storefront and an administration panel to the same product and order services.',
    role: 'I built the shopping and administration interfaces, developed backend APIs and integrated the two sides of the application.',
    architecture: ['React storefront + admin', 'Express REST API on Node.js', 'MongoDB'],
    features: [
      'Browse fragrances by category and view product details',
      'Add products to a cart and place a purchase order',
      'Manage products and orders from the admin panel',
    ],
    implementation:
      'The React app uses a shared API client for requests. Product records from the API are mapped into the format used by product cards, including the product ID and image URLs. The cart and checkout views use those IDs when placing an order.',
    challenge:
      'Product records serve several screens. Keeping the mapping in the client consistent means the same item can move from a listing to the cart and checkout.',
    outcome:
      'The application supports product browsing through order placement, with separate tools for the store administrator.',
  },
  {
    id: 'vibe',
    title: 'Clothes Shop Website',
    category: 'Freelance client project',
    filters: ['Frontend', 'Freelance'],
    repo: 'the-vibe-vault',
    description:
      'A mobile-first storefront for The Vibe Vault, a local clothing client. A lookbook and product collections let shoppers explore the catalogue by style.',
    stack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    problem:
      'A local shop needed to present individual products and complete looks in a format that worked on small screens.',
    solution:
      'I organized the site into categories, featured products and a lookbook with quick access to product details.',
    role: 'I designed and developed the responsive storefront for the client, including product presentation, navigation and animations.',
    architecture: ['Product data', 'Next.js + React components', 'Responsive storefront'],
    features: [
      'Shop by category and explore featured clothing',
      'Browse the lookbook and open product quick views',
      'Read customer testimonials and access the newsletter signup',
    ],
    implementation:
      'Next.js composes the homepage from React sections. Product data feeds the cards and quick view, while Tailwind controls the layout at different screen sizes.',
    challenge:
      'The product photography needs room without pushing navigation out of reach. Responsive grids and quick views keep shoppers in their current collection.',
    outcome:
      'The client project brings the lookbook, shopping sections and store information together on a responsive site.',
  },
  {
    id: 'prompt',
    title: 'PromptPortal',
    category: 'Educational web application',
    filters: ['Frontend'],
    repo: 'promptportal',
    live: 'https://harshdeep-pawar.github.io/promptportal/',
    description:
      'A learning portal for prompt engineering with practical examples, prompt types, AI tools and guidance on writing clearer prompts.',
    stack: ['React.js', 'Vite', 'HTML5', 'CSS3', 'JavaScript'],
    problem:
      'Prompt engineering terminology can be hard to connect to real tasks without examples to compare.',
    solution:
      'I put concepts, weak and improved examples, best practices and a directory of AI tools into a searchable learning interface.',
    role: 'I developed the responsive frontend, topic navigation and learning interface.',
    architecture: ['Vite build', 'React interface', 'Topics, examples + tools'],
    features: [
      'Explore prompt types and prompt engineering basics',
      'Compare examples and follow best practices',
      'Search topics and discover AI tools',
    ],
    implementation:
      'The React interface groups material into navigable topics. Search filters topics and prompt cards, while the desktop navigation gives way to a compact menu on mobile.',
    challenge:
      'A persistent sidebar takes up reading space on a phone. The mobile menu keeps the same topics accessible while letting the examples use the full width.',
    outcome:
      'The portal is published on GitHub Pages and supports browsing, searching and comparing prompts on desktop and mobile.',
  },
];
export const archive = [
  ['To-Do List App', 'Organize everyday tasks and view a report.', 'to-do-web-page-'],
  ['Food Order Website', 'Browse meals and build a food order.', 'hp-foods'],
  ['Tic Tac Toe Game', 'Play a two-player game and restart the board.', 'Tic-Tac-Toe-game-web'],
].map(([title, description, repo]) => ({
  title,
  description,
  repo,
  live: 'https://harshdeep-pawar.github.io/' + repo + '/',
}));
