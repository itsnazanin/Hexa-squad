
import { useState } from "react";
import { useBlogComments } from "@/features/blogs/hooks/useBlogComments";
import { useCreateBlogComment } from "@/features/blogs/hooks/useCreateBlogComment";
import CommentList from "./CommentList";

function BlogComments({ blogId }) {
  const [content, setContent] = useState("");

  const {
    data,
    isPending,
    isError,
    error,
  } = useBlogComments(blogId);

  const createCommentMutation = useCreateBlogComment(blogId);

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = content.trim();

    if (!text) return;

    createCommentMutation.mutate(text, {
      onSuccess: () => {
        setContent("");
      },
    });
  };

  if (isPending) {
    return (
      <div className="text-center py-8 text-[#455A64]">
        در حال دریافت نظرات...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-8 text-red-500">
        دریافت نظرات با خطا مواجه شد.
        <p className="text-sm mt-2">
          {error?.message}
        </p>
      </div>
    );
  }

  const comments = data?.comments ?? [];

  return (
    <section
      id="blog-comments"
      className="bg-white rounded-[24px] shadow-sm p-6 mb-[80px]"
    >
      <h2 className="text-xl font-bold text-[#263238] text-center mb-8">
        نظرات کاربران درباره این مقاله
      </h2>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-10">

        <label className="block mb-3 text-[#263238] font-bold">
          دیدگاه خود را بنویسید
        </label>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="نظر شما درباره این مقاله چیست؟"
          rows={5}
          className="w-full border border-[#CFD8DC] rounded-[16px] p-4 outline-none focus:border-[#2196F3] resize-none text-[#263238]"
        />

        {createCommentMutation.isError && (
          <p className="text-red-500 text-sm mt-2">
            ثبت دیدگاه با خطا مواجه شد.
          </p>
        )}

        {createCommentMutation.isSuccess && (
          <p className="text-green-600 text-sm mt-2">
            دیدگاه شما با موفقیت ثبت شد.
          </p>
        )}

        <div className="flex justify-end mt-4">
          <button
            type="submit"
            disabled={
              !content.trim() ||
              createCommentMutation.isPending
            }
            className="bg-[#2196F3] text-white rounded-full px-6 py-3 font-bold disabled:opacity-50"
          >
            {createCommentMutation.isPending
              ? "در حال ثبت..."
              : "ارسال دیدگاه"}
          </button>
        </div>
      </form>

      {comments.length === 0 ? (
        <p className="text-center text-[#78909C] py-8">
          هنوز نظری برای این مقاله ثبت نشده است.
        </p>
      ) : (
        <CommentList comments={comments} />
      )}
    </section>
  );
}

export default BlogComments