export type AssessmentQuestion = { question: string; scenario?: string; options: string[]; answer: number }

export const sampleAssessments: Record<string, AssessmentQuestion[]> = {
  'Reading SPC Charts': [
    { question: 'What does an SPC chart help you see?', options: ['Changes in a process over time', 'The shift rota for the week', 'The location of each machine'], answer: 0 },
    { question: 'What should you check when a point falls outside a control limit?', scenario: 'Your line runs a filling machine. For the last hour, every reading has been inside the control limits. At 10:40, one reading falls above the upper control limit. Nothing else on the line has changed, and the operator says the machine sounds normal.', options: ['Ignore the point', 'Investigate the change using your site procedure', 'Change the limits to include it'], answer: 1 },
    { question: 'What do the points on a control chart represent?', options: ['Measurements taken over time', 'Names of team members', 'Machine maintenance dates only'], answer: 0 },
    { question: 'Why is it useful to collect data in order?', options: ['It helps you spot patterns over time', 'It removes all process variation', 'It makes control limits unnecessary'], answer: 0 },
    { question: 'What should you do if you are unsure about an unusual pattern?', options: ['Ask your supervisor or quality team', 'Delete the data point', 'Assume the process is fine'], answer: 0 },
  ],
  'Fire Safety and Evacuation': [
    { question: 'What should you do if you discover a fire?', options: ['Raise the alarm using your site procedure', 'Finish your task first', 'Wait for someone else to report it'], answer: 0 },
    { question: 'Which route should you use when leaving during an evacuation?', options: ['A designated safe escape route', 'Any lift that is nearby', 'A route blocked by smoke'], answer: 0 },
    { question: 'Where should you go after leaving the building?', options: ['Your designated assembly point', 'Back to your workstation', 'Home without telling anyone'], answer: 0 },
    { question: 'When can you return to the building?', options: ['When authorised by the responsible person', 'As soon as you cannot see smoke', 'Whenever you remember something inside'], answer: 0 },
    { question: 'What should you do if an escape route is blocked?', options: ['Follow your site procedure and use a safe alternative', 'Push through the hazard', 'Hide the blockage from others'], answer: 0 },
  ],
  '5S on the Shop Floor': [
    { question: 'What is the purpose of Sort?', options: ['Remove items that are not needed', 'Leave every item where it is', 'Add more items to the work area'], answer: 0 },
    { question: 'What does Set in order mean?', options: ['Give needed items a clear place', 'Store every item out of sight', 'Move items to a different place each day'], answer: 0 },
    { question: 'What does Shine include?', options: ['Cleaning and checking the work area', 'Ignoring a spill until the next shift', 'Hiding damaged equipment'], answer: 0 },
    { question: 'Why do teams standardise their work area?', options: ['So everyone can follow the same agreed approach', 'So only one person knows where things belong', 'So checks are no longer needed'], answer: 0 },
    { question: 'What helps a team sustain 5S?', options: ['Regular checks and shared habits', 'A one-time clean-up only', 'Changing the layout without telling anyone'], answer: 0 },
  ],
}

export type CourseVideo = { title: string; durationMinutes: number }
export type Course = { thumbnail: string; title: string; description: string; department: string; status: 'In progress' | 'Not started' | 'Completed' | 'Assessment ready' | 'Retake needed'; progress?: number; detail: string; due?: string; dueDate?: string; minutesLeft?: number; durationMinutes: number; lastWatched?: string; nextVideo?: string; color: string; icon: string; videos: CourseVideo[]; latestAssessment?: { score: number; date: string } }

const videoLists: Record<string, CourseVideo[]> = {
  'Lockout/Tagout Essentials': [
    { title: 'Why lockout matters', durationMinutes: 6 }, { title: 'Find energy sources', durationMinutes: 6 }, { title: 'Prepare to shut down', durationMinutes: 7 }, { title: 'Apply locks and tags', durationMinutes: 7 }, { title: 'Verifying zero energy', durationMinutes: 7 }, { title: 'Return equipment to service', durationMinutes: 5 },
  ],
  'Machine Guarding Basics': [
    { title: 'Why machine guards matter', durationMinutes: 7 }, { title: 'Safe operating zones', durationMinutes: 8 }, { title: 'Types of machine guards', durationMinutes: 8 }, { title: 'Check guards before work', durationMinutes: 7 }, { title: 'Spot hazards at the machine', durationMinutes: 8 }, { title: 'Report a damaged guard', durationMinutes: 7 }, { title: 'Safe work recap', durationMinutes: 7 },
  ],
  'Root Cause Analysis with 5 Whys': [
    { title: 'What is a root cause?', durationMinutes: 7 }, { title: 'Describe the problem', durationMinutes: 7 }, { title: 'Finding the real cause', durationMinutes: 7 }, { title: 'Ask the first why', durationMinutes: 7 }, { title: 'Keep asking why', durationMinutes: 7 }, { title: 'Check the evidence', durationMinutes: 7 }, { title: 'Choose an action', durationMinutes: 7 }, { title: 'Review the result', durationMinutes: 6 },
  ],
  'Reading SPC Charts': [
    { title: 'Why use SPC charts?', durationMinutes: 7 }, { title: 'Parts of a chart', durationMinutes: 8 }, { title: 'Plot the data', durationMinutes: 8 }, { title: 'Read control limits', durationMinutes: 7 }, { title: 'Spot unusual patterns', durationMinutes: 7 }, { title: 'What to do next', durationMinutes: 7 },
  ],
  'Fire Safety and Evacuation': [
    { title: 'Know the fire risks', durationMinutes: 7 }, { title: 'Prevent a fire', durationMinutes: 7 }, { title: 'Raise the alarm', durationMinutes: 6 }, { title: 'Leave safely', durationMinutes: 7 }, { title: 'At the assembly point', durationMinutes: 7 },
  ],
  'Leading a Shift Handover': [
    { title: 'Why handovers matter', durationMinutes: 7 }, { title: 'Prepare for handover', durationMinutes: 7 }, { title: 'Share safety updates', durationMinutes: 7 }, { title: 'Discuss work in progress', durationMinutes: 7 }, { title: 'Agree on next steps', durationMinutes: 7 }, { title: 'Check understanding', durationMinutes: 7 },
  ],
  '5S on the Shop Floor': [
    { title: 'What is 5S?', durationMinutes: 5 }, { title: 'Sort', durationMinutes: 5 }, { title: 'Set in order', durationMinutes: 5 }, { title: 'Shine', durationMinutes: 5 }, { title: 'Standardise', durationMinutes: 5 }, { title: 'Sustain', durationMinutes: 5 },
  ],
  'Electrical Safety for Operators': [
    { title: 'Electrical hazards at work', durationMinutes: 7 }, { title: 'Check before use', durationMinutes: 7 }, { title: 'Work at a safe distance', durationMinutes: 7 }, { title: 'Report electrical faults', durationMinutes: 7 }, { title: 'Respond to an emergency', durationMinutes: 8 },
  ],
  'Quality Checks at the Line': [
    { title: 'Why quality checks matter', durationMinutes: 6 }, { title: 'Know the standard', durationMinutes: 7 }, { title: 'Check the product', durationMinutes: 7 }, { title: 'Report a problem', durationMinutes: 6 },
  ],
  'Coaching for Better Shifts': [
    { title: 'Coaching on the floor', durationMinutes: 7 }, { title: 'Set a clear goal', durationMinutes: 7 }, { title: 'Ask good questions', durationMinutes: 7 }, { title: 'Listen to your team', durationMinutes: 7 }, { title: 'Give useful feedback', durationMinutes: 7 }, { title: 'Agree on an action', durationMinutes: 7 }, { title: 'Follow up', durationMinutes: 6 },
  ],
  'Standard Work: The Basics': [
    { title: 'Why standard work matters', durationMinutes: 6 }, { title: 'Follow the steps', durationMinutes: 6 }, { title: 'Use the work instructions', durationMinutes: 6 }, { title: 'Spot a problem', durationMinutes: 6 }, { title: 'Suggest an improvement', durationMinutes: 7 },
  ],
  'Understanding the Production Flow': [
    { title: 'What is production flow?', durationMinutes: 7 }, { title: 'From order to output', durationMinutes: 7 }, { title: 'Materials and supply', durationMinutes: 7 }, { title: 'The production plan', durationMinutes: 7 }, { title: 'Work at each station', durationMinutes: 7 }, { title: 'Quality in the flow', durationMinutes: 7 }, { title: 'Spot a bottleneck', durationMinutes: 7 }, { title: 'Keep work moving', durationMinutes: 7 }, { title: 'Review the flow', durationMinutes: 7 },
  ],
}

const descriptions: Record<string, string> = {
  'Lockout/Tagout Essentials': "Learn how to make a machine safe before you work on it. You'll see how to find every energy source, apply your lock and tag, and prove there is zero energy before you start.",
  'Machine Guarding Basics': "Learn what machine guards protect you from, and where you can safely stand and reach while a machine runs. You'll also learn how to check a guard and what to do if one is missing or damaged.",
  'Leading a Shift Handover': "Learn how to hand over a shift so nothing gets lost. You'll practise sharing safety updates, talking through work in progress and checking that the next shift has understood.",
  'Reading SPC Charts': "Learn to read the SPC charts at your line: what the centre line and control limits mean, how to spot an unusual pattern, and when to call your quality team. By the end, you'll know when a process needs attention and when to leave it alone.",
  'Fire Safety and Evacuation': 'Learn what to do in the first minutes of a fire at work: how to raise the alarm, leave safely by the right route, and what happens at the assembly point.',
  '5S on the Shop Floor': 'Learn the five steps of 5S and how to use them at your own workstation, so your area stays safe, tidy and easy to work in, shift after shift.',
  'Root Cause Analysis with 5 Whys': 'Learn how to ask why a problem happened and find its root cause. Use evidence to choose an action and check the result.',
  'Electrical Safety for Operators': 'Learn to spot electrical hazards, check equipment before use and work at a safe distance. Find out how to report faults and respond to an emergency.',
  'Quality Checks at the Line': 'Learn how to check products against the agreed standard. You will see how to spot and report a quality problem.',
  'Coaching for Better Shifts': 'Learn how to support your team with clear goals, good questions and useful feedback. Practise agreeing on actions and following up.',
  'Standard Work: The Basics': 'Learn why standard work matters and how to follow work instructions. Find out how to spot problems and suggest improvements.',
  'Understanding the Production Flow': 'Learn how work moves from an order to a finished product. See how materials, quality checks and each station keep production moving.',
}

export const courseData: Course[] = ([
  { title: 'Lockout/Tagout Essentials', department: 'Safety', status: 'In progress', progress: 62, detail: 'Video 5 of 6 · Verifying zero energy', due: 'Due in 3 days · Thu 3 Dec', dueDate: '2026-12-03', minutesLeft: 7, durationMinutes: 38, lastWatched: '2026-11-30T09:20:00', nextVideo: 'Verifying zero energy', color: 'mint', icon: 'LO' },
  { title: 'Machine Guarding Basics', department: 'Safety', status: 'In progress', progress: 24, detail: 'Video 2 of 7 · Safe operating zones', due: 'Overdue · Fri 20 Nov', dueDate: '2026-11-20', minutesLeft: 28, durationMinutes: 52, lastWatched: '2026-11-28T14:10:00', nextVideo: 'Safe operating zones', color: 'orange', icon: 'MG' },
  { title: 'Root Cause Analysis with 5 Whys', department: 'Quality', status: 'In progress', progress: 38, detail: 'Video 3 of 8 · Finding the real cause', due: 'Due 12 Dec', dueDate: '2026-12-12', minutesLeft: 35, durationMinutes: 55, lastWatched: '2026-11-26T10:00:00', nextVideo: 'Finding the real cause', color: 'lavender', icon: '5W' },
  { title: 'Reading SPC Charts', department: 'Quality', status: 'Assessment ready', progress: 100, detail: 'All videos complete · Assessment ready', dueDate: '2026-12-08', minutesLeft: 12, durationMinutes: 44, lastWatched: '2026-11-25T12:30:00', color: 'sky', icon: 'SP' },
  { title: 'Fire Safety and Evacuation', department: 'Safety', status: 'Retake needed', progress: 100, detail: 'Assessment 55% · Pass mark 70%', latestAssessment: { score: 55, date: '2026-11-27' }, dueDate: '2026-12-05', minutesLeft: 18, durationMinutes: 34, lastWatched: '2026-11-24T15:30:00', color: 'rose', icon: 'FS' },
  { title: 'Leading a Shift Handover', department: 'Management', status: 'Not started', detail: '6 videos · 42 min total', due: 'Due 18 Dec', dueDate: '2026-12-18', minutesLeft: 42, durationMinutes: 42, color: 'blue', icon: 'SH' },
  { title: '5S on the Shop Floor', department: 'Best practices', status: 'Completed', progress: 100, detail: 'Assessment passed · 86%', latestAssessment: { score: 86, date: '2026-11-23' }, durationMinutes: 30, color: 'sage', icon: '5S' },
  { title: 'Electrical Safety for Operators', department: 'Safety', status: 'Not started', detail: '5 videos · 36 min total', due: 'Due 8 Dec', dueDate: '2026-12-08', minutesLeft: 36, durationMinutes: 36, color: 'orange', icon: 'ES' },
  { title: 'Quality Checks at the Line', department: 'Quality', status: 'Not started', detail: '4 videos · 26 min total', due: 'Due 10 Dec', dueDate: '2026-12-10', minutesLeft: 26, durationMinutes: 26, color: 'sky', icon: 'QC' },
  { title: 'Coaching for Better Shifts', department: 'Management', status: 'Not started', detail: '7 videos · 48 min total', due: 'Due 14 Dec', dueDate: '2026-12-14', minutesLeft: 48, durationMinutes: 48, color: 'blue', icon: 'CB' },
  { title: 'Standard Work: The Basics', department: 'Best practices', status: 'Not started', detail: '5 videos · 31 min total', due: 'Due 21 Dec', dueDate: '2026-12-21', minutesLeft: 31, durationMinutes: 31, color: 'sage', icon: 'SW' },
  { title: 'Understanding the Production Flow', department: 'Manufacturing', status: 'In progress', progress: 18, detail: 'Video 2 of 9 · From order to output', due: 'Due 15 Dec', dueDate: '2026-12-15', minutesLeft: 54, durationMinutes: 63, lastWatched: '2026-11-22T08:40:00', nextVideo: 'From order to output', color: 'mint', icon: 'PF' },
] satisfies Omit<Course, 'videos' | 'description' | 'thumbnail'>[]).map(course => ({ ...course, thumbnail: '/thumbnails/red-bin-analysis.jpg', description: descriptions[course.title], videos: videoLists[course.title] }))
