import { usedBlogs } from "../shared/BlogContext";
import ArticleCard from "./ArticleCard";
import type { Blog } from "../components/types";

interface ArticleListProps {
    onEdit: (blog: Blog) => void;
}

const ArticleList: React.FC<ArticleListProps> = ({ onEdit }) => {
    const { blogs, deleteBlog } = usedBlogs();

    return (
        <div className="ml-[5rem]">
            {blogs.map((blog) => (
                <ArticleCard
                    key={blog.id}
                    article={blog}
                    onDelete={() => deleteBlog(blog.id)}
                    onEdit={() => onEdit(blog)}
                />
            ))}
        </div>
    );
};

export default ArticleList;