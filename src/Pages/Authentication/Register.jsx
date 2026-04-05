import { useForm } from "react-hook-form";
import SocialLogin from "./SocialLogin";
import { toast } from "react-toastify";
import FloatingInput from "../../Utils/FloatingInput";
import { NavLink, useLocation, useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";
import useAxios from "../../Hooks/useAxios";
import { useState } from "react";
import axios from "axios";
import { FaRegUser } from "react-icons/fa";

const Register = () => {
  const { signup, updateUserProfile } = useAuth();
  const [isUploading, setIsUploading] = useState(false);
  const [profilePic, setProfilePic] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location?.state?.from || "/";
  const axiosPublic = useAxios();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // 🖼️ IMAGE UPLOAD
  const handleUploadeImage = async (e) => {
    const image = e.target.files[0];
    if (!image) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append("image", image);
    const imageUploadUrl = `https://api.imgbb.com/1/upload?key=${
      import.meta.env.VITE_image_upload_key
    }`;
    const res = await axios.post(imageUploadUrl, formData);
    setProfilePic(res?.data?.data?.display_url);
    setIsUploading(false);
  };

  // 🚀 SUBMIT
  const onSubmit = async (data) => {
    try {
      const result = await signup(data?.email, data?.password);

      const user = result.user;

      const userInfo = {
        name: data?.name,
        email: user?.email,
        role: "student",
        status: "verified",
        photoURL: profilePic,
        createdAt: new Date(),
        lastLogin: new Date(),
      };
     

      const userRes = await axiosPublic.post("/users", userInfo);

      if (userRes?.data?.insertedId || userRes?.data?.success) {
        
        toast.success("Your Account has been created");
      } else {
        toast.success("User already exists");
      }

      await updateUserProfile({
        displayName: data?.name,
        photoURL: profilePic || "",
      });
     console.log("userInfo", userInfo);

      toast.success("Profile updated");

      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-100 dark:bg-[#0b1c1c] py-24">
      {/* 🌊 BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-teal-400/30 blur-[120px] rounded-full"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-teal-500/20 blur-[140px] rounded-full"></div>
      </div>

      {/* CARD */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-2xl backdrop-blur-xl bg-white/80 dark:bg-gray-800/70 border border-slate-200 dark:border-gray-700 shadow-2xl">
        {/* HEADER */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
            Create Account
          </h2>
          <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">
            Join CoreDesk
          </p>
        </div>

        {/* 🖼️ PROFILE */}
        <div className="flex flex-col items-center gap-2 mb-4 relative">
          {profilePic ? (
            <img
              src={profilePic}
              alt=""
              className="w-20 h-20 rounded-full object-cover border-2 border-teal-500"
            />
          ) : (
            <FaRegUser className="w-20 h-20 p-4 rounded-full bg-slate-300 dark:bg-gray-700 text-slate-600 dark:text-gray-300" />
          )}

          <label className="cursor-pointer text-xs text-teal-600">
            {isUploading ? "Uploading..." : "Upload Photo"}
            <input
              type="file"
              onChange={handleUploadeImage}
              className="hidden"
            />
          </label>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <FloatingInput
            label="Full Name"
            name="name"
            register={register}
            required
          />
          {errors?.name && (
            <p className="text-red-400 text-sm">Name is required</p>
          )}

          <FloatingInput
            label="Email"
            name="email"
            type="email"
            register={register}
            required
          />
          {/* ERROR */}
          {errors?.email && (
            <p className="text-red-400 text-sm">Email is required</p>
          )}

          <FloatingInput
            label="Password"
            name="password"
            type="password"
            register={register}
            required
            minLength={6}
          />

          {errors?.password && (
            <p className="text-red-400 text-sm">
              Password must be at least 6 characters
            </p>
          )}

          {/* BUTTON */}
          <button
            disabled={isUploading || !profilePic}
            type="submit"
            className={`w-full py-2.5 rounded-lg font-medium text-white transition shadow-md ${
              isUploading ? "bg-gray-400" : "bg-teal-600 hover:bg-teal-700"
            }`}
          >
            {isUploading ? "Please wait..." : "Register"}
          </button>
        </form>

        {/* DIVIDER */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-slate-300 dark:bg-gray-600"></div>
          <span className="text-xs text-slate-500">OR</span>
          <div className="flex-1 h-px bg-slate-300 dark:bg-gray-600"></div>
        </div>

        {/* SOCIAL */}
        <SocialLogin />

        {/* FOOTER */}
        <p className="text-sm text-center mt-6 text-slate-500">
          Already have an account?{" "}
          <NavLink to="/login" className="text-teal-600 hover:underline">
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Register;
