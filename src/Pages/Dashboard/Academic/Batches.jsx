import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { toast } from "react-toastify";
import DashboardTitle from "../../../Utils/DashboardTitle";
import SubjectsSkeleton from "../../../Skeleton/SubjectsSkeleton";

const Batches = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState("");

  const { register, handleSubmit, reset } = useForm();

  const { data: users = [],isLoading:studentLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return res.data;
    },
  });

  // ✅ FETCH CLASSES
  const { data: classes = [],isLoading:classLoading } = useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      const res = await axiosSecure.get("/classes");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  // ✅ FETCH
  const { data: batches = [],isLoading:batchLoading } = useQuery({
    queryKey: ["batches"],
    queryFn: async () => {
      const res = await axiosSecure.get("/batches");
      return Array.isArray(res.data) ? res.data : [];
    },
  });

  // ✅ ADD
  const addMutation = useMutation({
    mutationFn: (data) => axiosSecure.post("/batches", data),
    onSuccess: () => {
      toast.success("Batch added");
      queryClient.invalidateQueries(["batches"]);
      setOpen(false);
      reset();
    },
  });

  // ✅ UPDATE
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => axiosSecure.patch(`/batches/${id}`, data),
    onSuccess: () => {
      toast.success("Updated");
      queryClient.invalidateQueries(["batches"]);
      setOpen(false);
      setEditData(null);
      reset();
    },
  });

  // ✅ DELETE
  const deleteMutation = useMutation({
    mutationFn: (id) => axiosSecure.delete(`/batches/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      queryClient.invalidateQueries(["batches"]);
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
  const handleEdit = (batch) => {
    setEditData(batch);
    setOpen(true);
    reset({
      name: batch.name,
      classId: batch.classId,
      shift: batch.shift,
      startTime: batch.startTime,
      endTime: batch.endTime,
    });
  };

  // 🔍 SEARCH
  const filteredBatches = batches.filter((batch) =>
    `${batch.name} ${batch.classInfo?.[0]?.name} ${batch.shift}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const getBatchStudentCount = (batchId) => {
    return users.filter((u) => u.batchId?.toString() === batchId?.toString())
      .length;
  };

  if(studentLoading || batchLoading || classLoading){
    return <SubjectsSkeleton/>
  }
  return (
    <div className="p-4 md:p-8">
      <DashboardTitle
        title={"Manage Batches"}
        subTitle={"manage your all batches easyli"}
      />
      <div className="flex flex-col md:flex-row pt-4 gap-4">
        <input
          type="text"
          placeholder="Search batch..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 rounded-lg border dark:bg-gray-800 dark:text-white"
        />

        <button
          onClick={() => {
            setOpen(true);
            setEditData(null);
            reset({});
          }}
          className="bg-blue-600 text-white px-3 py-2 rounded-lg flex items-center gap-2 justify-center"
        >
          <FaPlus /> Add Batch
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Total Batches</p>
          <h2 className="text-xl font-bold dark:text-white">
            {batches.length}
          </h2>
        </div>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {filteredBatches.map((batch, i) => (
          <motion.div
            key={batch._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-lg"
          >
            <h2 className="text-lg font-bold dark:text-white">{batch.name}</h2>

            {/* <p className="text-sm text-gray-500">Class: {batch.className}</p> */}
            <p className="text-sm text-gray-500">
              Class: {batch.classInfo?.[0]?.name || "N/A"}
            </p>
            <p className="text-sm text-gray-500">Shift: {batch.shift}</p>
            <p className="text-sm text-gray-500">
              Start Time: {batch.startTime}
            </p>
            <p className="text-sm text-gray-500">End Time: {batch.endTime}</p>

            <p className="dark:text-gray-400">
              Students: {getBatchStudentCount(batch._id)}
            </p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEdit(batch)}
                className="bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1 text-xs"
              >
                <FaEdit /> Edit
              </button>

              <button
                onClick={() => deleteMutation.mutate(batch._id)}
                className="bg-red-500 text-white px-3 py-1 rounded flex items-center gap-1 text-xs"
              >
                <FaTrash /> Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* EMPTY */}
      {filteredBatches.length === 0 && (
        <div className="text-center mt-10 text-gray-500">
          No batches found 😢
        </div>
      )}

      {/* MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl w-80"
            >
              <h2 className="text-lg font-bold mb-4 dark:text-white">
                {editData ? "Update Batch" : "Add Batch"}
              </h2>

              <form onSubmit={handleSubmit(onSubmit)}>
                <select
                  {...register("classId")}
                  className="border p-2 w-full mb-3 rounded dark:bg-gray-700 dark:text-white"
                  required
                >
                  <option value="">Select Class</option>
                  {classes.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  {...register("name")}
                  placeholder="Batch Name"
                  className="border p-2 w-full mb-3 rounded dark:bg-gray-700 dark:text-white"
                  required
                />
                <input
                  {...register("shift")}
                  placeholder="Shift"
                  className="border p-2 w-full mb-3 rounded dark:bg-gray-700 dark:text-white"
                  required
                />
                <input
                  {...register("startTime")}
                  placeholder="3.00- 6.00"
                  className="border p-2 w-full mb-3 rounded dark:bg-gray-700 dark:text-white"
                  required
                />
                <input
                  {...register("endTime")}
                  placeholder="3.00- 6.00"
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

export default Batches;
