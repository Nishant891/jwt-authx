"use client"
import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { useAtom } from "jotai"
import { userState } from "./auth/states/states"
import { useRouter } from "next/navigation"
import { logoutUser } from "./auth/functions/logoutUser"
import { checkCookies } from "./auth/functions/checkCookies"

const Home = () => {
  const router = useRouter();
  const [user, setUser] = useAtom(userState);

  const loadUser = async () => {
    const result = await checkCookies();
    setUser(result || { username: "", email: "" });
  }

  React.useEffect(() => {
    loadUser();
  }, []);

  const handleSignupClick = () => {
    router.push("/auth/signup");
  }
  const handleLoginClick = () => {
    router.push("/auth/login");
  }
  const handleLogoutClick = async () => {
    await logoutUser();
    await loadUser();
  }
  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>Click signup or login to continue authentication.</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Name : {user.username}</Label>
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Email : {user.email}</Label>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button size="md" variant="outline" onClick={handleSignupClick}>SignUp</Button>
        <Button size="md" onClick={handleLoginClick}>Login</Button>
        <Button size="md" variant="destructive" onClick={handleLogoutClick}>Logout</Button>
      </CardFooter>
    </Card>
  )
}
export default Home;
