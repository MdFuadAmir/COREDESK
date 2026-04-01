// components/auth/SocialLogin.jsx
import { FaGoogle, FaGithub } from "react-icons/fa";
import { toast } from "react-toastify";

const SocialLogin = () => {
  const handleGoogle = () => {
    console.log("Google login");
    toast.success('login success')
  };

  const handleGithub = () => {
    console.log("Github login");
    toast.success('login success')
  };

  return (
    <div className="flex flex-col gap-3 mt-4">
      <button
        onClick={handleGoogle}
        className="flex items-center justify-center gap-2 border py-2 rounded-lg hover:bg-gray-100 transition"
      >
        <FaGoogle /> Continue with Google
      </button>

      <button
        onClick={handleGithub}
        className="flex items-center justify-center gap-2 border py-2 rounded-lg hover:bg-gray-100 transition"
      >
        <FaGithub /> Continue with GitHub
      </button>
    </div>
  );
};

export default SocialLogin;