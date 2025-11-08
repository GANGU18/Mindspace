export const assessmentQuestions = {
    gad7: [
        { id: 'q1', text: 'Feeling nervous, anxious, or on edge', },
        { id: 'q2', text: 'Not being able to stop or control worrying', },
        { id: 'q3', text: 'Worrying too much about different things', },
        { id: 'q4', text: 'Trouble relaxing', },
        { id: 'q5', text: 'Being so restless that it is hard to sit still', },
        { id: 'q6', text: 'Becoming easily annoyed or irritable', },
        { id: 'q7', text: 'Feeling afraid as if something awful might happen', },
    ],
    options: [
        { value: 0, label: 'Not at all' },
        { value: 1, label: 'Several days' },
        { value: 2, label: 'More than half the days' },
        { value: 3, label: 'Nearly every day' },
    ]
};

export const counselors = [
    {
        id: '1',
        name: 'Dr. Emily Carter',
        specialties: ['Anxiety', 'Stress Management', 'Relationships'],
    },
    {
        id: '2',
        name: 'Dr. David Chen',
        specialties: ['Depression', 'Academic Pressure', 'Burnout'],
    },
];

export const resources = [
    {
        id: '1',
        type: 'video',
        title: 'Mindfulness Meditation for Beginners',
        description: 'A guided 10-minute meditation to help you find calm and focus.',
        url: 'https://www.youtube.com/watch?v=O-6f5wQXSu8',
    },
    {
        id: '2',
        type: 'audio',
        title: 'Deep Sleep Relaxation',
        description: 'Calming sounds and gentle guidance to help you drift off to sleep.',
        url: 'https://www.youtube.com/watch?v=_-yGk0G2vro',
    },
    {
        id: '3',
        type: 'guide',
        title: 'Managing Academic Stress',
        description: 'A practical guide with tips and techniques to handle pressure.',
        url: 'https://www.jedfoundation.org/resource/managing-academic-stress/',
    },
     {
        id: '4',
        type: 'guide',
        title: 'Understanding Anxiety',
        description: 'An introductory guide to what anxiety is and how to cope with it.',
        url: 'https://www.nimh.nih.gov/health/topics/anxiety-disorders',
    },
];

export const forumTopics = [
    {
        id: '1',
        title: 'Feeling overwhelmed with final exams',
        author: 'Alex P.',
        replies: 12,
        lastPost: '2 hours ago',
        category: 'Academic Stress',
    },
    {
        id: '2',
        title: 'How do you cope with social anxiety at university events?',
        author: 'Sarah J.',
        replies: 8,
        lastPost: '5 hours ago',
        category: 'Social Life',
    },
    {
        id: '3',
        title: 'Tips for getting better sleep during stressful periods',
        author: 'Ben C.',
        replies: 15,
        lastPost: '1 day ago',
        category: 'Wellness',
    },
     {
        id: '4',
        title: 'I feel like I don\'t belong here. Anyone else?',
        author: 'Maria G.',
        replies: 25,
        lastPost: '2 days ago',
        category: 'Social Life',
    },
];

export const dashboardTrendsData = [
  { date: 'Jan', Stress: 32, Anxiety: 45, Depression: 28 },
  { date: 'Feb', Stress: 41, Anxiety: 52, Depression: 35 },
  { date: 'Mar', Stress: 55, Anxiety: 60, Depression: 48 },
  { date: 'Apr', Stress: 48, Anxiety: 55, Depression: 42 },
  { date: 'May', Stress: 60, Anxiety: 68, Depression: 55 },
];

export const dashboardIssuesData = [
  { issue: 'Academic Stress', students: 186 },
  { issue: 'Anxiety', students: 167 },
  { issue: 'Sleep Problems', students: 124 },
  { issue: 'Social Isolation', students: 98 },
  { issue: 'Depression', students: 82 },
];
