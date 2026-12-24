export interface Project {
  id: string
  name: string
  status: string
  task: string
  detail: string
  photo: string
  photoAlt: string
}

/** Live project tracks from interactup.in. "Past live project" and "Pan-India track" are the site's own labels. */
export const projects: Project[] = [
  {
    id: 'mystery',
    name: 'Mystery audit',
    status: 'Past live project',
    task: 'Visit as a customer and report what you find.',
    detail:
      'On-ground customer experience evaluations, branch service-quality checks and compliance reporting, carried out across several Indian cities by trained student observers.',
    photo: 'store',
    photoAlt: 'A brightly lit supermarket aisle seen from the end',
  },
  {
    id: 'asset',
    name: 'Fixed asset audit',
    status: 'Past live project',
    task: 'Check that every asset is where the register says.',
    detail: 'Physical asset verification, tagging and location reconciliation for organisations with equipment spread over many sites.',
    photo: 'racks',
    photoAlt: 'A long aisle between tall storage racks',
  },
  {
    id: 'stock',
    name: 'Stock audit',
    status: 'Past live project',
    task: 'Count what is really on the shelves.',
    detail: 'Physical inventory verification in warehouses and retail stores.',
    photo: 'warehouse',
    photoAlt: 'Yellow pallets and boxes across a warehouse floor',
  },
  {
    id: 'research',
    name: 'Market research',
    status: 'Pan-India track',
    task: 'Survey young consumers face to face.',
    detail: 'Primary field surveys, retail checks and consumer insight from young people across the country.',
    photo: 'hands',
    photoAlt: 'Two people talking across a table, hands mid-gesture',
  },
  {
    id: 'activation',
    name: 'Campus activation',
    status: 'Pan-India track',
    task: 'Launch a product or a cause on campus.',
    detail: 'Outreach on 45+ campuses, product launches and youth awareness drives.',
    photo: 'crowd',
    photoAlt: 'A dense crowd at an indoor fair, seen from above',
  },
  {
    id: 'corporate',
    name: 'Competitions',
    status: 'Pan-India track',
    task: 'Turn a business problem into a contest.',
    detail: 'Custom corporate collaborations, case leagues and managed competitions.',
    photo: 'arena',
    photoAlt: 'A speaker alone on a stage in front of a packed auditorium',
  },
]

export const cities = ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier 2 and 3 hubs']
