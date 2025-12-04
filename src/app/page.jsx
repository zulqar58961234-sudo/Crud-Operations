import Image from "next/image";
import SignupPage from "./signup/page";
import StuData from "./studentData/page";
import Dashboard from "./dashboard/page";
import { LogIn } from "./actions/login";
import LoginPage from "./login/page";

export default function Home() {
  return (
  <main>
    <LoginPage />
  </main>
  )
}
