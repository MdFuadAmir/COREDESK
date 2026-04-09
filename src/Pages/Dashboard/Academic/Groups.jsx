import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { toast } from "react-toastify";
import DashboardTitle from "../../../Utils/DashboardTitle";
import GroupsSkeleton from "../../../Skeleton/GroupsSkeleton";

const Groups = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const { register, handleSubmit, reset } = useForm();

  // ✅ FETCH
  const { data: groups = [], isLoading } = useQuery({
    queryKey: ["groups"],
    queryFn: async () => {
      const res = await axiosSecure.get("/groups");
      return res.data || [];
    },
  });
  // ✅ ADD
  const addMutation = useMutation({
    mutationFn: (data) => axiosSecure.post("/groups", data),
    onSuccess: () => {
      toast.success("Group added");
      queryClient.invalidateQueries(["groups"]);
      setOpen(false);
      reset();
    },
  });
  // ✅ UPDATE
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => axiosSecure.patch(`/groups/${id}`, data),
    onSuccess: () => {
      toast.success("Updated");
      queryClient.invalidateQueries(["groups"]);
      setOpen(false);
      setEditData(null);
      reset();
    },
  });
  // ✅ DELETE
  const deleteMutation = useMutation({
    mutationFn: (id) => axiosSecure.delete(`/groups/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      queryClient.invalidateQueries(["groups"]);
    },
  });
  // ✅ SUBMIT
  const onSubmit = (data) => {
    if (editData) {
      updateMutation.mutate({ id: editData._id, data });
    } else {
      addMutation.mutate(data);
    }
  };
  // ✅ EDIT
  const handleEdit = (item) => {
    setEditData(item);
    setOpen(true);
    reset({ name: item.name });
  };
  if (isLoading) return <GroupsSkeleton />;

  return (
    <div className="p-4 md:p-8">
      <DashboardTitle
        title={"Manage Groups"}
        subTitle={"Science, Commerce, Arts manage easyli"}
      />

      <button
        onClick={() => {
          setOpen(true);
          setEditData(null);
          reset({});
        }}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
      >
        <FaPlus /> Add Group
      </button>

      {/* LIST */}
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        {groups.map((g, i) => (
          <motion.div
            key={g._id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow"
          >
            <h2 className="text-lg font-bold dark:text-white">{g.name}</h2>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEdit(g)}
                className="bg-yellow-500 text-white px-2 py-1 rounded text-xs"
              >
                <FaEdit />
              </button>

              <button
                onClick={() => deleteMutation.mutate(g._id)}
                className="bg-red-500 text-white px-2 py-1 rounded text-xs"
              >
                <FaTrash />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex justify-center items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl w-80 shadow-xl"
            >
              <h2 className="text-lg font-bold mb-4 dark:text-white">
                {editData ? "Update Group" : "Add Group"}
              </h2>

              <form onSubmit={handleSubmit(onSubmit)}>
                <input
                  {...register("name")}
                  placeholder="Group Name"
                  className="border p-2 w-full mb-3 rounded dark:bg-gray-700 dark:text-white"
                  required
                />

                <button className="bg-blue-600 text-white w-full py-2 rounded">
                  Save
                </button>
              </form>

              <button
                onClick={() => setOpen(false)}
                className="mt-3 text-red-500 w-full"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Groups;
