import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import useRole from "../../../Hooks/useRole";
import DashboardTitle from "../../../Utils/DashboardTitle";
import Loading from "../../../Components/Loading";
import { toast } from "react-toastify";

const Attendance = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { role, roleLoading } = useRole();

  const [selectedClass, setSelectedClass] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("");
  const [attendanceData, setAttendanceData] = useState([]);

  // ================= CLASS =================
  const { data: classes = [] } = useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      const res = await axiosSecure.get("/classes");
      return res.data || [];
    },
  });

  // ================= BATCH =================
  const { data: batches = [] } = useQuery({
    queryKey: ["batches"],
    queryFn: async () => {
      const res = await axiosSecure.get("/batches");
      return res.data || [];
    },
  });

  // ================= STUDENTS =================
  const { data: students = [], isLoading: studentLoading } = useQuery({
    queryKey: ["students", selectedClass, selectedBatch],
    enabled: role === "teacher" && !!selectedClass && !!selectedBatch,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/students?class=${selectedClass}&batch=${selectedBatch}`
      );
      return res.data || [];
    },
  });

  // ================= REPORT =================
  const { data: reports = [], isLoading: reportLoading } = useQuery({
    queryKey: ["attendance-report"],
    enabled: role !== "teacher",
    queryFn: async () => {
      const res = await axiosSecure.get("/attendance");
      return res.data || [];
    },
  });

  // ================= SAVE =================
  const attendanceMutation = useMutation({
    mutationFn: async (data) => {
      return axiosSecure.post("/attendance", data);
    },
    onSuccess: () => {
      toast.success("Attendance Saved ✅");
      queryClient.invalidateQueries(["attendance-report"]);
      setAttendanceData([]);
    },
    onError: () => toast.error("Failed ❌"),
  });

  // ================= MARK =================
  const handleMark = (studentId, status) => {
    const filtered = attendanceData.filter(
      (s) => s.studentId !== studentId
    );

    setAttendanceData([...filtered, { studentId, status }]);
  };

  // ================= SUBMIT =================
  const handleSubmit = () => {
    if (!selectedClass || !selectedBatch) {
      return toast.error("Select class & batch");
    }

    if (attendanceData.length === 0) {
      return toast.error("Mark attendance first");
    }

    attendanceMutation.mutate({
      className: selectedClass,
      batch: selectedBatch,
      records: attendanceData,
      date: new Date(),
    });
  };

  if (roleLoading || studentLoading || reportLoading)
    return <Loading />;

  return (
    <motion.div className="p-4 md:p-8">
      <DashboardTitle
        title="Attendance"
        subTitle="Manage attendance easily"
      />

      {/* 🔽 FILTER (UPDATED SELECT) */}
      <div className="flex gap-3 mt-6">
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="input input-bordered"
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c._id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={selectedBatch}
          onChange={(e) => setSelectedBatch(e.target.value)}
          className="input input-bordered"
        >
          <option value="">Select Batch</option>
          {batches.map((b) => (
            <option key={b._id} value={b.name}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      {/* 👨‍🏫 TEACHER VIEW */}
      {role === "teacher" && (
        <div className="mt-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Take Attendance</h2>

          <table className="table w-full">
            <thead>
              <tr>
                <th>Name</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {students.map((stu) => {
                const marked = attendanceData.find(
                  (s) => s.studentId === stu._id
                );

                return (
                  <tr key={stu._id}>
                    <td>{stu.name}</td>

                    <td className="flex gap-2">
                      <button
                        onClick={() =>
                          handleMark(stu._id, "present")
                        }
                        className={`btn btn-xs ${
                          marked?.status === "present"
                            ? "bg-green-700"
                            : "bg-green-500"
                        } text-white`}
                      >
                        Present
                      </button>

                      <button
                        onClick={() =>
                          handleMark(stu._id, "absent")
                        }
                        className={`btn btn-xs ${
                          marked?.status === "absent"
                            ? "bg-red-700"
                            : "bg-red-500"
                        } text-white`}
                      >
                        Absent
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <button
            onClick={handleSubmit}
            disabled={attendanceMutation.isPending}
            className="btn btn-primary mt-4"
          >
            {attendanceMutation.isPending
              ? "Saving..."
              : "Submit Attendance"}
          </button>
        </div>
      )}

      {/* 👨‍💼 ADMIN / MODERATOR VIEW */}
      {role !== "teacher" && (
        <div className="mt-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Attendance Reports</h2>

          <table className="table w-full">
            <thead>
              <tr>
                <th>Class</th>
                <th>Batch</th>
                <th>Date</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((rep) => (
                <tr key={rep._id}>
                  <td>{rep.className}</td>
                  <td>{rep.batch}</td>
                  <td>
                    {new Date(rep.date).toLocaleDateString()}
                  </td>
                  <td>{rep.records?.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
};

export default Attendance;