import { stackService } from '@/services/StackService'
import { useUnit } from 'effector-react'
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { $user } from '@/stores/userStore'

export function useUpdateStack() {
  const [user] =  useUnit([$user])
  const queryClient = useQueryClient()
  const updateStack = useMutation({
    mutationFn:
      stackService.updateStack,
    onSuccess: (data) => {
      const oldData =
        queryClient.getQueryData(
          stackService.getStacks(user?.userId)
            .queryKey
        )
      if (oldData) {
        queryClient.setQueryData(
          stackService.getStacks(user?.userId)
            .queryKey,
          oldData.map((item) =>
            item.id === data.id ?
              {
                ...item,
                name: data.name,
              }
            : item
          )
        )
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: [
          stackService.baseUrl,
        ],
      })
    },
  })
  return updateStack
}
