import { apiClient } from "@/core/api/apiClient";
import { getApiLanguage } from "@/core/utils/language";

export const getCourseApi = async (params = {}) => {

    const { lang = "fa" ,  ...queryParams } = params

    const language = getApiLanguage(lang)

      console.log("params lang:", lang);
      console.log("converted language:", language);

    const response = await apiClient.get("/courses", {
        params: {
            ...queryParams,
            lang: language
        }
    })

    return response.data
}

export const getCourseByIdApi = async (courseId , lang = "fa") => {
    const language = getApiLanguage(lang)

    const response = await apiClient.get(
        `/courses/${courseId}`,
        {
            params: {
                lang: language
            }
        }
    )

    return response.data
}

export const getFavoritesApi = async () => {
    const response = await apiClient.get("/favorites")
    return response.data
}

export const addFavoriteApi = async (courseId) => {
    const response = await apiClient.post(`/courses/${courseId}/favorite`)
    return response.data
}

export const removeFavoriteApi = async (courseId) => {
    const response = await apiClient.delete(
        `/courses/${courseId}/favorite`
    )

    return response.data
}

export const getCourseCommentsApi = async (courseId) => {
    const response = await apiClient.get(
        `/courses/${courseId}/comments`
    )

    return response.data
}

export const createCourseCommentApi = (courseId , content) => {
    return apiClient.post(`/courses/${courseId}/comments`, {
        content
    })
}