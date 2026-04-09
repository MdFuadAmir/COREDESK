import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FaEye } from "react-icons/fa";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import Loading from "../../../Components/Loading";
import FeesHistoryModal from "./FeesHistoryModal";


const ManageFees = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [selectedStudent, setSelectedStudent] = useState(null);

  const { data: students = [], isLoading } = useQuery({
    queryKey: ["fees"],
    queryFn: async () => {
      const res = await axiosSecure.get("/fees/summary");
      return res.data;
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id }) => {
      return axiosSecure.patch(`/fees/pay/${id}`, {
        method: "offline",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["fees"]);
    },
  });

  if (isLoading) return <Loading />;

  return (
    <div className="p-4 md:p-8">
      <h2 className="text-xl font-bold mb-6">💰 Fees Management</h2>

      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-xl shadow">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Student</th>
              <th>Total Paid</th>
              <th>Total Due</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student,) => (
              <motion.tr
                key={student._id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <td>
                  <p>{student.name}</p>
                  <p className="text-xs text-gray-500">
                    {student.email}
                  </p>
                </td>

                <td className="text-green-500">
                  ৳ {student.totalPaid}
                </td>

                <td className="text-red-500">
                  ৳ {student.totalDue}
                </td>

                <td>
                  <span
                    className={`badge ${
                      student.totalDue > 0
                        ? "badge-error"
                        : "badge-success"
                    }`}
                  >
                    {student.totalDue > 0 ? "Due" : "Paid"}
                  </span>
                </td>

                <td className="flex gap-2">
                  <button
                    onClick={() => setSelectedStudent(student)}
                    className="btn btn-xs bg-blue-500 text-white"
                  >
                    <FaEye /> View
                  </button>

                  {student.totalDue > 0 && (
                    <button
                      onClick={() =>
                        updateMutation.mutate({ id: student._id })
                      }
                      className="btn btn-xs bg-green-500 text-white"
                    >
                      Mark Paid
                    </button>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <FeesHistoryModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />
    </div>
  );
};

export default ManageFees;