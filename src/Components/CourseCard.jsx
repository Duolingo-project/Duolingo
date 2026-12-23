const CourseCard = ({ course }) => {
    return (
        <div className="w-full max-w-[352px] min-h-[264px] h-fit border border-gray-300 rounded-xl p-4 bg-white">

            <div className="flex justify-between items-center">
                <div>
                    <div className="h-[48px] w-[48px] bg-[#CEFFAD] rounded-[5px] flex justify-center items-center">
                        <img className="h-[24px] w-[24px]" src="https://www.svgrepo.com/show/306618/python.svg" alt="" />
                    </div>

                    <p className="text-[20px] text-[#171E12] font">
                        {course.category} Course {course.id}
                    </p>
                </div>

                {/* Status */}
                <span className="badge badge-info">
                    {course.status}
                </span>
            </div>

            <div className="w-[300px] h-[44px]" >
                <p className="text-[15px] text-gray-600 mt-4">
                    {course.lessons} lessons
                </p>
            </div>

            <progress className="progress progress-success w-full mt-4" value={course.progress} max="100"></progress>

            {/* Button */}
            <button className="btn btn-outline w-full rounded-full mt-4 text-black border-gray-300 hover:bg-[green] hover:border-[green] active:scale-95 transition-transform">
                {course.buttonText}
            </button>
        </div>
    );
};

export default CourseCard;