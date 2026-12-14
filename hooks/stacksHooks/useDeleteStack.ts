import { stackService } from '@/services/StackService'
import { $user } from '@/stores/userStore'
import { useMutation } from '@tanstack/react-query'
import { useQueryClient } from '@tanstack/react-query'
import { useUnit } from 'effector-react'
export function useDeleteStack() {
  const user = useUnit($user)
  console.log(user)
  const queryClient = useQueryClient()
  const deleteStack = useMutation({
    mutationFn:
      stackService.deleteStack,
    onSuccess: (id) => {
      const oldData =
        queryClient.getQueryData(
          stackService.getStacks(user?.userId)
            .queryKey
        )

      if (oldData) {
        queryClient.setQueryData(
          stackService.getStacks(user?.userId)
            .queryKey,
          oldData.filter(
            (item) => item.id != +id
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
  return deleteStack
}
