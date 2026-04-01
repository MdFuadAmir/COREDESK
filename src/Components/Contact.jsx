// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Contact = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    toast.success("Message sent successfully 🚀");
    reset();
  };

  return (
    <section className="relative py-32 px-6 overflow-hidden bg-linear-to-bl 
      from-slate-100 via-teal-50 to-slate-200  dark:bg-linear-to-bl 
      dark:from-[#020617] dark:via-[#0b1c1c] dark:to-[#071313] transition-colors duration-500">

      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center transition-colors duration-500">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-slate-100">
            Get in Touch
          </h2>

          <p className="mt-6 text-slate-600 dark:text-slate-400">
            Have questions or need support? Send us a message and we’ll get back to you as soon as possible.
          </p>

          {/* Info */}
          <div className="mt-8 space-y-4 text-sm">

            <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
              <FaMapMarkerAlt className="text-teal-600" />
              <span>Kushtia, Bangladesh</span>
            </div>

            <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
              <FaEnvelope className="text-teal-600" />
              <span>support@coredesk.com</span>
            </div>

            <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
              <FaPhoneAlt className="text-teal-600" />
              <span>+880 1705470131</span>
            </div>

          </div>
        </motion.div>

        {/* FORM */}
        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="
            p-8 rounded-3xl
            bg-slate-50/80 dark:bg-[#0f1f1f]/70
            backdrop-blur-xl
            border border-slate-200/50 dark:border-slate-800
            shadow-lg space-y-5
          "
        >

          {/* Name */}
          <input
            {...register("name", { required: true })}
            placeholder="Your Name"
            className="w-full p-3 rounded-xl 
            bg-white/70 dark:bg-slate-800 
            border border-slate-200 dark:border-slate-700 
            text-slate-800 dark:text-slate-100
            placeholder:text-slate-400 dark:placeholder:text-slate-500
            outline-none focus:ring-2 focus:ring-teal-500 text-sm"
          />

          {/* Email */}
          <input
            {...register("email", { required: true })}
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-xl 
            bg-white/70 dark:bg-slate-800 
            border border-slate-200 dark:border-slate-700 
            text-slate-800 dark:text-slate-100
            placeholder:text-slate-400 dark:placeholder:text-slate-500
            outline-none focus:ring-2 focus:ring-teal-500 text-sm"
          />

          {/* Message */}
          <textarea
            {...register("message", { required: true })}
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded-xl 
            bg-white/70 dark:bg-slate-800 
            border border-slate-200 dark:border-slate-700 
            text-slate-800 dark:text-slate-100
            placeholder:text-slate-400 dark:placeholder:text-slate-500
            outline-none focus:ring-2 focus:ring-teal-500 text-sm"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-teal-600 text-white font-medium hover:bg-teal-700 transition"
          >
            Send Message
          </button>

        </motion.form>

      </div>
    </section>
  );
};

export default Contact;