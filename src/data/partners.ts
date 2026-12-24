export type EnquiryKind = 'chapter' | 'immersion' | 'project' | 'competition'

export const collegeBenefits = [
  { name: 'Campus competitions', text: 'Structured contests that build soft skills and leadership in every discipline.' },
  { name: 'Research and development', text: 'Work with InteractUp on student-support techniques, then put the proven ones to use on campus.' },
  { name: 'Campus live projects', text: 'Industry projects brought to your students and shaped around your campus.' },
  { name: 'Internships', text: 'Pathways matched to your schedule and to each specialisation.' },
  { name: 'International delegations', text: 'Selected students join monthly meets with delegates from other countries.' },
  { name: 'Immersion programmes', text: 'Flagship cohorts such as the New Delhi Edition, hosted for partner campuses.' },
  { name: 'What comes next', text: 'New initiatives and summits are shared directly with partner colleges as they come up.' },
]

export const companyBenefits = [
  { name: 'Field audits', text: 'Mystery, fixed asset and stock audits by trained student cohorts, with structured reporting.' },
  { name: 'Market and youth research', text: 'Primary surveys, retail checks and first-hand insight into young consumers.' },
  { name: 'Campus activation', text: 'Launches and awareness drives across 45+ campuses, run with student chapters.' },
  { name: 'Branded competitions', text: 'Case leagues and flagship contests, managed from the brief to the final.' },
]

export const enquiryKinds: { id: EnquiryKind; label: string; opener: string }[] = [
  {
    id: 'chapter',
    label: 'Open a campus chapter',
    opener:
      'Hi InteractUp team, we are from a college and want to explore opening an InteractUp Campus Chapter and skill development sessions for our students.',
  },
  {
    id: 'immersion',
    label: 'Plan an immersion',
    opener: 'Hi InteractUp team, we would like a proposal for the New Delhi Immersion Programme for our students.',
  },
  {
    id: 'project',
    label: 'Run a live project',
    opener:
      'Hi InteractUp team, we want to partner on a Pan-India Live Project (Mystery Audit / Fixed Asset Audit / Stock Audit / Field Research) with your student and campus network.',
  },
  {
    id: 'competition',
    label: 'Host a competition',
    opener:
      'Hi InteractUp team, we are a brand/company interested in hosting a managed competition or youth awareness campaign with InteractUp.',
  },
]
