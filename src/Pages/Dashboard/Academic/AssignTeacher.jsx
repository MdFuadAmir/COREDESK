import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaPlus, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import AssignTeacherSkeleton from "../../../Skeleton/AssignTeacherSkeleton";

const AssignTeacher = () => {
  const queryClient = useQueryClient();
  const axiosSecure = useAxiosSecure();
  const [selectedClassId, setSelectedClassId] = useState("");

  const [form, setForm] = useState({
    teacher: "",
    className: "",
    subject: "",
    batch: "",
  });

  const token = localStorage.getItem("token");

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  // FETCH
  const { data: teachers = [] } = useQuery({
    queryKey: ["teachers"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users?role=teacher", { headers });
      return res.data;
    },
  });

  const { data: classes = [] } = useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      const res = await axiosSecure.get("/classes", { headers });
      return res.data;
    },
  });
  const { data: subjects = [] } = useQuery({
    queryKey: ["subjects", selectedClassId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/subjects?classId=${selectedClassId}`);
      return res.data;
    },
    enabled: !!selectedClassId,
  });
  const { data: batches = [] } = useQuery({
    queryKey: ["batches", selectedClassId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/batches?classId=${selectedClassId}`);
      return res.data;
    },
    enabled: !!selectedClassId,
  });

  const { data: assignments = [] } = useQuery({
    queryKey: ["assignments"],
    queryFn: async () => {
      const res = await axiosSecure.get("/assignments", { headers });
      return res.data;
    },
  });

  // ADD
  const addMutation = useMutation({
    mutationFn: async (data) => {
      const res = await axiosSecure.post("/assignments", data, { headers });
      return res.data;
    },
    onSuccess: () => {
      toast.success("Assigned successfully");
      queryClient.invalidateQueries({ queryKey: ["assignments"] });

      setForm({
        teacher: "",
        className: "",
        subject: "",
        batch: "",
      });

      setSelectedClassId("");
    },
  });

  const handleAdd = () => {
    if (!form.teacher || !form.className || !form.subject || !form.batch) {
      return toast.error("Fill all fields!");
    }

    addMutation.mutate({
      teacherId: form.teacher,
      classId: form.className,
      subjectId: form.subject,
      batchId: form.batch,
    });
  };

  // DELETE
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.delete(`/assignments/${id}`, { headers });
    },
    onSuccess: () => {
      toast.success("Deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["assignments"] });
    },
  });
  const isLoading = !teachers.length || !classes.length || !assignments.length;

  if (isLoading) return <AssignTeacherSkeleton />;
  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen text-gray-800">
      <h1 className="text-2xl font-bold mb-6 text-gray-900">Assign Teacher</h1>

      {/* FORM */}
      <div className="grid md:grid-cols-4 gap-4 bg-white p-5 rounded-xl shadow border border-gray-200">
        {/* TEACHER */}
        <select
          className="border p-2 rounded-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={form.teacher}
          onChange={(e) => setForm({ ...form, teacher: e.target.value })}
        >
          <option value="">Select Teacher</option>
          {teachers.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </select>

        {/* CLASS */}
        <select
          className="border p-2 rounded-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={form.className}
          onChange={(e) => {
            const classId = e.target.value;

            setForm({
              ...form,
              className: classId,
              subject: "",
              batch: "",
            });

            setSelectedClassId(classId); // ✅ FIX
          }}
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* SUBJECT */}
        <select
          className="border p-2 rounded-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={form.subject}
          onChange={(e) =>
            setForm({ ...form, subject: e.target.value, batch: "" })
          }
        >
          <option value="">Select Subject</option>
          {subjects.map((s) => (
            <option key={s._id} value={s._id}>
              {s.subject}
            </option>
          ))}
        </select>

        {/* BATCH */}
        <select
          className="border p-2 rounded-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={form.batch}
          onChange={(e) => setForm({ ...form, batch: e.target.value })}
          disabled={!form.subject}
        >
          <option value="">Select Batch</option>
          {batches.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      {/* BUTTON */}
      <button
        onClick={handleAdd}
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md flex items-center gap-2 transition"
      >
        <FaPlus /> Assign
      </button>

      {/* TABLE */}
      <div className="mt-10 bg-white rounded-xl shadow border border-gray-200 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3">Teacher</th>
              <th className="p-3">Class</th>
              <th className="p-3">Subject</th>
              <th className="p-3">Batch</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {assignments.map((item) => (
              <motion.tr
                key={item._id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-3 text-gray-800">{item.teacher?.name}</td>
                <td className="p-3 text-gray-800">{item.class?.name}</td>
                <td className="p-3 text-gray-800">{item.subject?.subject}</td>
                <td className="p-3 text-gray-800">{item.batch?.name}</td>
                <td className="p-3">
                  <button
                    onClick={() => deleteMutation.mutate(item._id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTrash />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssignTeacher;
