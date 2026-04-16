import LogoutButton from "@/auth/LogoutButton";
import ToggleTheme from "@/features/theme/ToggleTheme";
import { useUser } from "@clerk/react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const {isSignedIn} = useUser()
  return (
    <header>
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
            <Link className="navbar-brand" to="/">
                College CMS
            </Link>

            <div className="ms-auto">
                <span className="me-2"><ToggleTheme /></span>

                {!isSignedIn && <Link className="btn btn-outline-light me-2 btn-sm" to="/sign-in">
                  Login
                </Link>}

                {!isSignedIn &&<Link className="btn btn-outline-success btn-sm" to="/sign-up">
                  Register
                </Link>}

                {isSignedIn && <LogoutButton />}
            </div>
         </nav>
    </header>
  );
}