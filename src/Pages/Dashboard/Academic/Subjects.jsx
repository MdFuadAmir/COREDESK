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

const Subjects = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState("");

  const { register, handleSubmit, reset } = useForm();

  // ✅ Fetch Subject
  const { data: subjects = [], isLoading: subjectLoading } = useQuery({
    queryKey: ["subjects"],
    queryFn: async () => {
      const res = await axiosSecure.get("/subjects");
      return Array.isArray(res.data) ? res.data : [];
    },
  });
  // ✅ Fetch Classes
  const { data: classes = [], isLoading } = useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      const res = await axiosSecure.get("/classes-with-count");
      return res.data || [];
    },
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });
  // ✅ Fetch groups
  const { data: groups = [], isLoading: groupLoading } = useQuery({
    queryKey: ["groups"],
    queryFn: async () => {
      const res = await axiosSecure.get("/groups");
      return res.data || [];
    },
  });
  // ✅ ADD
  const addMutation = useMutation({
    mutationFn: (data) => axiosSecure.post("/subjects", data),
    onSuccess: () => {
      toast.success("Subject added");
      queryClient.invalidateQueries(["subjects"]);
      setOpen(false);
      reset();
    },
  });

  // ✅ UPDATE
  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => axiosSecure.patch(`/subjects/${id}`, data),
    onSuccess: () => {
      toast.success("Updated");
      queryClient.invalidateQueries(["subjects"]);
      setOpen(false);
      setEditData(null);
      reset();
    },
  });

  // ✅ DELETE
  const deleteMutation = useMutation({
    mutationFn: (id) => axiosSecure.delete(`/subjects/${id}`),
    onSuccess: () => {
      toast.success("Deleted");
      queryClient.invalidateQueries(["subjects"]);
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
  const handleEdit = (sub) => {
    setEditData(sub);
    setOpen(true);
    reset({
      subject: sub.subject,
      classId: sub.classId?.toString(),
      groupId: sub.groupId?.toString(),
    });
  };

  // 🔍 SEARCH
  const filteredSubjects = subjects.filter((sub) =>
    // `${sub.subject} ${sub.classInfo?.[0]?.name} ${sub.groupInfo?.[0]?.name}`
    `${sub.subject} ${sub.classInfo?.[0]?.name || ""} ${sub.groupInfo?.[0]?.name || ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  if (isLoading || subjectLoading || groupLoading) {
    return <SubjectsSkeleton />;
  }
  return (
    <div className="p-4 md:p-8">
      <DashboardTitle
        title={"Manage Subjects"}
        subTitle={"manage your subjects easyli"}
      />
      <div className="flex flex-col md:flex-row gap-4 mt-4">
        <input
          type="text"
          placeholder="Search subject..."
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
          className="bg-blue-600 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2"
        >
          <FaPlus /> Add Subject
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Total Subjects</p>
          <h2 className="text-xl font-bold dark:text-white">
            {subjects.length}
          </h2>
        </div>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {filteredSubjects.map((sub, i) => (
          <motion.div
            key={sub._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-lg"
          >
            <h2 className="text-lg font-bold dark:text-white">{sub.subject}</h2>
            <p className="text-sm text-gray-500">
              Class: {sub.classInfo?.[0]?.name || "N/A"}
            </p>

            <p className="text-sm text-gray-500">
              Group: {sub.groupInfo?.[0]?.name || "N/A"}
            </p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEdit(sub)}
                className="bg-yellow-500 text-white px-3 py-1 rounded flex items-center gap-1 text-xs"
              >
                <FaEdit /> Edit
              </button>

              <button
                onClick={() => deleteMutation.mutate(sub._id)}
                className="bg-red-500 text-white px-3 py-1 rounded flex items-center gap-1 text-xs"
              >
                <FaTrash /> Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* EMPTY */}
      {filteredSubjects.length === 0 && (
        <div className="text-center mt-10 text-gray-500">
          No subjects found 😢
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
                {editData ? "Update Subject" : "Add Subject"}
              </h2>

              <form onSubmit={handleSubmit(onSubmit)}>
                <input
                  {...register("subject")}
                  placeholder="Subject Name"
                  className="border p-2 w-full mb-3 rounded dark:bg-gray-700 dark:text-white"
                  required
                />

                <select
                  {...register("classId")}
                  className="border p-2 w-full mb-3 rounded dark:bg-gray-700 dark:text-white"
                  required
                >
                  <option value="">Select Class</option>
                  {classes.map((cls) => (
                    <option key={cls._id} value={cls._id}>
                      {cls.name}
                    </option>
                  ))}
                </select>
                <select
                  {...register("groupId")}
                  className="border p-2 w-full mb-3 rounded dark:bg-gray-700 dark:text-white"
                  required
                >
                  <option value="">Select Group</option>
                  {groups.map((g) => (
                    <option key={g._id} value={g._id}>
                      {g.name}
                    </option>
                  ))}
                </select>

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

export default Subjects;
