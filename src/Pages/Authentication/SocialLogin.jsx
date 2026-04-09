import { FcGoogle } from "react-icons/fc";
import { toast } from "react-toastify";
import useAuth from "../../Hooks/useAuth";
import { useLocation, useNavigate } from "react-router";
import useAxios from "../../Hooks/useAxios";

const SocialLogin = () => {
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location?.state?.from || "/";
  const axiosPublic = useAxios();

  const handleGoogleLogin = async () => {
    try {
      const result = await loginWithGoogle();
      const user = result.user;
     

      // Backend payload
      const userInfo = {
        name: user?.displayName,
        email: user?.email,
        role: "student",
        status: "verified",
        photoURL: user?.photoURL,
        createdAt: new Date(),
        lastLogin: new Date(),
      };

      // Send user to backend, but don't block navigate on error
      try {
        await axiosPublic.post("/users", userInfo);
      } catch {
        toast.error("User sync failed, but login successful");
      }
      toast.success("Login Success !!");
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message || "Login failed!");
    }
  };



  return (
    <div className="flex flex-col gap-3 mt-4">
      <button
        onClick={handleGoogleLogin}
        className="
    flex items-center justify-center gap-2 
    w-full py-2.5 rounded-lg font-medium
    border border-gray-300 dark:border-gray-600
    bg-white dark:bg-gray-800
    text-gray-700 dark:text-gray-200
    hover:bg-gray-100 dark:hover:bg-gray-700
    transition-all duration-200
    shadow-sm hover:shadow-md
  "
      >
        <FcGoogle />
        Continue with Google
      </button>
    </div>
  );
};

export default SocialLogin;
