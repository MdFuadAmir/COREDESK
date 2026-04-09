// import { useState } from "react";
// import { FaPlus } from "react-icons/fa";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import useAxiosSecure from "../../../Hooks/useAxiosSecure";
// import { toast } from "react-toastify";

// const days = ["Sat","Sun","Mon","Tue","Wed","Thu"];

// const createDefaultRows = () =>
//   Array.from({ length: 7 }, () => ({
//     startTime: "",
//     endTime: "",
//     days: days.reduce((acc, d) => {
//       acc[d] = { subject: "" };
//       return acc;
//     }, {}),
//   }));

// const Schedule = () => {
//   const axiosSecure = useAxiosSecure();
//   const queryClient = useQueryClient();

//   const [classId, setClassId] = useState("");
//   const [batchId, setBatchId] = useState("");
//   const [rows, setRows] = useState(createDefaultRows());

//   // ================= FETCH =================
//   const { data: classes = [] } = useQuery({
//     queryKey: ["classes"],
//     queryFn: async () => (await axiosSecure.get("/classes")).data,
//   });

//   const { data: batches = [] } = useQuery({
//     queryKey: ["batches", classId],
//     queryFn: async () =>
//       (await axiosSecure.get(`/batches?classId=${classId}`)).data,
//     enabled: !!classId,
//   });

//   const { data: subjects = [] } = useQuery({
//     queryKey: ["subjects", classId],
//     queryFn: async () =>
//       (await axiosSecure.get(`/subjects?classId=${classId}`)).data,
//     enabled: !!classId,
//   });

//   const { data: schedules = [] } = useQuery({
//     queryKey: ["schedules"],
//     queryFn: async () => (await axiosSecure.get("/schedules")).data,
//   });

//   // ================= MUTATION =================
//   const mutation = useMutation({
//     mutationFn: async (data) => axiosSecure.post("/schedules", data),
//     onSuccess: () => {
//       toast.success("Routine Created ✅");
//       queryClient.invalidateQueries(["schedules"]);
//       setRows(createDefaultRows());
//       setClassId("");
//       setBatchId("");
//     },
//   });

//   // ================= HANDLER =================
//   const handleChange = (i, field, value) => {
//     const updated = [...rows];
//     updated[i][field] = value;
//     setRows(updated);
//   };

//   const handleDayChange = (i, day, value) => {
//     const updated = [...rows];
//     updated[i].days[day].subject = value;
//     setRows(updated);
//   };

//   const handleSubmit = () => {
//     if (!classId || !batchId) {
//       return toast.error("Select class & batch");
//     }

//     mutation.mutate({ classId, batchId, routine: rows });
//   };

//   // ================= HELPER =================
//   const getClassName = (id) =>
//     classes.find((c) => c._id === id)?.name || "N/A";

//   const getBatchName = (id) =>
//     batches.find((b) => b._id === id)?.name || "N/A";

//   const getSubjectName = (id) =>
//     subjects.find((s) => s._id === id)?.subject || "N/A";

//   return (
//     <div className="p-4 md:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-white">

//       {/* TOP */}
//       <div className="flex flex-col md:flex-row gap-3 mb-6">
//         <select
//           value={classId}
//           onChange={(e) => {
//             setClassId(e.target.value);
//             setBatchId("");
//           }}
//           className="p-2 border rounded bg-white dark:bg-gray-800"
//         >
//           <option value="">Select Class</option>
//           {classes.map((c) => (
//             <option key={c._id} value={c._id}>
//               {c.name}
//             </option>
//           ))}
//         </select>

//         <select
//           value={batchId}
//           onChange={(e) => setBatchId(e.target.value)}
//           className="p-2 border rounded bg-white dark:bg-gray-800"
//         >
//           <option value="">Select Batch</option>
//           {batches.map((b) => (
//             <option key={b._id} value={b._id}>
//               {b.name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* GRID */}
//       <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-x-auto">
//         <div className="grid grid-cols-7 bg-gray-200 dark:bg-gray-700 p-2 text-sm font-semibold">
//           <div>Time</div>
//           {days.map((d) => (
//             <div key={d}>{d}</div>
//           ))}
//         </div>

//         {rows.map((row, i) => (
//           <div key={i} className="grid grid-cols-7 border-t p-2 gap-2">

//             <div className="flex flex-col gap-1">
//               <input
//                 type="time"
//                 onChange={(e) =>
//                   handleChange(i, "startTime", e.target.value)
//                 }
//                 className="border p-1 rounded"
//               />
//               <input
//                 type="time"
//                 onChange={(e) =>
//                   handleChange(i, "endTime", e.target.value)
//                 }
//                 className="border p-1 rounded"
//               />
//             </div>

//             {days.map((day) => (
//               <select
//                 key={day}
//                 onChange={(e) =>
//                   handleDayChange(i, day, e.target.value)
//                 }
//                 className="border p-1 rounded"
//               >
//                 <option value="">Subject</option>
//                 {subjects.map((s) => (
//                   <option key={s._id} value={s._id}>
//                     {s.subject}
//                   </option>
//                 ))}
//               </select>
//             ))}
//           </div>
//         ))}
//       </div>

//       {/* SAVE */}
//       <button
//         onClick={handleSubmit}
//         className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded flex items-center gap-2"
//       >
//         <FaPlus /> Save Routine
//       </button>

//       {/* SHOW ROUTINES */}
//       <div className="mt-10 grid gap-6">
//         {schedules.map((sch) => (
//           <div
//             key={sch._id}
//             className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow"
//           >
//             <h2 className="font-bold mb-3">
//               {getClassName(sch.classId)} - {getBatchName(sch.batchId)}
//             </h2>

//             <div className="overflow-x-auto">
//               {sch.routine.map((row, i) => (
//                 <div
//                   key={i}
//                   className="grid grid-cols-7 border-t py-2 text-sm"
//                 >
//                   <div>
//                     {row.startTime} - {row.endTime}
//                   </div>

//                   {days.map((d) => (
//                     <div key={d}>
//                       {getSubjectName(row.days?.[d]?.subject)}
//                     </div>
//                   ))}
//                 </div>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>

//     </div>
//   );
// };

// export default Schedule;



import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { toast } from "react-toastify";

const days = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"];

// ✅ only 1 row initially
const createDefaultRows = () => [
  {
    startTime: "",
    endTime: "",
    days: days.reduce((acc, d) => {
      acc[d] = { subject: "" };
      return acc;
    }, {}),
  },
];

const Schedule = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [classId, setClassId] = useState("");
  const [batchId, setBatchId] = useState("");
  const [rows, setRows] = useState(createDefaultRows());

  // ================= FETCH =================
  const { data: classes = [] } = useQuery({
    queryKey: ["classes"],
    queryFn: async () => (await axiosSecure.get("/classes")).data,
  });

  const { data: batches = [] } = useQuery({
    queryKey: ["batches", classId],
    queryFn: async () =>
      (await axiosSecure.get(`/batches?classId=${classId}`)).data,
    enabled: !!classId,
  });

  const { data: subjects = [] } = useQuery({
    queryKey: ["subjects", classId],
    queryFn: async () =>
      (await axiosSecure.get(`/subjects?classId=${classId}`)).data,
    enabled: !!classId,
  });

  const { data: schedules = [] } = useQuery({
    queryKey: ["schedules"],
    queryFn: async () => (await axiosSecure.get("/schedules")).data,
  });

  // ================= MUTATION =================
  const mutation = useMutation({
    mutationFn: async (data) => axiosSecure.post("/schedules", data),
    onSuccess: () => {
      toast.success("Routine Created ✅");
      queryClient.invalidateQueries(["schedules"]);
      setRows(createDefaultRows());
      setClassId("");
      setBatchId("");
    },
  });

  // ================= HANDLER =================
  const handleChange = (i, field, value) => {
    const updated = [...rows];
    updated[i][field] = value;
    setRows(updated);
  };

  const handleDayChange = (i, day, value) => {
    const updated = [...rows];
    updated[i].days[day].subject = value;
    setRows(updated);
  };

  // ➕ Add Slot
  const addSlot = () => {
    setRows((prev) => [
      ...prev,
      {
        startTime: "",
        endTime: "",
        days: days.reduce((acc, d) => {
          acc[d] = { subject: "" };
          return acc;
        }, {}),
      },
    ]);
  };

  // ❌ Remove Slot
  const removeSlot = (index) => {
    if (rows.length === 1) return;
    const updated = rows.filter((_, i) => i !== index);
    setRows(updated);
  };

  const handleSubmit = () => {
    if (!classId || !batchId) {
      return toast.error("Select class & batch");
    }

    mutation.mutate({ classId, batchId, routine: rows });
  };

  // ================= HELPER =================
  const getClassName = (id) =>
    classes.find((c) => c._id === id)?.name || "N/A";

  const getBatchName = (id) =>
    batches.find((b) => b._id === id)?.name || "N/A";

  const getSubjectName = (id) =>
    subjects.find((s) => s._id === id)?.subject || "N/A";

  return (
    <div className="p-4 md:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-white">

      {/* TOP */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <select
          value={classId}
          onChange={(e) => {
            setClassId(e.target.value);
            setBatchId("");
          }}
          className="p-2 border rounded bg-white dark:bg-gray-800"
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={batchId}
          onChange={(e) => setBatchId(e.target.value)}
          className="p-2 border rounded bg-white dark:bg-gray-800"
        >
          <option value="">Select Batch</option>
          {batches.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      {/* GRID */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-x-auto">
        <div className="grid grid-cols-7 bg-gray-200 dark:bg-gray-700 p-2 text-sm font-semibold">
          <div>Time</div>
          {days.map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {rows.map((row, i) => (
          <div key={i} className="grid grid-cols-7 border-t p-2 gap-2">

            {/* TIME + DELETE */}
            <div className="flex flex-col gap-1 relative">
              <input
                type="time"
                value={row.startTime}
                onChange={(e) =>
                  handleChange(i, "startTime", e.target.value)
                }
                className="border p-1 rounded"
              />
              <input
                type="time"
                value={row.endTime}
                onChange={(e) =>
                  handleChange(i, "endTime", e.target.value)
                }
                className="border p-1 rounded"
              />

              <button
                onClick={() => removeSlot(i)}
                className="absolute -right-2 -top-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded"
              >
                ✕
              </button>
            </div>

            {days.map((day) => (
              <select
                key={day}
                value={row.days[day].subject}
                onChange={(e) =>
                  handleDayChange(i, day, e.target.value)
                }
                className="border p-1 rounded"
              >
                <option value="">Subject</option>
                {subjects.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.subject}
                  </option>
                ))}
              </select>
            ))}
          </div>
        ))}
      </div>

      {/* BUTTONS */}
      <div className="flex gap-3 mt-6">
        <button
          onClick={addSlot}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          + Add Slot
        </button>

        <button
          onClick={handleSubmit}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded flex items-center gap-2"
        >
          <FaPlus /> Save Routine
        </button>
      </div>

      {/* SHOW ROUTINES */}
      <div className="mt-10 grid gap-6">
        {schedules.map((sch) => (
          <div
            key={sch._id}
            className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow"
          >
            <h2 className="font-bold mb-3">
              {getClassName(sch.classId)} - {getBatchName(sch.batchId)}
            </h2>

            <div className="overflow-x-auto">
              {sch.routine.map((row, i) => (
                <div
                  key={i}
                  className="grid grid-cols-7 border-t py-2 text-sm"
                >
                  <div>
                    {row.startTime} - {row.endTime}
                  </div>

                  {days.map((d) => (
                    <div key={d}>
                      {getSubjectName(row.days?.[d]?.subject)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Schedule;