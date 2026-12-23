import React from 'react';

function About({ to }) {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8 cursor-pointer" onClick={() => to("/")}>
          About Me
        </h2>
        <div className="space-y-6 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          <p>
            Hi! I’m <span className="font-semibold text-gray-900 dark:text-gray-100">José Tomás Aguilera Yévenes</span>, a software engineer from Chile. I currently work at <span className="font-semibold text-gray-900 dark:text-gray-100">Somos Lokal</span>, and I studied Computer Science at the Universidad de Chile.
          </p>

          <p>
            For my thesis, I built a <span className="font-semibold text-gray-900 dark:text-gray-100">Python library that generates color palettes for people with color blindness</span>. It simulates how they see different colors and helps choose ones that are easy to tell apart. I also started turning it into a web app.
          </p>

          <p>
            I’ve also spent two seasons in the United States on <span className="italic">Work & Travel</span> programs, which improved my English and taught me to adapt quickly to new places.
          </p>

          <p>
            Outside of work, you’ll probably find me running, hiking or snowboarding. I’ve finished <span className="font-medium">two half marathons</span>, and I’m always looking for the next trail or trip.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;