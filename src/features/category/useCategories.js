import { useQuery } from "@tanstack/react-query";
import { getCategoriesApi } from "@/core/services/api/category.api";

export const useCategories = (params) => {
    return useQuery({
        queryKey: ["categories", params],
        queryFn: () => getCategoriesApi(params)
    })
}