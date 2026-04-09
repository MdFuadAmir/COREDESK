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
import TableSearch from "../../../Utils/TableSearch";
import useRole from "../../../Hooks/useRole";
import AdminSkeleton from "../../../Skeleton/AdminSkeleton";

const ManageAdmins = () => {
  const queryClient = useQueryClient();
  const axiosSecure = useAxiosSecure();
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [warningUser, setWarningUser] = useState(null);
  const [searchText, setSearchText] = useState("");
  const { role, roleLoading } = useRole();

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

  const { data: admins = [], isLoading } = useQuery({
    queryKey: ["moderator"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users?role=admin");
      const data = res.data;
      if (Array.isArray(data)) return data;
      if (Array.isArray(data?.data)) return data.data;
      return [];
    },
  });

  const filteredAdmins = admins.filter((admins) => {
    const text = searchText.toLowerCase();

    return (
      admins.name?.toLowerCase().includes(text) ||
      admins.email?.toLowerCase().includes(text) ||
      admins.role?.toLowerCase().includes(text) ||
      String(admins.class || "")
        .toLowerCase()
        .includes(text) ||
      String(admins.batch || "")
        .toLowerCase()
        .includes(text)
    );
  });

  const roleMutation = useMutation({
    mutationFn: async ({ id, role }) => {
      return axiosSecure.patch(`/users/role/${id}`, { role });
    },
    onSuccess: () => queryClient.invalidateQueries(["admin"]),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => axiosSecure.delete(`/users/${id}`),
    onSuccess: () => queryClient.invalidateQueries(["admin"]),
  });

  // 🔹 Block / Unblock
  const statusMutation = useMutation({
    mutationFn: async ({ id, status }) => {
      return axiosSecure.patch(`/users/status/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["admin"]);
    },
  });

  if (isLoading || roleLoading) {
    return (
      <div className="p-4 md:p-8">
        <DashboardTitle
          title={"Manage Admin"}
          subTitle={"Manage all admin easily"}
        />
        <AdminSkeleton />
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
        title={"Manage Admin"}
        subTitle={"Manage all admin easily"}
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
            {filteredAdmins.map((admin, i) => (
              <motion.tr
                key={admin._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-b hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="px-4 py-3 flex items-center gap-3">
                  <img
                    src={admin.photoURL}
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full"
                  />
                  <div>
                    <p className="dark:text-gray-200">{admin.name}</p>
                    <p className="text-xs text-gray-500">{admin.email}</p>
                  </div>
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`text-[10px] md:text-xs px-2 py-1 rounded ${
                      admin.status === "blocked"
                        ? "badge badge-error"
                        : "badge badge-success"
                    }`}
                  >
                    {admin.status}
                  </span>
                </td>

                <td className="dark:text-gray-300 px-4 py-3">10</td>

                <td className="px-4 py-3 dark:text-gray-300">
                  {role === "admin" ? (
                    <select
                      defaultValue={admin.role}
                      onChange={(e) =>
                        roleMutation.mutate({
                          id: admin._id,
                          role: e.target.value,
                        })
                      }
                      className="px-2 py-1  text-xs"
                    >
                      <option>admin</option>
                      <option>student</option>
                      <option>teacher</option>
                      <option>moderator</option>
                      <option>admin</option>
                    </select>
                  ) : (
                    admin.role
                  )}
                </td>

                <td className="flex gap-2">
                  <button
                    onClick={() => setSelectedAdmin(admin)}
                    className="text-xs px-2 py-1 bg-blue-500 text-white rounded flex items-center gap-1"
                  >
                    <FaEye /> View
                  </button>

                  <WarningButton onClick={() => setWarningUser(admin)} />

                  <button
                    onClick={() =>
                      statusMutation.mutate({
                        id: admin._id,
                        status:
                          admin.status === "blocked" ? "verified" : "blocked",
                      })
                    }
                    className={`text-[10px] md:text-xs px-2 py-1 rounded flex items-center gap-1 ${
                      admin.status === "blocked"
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    <FaBan />
                    {admin.status === "blocked" ? "Unblock" : "Block"}
                  </button>

                  {role === "admin" && (
                    <button
                      onClick={() => deleteMutation.mutate(admin._id)}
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
        isOpen={!!selectedAdmin}
        onClose={() => setSelectedAdmin(null)}
        user={selectedAdmin}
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

export default ManageAdmins;
