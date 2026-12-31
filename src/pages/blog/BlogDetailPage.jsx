
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import BlogComments from "@/components/Blogs/comment/BlogComments";
import { useBlogDetail } from "@/features/blogs/hooks/useBlogDetail";
import { useBlogReaction } from "@/features/blogs/hooks/useBlogReaction";
import { useAuthModal } from "@/components/Auth/AuthModalContext";
import BlogDetailStates from "@/components/Blogs/detail/BlogDetailStates";
import BlogDetailHeader from "@/components/Blogs/detail/BlogDetailHeader";
import BlogArticleContent from "@/components/Blogs/detail/BlogArticleContent";
import BlogShareSection from "@/components/Blogs/detail/BlogShareSection";
import BlogRatingSection from "@/components/Blogs/detail/BlogRatingSection";
import BlogReactionSection from "@/components/Blogs/detail/BlogReactionSection";

function BlogDetailPage() {

  const { blogId } = useParams();
  const { i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage || "fa";

  
  const apiLanguage = currentLanguage.toLowerCase().startsWith("fa")
    ? "FA"
    : "EN";

  const isRTL = apiLanguage === "FA";

  
  const {
    data: blog,
    isLoading,
    isError,
    error,
  } = useBlogDetail(blogId, {
    lang: apiLanguage,
  });

  
  const { reactMutation, removeMutation } = useBlogReaction(blogId);

  const { openAuthModal } = useAuthModal();

  
  const handleReaction = (type) => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      openAuthModal("login");
      return;
    }

    if (blog.userReaction === type) {
      removeMutation.mutate();
      return;
    }

    reactMutation.mutate(type);
  };

  
  if (isLoading) {
    return <BlogDetailStates type="loading" isRTL={isRTL} />;
  }

  
  if (isError) {
    return (
      <BlogDetailStates
        type="error"
        isRTL={isRTL}
        message={error?.message}
      />
    );
  }

  
  if (!blog) {
    return <BlogDetailStates type="notFound" isRTL={isRTL} />;
  }

  
  const translation =
    blog.translations?.find(
      (item) => item.language?.toUpperCase() === apiLanguage
    ) || blog.translations?.[0];

  
  if (!translation) {
    return <BlogDetailStates type="noTranslation" isRTL={isRTL} />;
  }

  const articleUrl = window.location.href;

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="mt-8 flex w-full min-w-0 flex-col items-center px-4 sm:mt-12 sm:px-6 lg:mt-20 lg:px-10"
    >
      
      <BlogDetailHeader
        blog={blog}
        translation={translation}
        language={apiLanguage}
      />

      
      <BlogArticleContent
        blog={blog}
        translation={translation}
      />

     
      <BlogShareSection
        articleUrl={articleUrl}
        articleTitle={translation.title}
      />

      
      <BlogRatingSection />

     
      <BlogReactionSection
        blog={blog}
        onReaction={handleReaction}
      />

      
      <div className="mx-auto mb-10 mt-10 w-full min-w-0 max-w-3xl sm:mt-12">
        <BlogComments blogId={blogId} />
      </div>
    </div>
  );
}

export default BlogDetailPage