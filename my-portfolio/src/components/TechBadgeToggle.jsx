import React, { useState } from 'react';
import {
  FaGithub,
  FaDatabase,
  FaChartBar,
} from 'react-icons/fa';
import {
  SiPython,
  SiApachespark,
  SiApachekafka,
  SiApacheairflow,
  SiApachecassandra,
  SiMysql,
  SiClickhouse,
  SiPostgresql,
  SiDocker,
  SiJenkins,
  SiLinux,
} from 'react-icons/si';
import { TbSql } from 'react-icons/tb';

const TechBadgeToggle = () => {
  const [showList, setShowList] = useState(false);

  const techStack = [
    { name: 'Python', icon: SiPython, color: '#3776ab' },
    { name: 'Apache Spark', icon: SiApachespark, color: '#e25a1c' },
    { name: 'Apache Kafka', icon: SiApachekafka, color: '#e535ab' },
    { name: 'Apache Airflow', icon: SiApacheairflow, color: '#017cee' },
    { name: 'Apache Cassandra', icon: SiApachecassandra, color: '#1287b1' },
    { name: 'SQL', icon: TbSql, color: '#00758f' },
    { name: 'MySQL', icon: SiMysql, color: '#0ea5e9' },
    { name: 'ClickHouse', icon: SiClickhouse, color: '#eab308' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#3b82f6' },
    { name: 'Docker', icon: SiDocker, color: '#2496ed' },
    { name: 'Power BI', icon: FaChartBar, color: '#f2c811' },
    { name: 'Jenkins', icon: SiJenkins, color: '#ef4444' },
    { name: 'Pentaho PDI', icon: FaDatabase, color: '#10b981' },
    { name: 'Git & GitHub', icon: FaGithub, color: '#94a3b8' },
    { name: 'Linux', icon: SiLinux, color: '#facc15' },
  ];

  return (
    <div className="text-white mt-8">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs uppercase font-mono tracking-wider text-gray-400">Core Technologies</span>
        <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-300 hover:text-white select-none">
          <input
            type="checkbox"
            checked={showList}
            onChange={() => setShowList(!showList)}
            className="rounded bg-gray-800 border-gray-700 text-blue-500 focus:ring-0 cursor-pointer"
          />
          <span className="font-medium">Show as Grid</span>
        </label>
      </div>

      {showList ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {techStack.map((tech, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg border backdrop-blur-sm text-gray-100 text-sm font-medium transition-all duration-300 hover:scale-105 cursor-default"
              style={{
                backgroundColor: `${tech.color}15`,
                borderColor: `${tech.color}40`,
                boxShadow: `0 2px 8px ${tech.color}15`
              }}
            >
              <tech.icon size={18} style={{ color: tech.color }} className="shrink-0" />
              <span className="truncate">{tech.name}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative overflow-hidden w-full py-1">
          <div className="flex w-max animate-slide hover:[animation-play-state:paused]">
            {[...techStack, ...techStack].map((tech, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3.5 py-1.5 mx-1.5 rounded-full border backdrop-blur-sm text-gray-100 text-sm whitespace-nowrap shrink-0 font-medium transition-all duration-300 hover:scale-105 cursor-default"
                style={{
                  backgroundColor: `${tech.color}15`,
                  borderColor: `${tech.color}40`,
                  boxShadow: `0 2px 8px ${tech.color}15`
                }}
              >
                <tech.icon size={16} style={{ color: tech.color }} />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TechBadgeToggle;
