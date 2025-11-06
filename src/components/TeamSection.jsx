import React from "react";

// Apple-inspired, minimal team section
// - Single row of 6 cards
// - Large whitespace, neutral palette, clean typography
// - No borders or heavy shadows; subtle image hover zoom only
// - Horizontal scroll on small screens

const team = [
  { role: "CEO", name: "Connie Gill", img: "/images/team1.jpg" },
  { role: "Strategist", name: "Clint Gilbert", img: "/images/team2.jpg" },
  { role: "Marketer", name: "Jenna Nash", img: "/images/team3.jpg" },
  { role: "Designer", name: "Aisha Patel", img: "/images/team4.jpg" },
  { role: "Strategist", name: "Fred Holloway", img: "/images/team5.jpg" },
  { role: "Developer", name: "Your Name", img: "/images/team6.jpg" },
];

export default function TeamSection() {
  // Fallback SVG placeholder for missing images (keeps visuals clean)
  const placeholder =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="640" height="480">
        <rect width="100%" height="100%" fill="#f3f4f6"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif" font-size="20">Team Photo</text>
      </svg>
    `);

  return (
    <section className="bg-white py-24">
      {/* Headline */}
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl md:text-5xl font-semibold tracking-tight text-gray-900">
          TEAM SLIDE
        </h2>
        <p className="text-center text-gray-500 mt-4 text-lg">
          Make a big impact with our professional team.
        </p>
      </div>

      {/* Cards: Always a single horizontal row, scrollable on small screens */}
      <div className="mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="flex flex-nowrap gap-8 justify-center overflow-x-auto md:overflow-x-visible -mx-6 px-6"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {team.map((member, index) => (
              <div
                key={index}
                className="shrink-0 w-[240px] md:w-[260px] text-center"
              >
                <div className="bg-gray-50 rounded-2xl p-6">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-48 object-cover rounded-xl grayscale hover:grayscale-0 transition-transform duration-500 ease-out hover:scale-[1.03]"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = placeholder;
                    }}
                  />
                  <h3 className="mt-5 font-semibold text-gray-900 text-lg">
                    {member.role}
                  </h3>
                  <p className="text-gray-600">{member.name}</p>
                  <div className="flex justify-center gap-5 mt-6 text-gray-400 text-sm">
                    <a href="#" aria-label="Facebook" className="hover:text-gray-600 transition-colors">F</a>
                    <a href="#" aria-label="X" className="hover:text-gray-600 transition-colors">X</a>
                    <a href="#" aria-label="LinkedIn" className="hover:text-gray-600 transition-colors">In</a>
                    <a href="#" aria-label="Behance" className="hover:text-gray-600 transition-colors">Be</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
