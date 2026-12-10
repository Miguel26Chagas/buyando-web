import { Header } from "../components/ui/Header"
import { CardProduct } from "../components/CardProduct"
import { LoginBar } from "../components/ui/LoginBar"

import { useAuthStore } from "../stores/authStore"

export const Home = () => {
const isAuthenticated = useAuthStore(state => state.isAuthenticated)

    return(
        <div className="">
            {!isAuthenticated && <LoginBar /> }
            <Header />
            <main>
                <CardProduct />
            </main>
        </div>
    )
}