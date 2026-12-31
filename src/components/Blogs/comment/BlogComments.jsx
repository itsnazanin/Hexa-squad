
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { useBlogComments } from "@/features/blogs/hooks/useBlogComments";
import { useCreateBlogComment } from "@/features/blogs/hooks/useCreateBlogComment";

import CommentList from "./CommentList";

function BlogComments({ blogId }) {
  const [content, setContent] = useState("");

  const { t, i18n } = useTranslation();

  const isRTL = (i18n.resolvedLanguage || "fa")
    .toLowerCase()
    .startsWith("fa");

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
      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="py-8 text-center text-[#455A64]"
      >
        {t("blogComments.loading")}
      </div>
    );
  }

  if (isError) {
    return (
      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="py-8 text-center text-red-500"
      >
        {t("blogComments.fetchError")}

        <p className="mt-2 text-sm">
          {error?.message}
        </p>
      </div>
    );
  }

  const comments = data?.comments ?? [];

  return (
    <section
      id="blog-comments"
      dir={isRTL ? "rtl" : "ltr"}
      className="mb-[80px] rounded-[24px] bg-white p-6 shadow-sm"
    >
      <h2 className="mb-8 text-center text-xl font-bold text-[#263238]">
        {t("blogComments.title")}
      </h2>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-10">
        <label className="mb-3 block font-bold text-[#263238]">
          {t("blogComments.writeComment")}
        </label>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={t("blogComments.placeholder")}
          rows={5}
          className="w-full resize-none rounded-[16px] border border-[#CFD8DC] p-4 text-[#263238] outline-none focus:border-[#2196F3]"
        />

        {createCommentMutation.isError && (
          <p className="mt-2 text-sm text-red-500">
            {t("blogComments.submitError")}
          </p>
        )}

        {createCommentMutation.isSuccess && (
          <p className="mt-2 text-sm text-green-600">
            {t("blogComments.submitSuccess")}
          </p>
        )}

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={
              !content.trim() ||
              createCommentMutation.isPending
            }
            className="rounded-full bg-[#2196F3] px-6 py-3 font-bold text-white disabled:opacity-50"
          >
            {createCommentMutation.isPending
              ? t("blogComments.submitting")
              : t("blogComments.submit")}
          </button>
        </div>
      </form>

      {/* Comments List */}
      {comments.length === 0 ? (
        <p className="py-8 text-center text-[#78909C]">
          {t("blogComments.empty")}
        </p>
      ) : (
        <CommentList comments={comments} />
      )}
    </section>
  );
}

export default BlogComments