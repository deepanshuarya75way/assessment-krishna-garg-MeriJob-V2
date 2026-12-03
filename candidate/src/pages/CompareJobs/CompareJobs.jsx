import { useState } from "react";
import { Link } from "react-router-dom";

function CompareJobs()  {
  const [compareJobs, setCompareJobs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("compareJobs")) || [];
    } catch {
      return [];
    }
  });

  const [topChoice, setTopChoice] = useState(
    localStorage.getItem("topChoice") || ""
  );
  
  const handleTopChoice = (jobId) => {
    const id =  String(jobId);
    const next = topChoice === id ? "" : id;
    setTopChoice(next);
    localStorage.setItem("topChoice", next);
  };


  const [hightlightDifferences, setHighlightDifferences] = useState(false);
   return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold text-gray-900">
        Compare Jobs
      </h1>
      <p className="mt-2 text-gray-600">
        Compare your selected job opportunities side by side.
      </p>
      {compareJobs.length === 0 ? (
        <p className="mt-6 text-gray-500">
          No jobs selected for comparison.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {compareJobs.map((job) => (
            <div key = {job.id} className="rounded-xl border bg-white p-4 shadow-sm">
              <h2 className="font-bold text-gray-900">{job.title}</h2>
              <p className="mt-1 text-sm text-gray-500">
                {job.company?.display_name || job.company || "Company not available"}
              </p>
              <button
                onClick={() => handleTopChoice(job.id)}
                className="mt-3 rounded-lg border px-3 py-2 text-sm font-semibold" 
                >
                  {topChoice === String(job.id) ? "Top Choice" : "Mark Top Choice"}
              </button>
            </div>
          ))}
        </div>
      )}
      
      {compareJobs.length > 0 && (
        <div className="mt-8 overflow-x-auto rounded-xl border bg-white shadow-sm">
        <label className="flex items-center gap-2 p-4 text-sm text-gray-700">
          <input 
          type = "checkbox"
          checked = {hightlightDifferences}
          onChange={(e) => setHighlightDifferences(e.target.checked)}
          />
          Highlight Differences only
        </label>
        <h2 className="p-4 text-lg font-bold text-gray-900">
          Job Comparison Matrix
          </h2>

          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className = "p-4"> Criteria</th>
                {compareJobs.map((job) => (
                <th key={job.id} className="p-4">
                  {job.title}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {[
                {
                  label: "Salary Range",
                  value: (job) => 
                    job.salary_min != null || job.salary_min != null
                      ? `${job.salary_min ?? job.salary_min} - ${job.salary_max ?? job.salary_max ?? "Not Specified"}`
                      : job.salary || "Not Disclosed",
                },
                {
                  label: "Location / Work Mode",
                  value: (job) => job.location || job.location_name || job.city ||"Not Specified",
                }, 
                { 
                  label: "Experience",
                  value: (job) => job.experience || "Not Specified",
                },
                {
                  label: "Benefits",
                  value: (job) => 
                    Array.isArray(job.benefits)
                    ? job.benefits.join(", ")
                    : job.benefits || job.perks || job.benefit || "Not specified",
                },
                ].filter (
                (item) => 
                  !hightlightDifferences ||
                  new Set(compareJobs.map((job) => item.value(job))).size > 1
                ).map((item) => (
                <tr key = {item.label} className = "border-t">
                  <td className="p-4 font-semibold text-gray-700">
                    {item.label}
                    </td>
                    {compareJobs.map((job) => (
                      <td key = {job.id} className="p-4 text-gray-600">
                        {item.value(job)}
                      </td>
                    ))}
                </tr>
              ))}
              <tr className="border-t">
                <td className="p-4 font-semibold">Action</td>
                {compareJobs.map((job) => (
                  <td key = {job.id} className="p-4">
                    <Link to = {`/job/${job.id}`} 
                      state = {{job}}
                      className="inline-block rounded-lg bg-[#309689] px-3 py-2 text-white">
                      Apply Now
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default CompareJobs;