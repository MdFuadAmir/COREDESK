// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

const UserViewModal = ({ isOpen, onClose, user }) => {
  if (!user) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.8, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 40 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-800 w-[90%] max-w-md rounded-xl p-5 shadow-2xl"
          >
            <div className="text-right">
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-red-500"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col items-center gap-3 mt-2 dark:text-gray-200">
              <img
                src={user.photoURL}
                className="w-20 h-20 rounded-full"
              />

              <h2 className="text-lg font-bold dark:text-white">
                {user.name}
              </h2>

              <p className="text-sm text-gray-500">{user.email}</p>

              <div className="mt-3 w-full text-sm space-y-2">
                <p>
                  <span className="font-semibold">Status:</span>{" "}
                  {user.status}
                </p>
                <p>
                  <span className="font-semibold">Role:</span>{" "}
                  {user.role}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default UserViewModal;