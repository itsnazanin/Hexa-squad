
import React from 'react'
import vector from '../../../assets/images/vector.png'
import { normalizeArticle } from '../../../core/services/adapters/normalizeArticle'
import SmallPostCard from '../Article/SmallPostCard'
import FeaturedPostCard from './FeaturedPostCard'
import { Link } from 'react-router-dom'
import { useBlogs } from '@/features/blogs/hooks/useBlogs'
import { useTranslation } from 'react-i18next'

const ArticlesSection = () => {

  const { t , i18n } = useTranslation()
  const currentLanguage = i18n.resolvedLanguage || "fa"


  const { data, error, isLoading } = useBlogs({
    page: 1,
    limit: 4,
    lang: currentLanguage
  })

  if (isLoading) {
    return (
      <p className="py-10 text-center text-sm sm:text-base">
       {t("blogs.loading")}
      </p>
    )
  }

  if (error) {
    return (
      <p className="py-10 text-center text-sm sm:text-base">
        ارور وجود دارد
      </p>
    )
  }

  const articles = data?.result?.blogs ?? []

  const featuredArticle = articles[0]
  const listArticles = articles.slice(1, 4)

  const mappedFeatured = featuredArticle
    ? normalizeArticle(featuredArticle)
    : null

  const mappedList = listArticles.map(normalizeArticle)

  return (
    <section className="w-full overflow-hidden pb-24 pt-10 sm:pb-28 sm:pt-14 lg:pb-32 lg:pt-16">

     
      <div className="mx-auto mb-8 max-w-[1440px] px-4 sm:mb-10 lg:mb-12">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="text-xl font-extrabold text-[#263238] sm:text-2xl lg:text-3xl">
            {t("blogs.title")}
          </h2>

          <img
            className="w-20 max-w-full sm:w-24"
            src={vector}
            alt="vector"
          />
        </div>
      </div>

      
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 xl:px-10">

        
        <div className="w-full min-w-0">
          {mappedFeatured && (
            <Link
              to={`/blogs/${mappedFeatured.id}`}
              className="block w-full"
            >
              <FeaturedPostCard {...mappedFeatured} />
            </Link>
          )}
        </div>

        
        <div className="flex w-full min-w-0 flex-col gap-4 sm:gap-5 lg:gap-6">
          {mappedList.map(item => (
            <Link
              key={item.id}
              to={`/blogs/${item.id}`}
              className="block w-full min-w-0"
            >
              <SmallPostCard {...item} />
            </Link>
          ))}
        </div>

      </div>

      
      <div className="mt-10 flex justify-center sm:mt-12 lg:mt-14">
        <Link
          to="/blogs"
          className="inline-flex items-center justify-center rounded-full bg-[#2196F3] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1976D2] hover:shadow-lg sm:px-8 sm:text-base"
        >
          {t("blogs.viewAll")}
        </Link>
      </div>

    </section>
  )
}

export default ArticlesSection
