import { auth } from "@/firebase/firebaseConfig"
import { signOut } from "firebase/auth"
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime"

export const Deconnexion = async (router: AppRouterInstance) => {
    await signOut(auth)
    localStorage.removeItem("user")
    router.push("/login")
}