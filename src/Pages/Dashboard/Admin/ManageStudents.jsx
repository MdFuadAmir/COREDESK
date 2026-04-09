// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useState } from "react";
import { FaEye, FaBan, FaTrash } from "react-icons/fa";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import DashboardTitle from "../../../Utils/DashboardTitle";
import Loading from "../../../Components/Loading";
import WarningButton from "../../../Utils/WarningButton";
import WarningModal from "../../../Utils/WarningModal";
import UserViewModal from "../../../Utils/UserViewModal";
import useRole from "../../../Hooks/useRole";
import TableSearch from "../../../Utils/TableSearch";
import StudentTableSkeleton from "../../../Skeleton/StudentTableSkeleton";

const ManageStudents = () => {
  const queryClient = useQueryClient();
  const axiosSecure = useAxiosSecure();

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [warningUser, setWarningUser] = useState(null);
  const { role, roleLoading } = useRole();
  const [searchText, setSearchText] = useState("");

  // track selected class per row (important)
  const [classMap, setClassMap] = useState({});

  // ================== DATA FETCH ==================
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

  const { data: classes = [] } = useQuery({
    queryKey: ["classes"],
    queryFn: async () => (await axiosSecure.get("/classes")).data || [],
  });

  const { data: batches = [] } = useQuery({
    queryKey: ["batches"],
    queryFn: async () => (await axiosSecure.get("/batches")).data || [],
  });

  // ================== MUTATIONS ==================
  const classBatchMutation = useMutation({
    mutationFn: async ({ id, classId, batchId }) => {
      return axiosSecure.patch(`/users/class-batch/${id}`, {
        classId,
        batchId,
      });
    },
    onSuccess: () => {
      toast.success("Updated ✅");
      queryClient.invalidateQueries(["students"]);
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

  const statusMutation = useMutation({
    mutationFn: async ({ id, status }) => {
      return axiosSecure.patch(`/users/status/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["students"]);
    },
  });

  // ================== SEARCH ==================
  const filteredStudents = students.filter((student) => {
    const text = searchText.toLowerCase();

    return (
      student.name?.toLowerCase().includes(text) ||
      student.email?.toLowerCase().includes(text) ||
      student.role?.toLowerCase().includes(text)
    );
  });


    if (isLoading || roleLoading) {
    return (
      <div className="p-4 md:p-8">
        <DashboardTitle
          title={"Manage Teachers"}
          subTitle={"Manage all teachers easily"}
        />
        <StudentTableSkeleton />
      </div>
    );
  }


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

      <div className="mt-8">
        <TableSearch onSearch={setSearchText} />
      </div>

      {/* TABLE */}
      <div className="mt-8 overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl">
        <table className="table w-full">
          <thead className="bg-slate-200 dark:bg-gray-700 text-sm md:text-base dark:text-white">
            <tr>
              <th>Student</th>
              <th>Status</th>
              <th>Class</th>
              <th>Batch</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((student, i) => {
              const selectedClassId =
                classMap[student._id] || student.classId || "";

              const filteredBatches = batches.filter(
                (b) => b.classId?.toString() === selectedClassId?.toString(),
              );

              return (
                <motion.tr
                  key={student._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b hover:bg-gray-50 dark:hover:bg-gray-700 dark:text-gray-200"
                >
                  {/* STUDENT */}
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

                  {/* STATUS */}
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

                  {/* CLASS */}
                  <td className="px-4 py-3">
                    <select
                      value={selectedClassId}
                      onChange={(e) => {
                        const classId = e.target.value;

                        setClassMap((prev) => ({
                          ...prev,
                          [student._id]: classId,
                        }));

                        classBatchMutation.mutate({
                          id: student._id,
                          classId,
                          batchId: "",
                        });
                      }}
                    >
                      <option value="">Select Class</option>
                      {classes.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </td>

                  {/* BATCH */}
                  <td className="px-4 py-3">
                    <select
                      value={student.batchId || ""}
                      onChange={(e) =>
                        classBatchMutation.mutate({
                          id: student._id,
                          classId: selectedClassId,
                          batchId: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Batch</option>

                      {filteredBatches.map((b) => (
                        <option key={b._id} value={b._id}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </td>

                  {/* ROLE */}
                  <td className="px-4 py-3">
                    {role === "admin" ? (
                      <select
                        defaultValue={student.role}
                        onChange={(e) =>
                          roleMutation.mutate({
                            id: student._id,
                            role: e.target.value,
                          })
                        }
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

                  {/* ACTIONS */}
                  <td className="flex gap-2">
                    <button onClick={() => setSelectedStudent(student)}>
                      <FaEye />
                    </button>

                    <WarningButton onClick={() => setWarningUser(student)} />

                    <button
                      onClick={() =>
                        statusMutation.mutate({
                          id: student._id,
                          status:
                            student.status === "blocked"
                              ? "verified"
                              : "blocked",
                        })
                      }
                    >
                      <FaBan />
                    </button>

                    {role === "admin" && (
                      <button
                        onClick={() => deleteMutation.mutate(student._id)}
                      >
                        <FaTrash />
                      </button>
                    )}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* MODALS */}
      <UserViewModal
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
        user={selectedStudent}
      />

      <WarningModal
        isOpen={!!warningUser}
        onClose={() => setWarningUser(null)}
        onSubmit={(message) => {
          axiosSecure.post("/warnings", {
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
