import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const questionSets = {
    Python: [
        { question: "Which keyword defines a function in Python?", options: ["func", "def", "function", "lambda"], answer: 1 },
        { question: "Which type represents a sequence of key-value pairs?", options: ["list", "tuple", "dictionary", "set"], answer: 2 },
        { question: "Which operator is used for exponentiation?", options: ["^", "**", "//", "%%"], answer: 1 },
        { question: "What does len([1, 2, 3]) return?", options: ["2", "3", "4", "Error"], answer: 1 },
        { question: "Which indentation style is standard for Python blocks?", options: ["Tabs or 4 spaces", "2 spaces", "A semicolon", "Curly braces"], answer: 0 },
    ],
    "React.js": [
        { question: "Which hook adds local state to a function component?", options: ["useEffect", "useState", "useRef", "useMemo"], answer: 1 },
        { question: "How is data passed from a parent component to a child?", options: ["Props", "State", "Context only", "Routes"], answer: 0 },
        { question: "Which hook is commonly used for side effects?", options: ["useState", "useEffect", "useId", "useDebugValue"], answer: 1 },
        { question: "What must a React component return?", options: ["A database", "A CSS file", "Renderable React content", "An HTTP response"], answer: 2 },
        { question: "What is a key used for in a rendered list?", options: ["Styling", "Stable item identity", "Routing", "State persistence"], answer: 1 },
    ],
    JavaScript: [
        { question: "Which declaration creates a block-scoped variable that can be reassigned?", options: ["const", "let", "var only", "static"], answer: 1 },
        { question: "Which array method creates a new transformed array?", options: ["push()", "map()", "forEach()", "sort()"], answer: 1 },
        { question: "What does strict equality === compare?", options: ["Only values", "Only types", "Value and type", "Object keys only"], answer: 2 },
        { question: "What does async/await work with?", options: ["Promises", "CSS", "DOM events only", "Classes only"], answer: 0 },
        { question: "Which method selects an element by its id?", options: ["querySelectorAll()", "getElementById()", "getElementsByClass()", "find()"], answer: 1 },
    ],
    TypeScript: [
        { question: "Which keyword declares a custom object shape?", options: ["interface", "struct", "shape", "object"], answer: 0 },
        { question: "What type allows only text values?", options: ["number", "boolean", "string", "array"], answer: 2 },
        { question: "Which syntax declares a generic type parameter?", options: ["T()", "<T>", "[T]", "(T)"], answer: 1 },
        { question: "What does a union type number | string mean?", options: ["A number and string", "Either number or string", "Always string", "An array"], answer: 1 },
        { question: "Which modifier makes an interface property optional?", options: ["?", "!", "*", "~"], answer: 0 },
    ],
    "Node.js": [
        { question: "Which built-in Node module provides HTTP server features?", options: ["fs", "http", "path", "url only"], answer: 1 },
        { question: "How are CommonJS modules exported?", options: ["export default", "module.exports", "define()", "package"], answer: 1 },
        { question: "Which object contains command-line arguments in Node?", options: ["process.argv", "global.args", "console.args", "node.args"], answer: 0 },
        { question: "Which built-in module handles file operations?", options: ["fs", "io", "disk", "file"], answer: 0 },
        { question: "What does Express middleware run between?", options: ["Request and response", "Only database queries", "HTML tags", "Package installation"], answer: 0 },
    ],
    SQL: [
        { question: "Which statement retrieves rows?", options: ["SELECT", "GET", "FETCHTABLE", "READ"], answer: 0 },
        { question: "Which clause filters rows?", options: ["WHERE", "HAVING only", "ORDER", "LIMIT"], answer: 0 },
        { question: "Which JOIN returns rows matching in both tables?", options: ["LEFT", "RIGHT", "INNER", "CROSS only"], answer: 2 },
        { question: "Which function counts rows?", options: ["SUM()", "COUNT()", "TOTAL()", "LENGTH()"], answer: 1 },
        { question: "Which clause groups rows for aggregation?", options: ["WHERE", "GROUP BY", "JOIN", "UNION"], answer: 1 },
    ],
    HTML: [
        { question: "Which element represents the main page heading?", options: ["header", "h1", "title", "head"], answer: 1 },
        { question: "Which element creates a hyperlink?", options: ["link", "a", "href", "nav"], answer: 1 },
        { question: "Which element contains an image?", options: ["picture", "img", "image", "media"], answer: 1 },
        { question: "Which attribute gives an image alternative text?", options: ["text", "alt", "title", "caption"], answer: 1 },
        { question: "Which element is appropriate for a primary form?", options: ["form", "section", "article", "aside"], answer: 0 },
    ],
    CSS: [
        { question: "Which layout module is best for one-dimensional rows or columns?", options: ["Flexbox", "Table", "Float", "Position"], answer: 0 },
        { question: "Which property creates CSS Grid?", options: ["display: grid", "layout: grid", "grid: true", "position: grid"], answer: 0 },
        { question: "Which box area lies outside the border?", options: ["Padding", "Margin", "Content", "Outline"], answer: 1 },
        { question: "Which unit is relative to root element font size?", options: ["px", "em", "rem", "cm"], answer: 2 },
        { question: "Which rule applies styles based on screen size?", options: ["@media", "@screen", "@size", "@viewport"], answer: 0 },
    ],
    "Git & GitHub": [
        { question: "Which command creates a local commit?", options: ["git add", "git commit", "git push", "git clone"], answer: 1 },
        { question: "Which command creates and switches to a branch?", options: ["git switch -c name", "git save name", "git branch --push", "git checkout commit"], answer: 0 },
        { question: "What is a pull request used for?", options: ["Requesting review and merging changes", "Deleting a repository", "Installing packages", "Running a server"], answer: 0 },
        { question: "Which command downloads and merges remote changes?", options: ["git pull", "git copy", "git remote", "git status"], answer: 0 },
        { question: "What resolves conflicting edits in the same file?", options: ["Merge conflict resolution", "git clean", "gitignore", "Forking"], answer: 0 },
    ],
    "UI/UX Design": [
        { question: "What is visual hierarchy?", options: ["Ordering elements by importance", "Using every available color", "Adding maximum text", "Random element placement"], answer: 0 },
        { question: "What is a wireframe?", options: ["A low-fidelity layout", "A final animation", "A database schema", "A compiled app"], answer: 0 },
        { question: "What does usability testing evaluate?", options: ["How users interact and complete tasks", "Only server speed", "Only color contrast", "Source code style"], answer: 0 },
        { question: "What belongs in a design system?", options: ["Reusable components and guidelines", "Only logo files", "Only meeting notes", "Only backend code"], answer: 0 },
        { question: "What should a button label communicate?", options: ["The resulting action", "Only a brand name", "A random phrase", "The database table"], answer: 0 },
    ],
};

export default function Track() {
    const { title } = useParams();
    const trackTitle = title || "Course";
    const questions = questionSets[trackTitle] || [
        { question: `What is a core concept of ${trackTitle}?`, options: ["Foundations", "Random guessing", "No concepts", "Only decoration"], answer: 0 },
    ];
    const storageKey = `track-answers:${trackTitle}`;
    const [answers, setAnswers] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem(storageKey) || "{}");
        } catch {
            return {};
        }
    });

    const answeredCount = questions.filter((_, index) => answers[index] !== undefined).length;
    const correctCount = questions.filter((item, index) => answers[index] === item.answer).length;
    const progress = Math.round((correctCount / questions.length) * 100);

    useEffect(() => {
        localStorage.setItem(`track-progress:${trackTitle}`, String(progress));
        localStorage.setItem(`track-answered:${trackTitle}`, String(answeredCount));
    }, [answeredCount, progress, trackTitle]);

    const chooseAnswer = (questionIndex, optionIndex) => {
        setAnswers((current) => {
            const next = { ...current, [questionIndex]: optionIndex };
            localStorage.setItem(storageKey, JSON.stringify(next));
            return next;
        });
    };

    const resetQuiz = () => {
        setAnswers({});
        localStorage.removeItem(storageKey);
        localStorage.removeItem(`track-progress:${trackTitle}`);
        localStorage.removeItem(`track-answered:${trackTitle}`);
    };

    return (
        <main className="min-h-screen bg-[#f7f8f5] px-5 py-8">
            <div className="mx-auto max-w-3xl">
                <Link to="/Courses" className="text-sm font-semibold text-[#467c17]">
                    ← Back to courses
                </Link>

                <header className="mt-5 rounded-2xl border border-gray-200 bg-white p-6">
                    <p className="text-sm font-semibold uppercase tracking-wide text-[#467c17]">Quiz</p>
                    <h1 className="mt-1 text-3xl font-bold text-[#20251e]">{trackTitle} questions</h1>
                    <p className="mt-2 text-sm text-gray-600">
                        Choose the answer for each question. Your score updates immediately.
                    </p>
                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-gray-200">
                        <div className="h-full bg-[#78be32] transition-all" style={{ width: `${progress}%` }} />
                    </div>
                    <div className="mt-2 flex justify-between text-xs font-semibold text-gray-500">
                        <span>{answeredCount}/{questions.length} answered</span>
                        <span>{correctCount} correct</span>
                    </div>
                </header>

                <section className="mt-5 space-y-4">
                    {questions.map((item, questionIndex) => (
                        <article key={item.question} className="rounded-xl border border-gray-200 bg-white p-5">
                            <h2 className="font-semibold text-[#20251e]">
                                {questionIndex + 1}. {item.question}
                            </h2>
                            <div className="mt-4 grid gap-2">
                                {item.options.map((option, optionIndex) => {
                                    const chosen = answers[questionIndex] === optionIndex;
                                    const answered = answers[questionIndex] !== undefined;
                                    const isCorrect = optionIndex === item.answer;
                                    let optionStyle = "border-gray-300 bg-white text-[#20251e] hover:bg-gray-50";

                                    if (answered && isCorrect) optionStyle = "border-[#78be32] bg-[#eff9e7] text-[#315e16]";
                                    if (answered && chosen && !isCorrect) optionStyle = "border-red-400 bg-red-50 text-red-700";

                                    return (
                                        <button
                                            type="button"
                                            key={option}
                                            onClick={() => chooseAnswer(questionIndex, optionIndex)}
                                            className={`rounded-lg border px-4 py-3 text-left text-sm ${optionStyle}`}
                                        >
                                            {option}
                                        </button>
                                    );
                                })}
                            </div>
                        </article>
                    ))}
                </section>

                <button
                    type="button"
                    onClick={resetQuiz}
                    className="mt-5 rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-semibold text-[#20251e]"
                >
                    Reset quiz
                </button>
            </div>
        </main>
    );
}
