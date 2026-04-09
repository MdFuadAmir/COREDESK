import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import useRole from "../../../Hooks/useRole";
import DashboardTitle from "../../../Utils/DashboardTitle";
import Loading from "../../../Components/Loading";
import { toast } from "react-toastify";
import { FaTrash } from "react-icons/fa";

const Exams = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { role, roleLoading } = useRole();

  const [formData, setFormData] = useState({
    title: "",
    className: "",
    batch: "",
    subject: "",
    date: "",
    totalMarks: "",
  });

  // 📥 GET EXAMS
  const { data: exams = [], isLoading } = useQuery({
    queryKey: ["exams"],
    queryFn: async () => {
      const res = await axiosSecure.get("/exams");
      return res.data || [];
    },
  });

  // ➕ CREATE EXAM
  const createMutation = useMutation({
    mutationFn: async (data) => {
      return axiosSecure.post("/exams", data);
    },
    onSuccess: () => {
      toast.success("Exam Created ✅");
      queryClient.invalidateQueries(["exams"]);
      setFormData({
        title: "",
        className: "",
        batch: "",
        subject: "",
        date: "",
        totalMarks: "",
      });
    },
    onError: () => toast.error("Failed ❌"),
  });

  // ❌ DELETE EXAM
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return axiosSecure.delete(`/exams/${id}`);
    },
    onSuccess: () => {
      toast.success("Deleted ✅");
      queryClient.invalidateQueries(["exams"]);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate(formData);
  };

  if (isLoading || roleLoading) return <Loading />;

  return (
    <motion.div className="p-4 md:p-8">
      <DashboardTitle title="Exams" subTitle="Manage exams easily" />

      {/* ➕ CREATE EXAM (Admin/Moderator only) */}
      {(role === "admin" || role === "moderator") && (
        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-3 gap-3 mt-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow"
        >
          <input
            placeholder="Exam Title (Mid, Final)"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="input input-bordered"
          />

          <input
            placeholder="Class"
            value={formData.className}
            onChange={(e) =>
              setFormData({ ...formData, className: e.target.value })
            }
            className="input input-bordered"
          />

          <input
            placeholder="Batch"
            value={formData.batch}
            onChange={(e) =>
              setFormData({ ...formData, batch: e.target.value })
            }
            className="input input-bordered"
          />

          <input
            placeholder="Subject"
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
            className="input input-bordered"
          />

          <input
            type="date"
            value={formData.date}
            onChange={(e) =>
              setFormData({ ...formData, date: e.target.value })
            }
            className="input input-bordered"
          />

          <input
            type="number"
            placeholder="Total Marks"
            value={formData.totalMarks}
            onChange={(e) =>
              setFormData({ ...formData, totalMarks: e.target.value })
            }
            className="input input-bordered"
          />

          <button className="btn btn-primary col-span-full">
            Create Exam
          </button>
        </form>
      )}

      {/* 📊 EXAM LIST */}
      <div className="mt-8 overflow-x-auto bg-white dark:bg-gray-800 rounded-xl shadow">
        <table className="table w-full">
          <thead className="bg-gray-200 dark:bg-gray-700">
            <tr>
              <th>Title</th>
              <th>Class</th>
              <th>Batch</th>
              <th>Subject</th>
              <th>Date</th>
              <th>Marks</th>
              {(role === "admin" || role === "moderator") && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {exams.map((exam) => (
              <tr key={exam._id}>
                <td>{exam.title}</td>
                <td>{exam.className}</td>
                <td>{exam.batch}</td>
                <td>{exam.subject}</td>
                <td>{exam.date}</td>
                <td>{exam.totalMarks}</td>

                {(role === "admin" || role === "moderator") && (
                  <td>
                    <button
                      onClick={() => deleteMutation.mutate(exam._id)}
                      className="btn btn-xs bg-red-500 text-white"
                    >
                      <FaTrash />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default Exams;