import { useQuery } from "@tanstack/react-query";
import { getBlogByIdApi } from "@/core/services/api/blogs.api";

export const useBlogDetail = (blogId , params = {}) => {
    return useQuery({
        queryKey: ["blog-detail", blogId , params.lang],
        queryFn: async () => {
            const data = await getBlogByIdApi(blogId, params);
            return data.blog;
        },
        enabled: Boolean(blogId),
    });
};