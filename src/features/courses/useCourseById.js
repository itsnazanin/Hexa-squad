import { useQuery } from "@tanstack/react-query";
import { getCourseByIdApi } from "@/core/services/api/courses.api";

export const useCourseById = ( courseId , lang = "FA" ) => {
    return useQuery({
        queryKey: [
            "course",
            courseId,
            lang
        ],

        queryFn: () => {
            if(!courseId){
                throw new Error("course id is required")
            }

            return getCourseByIdApi(courseId , lang)
        },

        enabled: Boolean(courseId)
    })
}