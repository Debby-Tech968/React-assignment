import React, { useEffect, useState } from "react";

const Hero = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch((err) => console.log(err));
  }, []);

  // FILTER
  const filteredJobs = jobs.filter((job) => {
    const query = search.toLowerCase();

    return (
      job.company.toLowerCase().includes(query) ||
      job.position.toLowerCase().includes(query) ||
      job.role.toLowerCase().includes(query) ||
      job.level.toLowerCase().includes(query)
    );
  });

  return (
    <div className="bg-cyan-50 min-h-screen w-full flex flex-col items-center gap-4 p-4 md:p-6">
      {/* SEARCH BAR */}
      <div className="w-full bg-cyan-700 p-4 flex justify-center">
        <input
          type="text"
          placeholder="Search jobs, company, role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-xl p-2 rounded-md outline-none"
        />
      </div>

      {/* JOB LIST */}
      {filteredJobs.map((job, index) => (
        <div
          key={index}
          className="bg-white p-4 md:p-6 rounded-lg shadow w-full max-w-4xl flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
        >
          {/* IMAGE */}
          <img
            src={job.logo}
            alt={job.company}
            className="w-12 h-12 object-contain"
          />

          {/* LEFT */}
          <div className="flex flex-col gap-1">
            <h1 className="text-lg md:text-2xl font-bold text-cyan-700">
              {job.company}
            </h1>
            <p className="text-sm md:text-base">{job.position}</p>

            <div className="flex flex-wrap gap-3 text-xs md:text-sm text-gray-500 mt-1">
              <p>{job.postedAt}</p>
              <p>{job.contract}</p>
              <p>{job.location}</p>
            </div>
          </div>

          {/* TAGS */}
          <div className="flex flex-wrap gap-2 md:ml-auto">
            <p className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded text-sm">
              {job.role}
            </p>

            <p className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded text-sm">
              {job.level}
            </p>

            {job.languages.map((language) => (
              <span
                key={language}
                className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded text-sm"
              >
                {language}
              </span>
            ))}

            {job.tools.map((tool) => (
              <span
                key={tool}
                className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded text-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Hero;
