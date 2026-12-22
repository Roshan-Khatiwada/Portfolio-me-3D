import React from 'react';
import "./developer.css";
import { FaArrowLeft } from "react-icons/fa";
import { motion } from 'framer-motion';
import UTurnArrow from "/src/components/icons/UTurnArrow";
import { FaUser, FaInfoCircle, FaBriefcase, FaTools, FaProjectDiagram, FaEnvelope, FaExclamationTriangle, FaHandPeace, FaQuestionCircle } from 'react-icons/fa';
import { FaReact, FaCube, FaNodeJs, FaCode, FaGithub, FaCss3, FaJava, FaHtml5, FaDocker, FaGitAlt, FaAndroid, FaPython } from 'react-icons/fa';
import { SiFastapi, SiPostgresql, SiThreedotjs, SiTailwindcss, SiKotlin } from 'react-icons/si';
const skills = [
  { name: 'Python', icon: <FaPython size={40} className="text-yellow-400" /> },
  { name: 'FastAPI', icon: <SiFastapi size={40} className="text-teal-400" /> },
  { name: 'PostgreSQL', icon: <SiPostgresql size={40} className="text-blue-400" /> },
  { name: 'React', icon: <FaReact size={40} className="text-blue-500" /> },
  { name: 'Three.js', icon: <SiThreedotjs size={40} className="text-white" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss size={40} className="text-cyan-400" /> },
  { name: 'Node.js', icon: <FaNodeJs size={40} className="text-green-600" /> },
  { name: 'Java', icon: <FaJava size={40} className="text-green-500" /> },
  { name: 'Kotlin', icon: <SiKotlin size={40} className="text-purple-400" /> },
  { name: 'Android', icon: <FaAndroid size={40} className="text-green-400" /> },
  { name: 'Docker', icon: <FaDocker size={40} className="text-blue-400" /> },
  { name: 'Git', icon: <FaGitAlt size={40} className="text-orange-500" /> },
  { name: 'GitHub', icon: <FaGithub size={40} color='#b3be62' /> },
  { name: 'HTML5', icon: <FaHtml5 size={40} className="text-orange-600" /> },
  { name: 'CSS3', icon: <FaCss3 size={40} className="text-blue-500" /> },
];


const Skills = ({ command }) => {
  return (
    <div id='main'>
      <div id='upper'>
        <div id='div_commands'>
          <div id='div1'>
              <FaUser style={{ marginRight: '5px' }} />
              roshan
          </div>
          <div id='div2'>
              <FaBriefcase style={{ marginRight: '5px' }} />
              portfolio
          </div>
          <div id='div3'>
              <FaTools style={{ marginRight: '5px' }} />
              {command}
          </div>
          </div>
           <div id='command_entered'>
              <div id='icon'>
                  <UTurnArrow size={20} color="#4284fb" rotation={270} flip={true}/>
              </div>
              <div id='command'>
                 {command}
              </div>
          </div>
      </div>
     
       <div id='lower'>
            {/* Skill Icons Grid */}
        <div id='skills_lower_div' className="grid grid-cols-5 gap-6 pt-5">
          {skills.map((skill, index) => (
            <motion.div
              className="flex flex-col items-center justify-center gap-2"
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              {skill.icon}
              <span className="text-white text-xs font-bold">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
