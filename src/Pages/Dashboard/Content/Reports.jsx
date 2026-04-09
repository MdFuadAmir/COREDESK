import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Reports = () => {
  const axiosSecure = useAxiosSecure();
  const [type, setType] = useState("students");
  const [filter, setFilter] = useState({
    class: "",
    batch: "",
  });

  const { data: reportData = [] } = useQuery({
    queryKey: ["reports", type, filter],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/reports?type=${type}&class=${filter.class}&batch=${filter.batch}`
      );
      return res.data;
    },
  });

  return (
    <div className="p-4 md:p-8 space-y-6">
      <h2 className="text-xl font-bold">📊 Reports</h2>

      {/* FILTER */}
      <div className="flex flex-wrap gap-3">
        <select
          onChange={(e) => setType(e.target.value)}
          className="select select-bordered"
        >
          <option value="students">Student Report</option>
          <option value="attendance">Attendance</option>
          <option value="results">Results</option>
          <option value="fees">Fees</option>
        </select>

        <input
          placeholder="Class"
          className="input input-bordered"
          onChange={(e) =>
            setFilter({ ...filter, class: e.target.value })
          }
        />

        <input
          placeholder="Batch"
          className="input input-bordered"
          onChange={(e) =>
            setFilter({ ...filter, batch: e.target.value })
          }
        />
      </div>

      {/* SUMMARY */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow">
          <p>Total</p>
          <h3 className="text-xl font-bold">
            {reportData.length}
          </h3>
        </div>

        {type === "fees" && (
          <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow">
            <p>Total Income</p>
            <h3 className="text-xl font-bold text-green-500">
              ৳{" "}
              {reportData.reduce(
                (sum, item) => sum + (item.amount || 0),
                0
              )}
            </h3>
          </div>
        )}
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-xl shadow">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>

              {type === "attendance" && <th>Status</th>}
              {type === "results" && <th>Marks</th>}
              {type === "fees" && <th>Amount</th>}
            </tr>
          </thead>

          <tbody>
            {reportData.map((item, i) => (
              <motion.tr
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <td>{item.name}</td>
                <td>{item.email}</td>

                {type === "attendance" && (
                  <td>{item.status}</td>
                )}

                {type === "results" && (
                  <td>{item.marks}</td>
                )}

                {type === "fees" && (
                  <td>৳ {item.amount}</td>
                )}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;