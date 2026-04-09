import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import useRole from "../../../Hooks/useRole";
import DashboardTitle from "../../../Utils/DashboardTitle";
import Loading from "../../../Components/Loading";
import { toast } from "react-toastify";

// 🎯 Grade System
const getGrade = (marks) => {
  if (marks >= 80) return { grade: "A+", gpa: 5 };
  if (marks >= 70) return { grade: "A", gpa: 4 };
  if (marks >= 60) return { grade: "A-", gpa: 3.5 };
  if (marks >= 50) return { grade: "B", gpa: 3 };
  if (marks >= 40) return { grade: "C", gpa: 2 };
  if (marks >= 33) return { grade: "D", gpa: 1 };
  return { grade: "F", gpa: 0 };
};

const Results = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { role, roleLoading } = useRole();

  const [selectedExam, setSelectedExam] = useState("");
  const [marksData, setMarksData] = useState([]);

  // 📥 GET EXAMS
  const { data: exams = [], isLoading: examLoading } = useQuery({
    queryKey: ["exams"],
    queryFn: async () => {
      const res = await axiosSecure.get("/exams");
      return res.data || [];
    },
  });

  // 📥 GET STUDENTS
  const { data: students = [], isLoading: studentLoading } = useQuery({
    queryKey: ["students", selectedExam],
    enabled: role === "teacher" && selectedExam,
    queryFn: async () => {
      const res = await axiosSecure.get(`/students`);
      return res.data || [];
    },
  });

  // 📥 GET RESULTS (Admin)
  const { data: results = [], isLoading: resultLoading } = useQuery({
    queryKey: ["results"],
    enabled: role !== "teacher",
    queryFn: async () => {
      const res = await axiosSecure.get("/results");
      return res.data || [];
    },
  });

  // ➕ SAVE RESULT
  const resultMutation = useMutation({
    mutationFn: async (data) => {
      return axiosSecure.post("/results", data);
    },
    onSuccess: () => {
      toast.success("Result Submitted ✅");
      queryClient.invalidateQueries(["results"]);
    },
  });

  const handleMarks = (studentId, marks) => {
    const updated = marksData.filter((s) => s.studentId !== studentId);
    setMarksData([...updated, { studentId, marks: Number(marks) }]);
  };

  const handleSubmit = () => {
    resultMutation.mutate({
      examId: selectedExam,
      records: marksData,
    });
  };

  if (examLoading || studentLoading || resultLoading || roleLoading)
    return <Loading />;

  return (
    <motion.div className="p-4 md:p-8">
      <DashboardTitle title="Results" subTitle="Manage results easily" />

      {/* 🔽 SELECT EXAM */}
      <select
        value={selectedExam}
        onChange={(e) => setSelectedExam(e.target.value)}
        className="input input-bordered mt-4"
      >
        <option value="">Select Exam</option>
        {exams.map((ex) => (
          <option key={ex._id} value={ex._id}>
            {ex.title} - Class {ex.className}
          </option>
        ))}
      </select>

      {/* 👨‍🏫 TEACHER VIEW */}
      {role === "teacher" && selectedExam && (
        <div className="mt-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Input Marks</h2>

          <table className="table w-full">
            <thead>
              <tr>
                <th>Name</th>
                <th>Marks</th>
                <th>Grade</th>
              </tr>
            </thead>

            <tbody>
              {students.map((stu) => {
                const data = marksData.find(
                  (m) => m.studentId === stu._id
                );
                const gradeData = data ? getGrade(data.marks) : {};

                return (
                  <tr key={stu._id}>
                    <td>{stu.name}</td>

                    <td>
                      <input
                        type="number"
                        className="input input-bordered w-20"
                        onChange={(e) =>
                          handleMarks(stu._id, e.target.value)
                        }
                      />
                    </td>

                    <td>
                      {gradeData.grade || "-"} ({gradeData.gpa || "-"})
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <button
            onClick={handleSubmit}
            className="btn btn-primary mt-4"
          >
            Submit Result
          </button>
        </div>
      )}

      {/* 👨‍💼 ADMIN / MODERATOR VIEW */}
      {role !== "teacher" && (
        <div className="mt-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Results Overview</h2>

          <table className="table w-full">
            <thead>
              <tr>
                <th>Exam</th>
                <th>Total Students</th>
              </tr>
            </thead>

            <tbody>
              {results.map((res) => (
                <tr key={res._id}>
                  <td>{res.examId}</td>
                  <td>{res.records?.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
};

export default Results;