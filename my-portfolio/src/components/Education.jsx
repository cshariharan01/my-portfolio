import React from 'react';
import { FaGraduationCap, FaAward, FaTrophy } from 'react-icons/fa';

const Education = () => {
  return (
    <div className="education-section mt-12">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <FaGraduationCap className="text-blue-400" />
        Education & Honors
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Education Card */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg transition-all duration-300 hover:border-gray-600 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
                Undergraduate Degree
              </span>
              <span className="text-xs bg-gray-700 text-gray-300 px-3 py-1 rounded-full font-mono">
                Graduated 2022
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">
              B.E. Computer Science and Engineering
            </h3>
            <p className="text-blue-400 font-medium text-sm mt-1">
              AAA College, Virudhunagar
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-gray-700/60 flex items-center justify-between">
            <span className="text-xs text-gray-400 font-mono">Academic Performance</span>
            <span className="text-sm font-bold text-emerald-400 font-mono">
              CGPA: 7.2 / 10
            </span>
          </div>
        </div>

        {/* Awards & Certifications Card */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg transition-all duration-300 hover:border-gray-600 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FaTrophy className="text-amber-400 shrink-0" />
              <h3 className="text-lg font-bold text-white">
                Awards & Certifications
              </h3>
            </div>

            <div className="space-y-3.5 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <FaAward className="text-yellow-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">
                    ClickHouse Database Associate – ClickHouse Academy
                  </div>
                  <div className="text-gray-400 mt-0.5">
                    Learned ClickHouse fundamentals, including table design, data ingestion, and querying for analytical workloads.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <FaAward className="text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">
                    Advanced SQL – Kaggle Learn
                  </div>
                  <div className="text-gray-400 mt-0.5">
                    Practiced advanced SQL, including JOINs and UNIONs, analytic (window) functions, nested and repeated data, and writing efficient queries.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-gray-700/60 text-xs text-gray-400 font-mono">
            Verified Technical Certifications
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
