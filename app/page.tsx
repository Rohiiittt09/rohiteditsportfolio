
import React from "react";

const skills = [
  { name: "Canva", level: "Advanced", icon: "🎨" },
  { name: "DaVinci Resolve", level: "Intermediate", icon: "🎨" },
  { name: "CapCut", level: "Advanced", icon: "✂️" },
  { name: "Picsart", level: "Advanced", icon: "🎬" } ,
  { name: "HTML & CSS", level: "Advanced", icon: "💻" },
  { name: "Tailwind CSS", level: "Intermediate", icon: "🌐" },
];


const projects = [
   {
    number: "01",
    title: "My Personal Reel",
    category: "Short Form Video Editing",
    video: "https://www.youtube.com/embed/6YoioGMqEug",
  },
  {
    number: "02",
    title: "Cinematic Edit",
    category: "Cinematic Editing",
    video: "https://www.youtube.com/embed/AQ4Zwyt_9CE",  },
  {
    number: "03",
    title: "Creative Short",
    category: "Short Form Content",
    video: "https://www.youtube.com/embed/Sur6iRoE08E",
  },
  {
    number: "04",
    title: "Creative Short",
    category: "Short Form Content",
    video: "https://www.youtube.com/embed/KNTVWNo4tVo",
  },
  {
    number: "04",
    title: "Creative Short",
    category: "Short Form Content",
    video: "https://www.youtube.com/embed/v-tyecIkiCc",
  },
  {
    number: "04",
    title: "Creative Short",
    category: "Short Form Content",
    video: "https://www.youtube.com/embed/CVzSI-JFpKM",
  }
];


function App() {
  return (
    <div className="min-h-screen bg-[#09090f] text-white">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-[#09090f]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <a href="#home" className="text-2xl font-black tracking-wider">
            ROHIT<span className="text-purple-500">.</span>
          </a>

          <div className="hidden md:flex gap-8 text-sm text-gray-400">
            <a href="#home" className="hover:text-purple-400">Home</a>
            <a href="#about" className="hover:text-purple-400">About</a>
            <a href="#skills" className="hover:text-purple-400">Skills</a>
            <a href="#projects" className="hover:text-purple-400">Projects</a>
            <a href="#contact" className="hover:text-purple-400">Contact</a>
          </div>

          <a href="#contact"
            className="bg-purple-600 hover:bg-purple-700 px-5 py-2.5 rounded-full text-sm font-semibold transition">
            Let's Talk ↗
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="min-h-screen flex items-center pt-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

          <div>
            <p className="text-purple-400 font-semibold tracking-widest mb-5">
              VIDEO EDITOR & CREATIVE DESIGNER
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              I CREATE
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                VISUAL
              </span>
              STORIES.
            </h1>

            <p className="text-gray-400 mt-7 max-w-lg leading-7">
              Hi, I'm Rohit. I transform raw footage into engaging,
              cinematic and meaningful visual experiences.
              I love creativity, storytelling and bringing ideas to life.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a href="#projects"
                className="bg-purple-600 hover:bg-purple-700 px-7 py-4 rounded-xl font-semibold transition">
                Explore My Work ↗
              </a>
              <a href="#contact"
                className="border border-white/20 hover:border-purple-500 px-7 py-4 rounded-xl transition">
                Contact Me
              </a>
            </div>

            <div className="flex gap-10 mt-12">
              <div>
                <h3 className="text-3xl font-bold">03+</h3>
                <p className="text-gray-500 text-sm">Projects</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold">06+</h3>
                <p className="text-gray-500 text-sm">Skills</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold">100%</h3>
                <p className="text-gray-500 text-sm">Creativity</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-purple-600/20 blur-[100px] rounded-full"></div>
            <img
              src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1000"
              alt="Video editing setup"
              className="relative rounded-3xl border border-white/10 w-full object-cover shadow-2xl"
            />
            <div className="absolute -bottom-5 -left-5 bg-[#171724] border border-white/10 p-5 rounded-2xl">
              <p className="text-purple-400 text-sm">Creative Mindset</p>
              <p className="font-bold">Ideas into Reality ✦</p>
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT */}
    
<section id="about" className="py-28 border-t border-white/10">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

    <div>
      <p className="text-purple-400 tracking-widest font-semibold">
        WHO AM I?
      </p>

      <h2 className="text-4xl md:text-5xl font-bold mt-5">
        About <span className="text-purple-500">Me.</span>
      </h2>

      {/* Profile Image */}
      <div className="mt-10 relative w-52 h-52">
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 blur-md opacity-60"></div>

        <img
          src="https://media.licdn.com/dms/image/v2/D4E03AQEv0TSSn6ltMg/profile-displayphoto-scale_200_200/B4EZhlMZb4GoAg-/0/1754044407511?e=1797465600&v=beta&t=wXRpaljliuRnAqWikwhwN0A5vWmdeadomWxxWiLRvn8"
          alt="Rohit Profile"
          className="relative w-full h-full object-cover rounded-full border-4 border-purple-500/40 shadow-2xl"
        />
      </div>
    </div>

    <div>
      <p className="text-gray-400 leading-8 text-lg">
        I'm Rohit, a passionate creative professional interested
        in video editing, visual storytelling and digital design.
        I enjoy experimenting with transitions, effects,
        color grading and modern editing techniques.
      </p>

      <p className="text-gray-400 leading-8 mt-5">
        My goal is to create visually appealing content that
        connects with audiences and communicates ideas effectively.
        I'm always learning and improving my creative skills.
      </p>

      <a href="#contact"
        className="inline-block mt-8 text-purple-400 border-b border-purple-500 pb-2">
        Let's connect ↗
      </a>
    </div>

  </div>
</section>


      {/* SKILLS */}
      <section id="skills" className="py-28 bg-[#101019]">
        <div className="max-w-7xl mx-auto px-6">

          <p className="text-purple-400 font-semibold tracking-widest">
            WHAT I DO
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-14">
            My <span className="text-purple-500">Skills.</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div key={index}
                className="p-8 rounded-2xl bg-[#171724] border border-white/5 hover:border-purple-500/60 hover:-translate-y-2 transition duration-300">

                <div className="text-4xl mb-6">{skill.icon}</div>
                <h3 className="text-xl font-bold">{skill.name}</h3>
                <p className="text-purple-400 mt-3 text-sm">
                  {skill.level}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PROJECTS */}
      
<section id="projects" className="py-28">
  <div className="max-w-7xl mx-auto px-6">

    <p className="text-purple-400 font-semibold tracking-widest">
      MY CREATIVE WORK
    </p>

    <div className="flex justify-between items-end mb-14">
      <h2 className="text-4xl md:text-5xl font-bold mt-4">
        Featured <span className="text-purple-500">Edits.</span>
      </h2>

      <p className="hidden md:block text-gray-500">
        A collection of my video edits.
      </p>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

      {projects.map((project) => (
        <div
          key={project.number}
          className="group rounded-2xl overflow-hidden bg-[#15151f] border border-white/10 hover:border-purple-500/50 transition duration-300"
        >

          {/* Vertical Video */}
          <div className="relative aspect-[9/16] overflow-hidden bg-black">

            <iframe
              src={project.video}
              title={project.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />

            <span className="absolute top-3 left-3 bg-black/70 px-3 py-1.5 rounded-full text-xs pointer-events-none">
              EDIT {project.number}
            </span>

          </div>

          {/* Project Details */}
          <div className="p-4">
            <p className="text-purple-400 text-xs">
              {project.category}
            </p>

            <h3 className="text-base md:text-lg font-bold mt-2">
              {project.title}
            </h3>

            <p className="text-gray-500 text-xs mt-2">
              Video Editing • Creative Work
            </p>
          </div>

        </div>
      ))}

    </div>
  </div>
</section>


      {/* CONTACT */}
      <section id="contact" className="py-28 bg-[#101019]">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <p className="text-purple-400 font-semibold tracking-widest">
  OPEN TO INTERNSHIPS
</p>

<h2 className="text-4xl md:text-6xl font-black mt-6">
  LET'S START
  <span className="block text-purple-500">SOMETHING GREAT.</span>
</h2>

<p className="text-gray-400 mt-7 max-w-xl mx-auto leading-7">
  I'm looking for a Video Editing Internship where I can
  improve my skills, gain practical experience, learn from
  professionals and contribute to creative projects.
  Let's connect!
</p>
          <a  href="https://wa.me/91XXXXXXXXXX?text=Hi%20Rohit%2C%20I%20came%20across%20your%20portfolio%20and%20I%27m%20interested%20in%20discussing%20a%20video%20editing%20internship%20opportunity."
  
            className="inline-block mt-10 bg-purple-600 hover:bg-purple-700 px-9 py-4 rounded-xl font-semibold transition">
           Contact Me on WhatsApp ↗
          </a>

          <div className="flex justify-center flex-wrap gap-8 mt-12 text-gray-400">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"
              className="hover:text-purple-400">Instagram ↗</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"
              className="hover:text-purple-400">LinkedIn ↗</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer"
              className="hover:text-purple-400">YouTube ↗</a>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-4 text-gray-500 text-sm">
          <p>© 2026 Rohit. All rights reserved.</p>
          <p>Designed with creativity & passion ✦</p>
        </div>
      </footer>

    </div>
  );
}

export default App;
