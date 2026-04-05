import { FaEye, FaBan, FaTrash, FaExclamationTriangle } from "react-icons/fa";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import DashboardTitle from "../../../Utils/DashboardTitle";
import Loading from "../../../Components/Loading";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import WarningButton from "../../../Utils/WarningButton";
import WarningModal from "../../../Utils/WarningModal";
import { toast } from "react-toastify";
import UserViewModal from "../../../Utils/UserViewModal";

const ManageStudents = () => {
  const queryClient = useQueryClient();
  const axiosSecure = useAxiosSecure();
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [warningUser, setWarningUser] = useState(null);

  const warningMutation = useMutation({
    mutationFn: async (data) => {
      return axiosSecure.post("/warnings", data);
    },
    onSuccess: () => {
      toast.success("Warning sent successfully ✅");
    },
    onError: () => {
      toast.error("Failed to send warning ❌");
    },
  });

  const { data: students = [], isLoading } = useQuery({
    queryKey: ["students"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users?role=student");
      const data = res.data;
      if (Array.isArray(data)) return data;
      if (Array.isArray(data?.data)) return data.data;
      return [];
    },
  });

  const roleMutation = useMutation({
    mutationFn: async ({ id, role }) => {
      return axiosSecure.patch(`/users/role/${id}`, { role });
    },
    onSuccess: () => queryClient.invalidateQueries(["students"]),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => axiosSecure.delete(`/users/${id}`),
    onSuccess: () => queryClient.invalidateQueries(["students"]),
  });

  // 🔹 Block / Unblock
  const statusMutation = useMutation({
    mutationFn: async ({ id, status }) => {
      return axiosSecure.patch(`/users/status/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["students"]);
    },
  });

  const userRole = "admin";

  if (isLoading) return <Loading />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-4 md:p-8"
    >
      <DashboardTitle
        title={"Manage Students"}
        subTitle={"Manage all students easily"}
      />

      {/* TABLE */}
      <div className="mt-8 overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl">
        <table className="table w-full">
          <thead className="bg-slate-200 dark:bg-gray-700 text-sm md:text-base dark:text-white">
            <tr>
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Class</th>
              <th className="px-4 py-3">Batch</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student, i) => (
              <motion.tr
                key={student._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-b hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={student.photoURL}
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full"
                  />
                  <div>
                    <p className="dark:text-gray-200">{student.name}</p>
                    <p className="text-xs text-gray-500">{student.email}</p>
                  </div>
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`text-[10px] md:text-xs px-2 py-1 rounded ${
                      student.status === "blocked"
                        ? "badge badge-error"
                        : "badge badge-success"
                    }`}
                  >
                    {student.status}
                  </span>
                </td>

                <td className="dark:text-gray-300 px-4 py-3">10</td>
                <td className="dark:text-gray-300 px-4 py-3">Batch-1</td>

                <td className="px-4 py-3 dark:text-gray-300">
                  {userRole === "admin" ? (
                    <select
                      defaultValue={student.role}
                      onChange={(e) =>
                        roleMutation.mutate({
                          id: student._id,
                          role: e.target.value,
                        })
                      }
                      className="border px-2 py-1 rounded text-xs"
                    >
                      <option>student</option>
                      <option>teacher</option>
                      <option>moderator</option>
                      <option>admin</option>
                    </select>
                  ) : (
                    student.role
                  )}
                </td>

                <td className="flex gap-2">
                  <button
                    onClick={() => setSelectedStudent(student)}
                    className="text-xs px-2 py-1 bg-blue-500 text-white rounded flex items-center gap-1"
                  >
                    <FaEye /> View
                  </button>
                  <WarningButton onClick={() => setWarningUser(student)} />

                  <button
                    onClick={() =>
                      statusMutation.mutate({
                        id: student._id,
                        status:
                          student.status === "blocked" ? "verified" : "blocked",
                      })
                    }
                    className={`text-[10px] md:text-xs px-2 py-1 rounded flex items-center gap-1 ${
                      student.status === "blocked"
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    <FaBan />
                    {student.status === "blocked" ? "Unblock" : "Block"}
                  </button>

                  {userRole === "admin" && (
                    <button
                      onClick={() => deleteMutation.mutate(student._id)}
                      className="text-xs px-2 py-1 bg-gray-700 text-white rounded flex items-center gap-1"
                    >
                      <FaTrash /> Delete
                    </button>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      <UserViewModal
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
        user={selectedStudent}
      />
      <WarningModal
        isOpen={!!warningUser}
        onClose={() => setWarningUser(null)}
        onSubmit={(message) => {
          warningMutation.mutate({
            userId: warningUser._id,
            message,
          });
          setWarningUser(null);
        }}
      />
    </motion.div>
  );
};

export default ManageStudents;
