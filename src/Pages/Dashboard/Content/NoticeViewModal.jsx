// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

const NoticeViewModal = ({ notice, onClose }) => {
  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          className="fixed inset-0 bg-black/40 flex justify-center items-center"
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-800 p-5 rounded-xl w-[90%] max-w-md"
          >
            <h2 className="text-lg font-bold">{notice.title}</h2>

            <p className="mt-2 text-gray-600 dark:text-gray-300">
              {notice.message}
            </p>

            <p className="mt-3 text-xs text-gray-400">
              {new Date(notice.createdAt).toLocaleString()}
            </p>

            <button
              onClick={onClose}
              className="btn btn-sm bg-red-500 text-white mt-4"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NoticeViewModal;