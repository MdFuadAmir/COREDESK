import { useState } from "react";
import { useForm } from "react-hook-form";
import SocialLogin from "./SocialLogin";
import { toast } from "react-toastify";
import FloatingInput from "../../Utils/FloatingInput";
import { NavLink } from "react-router";

const Register = () => {
  const { register, handleSubmit, reset } = useForm();
  const [preview, setPreview] = useState(null);

  const onSubmit = (data) => {
    console.log("Register Data:", data);
    console.log("Profile Image:", data.profile[0]);
    toast.success("login success");
    reset();
    setPreview(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-100 dark:bg-gray-900">
      {/* 🌊 Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-125 h-125 bg-teal-400/30 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-40 -right-40 w-125 h-125 bg-teal-500/20 blur-[140px] rounded-full"></div>
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl backdrop-blur-xl bg-white/80 dark:bg-gray-800/70 border border-slate-200 dark:border-gray-700 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
            Create Account
          </h2>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
            Join CoreDesk Coaching Center
          </p>
        </div>

        {/* Profile Preview */}
        <div className="flex flex-col items-center mb-5">
          <div className="w-20 h-20 rounded-full border-2 border-teal-500 overflow-hidden bg-slate-200 dark:bg-gray-700 flex items-center justify-center">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-xs text-slate-500">No Image</span>
            )}
          </div>

          <label className="mt-3 cursor-pointer text-sm text-teal-600 hover:underline">
            Upload Profile Picture
            <input
              type="file"
              accept="image/*"
              {...register("profile")}
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <FloatingInput label="Full Name" name="name" register={register} />

          <FloatingInput
            label="Email"
            name="email"
            type="email"
            register={register}
          />

          <FloatingInput
            label="Password"
            name="password"
            type="password"
            register={register}
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg font-medium text-white bg-teal-600 hover:bg-teal-700 transition shadow-md hover:shadow-teal-500/30"
          >
            Register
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
          Already have an account?{" "}
          <NavLink to={'/login'} className="text-teal-600 cursor-pointer hover:underline">
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Register;
