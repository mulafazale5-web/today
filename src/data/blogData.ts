import { BlogPost } from '../types';

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'how-to-master-javascript-in-2026',
    title: 'How to Master Modern JavaScript in 2026: Roadmap & Best Practices',
    excerpt: 'A pragmatic, step-by-step developer roadmap to mastering ECMAScript, asynchronous patterns, TypeScript, and modern browser APIs.',
    content: `JavaScript continues to dominate the global software landscape. From web frontends with React to serverless backends with Node.js and full-stack runtimes, knowing how to write resilient JavaScript is the #1 skill for modern developers.

### 1. Build a Rock-Solid Mental Model of the Event Loop
Many developers struggle with asynchronous JavaScript because they never spent time understanding the Call Stack, Web APIs, and Microtask Queues. When you use \`Promise.then()\` or \`await\`, microtasks run before any timers or rendering phases.

\`\`\`javascript
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// Output: 1 -> 4 -> 3 -> 2
\`\`\`

### 2. Embrace Modern ESNext Syntax
Avoid legacy patterns. Use optional chaining (\`?.\`), nullish coalescing (\`??\`), object destructuring, and \`structuredClone()\` for clean deep copies.

### 3. Practice Active Coding over Passive Video Watching
Never just watch video lessons passively. At Fazal e Mula Academy, we mandate coding alongside every lecture, completing module quizzes, and building real deployable projects.`,
    coverImage: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&auto=format&fit=crop&q=80',
    category: 'Programming',
    author: {
      name: 'Engr. Fazal e Mula',
      role: 'Principal Software Architect',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'
    },
    publishedAt: '2026-08-10',
    readTimeMinutes: 6,
    tags: ['JavaScript', 'Web Development', 'Career', 'Tutorial']
  },
  {
    id: 'post-2',
    slug: 'the-habit-loop-for-english-fluency',
    title: 'The 15-Minute Daily Habit Loop for Effortless Spoken English Fluency',
    excerpt: 'Why grammar textbooks fail and how 15 minutes of deliberate audio shadowing and speech drills build unstoppable conversational confidence.',
    content: `Most students spend years studying English grammar rules, yet freeze when called upon in a job interview or team presentation.

### The Speech Shadowing Technique
Shadowing is a language learning technique where you listen to a native speaker and repeat what they say in real time with minimal delay. This forces your brain to replicate cadence, word stress, and pronunciation muscles automatically.

### The 3-Step Daily System:
1. **Listen for Cadence (5 Mins):** Pick a 1-minute video clip and identify which words are emphasized.
2. **Shadow out Loud (5 Mins):** Speak at the exact same pace and inflection.
3. **Record and Self-Correct (5 Mins):** Use your phone to record your speech and compare it with the model.`,
    coverImage: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&auto=format&fit=crop&q=80',
    category: 'English Learning',
    author: {
      name: 'Prof. Sarah Jenkins',
      role: 'Senior English Specialist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80'
    },
    publishedAt: '2026-08-05',
    readTimeMinutes: 5,
    tags: ['Spoken English', 'Fluency', 'Study Tips', 'Communication']
  },
  {
    id: 'post-3',
    slug: 'react-19-architecture-guide',
    title: 'React 19 Architecture: Action Hooks, Server Components & Optimization',
    excerpt: 'Deep dive into React modern features, form actions, optimistic UI updates, and reducing client-side bundle overhead.',
    content: `React continues to evolve towards declarative server-driven and action-oriented design. In this guide, we break down essential patterns for architecting enterprise React applications that load fast and render smoothly.`,
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80',
    category: 'Programming',
    author: {
      name: 'Engr. Fazal e Mula',
      role: 'Principal Software Architect',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'
    },
    publishedAt: '2026-07-28',
    readTimeMinutes: 8,
    tags: ['React', 'Frontend', 'JavaScript', 'Architecture']
  },
  {
    id: 'post-4',
    slug: '10-common-english-grammar-mistakes-in-business',
    title: '10 Common English Grammar Mistakes That Undermine Professional Credibility',
    excerpt: 'Fix subtle errors with prepositions, modal verbs, subject-verb agreements, and email tone that frequently catch professionals off-guard.',
    content: `Professional credibility is often judged through written communication. Here are the top 10 mistakes to eliminate immediately:

1. **"Discuss about"**: 'Discuss' takes a direct object without 'about' ("Let's discuss the project", not "Let's discuss about the project").
2. **"Revert back"**: Simply use "revert" or "reply".
3. **"Looking forward to see you"**: 'Looking forward to' requires a gerund: "Looking forward to *seeing* you".`,
    coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80',
    category: 'English Learning',
    author: {
      name: 'Prof. Sarah Jenkins',
      role: 'Senior English Specialist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80'
    },
    publishedAt: '2026-07-20',
    readTimeMinutes: 4,
    tags: ['Business English', 'Grammar', 'Writing', 'Career']
  }
];
