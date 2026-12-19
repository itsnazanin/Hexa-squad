import { useQuery } from "@tanstack/react-query";
import { getTeacherByIdApi } from "@/core/services/api/teacher.api";

export const useTeacherDetail = (id , params) => {
    return useQuery({
        queryKey: ['teacher-detail', id , params],
        queryFn: () => getTeacherByIdApi(id, params),
        enabled: Number.isInteger(id) && id > 0
    })
}