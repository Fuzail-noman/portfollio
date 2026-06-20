import React from "react";
import logo from "../assets/logo 2.png";
import logo1 from "../assets/img 3.png";
import logo2 from "../assets/img 8.png";
import logo3 from "../assets/img 9.png";
import logo4 from "../assets/img 10.png";
import logo5 from "../assets/img 11.png";
import logo6 from "../assets/img 12.png";
import logo7 from "../assets/img 19.png";
import logo8 from "../assets/img 14.png";
import logo9 from "../assets/img 15.png";
import logo10 from "../assets/img 16.png";
import logo11 from "../assets/img 20.png";
import logo12 from "../assets/img 21.png";

export default function Card() {
  const cards = [
    {
      title: "WebX",
      desc: "This is my first react project created with React and Tailwind CSS",
      img: logo12,
      link: "https://snazzy-longma-645bd6.netlify.app/About",
    },
    {
      title: "Calculator",
      desc: "A calculator helps you solve math problems quickly and accurately.",
      img: logo1,
      link: "https://dashing-gnome-d807f5.netlify.app/",
    },
    {
      title: "Exclusive",
      desc: "This is a gadget website created with React and Tailwind CSS",
      img: logo2,
      link: "https://youngcoderswebsite.netlify.app/",
    },
    {
      title: "Saylani website",
      desc: "This is my first website created with HTML, CSS, JavaScript",
      img: logo3,
      link: "https://jazzy-speculoos-550154.netlify.app",
    },
    {
      title: "To do task",
      desc: "This task helps me practice my skills and learn new things. Created with HTML, CSS, JavaScript",
      img: logo4,
      link: "https://shiny-stardust-7f4dcd.netlify.app",
    },
    {
      title: "Fan task",
      desc: "This task is about understanding the working of a fan and created with HTML, CSS, JavaScript",
      img: logo5,
      link: "https://imaginative-tulumba-4304dd.netlify.app",
    },
    {
      title: "Clock task",
      desc: "This is my first best UI work created with HTML, CSS, JavaScript",
      img: logo6,
      link: "https://eloquent-cassata-f7e7ae.netlify.app",
    },
    {
      title: "Samsung website",
      desc: "This is my second project with team, created with HTML, CSS, JavaScript",
      img: logo7,
      link: "https://gregarious-unicorn-a62ac4.netlify.app",
    },
    {
      title: "Quiz app",
      desc: "I created a quiz game using HTML, CSS, JavaScript and later React with Tailwind CSS",
      img: logo8,
      link: "https://resplendent-seahorse-157a63.netlify.app",
    },
    {
      title: "Product detail page",
      desc: "Created a product detail page with HTML, CSS, JavaScript",
      img: logo9,
      link: "https://genuine-jelly-29c2d0.netlify.app",
    },
    {
      title: "Contact page",
      desc: "This is a contact page from Exclusive created with HTML, CSS, JavaScript",
      img: logo10,
      link: "https://luminous-granita-9f40f3.netlify.app",
    },
    {
      title: "API fetch task",
      desc: "First time I fetched API using HTML, CSS, JavaScript",
      img: logo11,
      link: "https://poetic-cassata-84c214.netlify.app/",
    },
  ];

  return (
    <div className="p-4 md:p-8">
      {/* Responsive grid: 1 column on mobile, 2 on sm, 3 on md, 4 on lg */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <a
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              className="overflow-hidden"
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-48 sm:h-56 md:h-48 lg:h-56 object-cover cursor-pointer hover:opacity-90 transition-opacity duration-300"
              />
            </a>
            <div className="p-4 sm:p-6">
              <h5 className="text-lg sm:text-xl font-semibold mb-2">
                {card.title}
              </h5>
              <p className="text-gray-700 text-sm sm:text-base">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
