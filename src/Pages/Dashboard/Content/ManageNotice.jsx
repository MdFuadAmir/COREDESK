import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaEye, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import NoticeModal from "./NoticeModal";
import NoticeViewModal from "./NoticeViewModal";

const ManageNotice = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [openModal, setOpenModal] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);

  const { data: notices = [] } = useQuery({
    queryKey: ["notices"],
    queryFn: async () => {
      const res = await axiosSecure.get("/notices");
      return res.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data) => {
      return axiosSecure.post("/notices", data);
    },
    onSuccess: () => {
      toast.success("Notice Created ✅");
      queryClient.invalidateQueries(["notices"]);
      setOpenModal(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return axiosSecure.delete(`/notices/${id}`);
    },
    onSuccess: () => {
      toast.success("Deleted ✅");
      queryClient.invalidateQueries(["notices"]);
    },
  });

  return (
    <div className="p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">📢 Notice Board</h2>

        <button
          onClick={() => setOpenModal(true)}
          className="btn btn-sm bg-blue-500 text-white"
        >
          + Create Notice
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {notices.map((notice,) => (
          <motion.div
            key={notice._id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow"
          >
            <h3 className="font-semibold">{notice.title}</h3>

            <p className="text-sm text-gray-500 line-clamp-2">
              {notice.message}
            </p>

            <div className="flex justify-between mt-3 text-xs">
              <span className="badge badge-outline">
                {notice.target}
              </span>

              <span>
                {new Date(notice.createdAt).toLocaleDateString()}
              </span>
            </div>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => setSelectedNotice(notice)}
                className="btn btn-xs bg-blue-500 text-white"
              >
                <FaEye /> View
              </button>

              <button
                onClick={() => deleteMutation.mutate(notice._id)}
                className="btn btn-xs bg-red-500 text-white"
              >
                <FaTrash /> Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Create Modal */}
      <NoticeModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={(data) => createMutation.mutate(data)}
      />

      {/* View Modal */}
      <NoticeViewModal
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
      />
    </div>
  );
};

export default ManageNotice;