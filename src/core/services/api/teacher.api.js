import { apiClient } from "@/core/api/apiClient";
import { getApiLanguage } from "@/core/utils/language";

export const getTeachersApi = async (params = {}) => {

    const { lang = "fa", ...queryParams } = params

    const response = await apiClient.get("/teacher", {
        params: {
            ...queryParams,
            lang: getApiLanguage(lang)
        }
    })

    return response.data
}

export const getTeacherByIdApi = async (id , params) => {
 const response = await apiClient.get(`/teacher/${id}`, {
    params
 })

 return response.data
}