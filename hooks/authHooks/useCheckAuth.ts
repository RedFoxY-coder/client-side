import { $isAuthorized, $isLoading, $user, checkAuthEvent } from "@/stores/userStore";
import { useUnit } from "effector-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
export function useCheckAuth() {
    const router = useRouter()
    const pathname = usePathname()

    const [checkAuth, isAuthorized, user] = useUnit([checkAuthEvent, $isAuthorized, $user])

     useEffect(() => {
        checkAuth()
      }, [checkAuth])
      
     useEffect(() => {
        if(isAuthorized != null){
    if (isAuthorized && pathname == '/welcome') {
      const stackId = user?.firstStackId ? user.firstStackId : -1
      console.log(stackId)
      router.replace(`/stacks/${stackId}`)
    }
    if(!isAuthorized && pathname.startsWith('/stacks')) {
         router.replace('/welcome')
    }
}
  }, [isAuthorized, user])
}