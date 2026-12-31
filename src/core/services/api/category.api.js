import { apiClient } from "@/core/api/apiClient";
import { getApiLanguage } from "@/core/utils/language";

export const getCategoriesApi = async (params = {}) => {
    
    const { lang = "fa" ,  ...queryParams } = params
    const language = getApiLanguage(lang)

    const response = await apiClient.get("/categories", {
        params: {
            ...queryParams,
            lang: language
        }
    })

    return response.data
}