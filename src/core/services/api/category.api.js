import { apiClient } from "@/core/api/apiClient";

export const getCategoriesApi = async (params) => {
    const response = await apiClient.get("/categories", {
        params
    })

    return response.data
}