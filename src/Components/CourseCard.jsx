import { useNavigate } from "react-router-dom";

const iconUrls = {
    Python: "https://cdn.simpleicons.org/python",
    "React.js": "https://cdn.simpleicons.org/react",
    JavaScript: "https://cdn.simpleicons.org/javascript",
    TypeScript: "https://cdn.simpleicons.org/typescript",
    "Node.js": "https://cdn.simpleicons.org/nodedotjs",
    SQL: "https://cdn.simpleicons.org/mysql",
    HTML: "https://cdn.simpleicons.org/html5",
    CSS: "https://cdn.simpleicons.org/css",
    "Git & GitHub": "https://cdn.simpleicons.org/github",
};

const statusStyles = {
    Beginner: "bg-[#fff1a8] text-[#4b3f00]",
    "In Progress": "bg-[#cfe1ff] text-[#264c82]",
    Mastered: "bg-[#d6f7d1] text-[#285e24]",
};

const CourseCard = ({ course }) => {
    const navigate = useNavigate();
    const iconUrl = iconUrls[course.title];
    let progress = 0;
    let answeredCount = 0;

    try {
        const savedProgress = localStorage.getItem(`track-progress:${course.title}`);
        if (savedProgress !== null) progress = Number(savedProgress) || 0;
        const savedAnswers = localStorage.getItem(`track-answered:${course.title}`);
        if (savedAnswers !== null) answeredCount = Number(savedAnswers) || 0;
    } catch {
        progress = 0;
        answeredCount = 0;
    }

    const level = progress >= 100
        ? "Mastered"
        : progress > 0 || answeredCount > 0
            ? "In Progress"
            : "Beginner";

    return (
        <div className="w-full max-w-[352px] min-h-[264px] rounded-[12px] border border-gray-300 bg-white p-4 shadow-sm hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#f2f4ef]">
                        {iconUrl ? (
                            <img className="h-6 w-6 object-contain" src={iconUrl} alt="" />
                        ) : (
                            <span className="text-lg font-bold text-[#4b5563]">UI</span>
                        )}
                    </div>
                    <div className="min-w-0 pt-0.5">
                        <h2 className="truncate text-[18px] font-semibold leading-5 text-[#20251e]">
                            {course.title}
                        </h2>
                        <p className="mt-1 text-[12px] leading-4 text-[#687064]">
                            {course.lessons} lessons
                        </p>
                    </div>
                </div>

                <span className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold ${statusStyles[level]}`}>
                    {level}
                </span>
            </div>

            <p className="mt-4 min-h-[48px] text-[13px] leading-5 text-[#5f655d]">
                {course.description || `${course.category || "Course"} track with ${course.lessons} lessons.`}
            </p>

            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e2e5df]">
                <div
                    className="h-full rounded-full bg-[#78be32] transition-all"
                    style={{ width: `${progress}%` }}
                />
            </div>
            <p className="mt-1 text-right text-[10px] font-semibold text-gray-500">{progress}%</p>

            <button
                type="button"
                onClick={() => navigate(`/track/${encodeURIComponent(course.title)}`)}
                className="mt-3 h-10 w-full cursor-pointer rounded-full border border-[#467c17] bg-[#467c17] text-[13px] font-semibold text-white transition-transform active:scale-[0.98]"
            >
                Start Track
            </button>
        </div>
    );
};

export default CourseCard;
