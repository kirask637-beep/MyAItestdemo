import { computed, ref } from 'vue'

export const majors = ['Information Technology', 'Finance', 'Business Administration']
export const generations = ['Generation 10', 'Generation 11']
export const years = ['Year 1', 'Year 2', 'Year 3', 'Year 4']
export const subjects = ['Programming', 'Database', 'Networking', 'Accounting', 'Marketing']

export type AcademicDocument = {
  title: string; description: string; subject: string; type: string; major: string
  generation: string; year: string; accessScope: 'academic-group'; date: string; owner: string; color: string; icon: string
}
export type PendingDocument = AcademicDocument & { initials: string; student: string }
export type UserProfile = {
  name: string; email: string; role: string; major: string; generation: string; year: string
  schoolYear: string; initials: string; color: string
}

// Shared reactive demo data. Changes last only until the page is reloaded.
export const documents = ref<AcademicDocument[]>([
  { title:'Network Fundamentals — Lecture Notes', description:'Core networking concepts and protocols.', subject:'Networking', type:'Lecture notes', major:'Information Technology', generation:'Generation 10', year:'Year 2', accessScope:'academic-group', date:'Dec 18, 2026', owner:'Sophea Chan', color:'blue', icon:'▤' },
  { title:'Database Systems — Lecture Notes', description:'Relational database design and SQL fundamentals.', subject:'Database', type:'Lecture notes', major:'Information Technology', generation:'Generation 11', year:'Year 2', accessScope:'academic-group', date:'Dec 16, 2026', owner:'Sophea Chan', color:'blue', icon:'▤' },
  { title:'Financial Accounting: Practice Set', description:'Exercises covering introductory financial accounting.', subject:'Accounting', type:'Assignment', major:'Finance', generation:'Generation 10', year:'Year 1', accessScope:'academic-group', date:'Dec 14, 2026', owner:'Dara Sok', color:'amber', icon:'▧' },
  { title:'Network Fundamentals — Lab 04', description:'Hands-on practice for network configuration.', subject:'Networking', type:'Lab material', major:'Information Technology', generation:'Generation 11', year:'Year 3', accessScope:'academic-group', date:'Dec 12, 2026', owner:'Vannak Chea', color:'violet', icon:'⌘' },
  { title:'Marketing Principles: Case Study', description:'A case study on contemporary marketing strategy.', subject:'Marketing', type:'Reading', major:'Business Administration', generation:'Generation 10', year:'Year 2', accessScope:'academic-group', date:'Dec 11, 2026', owner:'Maly Kim', color:'green', icon:'▤' },
  { title:'Introduction to Programming', description:'First year programming reference notes.', subject:'Programming', type:'Lecture notes', major:'Information Technology', generation:'Generation 10', year:'Year 1', accessScope:'academic-group', date:'Dec 09, 2026', owner:'Sophea Chan', color:'blue', icon:'⌘' },
])

export const pendingDocuments = ref<PendingDocument[]>([
  { title:'React Hooks — Study Guide', description:'A concise guide to React hooks.', subject:'Programming', type:'Study guide', major:'Information Technology', generation:'Generation 10', year:'Year 2', accessScope:'academic-group', date:'Dec 27, 2026', student:'Nina Phan', initials:'NP', owner:'Nina Phan', color:'blue', icon:'▤' },
  { title:'Cost Accounting — Chapter 3', description:'Chapter notes and worked examples.', subject:'Accounting', type:'Lecture notes', major:'Finance', generation:'Generation 10', year:'Year 1', accessScope:'academic-group', date:'Dec 26, 2026', student:'Sokha Lim', initials:'SL', owner:'Sokha Lim', color:'amber', icon:'▧' },
  { title:'Network Security Lab Notes', description:'Lab notes for network security.', subject:'Networking', type:'Lab material', major:'Information Technology', generation:'Generation 11', year:'Year 3', accessScope:'academic-group', date:'Dec 25, 2026', student:'Vannak Chea', initials:'VC', owner:'Vannak Chea', color:'violet', icon:'⌘' },
])

export const users = ref<UserProfile[]>([
 { name:'Alex Morgan', email:'alex.morgan@university.edu', role:'Admin', major:'Information Technology', generation:'Generation 10', year:'Year 2', schoolYear:'2026–2027', initials:'AM', color:'blue' },
 { name:'Sophea Chan', email:'sophea.chan@university.edu', role:'Teacher', major:'Information Technology', generation:'Generation 10', year:'Year 2', schoolYear:'2026–2027', initials:'SC', color:'blue' },
 { name:'Nina Phan', email:'nina.phan@university.edu', role:'Student', major:'Information Technology', generation:'Generation 10', year:'Year 2', schoolYear:'2026–2027', initials:'NP', color:'purple' },
 { name:'Dara Sok', email:'dara.sok@university.edu', role:'Student', major:'Finance', generation:'Generation 10', year:'Year 1', schoolYear:'2026–2027', initials:'DS', color:'orange' },
 { name:'Vannak Chea', email:'vannak.chea@university.edu', role:'Student', major:'Information Technology', generation:'Generation 11', year:'Year 3', schoolYear:'2026–2027', initials:'VC', color:'purple' },
 { name:'Maly Kim', email:'maly.kim@university.edu', role:'Teacher', major:'Business Administration', generation:'Generation 10', year:'Year 2', schoolYear:'2026–2027', initials:'MK', color:'green' },
])

// The library and profile read academic details from the same editable user record.
export const studentAcademicProfile = computed(() => users.value.find(user => user.email === 'nina.phan@university.edu')!)

export type Assignment = {
  id: number; title: string; major: string; generation: string; year: string
  subject: string; dueDate: string; teacher: string; fileName: string
  fileUrl: string; submittedBy: string[]
}

// Frontend demo data only. Published assignments and submissions reset on reload.
export const assignments = ref<Assignment[]>([
  { id: 1, title: 'Database Design Practice', major: 'Information Technology', generation: 'Generation 10', year: 'Year 2', subject: 'Database', dueDate: '2027-01-15', teacher: 'Sophea Chan', fileName: 'database-practice.txt', fileUrl: 'data:text/plain;charset=utf-8,Sample%20database%20assignment%20file.', submittedBy: [] },
  { id: 2, title: 'Networking Lab Worksheet', major: 'Information Technology', generation: 'Generation 11', year: 'Year 3', subject: 'Networking', dueDate: '2027-01-20', teacher: 'Sophea Chan', fileName: 'networking-worksheet.txt', fileUrl: 'data:text/plain;charset=utf-8,Sample%20networking%20worksheet.', submittedBy: [] },
])
