import { computed, ref } from 'vue'

export const majors = ref(loadList('unidoc-majors', ['Information Technology', 'Finance', 'Business Administration']))
export const generations = ref(loadList('unidoc-generations', ['Generation 10', 'Generation 11']))
export const years = ref(loadList('unidoc-years', ['Year 1', 'Year 2', 'Year 3', 'Year 4']))
export const subjects = ref(loadList('unidoc-subjects', ['Programming', 'Database', 'Networking', 'Accounting', 'Marketing']))

function loadList(key, startingList) {
  const savedList = localStorage.getItem(key)
  if (savedList) return JSON.parse(savedList)
  return startingList
}

export function saveData() {
  localStorage.setItem('unidoc-users', JSON.stringify(users.value))
  localStorage.setItem('unidoc-documents', JSON.stringify(documents.value))
  localStorage.setItem('unidoc-pending-documents', JSON.stringify(pendingDocuments.value))
  localStorage.setItem('unidoc-assignments', JSON.stringify(assignments.value))
  localStorage.setItem('unidoc-majors', JSON.stringify(majors.value))
  localStorage.setItem('unidoc-generations', JSON.stringify(generations.value))
  localStorage.setItem('unidoc-years', JSON.stringify(years.value))
  localStorage.setItem('unidoc-subjects', JSON.stringify(subjects.value))
}

export const currentRole = ref(localStorage.getItem('unidoc-role') || 'Admin')

const startingUsers = [
  { name: 'Alex Morgan', email: 'alex.morgan@university.edu', role: 'Admin', major: majors.value[0], generation: generations.value[0], year: years.value[1], schoolYear: '2026–2027', initials: 'AM', color: 'blue' },
  { name: 'Sophea Chan', email: 'sophea.chan@university.edu', role: 'Teacher', major: majors.value[0], generation: generations.value[0], year: years.value[1], schoolYear: '2026–2027', initials: 'SC', color: 'blue' },
  { name: 'Nina Phan', email: 'nina.phan@university.edu', role: 'Student', major: majors.value[0], generation: generations.value[0], year: years.value[1], schoolYear: '2026–2027', initials: 'NP', color: 'purple' },
  { name: 'Dara Sok', email: 'dara.sok@university.edu', role: 'Student', major: majors.value[1], generation: generations.value[0], year: years.value[0], schoolYear: '2026–2027', initials: 'DS', color: 'orange' },
  { name: 'Vannak Chea', email: 'vannak.chea@university.edu', role: 'Student', major: majors.value[0], generation: generations.value[1], year: years.value[2], schoolYear: '2026–2027', initials: 'VC', color: 'purple' },
  { name: 'Maly Kim', email: 'maly.kim@university.edu', role: 'Teacher', major: majors.value[2], generation: generations.value[0], year: years.value[1], schoolYear: '2026–2027', initials: 'MK', color: 'green' },
]

const startingDocuments = [
  { title: 'Network Fundamentals — Lecture Notes', description: 'Core networking concepts and protocols.', subject: 'Networking', type: 'Lecture notes', major: majors.value[0], generation: generations.value[0], year: years.value[1], date: 'Dec 18, 2026', owner: 'Sophea Chan', color: 'blue', icon: '▤' },
  { title: 'Database Systems — Lecture Notes', description: 'Relational database design and SQL fundamentals.', subject: 'Database', type: 'Lecture notes', major: majors.value[0], generation: generations.value[1], year: years.value[1], date: 'Dec 16, 2026', owner: 'Sophea Chan', color: 'blue', icon: '▤' },
  { title: 'Financial Accounting: Practice Set', description: 'Exercises covering introductory financial accounting.', subject: 'Accounting', type: 'Assignment', major: majors.value[1], generation: generations.value[0], year: years.value[0], date: 'Dec 14, 2026', owner: 'Dara Sok', color: 'amber', icon: '▧' },
  { title: 'Network Fundamentals — Lab 04', description: 'Hands-on practice for network configuration.', subject: 'Networking', type: 'Lab material', major: majors.value[0], generation: generations.value[1], year: years.value[2], date: 'Dec 12, 2026', owner: 'Vannak Chea', color: 'violet', icon: '⌘' },
  { title: 'Marketing Principles: Case Study', description: 'A case study on contemporary marketing strategy.', subject: 'Marketing', type: 'Reading', major: majors.value[2], generation: generations.value[0], year: years.value[1], date: 'Dec 11, 2026', owner: 'Maly Kim', color: 'green', icon: '▤' },
  { title: 'Introduction to Programming', description: 'First year programming reference notes.', subject: 'Programming', type: 'Lecture notes', major: majors.value[0], generation: generations.value[0], year: years.value[0], date: 'Dec 09, 2026', owner: 'Sophea Chan', color: 'blue', icon: '⌘' },
]

const startingPendingDocuments = [
  { title: 'React Hooks — Study Guide', description: 'A concise guide to React hooks.', subject: 'Programming', type: 'Study guide', major: majors.value[0], generation: generations.value[0], year: years.value[1], date: 'Dec 27, 2026', student: 'Nina Phan', initials: 'NP', owner: 'Nina Phan', color: 'blue', icon: '▤' },
  { title: 'Cost Accounting — Chapter 3', description: 'Chapter notes and worked examples.', subject: 'Accounting', type: 'Lecture notes', major: majors.value[1], generation: generations.value[0], year: years.value[0], date: 'Dec 26, 2026', student: 'Dara Sok', initials: 'DS', owner: 'Dara Sok', color: 'amber', icon: '▧' },
  { title: 'Network Security Lab Notes', description: 'Lab notes for network security.', subject: 'Networking', type: 'Lab material', major: majors.value[0], generation: generations.value[1], year: years.value[2], date: 'Dec 25, 2026', student: 'Vannak Chea', initials: 'VC', owner: 'Vannak Chea', color: 'violet', icon: '⌘' },
]

const startingAssignments = [
  { id: 1, title: 'Database Design Practice', major: majors.value[0], generation: generations.value[0], year: years.value[1], subject: 'Database', dueDate: '2027-01-15', teacher: 'Sophea Chan', fileName: 'database-practice.txt', fileText: 'Sample database assignment file.', submittedBy: [] },
  { id: 2, title: 'Networking Lab Worksheet', major: majors.value[0], generation: generations.value[1], year: years.value[2], subject: 'Networking', dueDate: '2027-01-20', teacher: 'Sophea Chan', fileName: 'networking-worksheet.txt', fileText: 'Sample networking worksheet.', submittedBy: [] },
]

export const users = ref(loadList('unidoc-users', startingUsers))
export const documents = ref(loadList('unidoc-documents', startingDocuments))
export const pendingDocuments = ref(loadList('unidoc-pending-documents', startingPendingDocuments))
export const assignments = ref(loadList('unidoc-assignments', startingAssignments))

export const currentUser = computed(() => {
  for (const user of users.value) {
    if (user.role === currentRole.value) return user
  }
  return users.value[0]
})

export const studentAcademicProfile = computed(() => {
  if (currentRole.value === 'Student') return currentUser.value
  for (const user of users.value) {
    if (user.role === 'Student') return user
  }
  return currentUser.value
})
