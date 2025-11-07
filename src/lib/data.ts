import placeHolderImages from './placeholder-images.json';

const getImage = (id: string) => placeHolderImages.placeholderImages.find(p => p.id === id)?.imageUrl || `https://picsum.photos/seed/${id}/200/200`;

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
        avatarUrl: getImage('counselor-1'),
    },
    {
        id: '2',
        name: 'Dr. David Chen',
        specialties: ['Depression', 'Academic Pressure', 'Burnout'],
        avatarUrl: getImage('counselor-2'),
    },
];

export const resources = [
    {
        id: '1',
        type: 'video',
        title: 'Mindfulness Meditation for Beginners',
        description: 'A guided 10-minute meditation to help you find calm and focus.',
        imageUrl: getImage('resource-video'),
        url: 'https://www.youtube.com/watch?v=O-6f5wQXSu8',
    },
    {
        id: '2',
        type: 'audio',
        title: 'Deep Sleep Relaxation',
        description: 'Calming sounds and gentle guidance to help you drift off to sleep.',
        imageUrl: getImage('resource-sleep'),
        url: 'https://www.youtube.com/watch?v=_-yGk0G2vro',
    },
    {
        id: '3',
        type: 'guide',
        title: 'Managing Academic Stress',
        description: 'A practical guide with tips and techniques to handle pressure.',
        imageUrl: getImage('resource-guide'),
        url: 'https://www.jedfoundation.org/resource/managing-academic-stress/',
    },
     {
        id: '4',
        type: 'guide',
        title: 'Understanding Anxiety',
        description: 'An introductory guide to what anxiety is and how to cope with it.',
        imageUrl: getImage('resource-anxiety'),
        url: 'https://www.nimh.nih.gov/health/topics/anxiety-disorders',
    },
];

export const forumTopics = [
    {
        id: '1',
        title: 'Feeling overwhelmed with final exams',
        author: 'Alex P.',
        authorAvatar: getImage('user-avatar-1'),
        replies: 12,
        lastPost: '2 hours ago',
        category: 'Academic Stress',
    },
    {
        id: '2',
        title: 'How do you cope with social anxiety at university events?',
        author: 'Sarah J.',
        authorAvatar: getImage('user-avatar-2'),
        replies: 8,
        lastPost: '5 hours ago',
        category: 'Social Life',
    },
    {
        id: '3',
        title: 'Tips for getting better sleep during stressful periods',
        author: 'Ben C.',
        authorAvatar: getImage('user-avatar-3'),
        replies: 15,
        lastPost: '1 day ago',
        category: 'Wellness',
    },
     {
        id: '4',
        title: 'I feel like I don\'t belong here. Anyone else?',
        author: 'Maria G.',
        authorAvatar: getImage('user-avatar-4'),
        replies: 25,
        lastPost: '2 days ago',
        category: 'Social Life',
    },
];

export const dashboardTrendsData = [
  { date: 'Jan 24', "Stress": 28, "Anxiety": 20, "Depression": 15 },
  { date: 'Feb 24', "Stress": 35, "Anxiety": 25, "Depression": 18 },
  { date: 'Mar 24', "Stress": 45, "Anxiety": 30, "Depression": 22 },
  { date: 'Apr 24', "Stress": 55, "Anxiety": 40, "Depression": 28 },
  { date: 'May 24', "Stress": 40, "Anxiety": 35, "Depression": 25 },
];

export const dashboardIssuesData = [
  { issue: 'Academic Stress', students: 400, fill: 'hsl(var(--chart-1))' },
  { issue: 'Anxiety', students: 300, fill: 'hsl(var(--chart-2))' },
  { issue: 'Sleep Problems', students: 250, fill: 'hsl(var(--chart-3))' },
  { issue: 'Social Isolation', students: 200, fill: 'hsl(var(--chart-4))' },
  { issue: 'Depression', students: 150, fill: 'hsl(var(--chart-5))' },
];

// This is no longer the source of truth for user data
// export const users = {
//     currentUser: {
//         name: "Jessica",
//         avatarUrl: getImage('user-avatar-1'),
//     }
// };
