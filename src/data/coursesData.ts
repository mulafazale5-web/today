import { Course } from '../types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-js-mastery',
    slug: 'javascript-modern-mastery',
    title: 'Modern JavaScript from Scratch to Advanced',
    shortDescription: 'Master modern ES6+, async/await, closures, DOM manipulation, APIs, and modern tooling with practical coding exercises.',
    description: 'JavaScript is the backbone of modern web applications. In this comprehensive masterclass designed by Fazal e Mula Academy, you will journey from core fundamentals like scope and closures to modern ES6+, asynchronous JavaScript (Promises, async/await), event loops, DOM mastery, and project architecture. Every lesson includes verified YouTube lectures, rich interactive notes with downloadable summaries, interactive quizzes, hands-on assignments, and a verifiable digital certificate upon completion.',
    category: 'programming',
    subCategory: 'Frontend & Full-Stack',
    instructor: {
      id: 'inst-fazal',
      name: 'Engr. Fazal e Mula',
      title: 'Principal Software Architect & Lead Instructor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      bio: 'Over 12 years of industry experience teaching more than 45,000 developers worldwide in Web Technologies, Cloud Architecture, and Software Craftsmanship.'
    },
    thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&auto=format&fit=crop&q=80',
    difficulty: 'All Levels',
    durationHours: 24,
    rating: 4.9,
    reviewCount: 3840,
    studentCount: 14250,
    isFeatured: true,
    isPopular: true,
    isPremium: false,
    price: 0,
    certificateAvailable: true,
    youtubePlaylistId: 'PLillGF-RfqbbnEGy3ROiLWk7JMCuSyurX',
    playlistTitle: 'Modern JavaScript (ES6+ & DOM Full Playlist)',
    updatedAt: '2026-08-01',
    learningObjectives: [
      'Write clean, modular, and idiomatic modern JavaScript (ES6 to ESNext)',
      'Understand closures, prototypes, lexical scope, and execution context',
      'Master asynchronous programming with Promises, Fetch API, and async/await',
      'Build dynamic, accessible web user interfaces with DOM APIs',
      'Handle error boundaries, debugging in browser DevTools, and performance tuning'
    ],
    requirements: [
      'Basic understanding of HTML and CSS is helpful but not strictly required',
      'A computer with modern web browser (Chrome, Firefox, or Edge) and code editor (VS Code)'
    ],
    modules: [
      {
        id: 'mod-js-1',
        title: 'Module 1: JavaScript Fundamentals & Core Syntax',
        description: 'Variables, data types, operators, conditionals, functions, and control flow.',
        order: 1,
        lessons: [
          {
            id: 'les-js-1-1',
            title: '1. Welcome to JavaScript & Setting Up DevTools',
            description: 'Introduction to JavaScript execution, browser runtime engines (V8), and your first console program.',
            durationMinutes: 18,
            youtubeVideoId: 'W6NZfCO5SIk', // JS crash course
            order: 1,
            note: {
              title: 'Introduction to JavaScript Environment',
              content: 'JavaScript is a high-level, single-threaded, garbage-collected interpreted or JIT-compiled programming language. It supports event-driven, functional, and imperative programming styles.',
              keyPoints: [
                'V8 engine compiles JavaScript directly to native machine code.',
                'The browser provides Web APIs like document, window, and setTimeout.',
                'Use `console.log()` and breakpoints for runtime debugging.'
              ],
              codeSnippets: [
                {
                  language: 'javascript',
                  code: `// Welcome to JavaScript at Fazal e Mula Academy
const studentName = "Fazal";
let currentGoal = "Master Modern JavaScript";

console.log(\`Welcome \${studentName}! Goal: \${currentGoal}\`);

function greet(user) {
  return "Hello, " + user + "! Let's build something great.";
}

console.log(greet(studentName));`,
                  caption: 'Basic variable declarations & string interpolation'
                }
              ],
              practiceQuestions: [
                {
                  question: 'What is the difference between `const`, `let`, and `var`?',
                  answer: '`const` creates block-scoped read-only bindings; `let` creates block-scoped reassignable variables; `var` is function-scoped and hoisted with undefined.'
                }
              ]
            }
          },
          {
            id: 'les-js-1-2',
            title: '2. Deep Dive: Variables, Data Types & Equality',
            description: 'Primitive types (string, number, boolean, null, undefined, symbol, bigint) vs Reference types (objects, arrays).',
            durationMinutes: 24,
            youtubeVideoId: 'hdI2bqOjy3c',
            order: 2,
            note: {
              title: 'Primitive Types vs Reference Types',
              content: 'Primitives in JavaScript are immutable values stored by value on the stack. Objects and arrays are stored on the heap and referenced by memory address pointer.',
              keyPoints: [
                'Always prefer strict equality `===` over loose equality `==` to prevent unexpected type coercion.',
                'Use `typeof` to inspect primitive types and `Array.isArray()` to check arrays.'
              ],
              codeSnippets: [
                {
                  language: 'javascript',
                  code: `// Primitives vs Objects
const score = 100;
let user1 = { name: "Amina", score: 95 };
let user2 = { ...user1 }; // Shallow copy

user2.score = 99;
console.log(user1.score); // 95
console.log(user2.score); // 99`,
                  caption: 'Immutable copies and object references'
                }
              ]
            }
          },
          {
            id: 'les-js-1-3',
            title: '3. Functions, Arrow Functions & Scope',
            description: 'Function declarations, expressions, arrow functions, parameter defaults, rest parameters, and lexical scoping.',
            durationMinutes: 28,
            youtubeVideoId: 'gigtS_5Wojw',
            order: 3,
            note: {
              title: 'Mastering JavaScript Functions & Lexical Scope',
              content: 'Arrow functions do not bind their own `this`, `arguments`, or `super`. They inherit `this` from the enclosing lexical context.',
              keyPoints: [
                'Function declarations are hoisted; arrow functions stored in variables are not.',
                'Higher-order functions accept or return other functions.'
              ],
              codeSnippets: [
                {
                  language: 'javascript',
                  code: `// Arrow Functions & Higher Order Functions
const numbers = [1, 2, 3, 4, 5, 6];
const doubledEvens = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 2);

console.log(doubledEvens); // [4, 8, 12]`,
                  caption: 'Declarative array transformations'
                }
              ]
            }
          }
        ],
        quiz: {
          id: 'quiz-js-mod-1',
          courseId: 'course-js-mastery',
          moduleId: 'mod-js-1',
          title: 'Module 1 Knowledge Check: Fundamentals',
          description: 'Test your understanding of JavaScript variables, data types, and functions.',
          passingPercentage: 80,
          questions: [
            {
              id: 'q-js-1',
              question: 'Which keyword creates a block-scoped variable that cannot be reassigned?',
              type: 'multiple_choice',
              options: ['var', 'let', 'const', 'global'],
              correctAnswer: 'const',
              explanation: '`const` declares a block-scoped identifier whose binding cannot be reassigned.',
              points: 10
            },
            {
              id: 'q-js-2',
              question: 'In JavaScript, `typeof null` evaluates to "object".',
              type: 'true_false',
              options: ['True', 'False'],
              correctAnswer: 'True',
              explanation: 'This is a historical bug in JavaScript that remains for backward compatibility.',
              points: 10
            },
            {
              id: 'q-js-3',
              question: 'Which of the following are primitive data types in modern JavaScript? (Select all that apply)',
              type: 'multiple_answer',
              options: ['String', 'Symbol', 'Object', 'Boolean', 'BigInt', 'Array'],
              correctAnswer: ['String', 'Symbol', 'Boolean', 'BigInt'],
              explanation: 'String, Symbol, Boolean, BigInt, Number, Null, and Undefined are the 7 primitives in JS. Object and Array are reference types.',
              points: 15
            },
            {
              id: 'q-js-4',
              question: 'What method returns a boolean indicating if an argument is a true Array?',
              type: 'short_answer',
              correctAnswer: 'Array.isArray',
              explanation: '`Array.isArray(value)` returns true if the value is an array.',
              points: 15
            }
          ]
        }
      },
      {
        id: 'mod-js-2',
        title: 'Module 2: DOM Manipulation & Event Handling',
        description: 'Selectors, manipulating elements and attributes, event listeners, bubbling and delegation.',
        order: 2,
        lessons: [
          {
            id: 'les-js-2-1',
            title: '4. Selecting and Modifying DOM Elements',
            description: 'querySelector, querySelectorAll, textContent, innerHTML, classList manipulation.',
            durationMinutes: 22,
            youtubeVideoId: '0ik6X4DJKCc',
            order: 1,
            note: {
              title: 'DOM Querying and Mutation',
              content: 'The Document Object Model (DOM) is an object-oriented representation of the web page which can be modified with scripting languages like JavaScript.',
              keyPoints: [
                'Use `querySelector` for flexible CSS-based matching.',
                'Use `classList.add()`, `.remove()`, and `.toggle()` for clean styling changes.',
                'Prefer `textContent` over `innerHTML` to avoid Cross-Site Scripting (XSS) risks.'
              ],
              codeSnippets: [
                {
                  language: 'javascript',
                  code: `const button = document.querySelector("#submit-btn");
const message = document.querySelector(".feedback-text");

button.addEventListener("click", () => {
  message.textContent = "Thank you! Submission received.";
  message.classList.add("text-emerald-600", "font-medium");
});`,
                  caption: 'Selecting and reacting to user actions safely'
                }
              ]
            }
          },
          {
            id: 'les-js-2-2',
            title: '5. Event Bubbling, Capturing & Delegation',
            description: 'Learn how events propagate through the DOM tree and how event delegation boosts performance.',
            durationMinutes: 26,
            youtubeVideoId: 'XF1_MlZ5l6M',
            order: 2,
            note: {
              title: 'Event Propagation Architecture',
              content: 'Events in the browser go through Capturing Phase -> Target Phase -> Bubbling Phase. Event delegation attaches a single listener to a parent element to handle events for all dynamic children.',
              keyPoints: [
                '`event.target` refers to the element that triggered the event.',
                '`event.currentTarget` refers to the element listening for the event.',
                '`event.stopPropagation()` stops the event from traversing further.'
              ],
              codeSnippets: [
                {
                  language: 'javascript',
                  code: `// Event Delegation on a dynamic list
const todoList = document.querySelector("#todo-list");

todoList.addEventListener("click", (e) => {
  if (e.target.matches(".delete-btn")) {
    const item = e.target.closest("li");
    item.remove();
  }
});`,
                  caption: 'High-performance event delegation'
                }
              ]
            }
          }
        ],
        assignment: {
          id: 'asg-js-dom',
          courseId: 'course-js-mastery',
          moduleId: 'mod-js-2',
          title: 'Practical Project: Interactive Task Organizer with Local Storage',
          description: 'Build an interactive task organizer web application that supports adding tasks, filtering by status (All, Active, Completed), deleting tasks, and persisting data to browser localStorage.',
          instructions: [
            'Create a clean UI with an input field and submit button.',
            'Implement status checkboxes that toggle completed styles dynamically.',
            'Persist changes in localStorage so state is maintained upon page reload.',
            'Ensure full keyboard accessibility (Enter key submits new tasks).'
          ],
          starterCode: `// Starter template
class TaskOrganizer {
  constructor() {
    this.tasks = JSON.parse(localStorage.getItem('my_tasks') || '[]');
    this.init();
  }
  
  init() {
    // Setup event listeners and initial render
  }
}`,
          rubric: [
            { criteria: 'DOM Manipulation & Dynamic Rendering', points: 30 },
            { criteria: 'Event Handling & Delegation', points: 25 },
            { criteria: 'Local Storage State Persistence', points: 25 },
            { criteria: 'Code Cleanliness & Error Handling', points: 20 }
          ]
        },
        quiz: {
          id: 'quiz-js-mod-2',
          courseId: 'course-js-mastery',
          moduleId: 'mod-js-2',
          title: 'Module 2 Quiz: DOM & Events',
          description: 'Test your understanding of DOM methods and browser events.',
          passingPercentage: 80,
          questions: [
            {
              id: 'q-dom-1',
              question: 'Which method should you prefer to add a CSS class to an element without overwriting existing classes?',
              type: 'multiple_choice',
              options: ['element.className = "new-class"', 'element.classList.add("new-class")', 'element.setAttribute("class", "new-class")', 'element.style.class = "new-class"'],
              correctAnswer: 'element.classList.add("new-class")',
              explanation: '`classList.add()` safely appends a new class without erasing existing class names.',
              points: 10
            },
            {
              id: 'q-dom-2',
              question: 'Event delegation relies primarily on which DOM event phase?',
              type: 'multiple_choice',
              options: ['Bubbling Phase', 'Capturing Phase', 'Render Phase', 'Layout Phase'],
              correctAnswer: 'Bubbling Phase',
              explanation: 'Because events bubble up the hierarchy, a parent can catch and inspect events triggered by any descendant.',
              points: 10
            }
          ]
        }
      },
      {
        id: 'mod-js-3',
        title: 'Module 3: Asynchronous JavaScript, Fetch API & Async/Await',
        description: 'Microtasks, Macrotasks, Callbacks, Promises, Fetch API, and async/await syntax.',
        order: 3,
        lessons: [
          {
            id: 'les-js-3-1',
            title: '6. The Event Loop, Promises & Async/Await',
            description: 'Understand the Call Stack, Web APIs, Callback Queue, Microtask Queue, and modern async patterns.',
            durationMinutes: 32,
            youtubeVideoId: '8aGhZQkoFbQ',
            order: 1,
            note: {
              title: 'JavaScript Asynchronous Architecture',
              content: 'JavaScript achieves non-blocking concurrency through its event loop. Microtasks (Promise callbacks, queueMicrotask) take priority over macrotasks (setTimeout, setInterval).',
              keyPoints: [
                '`async` functions always return a Promise.',
                '`await` pauses function execution until the Promise resolves or rejects.',
                'Always use `try...catch` blocks around `await` expressions.'
              ],
              codeSnippets: [
                {
                  language: 'javascript',
                  code: `async function fetchAcademyCourses() {
  try {
    const response = await fetch("https://api.example.com/courses");
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to load courses:", error.message);
    throw error;
  }
}`,
                  caption: 'Robust async data fetching pattern'
                }
              ]
            }
          }
        ],
        quiz: {
          id: 'quiz-js-final',
          courseId: 'course-js-mastery',
          moduleId: 'mod-js-3',
          title: 'Comprehensive Final Assessment: JavaScript Mastery',
          description: 'The final qualification exam for JavaScript. Passing with >= 80% unlocks your verified Course Certificate.',
          isFinalAssessment: true,
          timeLimitMinutes: 30,
          passingPercentage: 80,
          questions: [
            {
              id: 'q-final-1',
              question: 'Which queue has higher priority in the JavaScript Event Loop?',
              type: 'multiple_choice',
              options: ['Microtask Queue (Promises)', 'Macrotask Queue (setTimeout)', 'Render Queue', 'Idle Queue'],
              correctAnswer: 'Microtask Queue (Promises)',
              explanation: 'All microtasks in the microtask queue are executed before the event loop yields to the next macrotask.',
              points: 20
            },
            {
              id: 'q-final-2',
              question: 'What is the return value of an `async` function that returns nothing explicitly?',
              type: 'multiple_choice',
              options: ['A Promise that resolves to undefined', 'null', 'undefined', 'false'],
              correctAnswer: 'A Promise that resolves to undefined',
              explanation: 'Every async function wraps its return value in a Promise.',
              points: 20
            },
            {
              id: 'q-final-3',
              question: 'The Spread operator (`...`) creates a deep clone of nested objects.',
              type: 'true_false',
              options: ['True', 'False'],
              correctAnswer: 'False',
              explanation: 'The spread operator creates a shallow copy. Nested objects are still referenced by address pointer unless cloned with structuredClone().',
              points: 20
            },
            {
              id: 'q-final-4',
              question: 'What JavaScript native method safely deep clones complex objects and circular references?',
              type: 'short_answer',
              correctAnswer: 'structuredClone',
              explanation: '`structuredClone()` is the modern built-in JavaScript function for deep object cloning.',
              points: 20
            },
            {
              id: 'q-final-5',
              question: 'Select all features introduced in ES6 (ECMAScript 2015):',
              type: 'multiple_answer',
              options: ['Arrow Functions', 'Template Literals', 'Classes', 'Promises', 'var keyword'],
              correctAnswer: ['Arrow Functions', 'Template Literals', 'Classes', 'Promises'],
              explanation: 'Arrow functions, template literals, class syntax, and Promises were standardized in ES6.',
              points: 20
            }
          ]
        }
      }
    ],
    finalAssessmentQuizId: 'quiz-js-final',
    reviews: [
      {
        id: 'rev-1',
        userId: 'u-101',
        userName: 'Zubair Khan',
        userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        rating: 5,
        date: '2026-07-28',
        comment: 'This course completely cleared my confusion around Closures and the Event Loop. The interactive quizzes and downloadable cheat sheets are the best I have experienced!',
        courseId: 'course-js-mastery'
      },
      {
        id: 'rev-2',
        userId: 'u-102',
        userName: 'Fatima Noor',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
        rating: 5,
        date: '2026-08-04',
        comment: 'Engr. Fazal e Mula explains complex topics with crystal clarity. Earning my verified certificate helped me land my first junior developer internship!',
        courseId: 'course-js-mastery'
      }
    ]
  },
  {
    id: 'course-react-full',
    slug: 'react-frontend-architecture',
    title: 'React.js & Modern Frontend Engineering',
    shortDescription: 'Build scalable single-page apps with React 19, custom hooks, Tailwind CSS, component patterns, and state management.',
    description: 'Level up your frontend engineering with React. Learn functional components, state and effects, custom hooks, context, memoization, animations with Motion, and component architectures used in production by top software teams.',
    category: 'programming',
    subCategory: 'Frontend Development',
    instructor: {
      id: 'inst-fazal',
      name: 'Engr. Fazal e Mula',
      title: 'Principal Software Architect & Lead Instructor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      bio: 'Over 12 years of industry experience teaching Web Technologies and Software Engineering.'
    },
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80',
    difficulty: 'Intermediate',
    durationHours: 30,
    rating: 4.95,
    reviewCount: 2950,
    studentCount: 11800,
    isFeatured: true,
    isPopular: true,
    isPremium: true,
    price: 49,
    certificateAvailable: true,
    youtubePlaylistId: 'PL4cUpcA80x4nA9b9pW8e6I3bKx7qB8uBv',
    playlistTitle: 'React 18 & Modern Frontend Architecture Full Series',
    updatedAt: '2026-08-05',
    learningObjectives: [
      'Understand React component lifecycle and virtual DOM reconciliation',
      'Master hooks: useState, useEffect, useMemo, useCallback, useRef, and Custom Hooks',
      'Design clean component systems with TypeScript and Tailwind CSS',
      'Manage scalable global state with Context API and modular reducers',
      'Optimize rendering performance and prevent memory leaks'
    ],
    requirements: [
      'Solid foundation in JavaScript (ES6 syntax, functions, arrays, objects)',
      'Basic familiarity with HTML & CSS'
    ],
    modules: [
      {
        id: 'mod-react-1',
        title: 'Module 1: React Fundamentals & Component Thinking',
        description: 'JSX, Props, State, and Component Hierarchies.',
        order: 1,
        lessons: [
          {
            id: 'les-react-1-1',
            title: '1. Introduction to React & JSX',
            description: 'Why React? Declarative rendering, JSX syntax, and Babel compilation.',
            durationMinutes: 20,
            youtubeVideoId: 'SqcY0GlETPk',
            order: 1,
            note: {
              title: 'Understanding Declarative UI with React',
              content: 'React allows developers to create large web applications that can change data without reloading the page. Its main goal is to be fast, scalable, and simple.',
              keyPoints: [
                'JSX is syntax extension for JavaScript that compiles to `React.createElement`.',
                'Components are reusable, isolated pieces of user interface.',
                'Data flows strictly unidirectionally from parent to child via props.'
              ],
              codeSnippets: [
                {
                  language: 'tsx',
                  code: `interface StudentBadgeProps {
  name: string;
  course: string;
  isEnrolled: boolean;
}

export function StudentBadge({ name, course, isEnrolled }: StudentBadgeProps) {
  return (
    <div className="p-4 rounded-xl border border-indigo-100 bg-white shadow-sm">
      <h3 className="text-lg font-semibold text-slate-800">{name}</h3>
      <p className="text-sm text-slate-500">{course}</p>
      {isEnrolled && (
        <span className="inline-block mt-2 px-2.5 py-0.5 text-xs font-medium bg-emerald-100 text-emerald-800 rounded-full">
          Active Student
        </span>
      )}
    </div>
  );
}`,
                  caption: 'Typed React Functional Component'
                }
              ]
            }
          },
          {
            id: 'les-react-1-2',
            title: '2. State Management with useState and useEffect',
            description: 'Managing reactive values, side-effects, cleanup functions, and dependency rules.',
            durationMinutes: 27,
            youtubeVideoId: '4pO-HcG2igk',
            order: 2,
            note: {
              title: 'Mastering React State & Effect Hooks',
              content: 'State updates trigger component re-renders. Use useEffect to synchronize your component with external systems (APIs, timers, subscriptions).',
              keyPoints: [
                'Never mutate state directly; always use the setter function.',
                'Clean up subscriptions or timers inside useEffect return functions.',
                'Stabilize functions and object references with useCallback and useMemo when passed to dependencies.'
              ]
            }
          },
          {
            id: 'les-react-1-3',
            title: '3. Custom Hooks & Component Architecture Patterns',
            description: 'Extracting stateful business logic into reusable, testable custom hooks.',
            durationMinutes: 25,
            youtubeVideoId: '35lXWvCuM8o',
            order: 3,
            note: {
              title: 'Building Reusable Custom React Hooks',
              content: 'Custom hooks let you extract component logic into reusable functions named `use...`.',
              keyPoints: [
                'Custom hooks can call other hooks like useState and useEffect.',
                'They encapsulate fetching, window resizing, keyboard listeners, and local storage sync.'
              ],
              codeSnippets: [
                {
                  language: 'tsx',
                  code: `import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(e);
    }
  }, [key, value]);

  return [value, setValue] as const;
}`,
                  caption: 'Type-safe useLocalStorage Custom Hook'
                }
              ]
            }
          }
        ],
        quiz: {
          id: 'quiz-react-1',
          courseId: 'course-react-full',
          moduleId: 'mod-react-1',
          title: 'React Fundamentals Quiz',
          description: 'Assess your knowledge on JSX, props, and hooks.',
          passingPercentage: 80,
          questions: [
            {
              id: 'q-r-1',
              question: 'Why shouldn’t you modify state directly (e.g. `state.count = 5`) in React?',
              type: 'multiple_choice',
              options: [
                'Because it will trigger an immediate browser reload',
                'Because React will not detect the change and will not trigger a re-render',
                'Because JavaScript prohibits object mutations',
                'Because it causes infinite loops automatically'
              ],
              correctAnswer: 'Because React will not detect the change and will not trigger a re-render',
              explanation: 'React compares state references to decide if components should re-render. Direct mutation skips this trigger.',
              points: 15
            },
            {
              id: 'q-r-2',
              question: 'In `useEffect(fn, [])`, how many times will `fn` execute during the component lifecycle?',
              type: 'multiple_choice',
              options: ['Once after the initial mount', 'On every re-render', 'Twice per second', 'Never'],
              correctAnswer: 'Once after the initial mount',
              explanation: 'An empty dependency array tells React to execute the effect only once when the component mounts.',
              points: 15
            },
            {
              id: 'q-r-3',
              question: 'What naming convention must custom hooks follow in React?',
              type: 'multiple_choice',
              options: ['Start with "use" (e.g. useAuth)', 'Start with "hook" (e.g. hookAuth)', 'End with "Hook"', 'Any name is allowed'],
              correctAnswer: 'Start with "use" (e.g. useAuth)',
              explanation: 'React linters and runtime rules require custom hooks to begin with "use".',
              points: 20
            }
          ]
        },
        assignment: {
          id: 'asg-react-1',
          courseId: 'course-react-full',
          moduleId: 'mod-react-1',
          title: 'Interactive Task & Habit Tracker with Custom Hooks',
          description: 'Build a fully responsive React application implementing custom hooks for local storage persistence and state filters.',
          instructions: [
            'Create a component architecture with TaskList, TaskItem, and TaskFilter.',
            'Implement a custom `useLocalStorage` hook to persist tasks.',
            'Add smooth enter/exit animations using Motion or Tailwind transitions.',
            'Deploy to Vercel/Netlify or submit your GitHub repository URL.'
          ],
          rubric: [
            { criteria: 'Component Architecture & Props Interface', points: 30 },
            { criteria: 'Custom Hook Implementation & Clean Code', points: 40 },
            { criteria: 'UI Polish, Responsive Layout & Persistence', points: 30 }
          ],
          dueDateDays: 7
        }
      },
      {
        id: 'mod-react-2',
        title: 'Module 2: Advanced React, Context API & Performance Optimization',
        description: 'Context API, React Router, code splitting, memoization, and scalable state.',
        order: 2,
        lessons: [
          {
            id: 'les-react-2-1',
            title: '4. Context API & Global State Architecture',
            description: 'Eliminate prop-drilling with React Context and modular action dispatchers.',
            durationMinutes: 30,
            youtubeVideoId: 'bMknfKXIFA8',
            order: 1,
            note: {
              title: 'Scaling State with Context & Reducers',
              content: 'React Context provides a way to pass data through the component tree without having to pass props down manually at every level.',
              keyPoints: [
                'Combine `createContext` with `useReducer` for Redux-like scalable state.',
                'Split contexts by domain to prevent unnecessary re-renders of unrelated components.'
              ]
            }
          },
          {
            id: 'les-react-2-2',
            title: '5. Single-Page Routing & Modern UI Layouts',
            description: 'Client-side routing, protected routes, layout wrappers, and dynamic params.',
            durationMinutes: 28,
            youtubeVideoId: 'LlvBzyy-558',
            order: 2,
            note: {
              title: 'Client-Side Routing Best Practices',
              content: 'Client-side routing intercept URL changes to render appropriate views instantaneously without full-page server roundtrips.',
              keyPoints: [
                'Use layout routes for persistent headers, sidebars, and navbars.',
                'Implement route guards for authenticated student and instructor views.'
              ]
            }
          }
        ]
      }
    ],
    finalAssessmentQuizId: 'quiz-react-1'
  },
  {
    id: 'course-python-ai',
    slug: 'python-programming-for-beginners',
    title: 'Python for Beginners & Data Foundations',
    shortDescription: 'Learn Python from the ground up: data structures, object-oriented programming, file handling, automation, and algorithmic thinking.',
    description: 'Python is one of the world\'s most popular, versatile, and beginner-friendly programming languages. In this comprehensive course at Fazal e Mula Academy, you will master Python syntax, control flow, functions, OOP, list comprehensions, data analysis basics, and real-world automation scripts.',
    category: 'programming',
    subCategory: 'Python & Data Science',
    instructor: {
      id: 'inst-fazal',
      name: 'Engr. Fazal e Mula',
      title: 'Principal Software Architect & Lead Instructor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      bio: 'Leading instructor with 12+ years in Software Development & Data Systems.'
    },
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&auto=format&fit=crop&q=80',
    difficulty: 'Beginner',
    durationHours: 20,
    rating: 4.92,
    reviewCount: 4210,
    studentCount: 18900,
    isFeatured: true,
    isPopular: true,
    isPremium: false,
    price: 0,
    certificateAvailable: true,
    youtubePlaylistId: 'PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU',
    playlistTitle: 'Python Programming Tutorials & Data Foundations',
    updatedAt: '2026-07-20',
    learningObjectives: [
      'Write clean, idiomatic Python code adhering to PEP 8 standards',
      'Work comfortably with lists, dictionaries, tuples, and sets',
      'Understand Object-Oriented Programming (Classes, Inheritance, Polymorphism)',
      'Automate real-world tasks like file reading/writing and web scraping'
    ],
    requirements: [
      'No prior programming experience required; completely beginner friendly',
      'Any PC/Mac with Python 3 installed'
    ],
    modules: [
      {
        id: 'mod-py-1',
        title: 'Module 1: Python Basics & Control Structures',
        description: 'Variables, input/output, conditionals, while loops, and for loops.',
        order: 1,
        lessons: [
          {
            id: 'les-py-1-1',
            title: '1. Getting Started with Python & VS Code Setup',
            description: 'Installing Python 3, virtual environments, and running your first script.',
            durationMinutes: 16,
            youtubeVideoId: '_uQrJ0TkZlc',
            order: 1,
            note: {
              title: 'Python Syntax & Philosophy',
              content: 'Python emphasizes code readability with its notable use of significant whitespace indentation. The Zen of Python: "Simple is better than complex."',
              keyPoints: [
                'Indentation defines code blocks instead of curly braces.',
                'Python is dynamically typed and garbage collected.'
              ],
              codeSnippets: [
                {
                  language: 'python',
                  code: `# Python Greeting Program
student_name = "Fazal"
skills = ["Python", "JavaScript", "SQL"]

print(f"Welcome to Fazal e Mula Academy, {student_name}!")
print("Your enrolled tracks:")
for index, skill in enumerate(skills, start=1):
    print(f"  {index}. {skill}")`,
                  caption: 'Clean Python enumeration & f-string formatting'
                }
              ]
            }
          },
          {
            id: 'les-py-1-2',
            title: '2. Functions, Arguments & Scope',
            description: 'Mastering positional vs keyword arguments, *args, **kwargs, and return statements.',
            durationMinutes: 22,
            youtubeVideoId: 'kqtD5dpn9C8',
            order: 2,
            note: {
              title: 'Python Functions & Scope',
              content: 'Functions in Python are first-class citizens. They can be passed into other functions, returned, and decorated.',
              keyPoints: [
                'Use `def` keyword to declare reusable logic.',
                'Docstrings describe function parameters and expected return values.'
              ]
            }
          },
          {
            id: 'les-py-1-3',
            title: '3. Object-Oriented Programming (OOP) in Python',
            description: 'Classes, dunder methods (__init__, __str__), inheritance, and encapsulation.',
            durationMinutes: 28,
            youtubeVideoId: 'JeznW_7DlB0',
            order: 3,
            note: {
              title: 'Object-Oriented Architecture in Python',
              content: 'OOP allows you to structure programs into modular objects bundling state (attributes) and behavior (methods).',
              keyPoints: [
                '`self` represents the instance of the class.',
                'Inheritance promotes reuse across hierarchical data models.'
              ]
            }
          }
        ],
        quiz: {
          id: 'quiz-py-1',
          courseId: 'course-python-ai',
          moduleId: 'mod-py-1',
          title: 'Python Basics & OOP Checkpoint',
          description: 'Test your understanding of basic Python syntax and object oriented patterns.',
          passingPercentage: 80,
          questions: [
            {
              id: 'q-py-1',
              question: 'How do you define a block of code (such as inside an `if` statement) in Python?',
              type: 'multiple_choice',
              options: ['Indentation (whitespace)', 'Curly braces `{}`', 'Parentheses `()`', 'Square brackets `[]`'],
              correctAnswer: 'Indentation (whitespace)',
              explanation: 'Python uses consistent whitespace indentation to define code blocks.',
              points: 20
            },
            {
              id: 'q-py-2',
              question: 'What is the purpose of the `__init__` method in a Python class?',
              type: 'multiple_choice',
              options: ['Constructor to initialize newly created object attributes', 'To delete the object from memory', 'To convert code to bytecode', 'To print output to console'],
              correctAnswer: 'Constructor to initialize newly created object attributes',
              explanation: '`__init__` acts as the initializer/constructor when a class is instantiated.',
              points: 20
            }
          ]
        }
      },
      {
        id: 'mod-py-2',
        title: 'Module 2: File Handling, Automation & Data Processing',
        description: 'Reading/writing CSV & JSON files, web scraping, and standard library tools.',
        order: 2,
        lessons: [
          {
            id: 'les-py-2-1',
            title: '4. File I/O & Context Managers (with statement)',
            description: 'Safe file handling, reading lines, parsing JSON and CSV data safely.',
            durationMinutes: 24,
            youtubeVideoId: 'LHBE6Q9XlzI',
            order: 1,
            note: {
              title: 'Safe Resource Management with Context Managers',
              content: 'The `with` statement guarantees that files are properly closed even if an exception occurs.',
              keyPoints: [
                'Always use `with open("filename.txt", "r") as f:` for clean resource closing.',
                'Use `json.load()` and `json.dump()` for structured data persistence.'
              ]
            }
          },
          {
            id: 'les-py-2-2',
            title: '5. Python Data Structures & List Comprehensions',
            description: 'Lists, dictionaries, sets, tuples, slicing, and concise one-line list comprehensions.',
            durationMinutes: 26,
            youtubeVideoId: 'rfscVS0vtbw',
            order: 2,
            note: {
              title: 'Idiomatic List Comprehensions & Dictionaries',
              content: 'List comprehensions provide a concise way to create lists without verbose for loops.',
              keyPoints: [
                'Syntax: `[expr for item in iterable if condition]`.',
                'Dictionaries provide average O(1) key lookup speed.'
              ]
            }
          }
        ]
      }
    ],
    finalAssessmentQuizId: 'quiz-py-1'
  },
  {
    id: 'course-fullstack-web',
    slug: 'fullstack-web-development-bootcamp',
    title: 'Complete Full-Stack Web Development Bootcamp',
    shortDescription: 'Master HTML5, CSS3, Tailwind CSS, JavaScript, React, Node.js, Express, and Database SQL/MongoDB in one comprehensive journey.',
    description: 'The ultimate all-in-one developer curriculum. Build over 10 real-world projects, deploy full-stack web applications to cloud servers, configure RESTful APIs, and master developer workflows with Git and GitHub.',
    category: 'programming',
    subCategory: 'Full-Stack Development',
    instructor: {
      id: 'inst-fazal',
      name: 'Engr. Fazal e Mula',
      title: 'Principal Software Architect & Lead Instructor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      bio: 'Over 12 years of industry experience teaching Web Technologies and Software Engineering.'
    },
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=80',
    difficulty: 'All Levels',
    durationHours: 48,
    rating: 4.96,
    reviewCount: 5120,
    studentCount: 22400,
    isFeatured: true,
    isPopular: true,
    isPremium: true,
    price: 79,
    certificateAvailable: true,
    youtubePlaylistId: 'PLillGF-RfqbZ2ybcoD2OamnhcwgzxLecM',
    playlistTitle: 'Full-Stack Web Development Bootcamp Series',
    updatedAt: '2026-08-10',
    learningObjectives: [
      'Architect robust RESTful APIs with Node.js and Express',
      'Design modern, responsive interfaces using Tailwind CSS and React',
      'Work with relational SQL databases and document NoSQL databases',
      'Deploy full-stack applications to cloud container platforms'
    ],
    requirements: ['A computer with an internet connection and passion to build software.'],
    modules: [
      {
        id: 'mod-fs-1',
        title: 'Module 1: HTML5, CSS3 & Responsive Architecture',
        description: 'Semantic markup, Flexbox, CSS Grid, mobile-first design.',
        order: 1,
        lessons: [
          {
            id: 'les-fs-1-1',
            title: '1. Semantic HTML5 & Modern Layouts with Flexbox/Grid',
            description: 'Building accessible web page skeletons and flexible card layouts.',
            durationMinutes: 25,
            youtubeVideoId: 'mU6anWqZJcc',
            order: 1,
            note: {
              title: 'Semantic Web Structure & CSS Grid',
              content: 'Semantic HTML introduces meaning to web structure rather than just presentation (e.g. `<header>`, `<main>`, `<article>`, `<nav>`).',
              keyPoints: [
                'Always provide descriptive `alt` text for imagery.',
                'Use CSS Grid for 2D layouts and Flexbox for 1D content alignment.'
              ]
            }
          },
          {
            id: 'les-fs-1-2',
            title: '2. Modern CSS, Flexbox & Grid Masterclass',
            description: 'Deep dive into responsive flex containers, auto-fit grid tracks, and media queries.',
            durationMinutes: 30,
            youtubeVideoId: 'pQN-pnXPaVg',
            order: 2,
            note: {
              title: 'Responsive Flexbox & CSS Grid Mastery',
              content: 'Flexbox aligns items along a single axis (row or column). Grid aligns items simultaneously along rows and columns.',
              keyPoints: [
                '`justify-content` aligns along main axis, `align-items` along cross axis.',
                '`grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))` creates automatic responsive card grids without media queries.'
              ]
            }
          },
          {
            id: 'les-fs-1-3',
            title: '3. Mobile-First Responsive Design Strategies',
            description: 'Breakpoints, fluid typography, clamp(), and touch-friendly interface targets.',
            durationMinutes: 24,
            youtubeVideoId: 'G3e-cpL7ofc',
            order: 3,
            note: {
              title: 'Designing for the Full Responsive Continuum',
              content: 'Mobile-first design ensures fast loading and clean user experience on mobile screens before scaling up to tablet and desktop.',
              keyPoints: [
                'Minimum interactive touch target is 44x44 pixels.',
                'Use relative units (`rem`, `em`, `%`) instead of hardcoded pixels for responsive fluid layouts.'
              ]
            }
          }
        ],
        quiz: {
          id: 'quiz-fs-1',
          courseId: 'course-fullstack-web',
          moduleId: 'mod-fs-1',
          title: 'Full Stack Web Fundamentals Quiz',
          description: 'Assess foundational web knowledge.',
          passingPercentage: 80,
          questions: [
            {
              id: 'q-fs-1',
              question: 'Which HTML element is the most appropriate container for the primary unique content of a webpage?',
              type: 'multiple_choice',
              options: ['<main>', '<div>', '<section>', '<article>'],
              correctAnswer: '<main>',
              explanation: 'The `<main>` tag specifies the main content of a document, unique from headers, footers, and sidebars.',
              points: 20
            }
          ]
        }
      },
      {
        id: 'mod-fs-2',
        title: 'Module 2: Node.js, Express & RESTful APIs',
        description: 'Server architecture, middleware, routing, and database connections.',
        order: 2,
        lessons: [
          {
            id: 'les-fs-2-1',
            title: '4. Building Production REST APIs with Express',
            description: 'CRUD endpoints, JSON request bodies, status codes, and error handlers.',
            durationMinutes: 32,
            youtubeVideoId: 'Oe421EPjeBE',
            order: 1,
            note: {
              title: 'RESTful API Architecture & HTTP Verbs',
              content: 'REST APIs use standard HTTP verbs (GET, POST, PUT, DELETE) and status codes (200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Server Error).',
              keyPoints: [
                'Always validate incoming user request payloads.',
                'Keep business logic in service controllers separate from route definitions.'
              ]
            }
          },
          {
            id: 'les-fs-2-2',
            title: '5. Connecting Client & Server with Fetch and CORS',
            description: 'Cross-origin resource sharing, authorization headers, and data synchronization.',
            durationMinutes: 26,
            youtubeVideoId: 'BLl32FvcdVM',
            order: 2,
            note: {
              title: 'Client-Server Communication & CORS',
              content: 'CORS is a security mechanism that allows web servers to state which foreign origins are permitted to access their assets.',
              keyPoints: [
                'Use async/await with try/catch to handle network latency and failures cleanly.',
                'Secure sensitive tokens in HttpOnly cookies or Authorization Bearer headers.'
              ]
            }
          }
        ]
      }
    ],
    finalAssessmentQuizId: 'quiz-fs-1'
  },
  {
    id: 'course-database-sql',
    slug: 'database-and-sql-mastery',
    title: 'Database Architecture & SQL Mastery',
    shortDescription: 'Master relational database design, complex SQL queries, indexes, joins, aggregations, and transaction management.',
    description: 'Data drives every modern application. Learn how to design third normal form (3NF) relational schemas, write high-performance queries, optimize execution plans with indexes, and write transactional business logic.',
    category: 'programming',
    subCategory: 'Backend & Data',
    instructor: {
      id: 'inst-fazal',
      name: 'Engr. Fazal e Mula',
      title: 'Principal Software Architect',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      bio: 'Expert in Distributed Systems & Database Performance.'
    },
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&auto=format&fit=crop&q=80',
    difficulty: 'Intermediate',
    durationHours: 16,
    rating: 4.88,
    reviewCount: 1650,
    studentCount: 7800,
    isFeatured: false,
    isPopular: true,
    isPremium: false,
    price: 0,
    certificateAvailable: true,
    youtubePlaylistId: 'PLBlnK6fEyqRhqJPDXcvYzA1Iqi9aT5f64',
    playlistTitle: 'Database Management Systems & SQL Complete Course',
    updatedAt: '2026-07-15',
    learningObjectives: [
      'Design normalized relational schemas with primary and foreign keys',
      'Master complex INNER, LEFT, RIGHT, and FULL OUTER JOINs',
      'Optimize query execution using B-Tree indexes and EXPLAIN ANALYZE',
      'Manage ACID transactions and database concurrency locks'
    ],
    requirements: ['Basic computer literacy; no prior database experience required.'],
    modules: [
      {
        id: 'mod-sql-1',
        title: 'Module 1: Relational Foundations & Basic Queries',
        description: 'SELECT, WHERE, ORDER BY, GROUP BY, and HAVING clauses.',
        order: 1,
        lessons: [
          {
            id: 'les-sql-1-1',
            title: '1. Introduction to Relational Databases & SQL Syntax',
            description: 'Tables, rows, columns, data types, and running SELECT queries.',
            durationMinutes: 22,
            youtubeVideoId: 'HXV3zeQKqGY',
            order: 1,
            note: {
              title: 'SQL Query Processing Fundamentals',
              content: 'Structured Query Language (SQL) is the standard declarative language for interacting with relational databases.',
              keyPoints: [
                'SQL clauses execute in order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.',
                'Always index foreign key columns for fast join lookups.'
              ],
              codeSnippets: [
                {
                  language: 'sql',
                  code: `-- Query Top Performing Students in Academy
SELECT 
    s.id,
    s.name,
    COUNT(c.id) AS completed_courses,
    AVG(qr.score) AS average_score
FROM students s
JOIN enrollments e ON s.id = e.student_id
JOIN courses c ON e.course_id = c.id
LEFT JOIN quiz_results qr ON s.id = qr.student_id
WHERE e.status = 'completed'
GROUP BY s.id, s.name
HAVING COUNT(c.id) >= 3
ORDER BY average_score DESC
LIMIT 10;`,
                  caption: 'Aggregating student analytics with SQL'
                }
              ]
            }
          },
          {
            id: 'les-sql-1-2',
            title: '2. SQL Joins & Aggregation Functions',
            description: 'Mastering INNER JOIN, LEFT JOIN, FULL JOIN, COUNT, SUM, AVG, and GROUP BY.',
            durationMinutes: 28,
            youtubeVideoId: '7S_tz1z_5bA',
            order: 2,
            note: {
              title: 'Relational Joins & Data Aggregation',
              content: 'Joins allow combining records from two or more tables based on a related column between them.',
              keyPoints: [
                'INNER JOIN returns matching rows in both tables.',
                'LEFT JOIN returns all rows from left table and matched rows from right table.'
              ]
            }
          }
        ]
      },
      {
        id: 'mod-sql-2',
        title: 'Module 2: Schema Normalization & Query Optimization',
        description: '1NF to 3NF normalization, B-Tree indexes, and ACID transactions.',
        order: 2,
        lessons: [
          {
            id: 'les-sql-2-1',
            title: '3. Database Normalization (1NF, 2NF, 3NF)',
            description: 'Eliminating data redundancy and avoiding update anomalies.',
            durationMinutes: 25,
            youtubeVideoId: 'zsjvFFKOm3c',
            order: 1,
            note: {
              title: 'Third Normal Form (3NF) Rules',
              content: 'Normalization divides large tables into smaller, linked tables to eliminate duplication and ensure data integrity.',
              keyPoints: [
                '1NF: Atomic values, unique records.',
                '2NF: 1NF + no partial key dependencies.',
                '3NF: 2NF + no transitive dependencies.'
              ]
            }
          },
          {
            id: 'les-sql-2-2',
            title: '4. Database Indexes & Query Performance',
            description: 'How B-Tree indexes accelerate WHERE and JOIN lookups.',
            durationMinutes: 20,
            youtubeVideoId: 'BHwzDmx6vP4',
            order: 2,
            note: {
              title: 'B-Tree Indexes & Execution Plans',
              content: 'Indexes allow database engines to locate rows in logarithmic O(log N) time rather than sequential O(N) full table scans.',
              keyPoints: [
                'Index columns used frequently in WHERE, JOIN, and ORDER BY clauses.',
                'Avoid over-indexing, which increases disk space and write latency.'
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-git-github',
    slug: 'git-and-github-essentials',
    title: 'Git & GitHub for Professional Developers',
    shortDescription: 'Master version control, branch management, merge conflict resolution, pull requests, and collaborative CI/CD workflows.',
    description: 'Version control is a non-negotiable superpower for every developer. Learn Git from first principles: the working directory, staging area, commit history, branch strategies, rebasing vs merging, and GitHub pull request reviews.',
    category: 'programming',
    subCategory: 'Developer Tools',
    instructor: {
      id: 'inst-fazal',
      name: 'Engr. Fazal e Mula',
      title: 'Principal Software Architect',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      bio: 'Expert in DevOps and Engineering Workflows.'
    },
    thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&auto=format&fit=crop&q=80',
    difficulty: 'Beginner',
    durationHours: 8,
    rating: 4.93,
    reviewCount: 2180,
    studentCount: 13500,
    isFeatured: false,
    isPopular: true,
    isPremium: false,
    price: 0,
    certificateAvailable: true,
    youtubePlaylistId: 'PL4cUpcA80x4Nm4nTW_8n7A5HhB9V0fHqR',
    playlistTitle: 'Git & GitHub Tutorial for Beginners Complete Playlist',
    updatedAt: '2026-07-10',
    learningObjectives: [
      'Understand Git internals (blobs, trees, commits, HEAD pointer)',
      'Create and merge branches smoothly and resolve conflicts with confidence',
      'Collaborate on GitHub with forks, pull requests, and code reviews'
    ],
    requirements: ['Computer with Terminal or Git Bash installed.'],
    modules: [
      {
        id: 'mod-git-1',
        title: 'Module 1: Git Essentials & Everyday Workflow',
        description: 'Init, add, commit, push, pull, and branch creation.',
        order: 1,
        lessons: [
          {
            id: 'les-git-1-1',
            title: '1. Getting Started with Git & The 3-Tree Architecture',
            description: 'Working directory, staging index, and commit history.',
            durationMinutes: 18,
            youtubeVideoId: 'RGOj5yH7evk',
            order: 1,
            note: {
              title: 'The Core Mental Model of Git',
              content: 'Git tracks snapshots over time rather than file differences. Commits are cryptographically hashed DAG nodes.',
              keyPoints: [
                'Staging area (`git add`) allows crafting atomic, intentional commits.',
                'Use clear, imperative commit messages: "Add user authentication flow".'
              ]
            }
          },
          {
            id: 'les-git-1-2',
            title: '2. Branching Strategies & Resolving Merge Conflicts',
            description: 'Feature branching, git switch, git merge, and conflict markers.',
            durationMinutes: 24,
            youtubeVideoId: '8JJ101D3knE',
            order: 2,
            note: {
              title: 'Branch Management & Merge Conflicts',
              content: 'Branches allow safe experimentation without touching stable main branch code.',
              keyPoints: [
                '`git checkout -b feature/auth` creates and switches to a new branch.',
                'When conflicts occur, inspect `<<<<<<<`, `=======`, `>>>>>>>` markers to resolve differences.'
              ]
            }
          },
          {
            id: 'les-git-1-3',
            title: '3. GitHub Collaboration & Pull Requests',
            description: 'Forks, remotes, pull requests, code reviews, and issue tracking.',
            durationMinutes: 22,
            youtubeVideoId: 'DVRQw_8C29E',
            order: 3,
            note: {
              title: 'Professional GitHub Workflows',
              content: 'Pull requests let developers propose changes, review code with automated tests, and collaborate effectively.',
              keyPoints: [
                'Always write a clear PR description detailing testing steps.',
                'Keep PRs focused and small for faster code reviews.'
              ]
            }
          }
        ]
      }
    ]
  },
  // ENGLISH COURSES
  {
    id: 'course-spoken-english',
    slug: 'spoken-english-fluency-confidence',
    title: 'Spoken English & Fluency for Global Confidence',
    shortDescription: 'Speak English naturally, clearly, and with confidence in daily conversations, professional meetings, and interviews.',
    description: 'Transform your spoken English with structured conversational drills, native speech rhythm training, intonation practice, and real-life scenario simulations. Designed specifically for students and non-native speakers striving for effortless fluency and workplace confidence.',
    category: 'english',
    subCategory: 'Speaking & Fluency',
    instructor: {
      id: 'inst-sarah',
      name: 'Prof. Sarah Jenkins',
      title: 'Senior English Language Specialist & TESOL Certified',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      bio: 'Over 14 years teaching English communication to university students and corporate professionals across the globe.'
    },
    thumbnail: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&auto=format&fit=crop&q=80',
    difficulty: 'All Levels',
    durationHours: 18,
    rating: 4.94,
    reviewCount: 3410,
    studentCount: 16200,
    isFeatured: true,
    isPopular: true,
    isPremium: false,
    price: 0,
    certificateAvailable: true,
    youtubePlaylistId: 'PL3480B225E03EB9E7',
    playlistTitle: "Rachel's English - English Pronunciation & Spoken Fluency Series",
    updatedAt: '2026-08-08',
    learningObjectives: [
      'Speak English spontaneously without translating from your native language in your head',
      'Master sentence stress, connected speech, reductions, and natural intonation',
      'Confidently handle job interviews, client presentations, and academic discussions',
      'Overcome hesitation and fear of making grammar mistakes'
    ],
    requirements: [
      'Eagerness to practice speaking out loud during interactive video sessions',
      'Headphones or microphone for recording your own practice'
    ],
    modules: [
      {
        id: 'mod-eng-1',
        title: 'Module 1: Rhythm, Stress & Breaking Hesitation',
        description: 'Word stress, sentence rhythm, connected speech, and eliminating pauses.',
        order: 1,
        lessons: [
          {
            id: 'les-eng-1-1',
            title: '1. The Secret to Natural English Rhythm & Stress',
            description: 'Why English is a stress-timed language and how native speakers connect words.',
            durationMinutes: 20,
            youtubeVideoId: 'd6q_4a4k394',
            order: 1,
            note: {
              title: 'Stress-Timed Rhythm in Spoken English',
              content: 'English rhythm relies on emphasizing content words (nouns, main verbs, adjectives) while reducing function words (prepositions, articles, auxiliary verbs).',
              keyPoints: [
                'Content words are spoken louder, longer, and higher in pitch.',
                'Function words use the weak schwa sound /ə/ (e.g. "for" becomes /fər/).',
                'Connected speech links consonant-to-vowel ("hold on" sounds like "hol-don").'
              ],
              practiceQuestions: [
                {
                  question: 'Which word should be stressed in: "I bought a new laptop yesterday"?',
                  answer: '"bought", "new", "laptop", and "yesterday" are content words and receive the primary stress beats.'
                }
              ]
            }
          },
          {
            id: 'les-eng-1-2',
            title: '2. Conversational Fillers & Structuring Thoughts',
            description: 'How to buy time naturally using conversational linking expressions instead of awkward silence.',
            durationMinutes: 24,
            youtubeVideoId: '80jXw7jB_uI',
            order: 2,
            note: {
              title: 'Natural Conversational Transitions',
              content: 'Using appropriate conversation signposts makes your speech sound organized, polite, and cohesive.',
              keyPoints: [
                'To clarify: "What I mean to say is...", "In other words..."',
                'To buy thinking time: "That is an interesting question, let me consider that..."',
                'To summarize: "So essentially, the bottom line is..."'
              ]
            }
          },
          {
            id: 'les-eng-1-3',
            title: '3. Connected Speech & Fluent Reductions',
            description: 'Linking sounds, intrusion (w/y/r sounds), and assimilations used in natural conversation.',
            durationMinutes: 22,
            youtubeVideoId: '1_hQpYl_k0g',
            order: 3,
            note: {
              title: 'Connected Speech Phenomena',
              content: 'In continuous speech, words flow together seamlessly rather than being spoken in staccato isolation.',
              keyPoints: [
                'Linking: "an apple" -> "a-napple".',
                'Elision: omitting sounds like /t/ or /d/ ("last night" -> "las night").'
              ]
            }
          }
        ],
        quiz: {
          id: 'quiz-eng-1',
          courseId: 'course-spoken-english',
          moduleId: 'mod-eng-1',
          title: 'Spoken English Rhythm & Fluency Quiz',
          description: 'Test your understanding of conversational fluency patterns and word stress.',
          passingPercentage: 80,
          questions: [
            {
              id: 'q-eng-1',
              question: 'In English pronunciation, which types of words generally carry the rhythmic beat and stress?',
              type: 'multiple_choice',
              options: [
                'Content words (nouns, main verbs, adjectives)',
                'Articles and prepositions (a, the, in, on)',
                'Conjunctions only (and, but)',
                'Every syllable is stressed equally'
              ],
              correctAnswer: 'Content words (nouns, main verbs, adjectives)',
              explanation: 'English is stress-timed: content words carrying the meaning are emphasized over function words.',
              points: 20
            },
            {
              id: 'q-eng-2',
              question: 'The weak vowel sound /ə/ found in words like "about" and "banana" is known as the schwa.',
              type: 'true_false',
              options: ['True', 'False'],
              correctAnswer: 'True',
              explanation: 'The schwa /ə/ is the most common vowel sound in the English language.',
              points: 20
            }
          ]
        }
      },
      {
        id: 'mod-eng-2',
        title: 'Module 2: Everyday Scenarios, Workplace Dialogues & Confidence',
        description: 'Meetings, negotiations, presentations, small talk, and telephone etiquette.',
        order: 2,
        lessons: [
          {
            id: 'les-eng-2-1',
            title: '4. Everyday English Conversations & Small Talk Mastery',
            description: 'Breaking the ice, making casual conversation with colleagues and new acquaintances.',
            durationMinutes: 26,
            youtubeVideoId: 'O10bS4j-s3I',
            order: 1,
            note: {
              title: 'Mastering Casual Small Talk & Social Rapport',
              content: 'Effective small talk builds trust and breaks social ice in international settings.',
              keyPoints: [
                'Ask open-ended questions: "How did you get started in software development?"',
                'Show active listening with nods and verbal affirmations ("That makes sense", "Interesting!").'
              ]
            }
          },
          {
            id: 'les-eng-2-2',
            title: '5. Overcoming Speaking Anxiety & Hesitation',
            description: 'Mindset shifts and shadowing techniques to speak English without self-doubt.',
            durationMinutes: 20,
            youtubeVideoId: 'cQU3Oq4UaXg',
            order: 2,
            note: {
              title: 'Building Unshakeable Speaking Confidence',
              content: 'Fluency is the ability to communicate ideas smoothly, not 100% flawless grammatical perfection.',
              keyPoints: [
                'Use the Shadowing technique: listen to a native speaker and repeat immediately with 0.5s delay.',
                'Record yourself for 2 minutes daily to measure progress.'
              ]
            }
          }
        ]
      }
    ],
    finalAssessmentQuizId: 'quiz-eng-1'
  },
  {
    id: 'course-english-grammar',
    slug: 'english-grammar-mastery-rules-to-fluency',
    title: 'English Grammar Mastery: From Rules to Fluency',
    shortDescription: 'Master English tenses, active/passive voice, conditionals, modal verbs, prepositions, and sentence construction without confusing jargon.',
    description: 'Stop guessing your English grammar. This comprehensive grammar masterclass breaks down every major structure with visual charts, real conversation examples, common error corrections, and hundreds of practice questions.',
    category: 'english',
    subCategory: 'Grammar & Accuracy',
    instructor: {
      id: 'inst-sarah',
      name: 'Prof. Sarah Jenkins',
      title: 'Senior English Language Specialist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      bio: 'TESOL Certified Educator with 14+ years experience.'
    },
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=80',
    difficulty: 'All Levels',
    durationHours: 22,
    rating: 4.91,
    reviewCount: 2890,
    studentCount: 14100,
    isFeatured: true,
    isPopular: true,
    isPremium: false,
    price: 0,
    certificateAvailable: true,
    youtubePlaylistId: 'PL49DDA8A5CECE6132',
    playlistTitle: 'Complete English Grammar Course - Tenses, Passive & Modals',
    updatedAt: '2026-07-25',
    learningObjectives: [
      'Master all 12 English tenses and know when to use each instinctively',
      'Understand modal verbs (must, should, could, might) for polite and nuanced expression',
      'Construct complex compound and conditional sentences with zero ambiguity',
      'Eliminate frequent preposition and subject-verb agreement mistakes'
    ],
    requirements: ['Willingness to complete practice exercises and quizzes.'],
    modules: [
      {
        id: 'mod-gr-1',
        title: 'Module 1: The Complete Guide to English Tenses',
        description: 'Present, Past, and Future aspects (Simple, Continuous, Perfect, Perfect Continuous).',
        order: 1,
        lessons: [
          {
            id: 'les-gr-1-1',
            title: '1. Present Perfect vs Past Simple: Never Confuse Them Again',
            description: 'Learn the difference between finished past events and experiences connected to the present.',
            durationMinutes: 22,
            youtubeVideoId: 'u4Kj5lHlU1c',
            order: 1,
            note: {
              title: 'Present Perfect vs Past Simple Demystified',
              content: 'Past Simple is used for finished actions at a specific time in the past. Present Perfect connects a past event to the present moment or refers to life experience.',
              keyPoints: [
                'Past Simple keywords: yesterday, in 2020, 3 days ago, when I was young.',
                'Present Perfect keywords: already, yet, recently, since, for, ever, never.'
              ]
            }
          },
          {
            id: 'les-gr-1-2',
            title: '2. Active vs Passive Voice in Formal & Technical Contexts',
            description: 'When and how to use passive voice accurately in reports and documentation.',
            durationMinutes: 20,
            youtubeVideoId: '8_7zD8mS3zU',
            order: 2,
            note: {
              title: 'Active vs Passive Voice Construction',
              content: 'Passive voice places focus on the action or receiver of the action rather than the agent doing it (e.g. "The server was configured" vs "The engineer configured the server").',
              keyPoints: [
                'Form: Subject + form of "to be" + Past Participle (V3).',
                'Use passive voice in academic papers, technical documentation, and official announcements.'
              ]
            }
          },
          {
            id: 'les-gr-1-3',
            title: '3. Conditionals Masterclass (Zero, 1st, 2nd, 3rd & Mixed)',
            description: 'Real conditions, hypothetical situations, past regrets, and hypothetical possibilities.',
            durationMinutes: 26,
            youtubeVideoId: 'J_wZ_e5x1gI',
            order: 3,
            note: {
              title: 'Understanding Conditional Clauses',
              content: 'Conditionals describe the result of something that might happen (in the present or future) or might have happened but didn\'t (in the past).',
              keyPoints: [
                '1st Conditional (Real future): If + Present Simple, will + base verb.',
                '2nd Conditional (Hypothetical present): If + Past Simple, would + base verb.',
                '3rd Conditional (Past regret): If + Past Perfect, would have + V3.'
              ]
            }
          }
        ],
        quiz: {
          id: 'quiz-gr-1',
          courseId: 'course-english-grammar',
          moduleId: 'mod-gr-1',
          title: 'English Grammar & Tenses Quiz',
          description: 'Assess your mastery of verb tenses, passive constructions, and conditional clauses.',
          passingPercentage: 80,
          questions: [
            {
              id: 'q-gr-1',
              question: 'Which sentence correctly uses the Present Perfect tense?',
              type: 'multiple_choice',
              options: [
                'I have lived in London since 2021.',
                'I have lived in London yesterday.',
                'I lived in London since 2021.',
                'I living in London now.'
              ],
              correctAnswer: 'I have lived in London since 2021.',
              explanation: '"Since 2021" indicates an ongoing state starting in the past and continuing to the present, which requires Present Perfect.',
              points: 20
            },
            {
              id: 'q-gr-2',
              question: 'Choose the correct 2nd conditional sentence:',
              type: 'multiple_choice',
              options: [
                'If I had more time, I would learn full-stack development.',
                'If I will have more time, I learn full-stack development.',
                'If I have more time, I would learned full-stack development.',
                'If I having more time, I would learn.'
              ],
              correctAnswer: 'If I had more time, I would learn full-stack development.',
              explanation: 'Second conditional uses "If + Past Simple, would + base verb" for hypothetical present situations.',
              points: 20
            }
          ]
        }
      },
      {
        id: 'mod-gr-2',
        title: 'Module 2: Modal Verbs, Prepositions & Sentence Structure',
        description: 'Modals of obligation, deduction, prepositions of time/place, and complex clauses.',
        order: 2,
        lessons: [
          {
            id: 'les-gr-2-1',
            title: '4. Modal Verbs of Deduction & Politeness (Must, Might, Can, Should)',
            description: 'Expressing certainty, possibility, advice, and polite requests in workplace English.',
            durationMinutes: 24,
            youtubeVideoId: 'K9uM3z-Yj68',
            order: 1,
            note: {
              title: 'Nuanced Modal Verbs',
              content: 'Modal auxiliary verbs express necessity, ability, obligation, and degree of probability.',
              keyPoints: [
                'Certainty: "He must be the lead architect; he wrote the system documentation."',
                'Possibility: "The release might be delayed until Friday."'
              ]
            }
          },
          {
            id: 'les-gr-2-2',
            title: '5. Prepositions of Time and Place (In, On, At) Solved',
            description: 'The definitive pyramid rule for mastering in, on, and at without confusion.',
            durationMinutes: 18,
            youtubeVideoId: 'v4E5-x2t38Y',
            order: 2,
            note: {
              title: 'The Preposition Pyramid Rule',
              content: 'General -> Specific: "In" is for large areas/long periods (in France, in 2026). "On" is for streets/days (on Main St, on Monday). "At" is for exact locations/times (at the office, at 9:00 AM).',
              keyPoints: [
                'Time: in (centuries/years/months) -> on (days/dates) -> at (exact hours).',
                'Place: in (country/city) -> on (street/surface) -> at (specific address/point).'
              ]
            }
          }
        ]
      }
    ],
    finalAssessmentQuizId: 'quiz-gr-1'
  },
  {
    id: 'course-english-writing',
    slug: 'professional-english-writing-skills',
    title: 'Professional English Writing & Email Etiquette',
    shortDescription: 'Write concise, persuasive, and error-free emails, reports, essays, proposals, and cover letters that get noticed.',
    description: 'Strong writing opens career doors. Learn how to write clear business emails, professional reports, resume bullet points, formal correspondence, and academic essays with high impact and precision.',
    category: 'english',
    subCategory: 'Writing & Career',
    instructor: {
      id: 'inst-sarah',
      name: 'Prof. Sarah Jenkins',
      title: 'Senior English Language Specialist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      bio: 'TESOL Certified Educator with 14+ years experience.'
    },
    thumbnail: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80',
    difficulty: 'Intermediate',
    durationHours: 14,
    rating: 4.89,
    reviewCount: 1980,
    studentCount: 9400,
    isFeatured: false,
    isPopular: true,
    isPremium: true,
    price: 39,
    certificateAvailable: true,
    youtubePlaylistId: 'PLV_jTqZ6jQYvD4i1sR06s8lM0R_gR_jF0',
    playlistTitle: 'Oxford Online English - Professional Business Writing',
    updatedAt: '2026-08-02',
    learningObjectives: [
      'Draft persuasive, professional emails that get prompt responses',
      'Format executive summaries, reports, and proposals with high clarity',
      'Use active voice and eliminate wordiness and corporate fluff'
    ],
    requirements: ['Basic English reading and writing capability.'],
    modules: [
      {
        id: 'mod-wri-1',
        title: 'Module 1: High-Impact Business Emailing',
        description: 'Subject lines, professional greetings, call-to-actions, and polite sign-offs.',
        order: 1,
        lessons: [
          {
            id: 'les-wri-1-1',
            title: '1. Crafting Clear Subject Lines & Professional Tone',
            description: 'How to structure emails for busy managers and international clients.',
            durationMinutes: 19,
            youtubeVideoId: 'U_c59k8yM8w',
            order: 1,
            note: {
              title: 'The BLUF (Bottom Line Up Front) Method',
              content: 'Always state your main point, question, or request in the first two sentences so the recipient understands immediately.',
              keyPoints: [
                'Use action-oriented subject lines: "[Decision Needed] Q3 Course Roadmap".',
                'Avoid passive voice ("The report was submitted by me" -> "I submitted the report").'
              ]
            }
          },
          {
            id: 'les-wri-1-2',
            title: '2. Professional Tone, Politeness & Formal Requests',
            description: 'Writing polite follow-ups, negotiations, and diplomatically disagreeing in writing.',
            durationMinutes: 22,
            youtubeVideoId: '1_hQpYl_k0g',
            order: 2,
            note: {
              title: 'Polite Diplomatic Phrasing in Business',
              content: 'Using softening words prevents written communication from sounding blunt or demanding.',
              keyPoints: [
                'Instead of "Send me the files", write "Could you please share the project files when you get a chance?".',
                'Instead of "You made a mistake", write "I noticed a slight discrepancy in the latest budget figures."'
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-vocabulary-pronunciation',
    slug: 'advanced-english-vocabulary-pronunciation',
    title: 'Advanced English Vocabulary & Pronunciation Accent Training',
    shortDescription: 'Expand your active vocabulary with 1,000+ advanced words, idioms, phrasal verbs, and perfect your pronunciation.',
    description: 'Move beyond basic English vocabulary. Learn powerful collocations, academic vocabulary, business idioms, phrasal verbs, and clear phonetic pronunciation techniques that make you sound educated and articulate.',
    category: 'english',
    subCategory: 'Vocabulary & Accent',
    instructor: {
      id: 'inst-sarah',
      name: 'Prof. Sarah Jenkins',
      title: 'Senior English Language Specialist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      bio: 'TESOL Certified Educator with 14+ years experience.'
    },
    thumbnail: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&auto=format&fit=crop&q=80',
    difficulty: 'Advanced',
    durationHours: 15,
    rating: 4.95,
    reviewCount: 1720,
    studentCount: 8100,
    isFeatured: false,
    isPopular: true,
    isPremium: false,
    price: 0,
    certificateAvailable: true,
    youtubePlaylistId: 'PLqK2jF3e5g6g0yE2B3rX9Y9P8P7yT7u1X',
    playlistTitle: 'Advanced English Vocabulary & Phrasal Verbs Masterclass',
    updatedAt: '2026-07-30',
    learningObjectives: [
      'Incorporate 1,000+ sophisticated academic and professional vocabulary words into active speech',
      'Master confusing sound pairs like /p/ vs /b/, /v/ vs /w/, and voiced /th/ vs unvoiced /th/',
      'Use natural collocations and idioms appropriately without sounding artificial'
    ],
    requirements: ['Intermediate English understanding.'],
    modules: [
      {
        id: 'mod-voc-1',
        title: 'Module 1: High-Value Academic & Business Collocations',
        description: 'Words that naturally fit together for high eloquence.',
        order: 1,
        lessons: [
          {
            id: 'les-voc-1-1',
            title: '1. Powerful Adjective-Noun and Verb-Noun Collocations',
            description: 'Upgrade your speech from simple phrases to nuanced expressions.',
            durationMinutes: 21,
            youtubeVideoId: 'Y9j3w3Vz4kU',
            order: 1,
            note: {
              title: 'Collocations vs Word-for-Word Translation',
              content: 'Native speakers store language in chunks (collocations) such as "conduct research", "make a decision", "heavy rain", and "crucial factor".',
              keyPoints: [
                'Say "take an exam" or "sit an exam", not "give an exam".',
                'Say "make a mistake", never "do a mistake".'
              ]
            }
          },
          {
            id: 'les-voc-1-2',
            title: '2. Top 50 Essential Phrasal Verbs in Professional Life',
            description: 'Bring up, follow through, wind down, scale up, count on, and look into.',
            durationMinutes: 25,
            youtubeVideoId: 'FD5-o3U7vQ4',
            order: 2,
            note: {
              title: 'Mastering Phrasal Verbs in Context',
              content: 'Phrasal verbs combine a verb with a particle (preposition or adverb) to create a unique figurative meaning.',
              keyPoints: [
                '"Follow up on" = check progress or ask for an update.',
                '"Iron out" = resolve minor problems or differences.'
              ]
            }
          }
        ]
      }
    ]
  }
];
