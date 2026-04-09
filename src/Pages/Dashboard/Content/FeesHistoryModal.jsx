// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const FeesHistoryModal = ({ student, onClose }) => {
  const axiosSecure = useAxiosSecure();

  const { data: history = [] } = useQuery({
    queryKey: ["history", student?._id],
    enabled: !!student,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/fees/history/${student._id}`
      );
      return res.data;
    },
  });

  return (
    <AnimatePresence>
      {student && (
        <motion.div
          className="fixed inset-0 bg-black/40 flex justify-center items-center"
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-800 p-5 rounded-xl w-[90%] max-w-lg"
          >
            <h2 className="text-lg font-bold mb-4">
              {student.name} - Payment History
            </h2>

            <div className="space-y-2 max-h-75 overflow-y-auto">
              {history.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between border p-2 rounded"
                >
                  <p>
                    {item.month} {item.year}
                  </p>

                  <p
                    className={
                      item.status === "paid"
                        ? "text-green-500"
                        : "text-red-500"
                    }
                  >
                    {item.status}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={onClose}
              className="mt-4 btn btn-sm bg-red-500 text-white"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FeesHistoryModal;