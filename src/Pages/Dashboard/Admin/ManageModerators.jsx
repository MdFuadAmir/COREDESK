import { FaEye, FaBan, FaTrash } from "react-icons/fa";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import DashboardTitle from "../../../Utils/DashboardTitle";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useState } from "react";
import WarningModal from "../../../Utils/WarningModal";
import WarningButton from "../../../Utils/WarningButton";
import { toast } from "react-toastify";
import UserViewModal from "../../../Utils/UserViewModal";
import useRole from "../../../Hooks/useRole";
import TableSearch from "../../../Utils/TableSearch";
import ModeratorSkeleton from "../../../Skeleton/ModeratorSkeleton";

const ManageStudents = () => {
  const queryClient = useQueryClient();
  const axiosSecure = useAxiosSecure();
  const [selectedModerator, setSelectedModerator] = useState(null);
  const [warningUser, setWarningUser] = useState(null);
  const { role, roleLoading } = useRole();
  const [searchText, setSearchText] = useState("");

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

  const { data: moderator = [], isLoading } = useQuery({
    queryKey: ["moderator"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users?role=moderator");
      const data = res.data;
      if (Array.isArray(data)) return data;
      if (Array.isArray(data?.data)) return data.data;
      return [];
    },
  });

  const filteredStudents = moderator.filter((moderator) => {
    const text = searchText.toLowerCase();

    return (
      moderator.name?.toLowerCase().includes(text) ||
      moderator.email?.toLowerCase().includes(text) ||
      moderator.role?.toLowerCase().includes(text) ||
      String(moderator.class || "")
        .toLowerCase()
        .includes(text) ||
      String(moderator.batch || "")
        .toLowerCase()
        .includes(text)
    );
  });

  const roleMutation = useMutation({
    mutationFn: async ({ id, role }) => {
      return axiosSecure.patch(`/users/role/${id}`, { role });
    },
    onSuccess: () => queryClient.invalidateQueries(["moderator"]),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => axiosSecure.delete(`/users/${id}`),
    onSuccess: () => queryClient.invalidateQueries(["moderator"]),
  });

  // 🔹 Block / Unblock
  const statusMutation = useMutation({
    mutationFn: async ({ id, status }) => {
      return axiosSecure.patch(`/users/status/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["moderator"]);
    },
  });

  if (isLoading || roleLoading) {
  return (
    <div className="p-4 md:p-8">
      <DashboardTitle
        title={"Manage Moderator"}
        subTitle={"Manage all moderator easily"}
      />
      <ModeratorSkeleton />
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
        title={"Manage Moderator"}
        subTitle={"Manage all moderator easily"}
      />
      <div className="mt-8">
        <TableSearch onSearch={setSearchText} />
      </div>

      {/* TABLE */}
      <div className="mt-8 overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl">
        <table className="table w-full">
          <thead className="bg-slate-200 dark:bg-gray-700 text-sm md:text-base dark:text-white">
            <tr>
              <th className="px-4 py-3">Moderators</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map((moderat, i) => (
              <motion.tr
                key={moderat._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-b hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={moderat.photoURL}
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full"
                  />
                  <div>
                    <p className="dark:text-gray-200">{moderat.name}</p>
                    <p className="text-xs text-gray-500">{moderat.email}</p>
                  </div>
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`text-[10px] md:text-xs px-2 py-1 rounded ${
                      moderat.status === "blocked"
                        ? "badge badge-error"
                        : "badge badge-success"
                    }`}
                  >
                    {moderat.status}
                  </span>
                </td>

                <td className="dark:text-gray-300 px-4 py-3">10</td>

                <td className="px-4 py-3 dark:text-gray-300">
                  {role === "admin" ? (
                    <select
                      defaultValue={moderat.role}
                      onChange={(e) =>
                        roleMutation.mutate({
                          id: moderat._id,
                          role: e.target.value,
                        })
                      }
                      className="px-2 py-1  text-xs"
                    >
                      <option>student</option>
                      <option>teacher</option>
                      <option>moderator</option>
                      <option>admin</option>
                    </select>
                  ) : (
                    moderat.role
                  )}
                </td>

                <td className="flex gap-2">
                  <button
                    onClick={() => setSelectedModerator(moderat)}
                    className="text-xs px-2 py-1 bg-blue-500 text-white rounded flex items-center gap-1"
                  >
                    <FaEye /> View
                  </button>

                  {/* <WarningButton onClick={() => setWarningUser(moderator)} /> */}
                  <WarningButton onClick={() => setWarningUser(moderat)} />

                  <button
                    onClick={() =>
                      statusMutation.mutate({
                        id: moderat._id,
                        status:
                          moderat.status === "blocked" ? "verified" : "blocked",
                      })
                    }
                    className={`text-[10px] md:text-xs px-2 py-1 rounded flex items-center gap-1 ${
                      moderat.status === "blocked"
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    <FaBan />
                    {moderat.status === "blocked" ? "Unblock" : "Block"}
                  </button>

                  {role === "admin" && (
                    <button
                      onClick={() => deleteMutation.mutate(moderat._id)}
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
        isOpen={!!selectedModerator}
        onClose={() => setSelectedModerator(null)}
        user={selectedModerator}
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
