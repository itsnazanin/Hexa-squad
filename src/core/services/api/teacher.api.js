import { apiClient } from "@/core/api/apiClient";

export const getTeachersApi = async (params) => {
    const response = await apiClient.get("/teacher", {
        params
    })

    return response.data
}

export const getTeacherByIdApi = async (id , params) => {
 const response = await apiClient.get(`/teacher/${id}`, {
    params
 })

 return response.data
}