// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const NoticeModal = ({ isOpen, onClose, onSubmit }) => {
  const [form, setForm] = useState({
    title: "",
    message: "",
    target: "all",
    class: "",
    batch: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/40 flex justify-center items-center"
          onClick={onClose}
        >
          <motion.form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-800 p-5 rounded-xl w-[90%] max-w-md space-y-3"
          >
            <h2 className="font-bold text-lg">Create Notice</h2>

            <input
              placeholder="Title"
              className="input input-bordered w-full"
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <textarea
              placeholder="Message"
              className="textarea textarea-bordered w-full"
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
            />

            <select
              className="select select-bordered w-full"
              onChange={(e) =>
                setForm({ ...form, target: e.target.value })
              }
            >
              <option value="all">All</option>
              <option value="class">Class</option>
              <option value="batch">Batch</option>
            </select>

            <button className="btn btn-sm bg-blue-500 text-white w-full">
              Submit
            </button>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NoticeModal;