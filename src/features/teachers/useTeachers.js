import { useQuery } from '@tanstack/react-query'
import { getTeachersApi } from '@/core/services/api/teacher.api'

export const useTeachers = (params) => {
  return useQuery({
    queryKey: ['teachers', params],
    queryFn: () => getTeachersApi(params),
  })
}