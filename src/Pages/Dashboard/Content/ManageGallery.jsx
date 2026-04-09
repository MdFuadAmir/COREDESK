import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaPlus, FaEdit, FaTrash, FaEye, FaEyeSlash } from "react-icons/fa";
import Loading from "../../../Components/Loading";
import DashboardTitle from "../../../Utils/DashboardTitle";
import { toast } from "react-toastify";

const ManageGallery = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [openModal, setOpenModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // 📦 GET DATA
  const { data: gallery = [], isLoading } = useQuery({
    queryKey: ["gallery"],
    queryFn: async () => {
      const res = await axiosSecure.get("/gallery");
      return res.data;
    },
  });

  // ➕ ADD / UPDATE
  const saveMutation = useMutation({
    mutationFn: async (data) => {
      if (editingItem) {
        return axiosSecure.patch(`/gallery/${editingItem._id}`, data);
      }
      return axiosSecure.post("/gallery", data);
    },
    onSuccess: () => {
      toast.success("Saved successfully ✅");
      queryClient.invalidateQueries(["gallery"]);
      setOpenModal(false);
      setEditingItem(null);
    },
  });

  // ❌ DELETE
  const deleteMutation = useMutation({
    mutationFn: async (id) => axiosSecure.delete(`/gallery/${id}`),
    onSuccess: () => {
      toast.success("Deleted successfully ❌");
      queryClient.invalidateQueries(["gallery"]);
    },
  });

  // 👁️ PUBLIC / PRIVATE
  const statusMutation = useMutation({
    mutationFn: async ({ id, status }) =>
      axiosSecure.patch(`/gallery/status/${id}`, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries(["gallery"]);
    },
  });

  if (isLoading) return <Loading />;

  return (
    <div className="p-4 md:p-8">
      <DashboardTitle
        title="Gallery Management"
        subTitle="Manage all events and images"
      />

      {/* ➕ ADD BUTTON */}
      <div className="flex justify-end mt-4">
        <button
          onClick={() => setOpenModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <FaPlus /> Add Event
        </button>
      </div>

      {/* 📸 GRID */}
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        {gallery.map((item) => (
          <motion.div
            key={item._id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden"
          >
            <img
              src={item.image}
              className="h-40 w-full object-cover"
            />

            <div className="p-4 space-y-2">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-xs text-gray-500">{item.date}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                <button
                  onClick={() => {
                    setEditingItem(item);
                    setOpenModal(true);
                  }}
                  className="bg-yellow-500 text-white px-2 py-1 rounded text-xs flex items-center gap-1"
                >
                  <FaEdit /> Edit
                </button>

                <button
                  onClick={() => deleteMutation.mutate(item._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded text-xs flex items-center gap-1"
                >
                  <FaTrash /> Delete
                </button>

                <button
                  onClick={() =>
                    statusMutation.mutate({
                      id: item._id,
                      status: item.status === "public" ? "private" : "public",
                    })
                  }
                  className="bg-gray-700 text-white px-2 py-1 rounded text-xs flex items-center gap-1"
                >
                  {item.status === "public" ? <FaEyeSlash /> : <FaEye />}
                  {item.status === "public" ? "Unpublish" : "Publish"}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 🧾 MODAL */}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-[90%] max-w-md">
            <h2 className="text-lg font-bold mb-4">
              {editingItem ? "Update Event" : "Add Event"}
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target;

                const data = {
                  title: form.title.value,
                  image: form.image.value,
                  date: form.date.value,
                  description: form.description.value,
                  status: "private",
                };

                saveMutation.mutate(data);
              }}
              className="space-y-3"
            >
              <input
                name="title"
                defaultValue={editingItem?.title}
                placeholder="Title"
                className="w-full border p-2 rounded"
              />

              <input
                name="image"
                defaultValue={editingItem?.image}
                placeholder="Image URL"
                className="w-full border p-2 rounded"
              />

              <input
                type="date"
                name="date"
                defaultValue={editingItem?.date}
                className="w-full border p-2 rounded"
              />

              <textarea
                name="description"
                defaultValue={editingItem?.description}
                placeholder="Description"
                className="w-full border p-2 rounded"
              />

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpenModal(false);
                    setEditingItem(null);
                  }}
                  className="px-3 py-1 bg-gray-400 text-white rounded"
                >
                  Cancel
                </button>

                <button className="px-3 py-1 bg-blue-600 text-white rounded">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageGallery;