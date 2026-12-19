
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlogCommentApi } from "@/core/services/api/blogs.api";

export const useCreateBlogComment = (blogId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content) => createBlogCommentApi(blogId, content),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["blog-comments", blogId],
      });
    },
  });
};
