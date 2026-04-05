import { useForm } from "react-hook-form";
import SocialLogin from "./SocialLogin";
import FloatingInput from "../../Utils/FloatingInput";
import { NavLink, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";
import useAuth from "../../Hooks/useAuth";
import useAxios from "../../Hooks/useAxios";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { login } = useAuth();
  const axiosPublic = useAxios();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location?.state?.from || "/";

  const onSubmit = async (data) => {
    try {
      // 🔐 Firebase login
      await login(data.email, data.password);

      // 📡 Update last login in DB (public endpoint OR backend verified endpoint)
      await axiosPublic.patch("/users/last-login", {
        email: data.email,
        lastLogin: new Date(),
      });

      toast.success("Login Successfully");

      // 🚀 Redirect after everything completes
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-100 dark:bg-gray-900 py-24">
      {/* 🌊 Background */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-125 h-125 bg-teal-400/30 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-40 -right-40 w-125 h-125 bg-teal-500/20 blur-[140px] rounded-full"></div>
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl backdrop-blur-xl bg-white/80 dark:bg-gray-800/70 border border-slate-200 dark:border-gray-700 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
            Welcome Back
          </h2>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
            Login to continue to CoreDesk
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <FloatingInput
            label="Email"
            name="email"
            type="email"
            register={register}
            validation={{
              required: "Email is required",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Invalid email format",
              },
            }}
          />
          {errors.email && (
            <p className="text-red-400 text-sm">{errors.email.message}</p>
          )}

          <FloatingInput
            label="Password"
            name="password"
            type="password"
            register={register}
            validation={{ required: "Password is required" }}
          />
          {errors.password && (
            <p className="text-red-400 text-sm">{errors.password.message}</p>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg font-medium text-white bg-teal-600 hover:bg-teal-700 transition shadow-md hover:shadow-teal-500/30"
          >
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-slate-300 dark:bg-gray-600"></div>
          <span className="text-xs text-slate-500 dark:text-gray-400">OR</span>
          <div className="flex-1 h-px bg-slate-300 dark:bg-gray-600"></div>
        </div>

        {/* Social Login */}
        <SocialLogin />

        {/* Footer */}
        <p className="text-sm text-center mt-6 text-slate-500 dark:text-gray-400">
          Don’t have an account?{" "}
          <NavLink
            to="/register"
            className="text-teal-600 cursor-pointer hover:underline"
          >
            Register
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;
