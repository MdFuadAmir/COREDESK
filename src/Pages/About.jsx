// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router";

const teachers = [
  {
    name: "Md. Rahman",
    role: "Founder & Director",
    img: "https://i.pravatar.cc/150?img=12",
    desc: "10+ years of experience in education management and student mentoring.",
  },
  {
    name: "Sadia Islam",
    role: "Senior Math Teacher",
    img: "https://i.pravatar.cc/150?img=32",
    desc: "Expert in Mathematics with a strong track record of student success.",
  },
  {
    name: "Arif Hossain",
    role: "Science Instructor",
    img: "https://i.pravatar.cc/150?img=45",
    desc: "Passionate about teaching physics and chemistry with practical methods.",
  },
];

const About = () => {
    const navigate = useNavigate();
  return (
    <div className="bg-slate-100 dark:bg-gray-900 text-slate-800 dark:text-slate-200 transition-colors duration-500">
      {/* 🌊 Hero */}
      <section className="py-24 text-center relative overflow-hidden">
        <div className="absolute w-125 h-125 bg-teal-400/20 blur-[120px] rounded-full -top-37.5 -left-37.5" />

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold"
        >
          About <span className="text-teal-500">CoreDesk</span>
        </motion.h1>

        <p className="max-w-2xl mx-auto mt-6 text-slate-600 dark:text-slate-400">
          CoreDesk is a modern coaching management platform designed to simplify
          student management, academic tracking, and communication in one
          powerful dashboard.
        </p>
      </section>

      {/* 📌 About Content */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Our mission is to empower coaching centers with smart digital tools
            that streamline daily operations. From managing students and
            teachers to tracking performance and attendance, CoreDesk brings
            everything into one place.
          </p>

          <h2 className="text-3xl font-bold mt-8 mb-4">Our Vision</h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            We aim to revolutionize the education management system by providing
            scalable, user-friendly, and modern SaaS solutions tailored for
            coaching institutes and schools.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="rounded-2xl bg-white dark:bg-gray-800 shadow-xl p-6 border border-slate-200 dark:border-gray-700"
        >
          <h3 className="text-xl font-semibold mb-4">Why Choose CoreDesk?</h3>

          <ul className="space-y-3 text-slate-600 dark:text-slate-400">
            <li>✔ Smart Dashboard for all roles</li>
            <li>✔ Real-time attendance & tracking</li>
            <li>✔ Easy communication system</li>
            <li>✔ Modern UI with dark/light mode</li>
            <li>✔ Scalable for small to large institutes</li>
          </ul>
        </motion.div>
      </section>

      {/* 📊 Stats */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Students", value: "1200+" },
            { label: "Teachers", value: "50+" },
            { label: "Batches", value: "100+" },
            { label: "Success Rate", value: "95%" },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-xl bg-slate-100 dark:bg-gray-900 border border-slate-200 dark:border-gray-700"
            >
              <h3 className="text-2xl font-bold text-teal-500">{item.value}</h3>
              <p className="text-slate-600 dark:text-slate-400">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 👨‍🏫 Team Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Meet Our Experts
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {teachers.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-gray-700 text-center"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-24 h-24 mx-auto rounded-full mb-4"
              />
              <h3 className="text-lg font-semibold">{t.name}</h3>
              <p className="text-teal-500 text-sm">{t.role}</p>
              <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">
                {t.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 📞 CTA */}
      <section className="py-20 text-center bg-slate-200 dark:bg-gray-800">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Transform Your Coaching?
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Join CoreDesk today and experience the future of coaching management.
        </p>

        <button onClick={() => navigate("/register")} className="px-6 py-3 bg-teal-500 text-white rounded-xl hover:bg-teal-600 transition shadow-lg">
          Get Started
        </button>
      </section>
    </div>
  );
};

export default About;
