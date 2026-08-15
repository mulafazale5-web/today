import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Award,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Clock,
  ArrowRight,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const QuizView: React.FC = () => {
  const {
    courses,
    activeCourseId,
    activeQuizId,
    submitQuizAttempt,
    navigateTo,
    viewCertificateModal
  } = useApp();

  const course = courses.find((c) => c.id === activeCourseId) || courses[0];

  // Find quiz
  let foundQuiz = null;
  for (const mod of course.modules) {
    if (mod.quiz && mod.quiz.id === activeQuizId) {
      foundQuiz = mod.quiz;
      break;
    }
  }

  // Fallback demo quiz if not found in module
  const quiz = foundQuiz || {
    id: activeQuizId || 'quiz-default',
    title: `${course.title} Comprehensive Assessment`,
    description: 'Test your understanding of core principles taught in this track.',
    passingScore: 75,
    timeLimitMinutes: 15,
    questions: [
      {
        id: 'q-def-1',
        question: 'Which principle is fundamental when building scalable software architectures?',
        options: ['Coupling everything together', 'Separation of concerns and modularity', 'Avoiding all functions', 'Using only global variables'],
        correctAnswer: 'Separation of concerns and modularity',
        explanation: 'Separation of concerns ensures modular, maintainable, and easily testable codebases.'
      },
      {
        id: 'q-def-2',
        question: 'True or False: Consistent practice and interactive exercises accelerate language and code mastery.',
        options: ['True', 'False'],
        correctAnswer: 'True',
        explanation: 'Active recall and hands-on drills produce 4x greater retention than passive listening.'
      },
      {
        id: 'q-def-3',
        question: 'What is the primary benefit of earning a verifiable certificate?',
        options: ['It expires in 2 days', 'It provides verifiable proof of competence for employers and peers', 'It disables your account', 'None of the above'],
        correctAnswer: 'It provides verifiable proof of competence for employers and peers',
        explanation: 'Fazal e Mula Academy certificates carry authentic verification hashes that can be verified globally.'
      }
    ]
  };

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [result, setResult] = useState<{ score: number; percentage: number; passed: boolean } | null>(null);
  const [timeLeft, setTimeLeft] = useState((quiz.timeLimitMinutes || 10) * 60);

  // Timer countdown
  useEffect(() => {
    if (isSubmitted) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isSubmitted, selectedAnswers]);

  const currentQ = quiz.questions[currentQuestionIdx];

  const handleSelectOption = (option: string) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: option }));
  };

  const handleSubmit = () => {
    let score = 0;
    quiz.questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    const percentage = Math.round((score / quiz.questions.length) * 100);
    const passed = percentage >= quiz.passingScore;

    setResult({ score, percentage, passed });
    setIsSubmitted(true);

    // Save quiz attempt in global LMS context
    submitQuizAttempt(course.id, quiz.id, score, quiz.questions.length);

    if (passed) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setResult(null);
    setCurrentQuestionIdx(0);
    setTimeLeft((quiz.timeLimitMinutes || 10) * 60);
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Quiz Header Bar */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            {course.title}
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            {quiz.title}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {quiz.questions.length} Questions &bull; Passing Score: {quiz.passingScore}%
          </p>
        </div>

        {!isSubmitted && (
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-mono font-bold shrink-0 self-start sm:self-auto">
            <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Time Remaining: {formatTimer(timeLeft)}</span>
          </div>
        )}
      </div>

      {!isSubmitted ? (
        <div className="space-y-6">
          {/* Question Navigation Bubbles */}
          <div className="flex flex-wrap gap-2 p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
            {quiz.questions.map((q, idx) => {
              const isAnswered = !!selectedAnswers[q.id];
              const isCurrent = idx === currentQuestionIdx;
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIdx(idx)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition flex items-center justify-center ${
                    isCurrent
                      ? 'bg-blue-600 text-white ring-2 ring-blue-400/40'
                      : isAnswered
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Active Question Box */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
              <span>Question {currentQuestionIdx + 1} of {quiz.questions.length}</span>
              <span>1 Mark</span>
            </div>

            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
              {currentQ.question}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {currentQ.options.map((opt, i) => {
                const isSelected = selectedAnswers[currentQ.id] === opt;
                return (
                  <button
                    key={i}
                    onClick={() => handleSelectOption(opt)}
                    className={`w-full p-4 rounded-xl text-left text-xs sm:text-sm font-medium transition flex items-center justify-between border ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold shadow-xs'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-500">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span>{opt}</span>
                    </div>
                    {isSelected && <div className="w-2 h-2 rounded-full bg-blue-600" />}
                  </button>
                );
              })}
            </div>

            {/* Next / Prev Question & Submit Controls */}
            <div className="pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setCurrentQuestionIdx((prev) => Math.max(0, prev - 1))}
                disabled={currentQuestionIdx === 0}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>

              {currentQuestionIdx === quiz.questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition flex items-center gap-2"
                >
                  Submit & Finish Quiz
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQuestionIdx((prev) => Math.min(quiz.questions.length - 1, prev + 1))}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition flex items-center gap-1.5"
                >
                  Next Question <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Quiz Results Breakdown Card */
        <div className="space-y-8">
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl text-center space-y-4">
            <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center">
              {result?.passed ? (
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 flex items-center justify-center">
                  <Award className="w-9 h-9" />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 flex items-center justify-center">
                  <XCircle className="w-9 h-9" />
                </div>
              )}
            </div>

            <div className="space-y-1">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                result?.passed ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
              }`}>
                {result?.passed ? 'Passed Successfully!' : 'Needs Revision'}
              </span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                You scored {result?.percentage}% ({result?.score}/{quiz.questions.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                {result?.passed
                  ? 'Congratulations! You demonstrated strong mastery of the concepts covered in this module.'
                  : `You need at least ${quiz.passingScore}% to pass this assessment. Review the answer explanations below and retake when ready.`}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
              <button
                onClick={handleRetake}
                className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold transition flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retake Quiz
              </button>
              <button
                onClick={() => navigateTo('lesson-player', { courseId: course.id })}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-sm"
              >
                Continue Course Lessons
              </button>
              {result?.passed && (
                <button
                  onClick={() => navigateTo('certificates')}
                  className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition shadow-sm flex items-center gap-1.5"
                >
                  <Award className="w-4 h-4" /> View My Certificates
                </button>
              )}
            </div>
          </div>

          {/* Detailed Question Review List */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Detailed Question Review & Explanations:
            </h3>

            {quiz.questions.map((q, idx) => {
              const studentAnswer = selectedAnswers[q.id];
              const isCorrect = studentAnswer === q.correctAnswer;

              return (
                <div
                  key={q.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      {idx + 1}. {q.question}
                    </div>
                    {isCorrect ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 shrink-0">
                        <CheckCircle2 className="w-4 h-4" /> Correct
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs font-bold text-rose-600 shrink-0">
                        <XCircle className="w-4 h-4" /> Incorrect
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="text-slate-600 dark:text-slate-300">
                      <strong>Your Answer:</strong>{' '}
                      <span className={isCorrect ? 'text-emerald-600 font-semibold' : 'text-rose-600 font-semibold line-through'}>
                        {studentAnswer || 'Not answered'}
                      </span>
                    </div>

                    {!isCorrect && (
                      <div className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        <strong>Correct Answer:</strong> {q.correctAnswer}
                      </div>
                    )}
                  </div>

                  {q.explanation && (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800 leading-relaxed">
                      <strong className="text-blue-600 dark:text-blue-400 font-bold">Explanation:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
