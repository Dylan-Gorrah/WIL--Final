export const MODULES = [
  { code: 'DATA6211', name: 'Database (Introduction)' },
  { code: 'ISEC6321', name: 'Information Security' },
  { code: 'PROG6221', name: 'Programming 2A' },
  { code: 'SAND6221', name: 'System Analysis & Design' },
  { code: 'DATA6222', name: 'Database (Intermediate)' },
  { code: 'HCIN6222', name: 'Human Computer Interaction' },
  { code: 'IPMA6212', name: 'IT Project Management' },
  { code: 'PROG6212', name: 'Programming 2B' },
  { code: 'PROG1111', name: 'Programming 1' },
  { code: 'NETW1111', name: 'Networking Fundamentals' },
  { code: 'MATH1111', name: 'Mathematics for IT' },
]

export const RESPONSE_TEMPLATES = [
  {
    id: 1,
    label: 'Role Already Filled',
    text: 'Thank you for your application. The tutor position for the selected module(s) has already been filled for this intake. We encourage you to apply again in the next cycle.',
  },
  {
    id: 2,
    label: 'Does Not Meet Standards',
    text: 'After reviewing your academic record, your application does not meet the required 75% threshold for the module(s) you selected. We encourage you to reapply once you have achieved the required academic standing.',
  },
  {
    id: 3,
    label: 'Application Incomplete',
    text: 'Your application could not be processed as required documentation appears to be incomplete. Please resubmit with a complete and verified Academic Statement of Results.',
  },
  {
    id: 4,
    label: 'Congratulations — Approved',
    text: 'Congratulations! Your application to join the Rosebank Tutoring Programme has been approved. You will receive onboarding information within 2–3 business days. Welcome to the team.',
  },
]
