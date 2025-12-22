export const FeaturedItem = ({ story, user }: any) => {
    return (
        <div className="relative min-w-[120px] w-30 h-40 flex-shrink-0">
            <img
                className="w-full h-full rounded-lg object-cover border-2 border-gray-200"
                src={story.story_img}
                alt=""
            />
            <img
                className="absolute left-2 bottom-2 w-8 h-8 rounded-full"
                src={user}
                alt=""
            />
        </div>
    );
};
