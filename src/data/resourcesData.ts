import { DownloadableResource, FAQItem } from '../types';

export const INITIAL_RESOURCES: DownloadableResource[] = [
  {
    id: 'res-1',
    title: 'Modern JavaScript ES6+ Quick Reference Cheat Sheet (PDF)',
    description: 'High-resolution printable 4-page cheat sheet containing array methods, destructuring, promises, DOM queries, and async patterns.',
    category: 'Cheat Sheet',
    type: 'cheat_sheet',
    fileFormat: 'PDF',
    fileSize: '2.4 MB',
    downloadCount: 8420,
    fileUrl: '#download-js-cheatsheet',
    associatedCourseTitle: 'Modern JavaScript from Scratch to Advanced',
    tags: ['JavaScript', 'Cheat Sheet', 'ES6', 'Frontend']
  },
  {
    id: 'res-2',
    title: '100 Essential English Idioms & Phrasal Verbs Guide (PDF)',
    description: 'A curated workbook with natural idioms, contextual definitions, audio phonetics, and dialogue practice for workplace confidence.',
    category: 'PDF Guide',
    type: 'pdf',
    fileFormat: 'PDF',
    fileSize: '3.1 MB',
    downloadCount: 6810,
    fileUrl: '#download-english-idioms',
    associatedCourseTitle: 'Spoken English & Fluency for Global Confidence',
    tags: ['Spoken English', 'Idioms', 'Vocabulary', 'Fluency']
  },
  {
    id: 'res-3',
    title: 'React 19 Hooks & Lifecycle Interactive Cheatsheet',
    description: 'Complete mental models and code patterns for useState, useEffect, useMemo, useCallback, useRef, and custom hook templates.',
    category: 'Cheat Sheet',
    type: 'cheat_sheet',
    fileFormat: 'PDF',
    fileSize: '1.8 MB',
    downloadCount: 9230,
    fileUrl: '#download-react-hooks',
    associatedCourseTitle: 'React.js & Modern Frontend Engineering',
    tags: ['React', 'TypeScript', 'Frontend', 'Hooks']
  },
  {
    id: 'res-4',
    title: 'Comprehensive English Grammar Tenses Matrix & Worksheet',
    description: 'Color-coded visual tense comparison chart covering all 12 tenses with 50 practice exercise sentences and answer keys.',
    category: 'Worksheet',
    type: 'worksheet',
    fileFormat: 'DOCX',
    fileSize: '1.5 MB',
    downloadCount: 5490,
    fileUrl: '#download-grammar-worksheet',
    associatedCourseTitle: 'English Grammar Mastery: From Rules to Fluency',
    tags: ['Grammar', 'Tenses', 'Worksheet', 'Exercises']
  },
  {
    id: 'res-5',
    title: 'Python 3 Data Structures & Algorithms Starter Pack',
    description: 'Clean starter boilerplate with unit tests for binary search, hash maps, sorting algorithms, and recursion practice.',
    category: 'Code Starter',
    type: 'code_project',
    fileFormat: 'ZIP',
    fileSize: '4.2 MB',
    downloadCount: 7150,
    fileUrl: '#download-python-dsa',
    associatedCourseTitle: 'Python for Beginners & Data Foundations',
    tags: ['Python', 'DSA', 'Algorithms', 'Source Code']
  },
  {
    id: 'res-6',
    title: 'SQL Query Optimization & Indexing Reference Card',
    description: 'Quick reference for JOIN syntaxes, index strategy, window functions, and transaction isolation levels.',
    category: 'Cheat Sheet',
    type: 'cheat_sheet',
    fileFormat: 'PDF',
    fileSize: '1.2 MB',
    downloadCount: 4320,
    fileUrl: '#download-sql-card',
    associatedCourseTitle: 'Database Architecture & SQL Mastery',
    tags: ['SQL', 'Database', 'Postgres', 'Backend']
  }
];

export const sampleResources = INITIAL_RESOURCES;

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Certificates',
    question: 'How do I earn my course certificate of completion?',
    answer: 'To unlock your certificate, you must complete 100% of the lessons in the course curriculum and pass the final course assessment with a score of 80% or higher. Once passed, your certificate is instantly generated with a unique verification ID and added to your profile.'
  },
  {
    id: 'faq-2',
    category: 'Certificates',
    question: 'Can employers or third parties verify my certificate authenticity?',
    answer: 'Yes! Every certificate issued by Fazal e Mula Academy includes a unique cryptographic verification ID (e.g. FMA-2026-JS-8942). Anyone can enter this ID on our public Certificate Verification page (/verify-certificate) to view the student name, course title, completion date, and issuing instructor signature.'
  },
  {
    id: 'faq-3',
    category: 'General',
    question: 'Are the video lessons self-paced?',
    answer: 'All courses at Fazal e Mula Academy are 100% self-paced. You have lifetime access to watch video lessons, read accompanying code notes, submit practice quizzes, and continue whenever your schedule allows.'
  },
  {
    id: 'faq-4',
    category: 'Technology',
    question: 'Can I take personal notes while watching video lectures?',
    answer: 'Yes! The LMS classroom includes an integrated "My Notes" scratchpad. Your personal notes are auto-saved to your student account per lesson, and you can access or download them anytime from your Notes Hub.'
  },
  {
    id: 'faq-5',
    category: 'General',
    question: 'Who teaches the programming and English tracks?',
    answer: 'Our programming courses are designed and delivered by Engr. Fazal e Mula (Senior Software Architect with 12+ years experience), and our English tracks are curated by Prof. Sarah Jenkins (TESOL certified language specialist).'
  },
  {
    id: 'faq-6',
    category: 'Quizzes & Grades',
    question: 'What is the passing requirement for module quizzes and assessments?',
    answer: 'Module checkpoint quizzes require a 70% passing grade, and final course certification exams require an 80% score. You can review detailed question explanations and retake quizzes to improve your mastery.'
  }
];

export const sampleFAQs = INITIAL_FAQS;
