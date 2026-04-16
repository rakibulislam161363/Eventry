import Image from "next/image"
import Link from "next/link"
import SignInOut from "./auth/signinOut"
function Navber() {
  return (
    <nav>
    <div className="container flex justify-between items-center py-4">
      <div className="nav-brand">
        <Link href="/">
          <Image height={50} width={50} src="/logo.png" alt="Eventry" className="h-11.25 rounded-full" />
        </Link>
      </div>

      <ul className="flex gap-4 text-[#9C9C9C]">
        <li><SignInOut /></li>
        <li>About</li>
        <li>Contact Us</li>
      </ul>
    </div>
  </nav>
  )
}

export default Navber
