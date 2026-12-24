export interface Member {
  name: string
  role: string
  trait: string
  /** Cut-out portrait published on interactup.in. Missing where the committee has not supplied one. */
  image?: string
  width?: number
  height?: number
}

const p = (id: string, width: number, height: number) => ({ image: `/media/people/${id}.webp`, width, height })

/** National Core Committee, tenure 2026 to 2027, in the official order. */
export const committee: Member[] = [
  { name: 'Megha', role: 'President', trait: 'Compassionate guide', ...p('megha', 927, 843) },
  { name: 'Nayna', role: 'General Secretary', trait: 'Resolute leader', ...p('nayna', 589, 901) },
  { name: 'Farahan', role: 'Core Member', trait: 'Vocal visionary', ...p('farahan', 738, 953) },
  { name: 'Nishita', role: 'Core Member', trait: 'Articulate organizer', ...p('nishita', 1017, 975) },
  { name: 'Indhuja', role: 'Core Member', trait: 'Tech catalyst', ...p('indhuja', 727, 893) },
  { name: 'Deven', role: 'Core Member', trait: 'Resourceful strategist', ...p('deven', 424, 847) },
  { name: 'Sai', role: 'Core Member', trait: 'Meticulous planner', ...p('sai', 1014, 961) },
  { name: 'Ananya', role: 'Core Member', trait: 'Eloquent communicator', ...p('ananya', 958, 1005) },
  { name: 'Somyaditya', role: 'Core Member', trait: 'Proactive networker', ...p('somyaditya', 1024, 928) },
  { name: 'Vedika', role: 'Core Member', trait: 'Empathetic mentor', ...p('vedika', 663, 941) },
  { name: 'Ankur', role: 'Core Member', trait: 'Dedicated student leader' },
  { name: 'Tauheed', role: 'Core Member', trait: 'Youth engagement catalyst' },
  { name: 'Dhruv', role: 'Core Member', trait: 'Strategic thinker' },
  { name: 'Nikhil', role: 'Core Member', trait: 'Cultivated mind', ...p('nikhil', 1024, 964) },
]

export const memberByName = (name: string) => committee.find((m) => m.name === name)!
