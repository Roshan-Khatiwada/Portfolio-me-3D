import { motion } from "framer-motion";
import { useAtom } from "jotai";
import { currentProjectAtom, projects } from "./Projects";
import { useState } from "react";
import emailjs from "emailjs-com";
import toast, { Toaster } from "react-hot-toast";
import { FaEye } from "react-icons/fa";
import { FaEnvelope,FaCode } from "react-icons/fa";
import DynamicIconCloud from "./DynamicIconCloud";
import './MobileResponsive.css';
import TypingText from './TypingText';
import { BsDisplay } from "react-icons/bs";
import { FaPaperPlane } from 'react-icons/fa'; 
import CoolMode from "./CoolMode";
import { SocialMedia } from './SocialMedia';
const Section = (props) => {
  const { children, mobileTop } = props;

  return (
    <motion.section
      className={`
  h-screen w-screen p-8 max-w-screen-2xl mx-auto
  flex flex-col items-start 
  ${mobileTop ? "justify-start md:justify-center" : "justify-center"}
  `}
      initial={{
        opacity: 0,
        y: 50,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 1,
          delay: 0.6,
        },
      }}
    >
      {children}
    </motion.section>
  );
};

export const Interface = (props) => {
  const { setSection } = props;
  // Initialize based on detected pointer capability so the first click doesn't change wrapper
  const [enableCoolMode, setEnableCoolMode] = useState(() => {
    if (typeof navigator !== "undefined") {
      const hasTouchPoints = navigator.maxTouchPoints && navigator.maxTouchPoints > 0;
      const isTouchCapable = ("ontouchstart" in window) || hasTouchPoints;
      // enable cool mode for non-touch (usually mouse) devices by default
      return !isTouchCapable;
    }
    return false;
  });

  // helper to ignore events that originate from interactive controls (buttons, links, inputs, etc.)
  const isInteractiveTarget = (target) => {
    try {
      return !!(target && target.closest && target.closest("button, a, input, textarea, select, label"));
    } catch {
      return false;
    }
  };

  const handlePointerDown = (e) => {
    // ignore interactions that originate from form controls or links to avoid accidental remounts/submits
    if (isInteractiveTarget(e.target)) return;

    // React's PointerEvent provides pointerType ('mouse' | 'touch' | 'pen')
    // Add small fallback checks in case pointerType is not available from the event
    const pointerType =
      e.pointerType ||
      (e.nativeEvent && e.nativeEvent.pointerType) ||
      (e.type === "mousedown" ? "mouse" : e.type === "touchstart" ? "touch" : undefined);

    if (pointerType === "mouse" && !enableCoolMode) {
      // only update when value actually changes to avoid unnecessary remounts
      setEnableCoolMode(true);
    } else if (pointerType === "touch" && enableCoolMode) {
      setEnableCoolMode(false);
    }
  };

  const content = (
    <div
      className="flex flex-col items-center w-screen"
      onPointerDown={handlePointerDown}
    >
      <div className="socialmediaicons">
        <SocialMedia />
      </div>
      <br />
      <AboutSection setSection={setSection} />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );

  return enableCoolMode ? <CoolMode>{content}</CoolMode> : content;
};

const AboutSection = (props) => {
  const { setSection } = props;
  const handleViewCV = () => {
    // Replace 'CV_URL' with the direct URL to your CV file
    const cvUrl = "https://resume-roshan-khatiwada.vercel.app/";
    window.open(cvUrl, "_blank");
  };
  return (
    <Section mobileTop>
    

      <h4 id="helwol" className="flex flex-col text-xl md:text-2xl  text-gray-500 font-bold leading-snug">
        Hello world 👋,
        <p className="flex flex-row py-2">
          <span className="text-2xl md:text-3xl bg-purple-500 rounded-lg rounded-tr-none rounded-br-none text-white  px-2">
            I'm
          </span>

          <span className="bg-white text-purple-500 px-2 text-3xl md:text-4xl  rounded-lg rounded-tl-none rounded-bl-none font-[700]  uppercase">
            Roshan Khatiwada
          </span>
        </p>
      </h4>
     <motion.p
      className="text-lg text-gray-100 mt-4 md:w-[44%] bg-[rgba(0,28,48,.4)] rounded-lg py-4 max-h-[370px] overflow-y-auto custom-scrollbar px-4"
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 1,
        delay: 1.5,
      }}
    >
      <TypingText text="  I am an AI/Backend Engineer who builds LLM-agent pipelines
      and multi-tenant SaaS backends. I design async Python APIs and relational schemas,
      then wire deterministic tool-calling around LLMs so agents assist without inventing
      critical data. Alongside backend work, I build React/Three.js web experiences and
      native Android apps, comfortable owning a service end-to-end from schema design
      to API to containerized deploy and CI/CD. I'm a vibecoder at heart, moving fast
      with AI-assisted workflows to prototype and ship without losing sight of clean
      architecture. Let's connect and collaborate to create something extraordinary together!
       "/>
    </motion.p>




      <section className="flex gap-8">
        <motion.button
          onClick={() => setSection(3)}
          className={`bg-purple-500 text-white py-4 px-8 flex space-x-2 justify-center items-center
      rounded-lg font-bold text-lg  mt-8 hover:bg-purple-400  transition-all duration-300 ease-in-out`}
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 2,
          }}
          id="buttonAboutSec"
        >
        <FaEnvelope  className="mr-2" />
          Contact
        </motion.button>
        <motion.button
          onClick={handleViewCV}
          className={`bg-purple-500 text-white py-4 px-8 
      rounded-lg font-bold text-lg mt-8 flex space-x-2 justify-center items-center text-center hover:bg-purple-400  transition-all duration-300 ease-in-out`}
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 2,
          }}

          id="buttonAboutSec"
        >
          <FaEye />
          <span> Resume</span>
        </motion.button>
      </section>
    </Section>
  );
};



const SkillsSection = () => {
  return (
    <Section>
      <motion.div className="w-full flex flex-col md:flex-row gap-8" whileInView={"visible"}>
        {/* Left Section: Skills Text */}
<div className="w-full md:w-1/2 px-4 " id="div1">
  <h2 className="text-[40px] font-bold uppercase text-white">Skills</h2>
  <motion.p  className="text-lg text-gray-100 mt-4 md:w-[90%] bg-[rgba(0,28,48,.4)] rounded-lg px-4  py-4 max-h-[300px] overflow-y-auto custom-scrollbar"
       initial={{
          opacity: 0,
          y: 25,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
          delay: 1.5,
        }}
  >
  <TypingText text="    I build async, multi-tenant APIs on FastAPI and PostgreSQL, with
  org-scoped auth, service-layer business logic separated from HTTP routing, and migration
  safety guards that catch schema drift before it breaks production. On the AI side, I build
  LLM-agent pipelines that extract, enrich, and validate structured data from documents,
  using tool-calling and vision-language models while keeping every numeric or regulated
  value owned by deterministic code. For full-stack delivery, I build interactive React and
  Three.js frontends alongside native Android apps in Java and Kotlin, and ship it all with
  Docker containers, CI/CD, and load-balanced deploys rather than a single point of failure.">

    </TypingText> 
  </motion.p>
</div>

        {/* Right Section: Icon Cloud Animation */}
        <div className="w-full md:w-1/2 flex items-center justify-center" id="iconcloud" >
          <DynamicIconCloud>

          </DynamicIconCloud>
        </div>
      </motion.div>
    </Section>
  );
};

const ProjectsSection = () => {
  const [currentProject, setCurrentProject] = useAtom(currentProjectAtom);

  const nextProject = () => {
    setCurrentProject((currentProject + 1) % projects.length);
  };

  const previousProject = () => {
    setCurrentProject((currentProject - 1 + projects.length) % projects.length);
  };

  return (
    <Section>
      <div className="flex w-full h-full gap-8 items-center justify-center">
        <button
          className="hover:text-indigo-600 transition-colors text-white"
          onClick={previousProject}
        >
          ← Previous
        </button>
        <h2 className="text-3xl font-bold uppercase text-white">Projects</h2>
        <button
          className="hover:text-indigo-600 transition-colors text-white"
          onClick={nextProject}
        >
          Next →
        </button>
      </div>
    </Section>
  );
};

const ContactSection = () => {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!message || !name || !email) {
      toast.error("Please fill all fields");
      return;
    }

      if (!emailPattern.test(email)) {
    toast.error("Please enter a valid email address");
    return;
  }
  const loadingToastId = toast.loading("Sending email...");
    emailjs
      .send(
        "service_1z64r0a",
        "template_x8pseep",
        {
          from_name: name,
          from_email: email,
          to_name: "Roshan",
          message: message,
        },
        "oRrBFmZ_seCJ5wyXM"
      )
      .then((response) => {
        toast.success("Email sent successfully:", {  id: loadingToastId });

         setName("");
        setEmail("");
        setMessage("");
      })
      .catch((error) => {
        toast.error(`Error sending email: ${error}`, { id: loadingToastId });
        console.error("Error sending email:", error);
      })
  };
  return (
    <Section>
      <Toaster />
      <h2 className="text-3xl font-bold uppercase text-white">Contact me</h2>
      <div className="shine-border mt-8 p-8 rounded-md bg-white bg-opacity-40 w-96 max-w-full" id="contactSec">
        <form
        >
          <label
            htmlFor="name"
            className="font-medium text-gray-900 block mb-1"
          >
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={name} // Controlled input
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Enter your name"
            className="block w-full rounded-md border-0 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#a755f7] p-3 bg-white outline-none"
          />
          <label
            htmlFor="email"
            className="font-medium text-gray-900 block mb-1 mt-8"
          >
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
            className="block w-full rounded-md border-0 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#a755f7] p-3 bg-white outline-none"
          />
          <label
            htmlFor="email"
            className="font-medium text-gray-900 block mb-1 mt-8"
          >
            Message
          </label>
          <textarea
            name="message"
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            placeholder="Enter your message here"
            className="resize-none h-32 block w-full rounded-md border-0 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-[#a755f7] p-3 bg-white outline-none"
          />
          <button
          type="submit"
            onClick={(e) => {
              handleSubmit(e);
            }}
             className="bg-purple-500 text-white py-4 px-8 rounded-lg font-bold text-lg mt-10 flex justify-center items-center space-x-2 hover:bg-purple-400 transition-all duration-300 ease-in-out"
>
  <FaPaperPlane /> 
  <span>Submit</span> 
</button>
        </form>
      </div>
    </Section>
  );
};



