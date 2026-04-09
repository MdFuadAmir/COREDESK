// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import DashboardTitle from "../../../Utils/DashboardTitle";
import ClassesSkeleton from "../../../Skeleton/ClassesSkeleton";

const Classes = () => {
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState("");
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  // ✅ FORM
  const { register, handleSubmit, reset } = useForm();

  const {
    data: classes = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      const res = await axiosSecure.get("/classes-with-count");
      return res.data || [];
    },
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  // ✅ ADD CLASS
  const addMutation = useMutation({
    mutationFn: (data) => axiosSecure.post("/classes", data),
    onSuccess: () => {
      toast.success("Class added");
      queryClient.invalidateQueries(["classes"]);
      setOpen(false);
      reset();
    },
    onError: () => toast.error("Add failed"),
  });

  // ✅ UPDATE CLASS
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => axiosSecure.patch(`/classes/${id}`, data),
    onSuccess: () => {
      toast.success("Updated");
      queryClient.invalidateQueries(["classes"]);
      setOpen(false);
      setEditData(null);
      reset();
    },
  });

  // ✅ DELETE CLASS
  const deleteMutation = useMutation({
    mutationFn: (id) => axiosSecure.delete(`/classes/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      queryClient.invalidateQueries(["classes"]);
      refetch();
    },
  });
  // ONSUBMIT
  const onSubmit = (data) => {
    const exists = classes.find(
      (c) => c.name.toLowerCase() === data.name.toLowerCase(),
    );
    if (exists && !editData) {
      return toast.error("Class already exists");
    }
    if (!data.name.trim()) {
      return toast.error("Class name required");
    }
    if (editData) {
      updateMutation.mutate({ id: editData._id, data });
    } else {
      addMutation.mutate(data);
    }
  };
  // ✅ EDIT CLICK
  const handleEdit = (cls) => {
    setEditData(cls);
    setOpen(true);
    reset({
      name: cls.name,
    });
  };

  // 🔍 SEARCH FILTER
  const filteredClasses = classes.filter((cls) =>
    `${cls.name} `.toLowerCase().includes(search.toLowerCase()),
  );

  // 📊 STATS
  const totalStudents = classes.reduce((sum, c) => sum + (c.students || 0), 0);

  if (isLoading) return <ClassesSkeleton />;

  return (
    <div className="p-4 md:p-8">
      {/* HEADER */}
      <div className="pb-4">
        <DashboardTitle
          title={"Manage Classes"}
          subTitle={"manage your classess easyli"}
        />
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search class..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 border-none focus:outline-none rounded bg-white dark:bg-gray-800 dark:text-white"
        />

        <button
          onClick={() => {
            setOpen(true);
            setEditData(null);
            reset({});
          }}
          className="bg-blue-600 text-white px-3 py-2 rounded flex items-center gap-2 justify-center"
        >
          <FaPlus /> Add Class
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Total Classes</p>
          <h2 className="text-xl font-bold dark:text-white">
            {classes.length}
          </h2>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Total Students</p>
          <h2 className="text-xl font-bold dark:text-white">{totalStudents}</h2>
        </div>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {filteredClasses.map((cls, i) => (
          <motion.div
            key={cls._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow"
          >
            <h2 className="text-lg font-bold dark:text-white">{cls.name}</h2>
            <p className="text-sm text-gray-500">Students: {cls.students}</p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEdit(cls)}
                className="bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1 text-xs"
              >
                <FaEdit /> Edit
              </button>

              <button
                onClick={() => deleteMutation.mutate(cls._id)}
                className="bg-red-500 text-white px-3 py-1 rounded flex items-center gap-1 text-xs"
              >
                <FaTrash /> Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* EMPTY */}
      {filteredClasses.length === 0 && (
        <div className="text-center mt-10 text-gray-500">
          No classes found 😢
        </div>
      )}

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
              className="bg-white dark:bg-gray-800 p-6 rounded-xl w-80"
            >
              <h2 className="text-lg font-bold mb-4 dark:text-white">
                {editData ? "Update Class" : "Add Class"}
              </h2>

              <form onSubmit={handleSubmit(onSubmit)}>
                <input
                  {...register("name")}
                  placeholder="Class Name"
                  className="border p-2 w-full mb-3 rounded dark:bg-gray-700 dark:text-white"
                  required
                />

                <button className="bg-blue-600 text-white w-full py-2 rounded">
                  {editData ? "Update" : "Add"}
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

export default Classes;
