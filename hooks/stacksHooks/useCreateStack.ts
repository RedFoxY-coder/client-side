import { stackService } from '@/services/StackService'
import { $user } from '@/stores/userStore'
import { useRouter } from "next/navigation";
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { useUnit } from 'effector-react'


export function useCreateStack() {
  const [user] =  useUnit([$user])
    const router = useRouter()
  const queryClient = useQueryClient()

  const createStack = useMutation({
    mutationFn:
      stackService.createStack,
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: [
          stackService.baseUrl,
        ],
      })
    },
    onSuccess: () => {
      const stacks =  queryClient.getQueryData(
          stackService.getStacks(user?.userId)
            .queryKey
        )
      if(stacks) {
        router.replace(`/stacks/${stacks[stacks.length - 1].id}`)
      }
    }
  })

  return createStack
}
