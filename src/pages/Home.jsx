"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-200 px-4 flex items-center justify-center py-10">
      <div className="flex flex-col md:flex-row w-full max-w-6xl gap-8">
        {/* Left Column: Spline Design (hidden on mobile) */}
        <div className="hidden md:block w-1/2 h-[600px]">
          <iframe
            src="https://my.spline.design/robotinteractiveevents-00faccfe87bfc9e4530913b5f7874103/"
            frameBorder="0"
            className="w-full h-full rounded-2xl shadow-lg"
            allowFullScreen></iframe>
        </div>

        {/* Right Column: Content */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-center text-center md:text-left">
          {/* Logo and App Name */}
          <div className="flex flex-col md:flex-row items-center md:items-center space-x-0 md:space-x-4">
            <img
              className="w-24 h-24 rounded-full shadow-xl"
              src="/Talkie.jpg"
              alt="Talkie Logo"
            />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-teal-700 drop-shadow-lg mt-4 md:mt-0">
              Talkie
            </h1>
          </div>

          {/* Subtitle */}
          <p className="mt-4 text-base sm:text-lg text-gray-700 max-w-lg font-mono">
            Hey there! I'm Talkie a friendly Ro-Bot 🤖. <br /> Ask questions,
            chat, or just explore ideas.
          </p>

          {/* Features */}
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 justify-center md:justify-start">
            {[
              {
                title: "Fast Replies",
                desc: "Get instant answers to your questions.",
              },
              {
                title: "Friendly Chat",
                desc: "Talk anytime, like a real friend.",
              },
              {
                title: "Smart AI",
                desc: "I adapt to make conversations more engaging.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="flex-1 min-w-[180px] p-6 bg-white shadow-lg rounded-2xl text-center hover:scale-105 transition-transform duration-300 border border-gray-300">
                <h2 className="text-xl font-semibold text-gray-900">
                  {feature.title}
                </h2>
                <p className="mt-2 text-sm text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Start Chat Button */}
          <a
            href="#chat"
            className="mt-10 px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-full shadow-lg transition-all duration-300">
            Start Chatting
          </a>

          {/* Footer */}
          <p className="mt-12 text-sm text-gray-600 max-w-md">
            Talkie is your AI companion for chatting, learning, and exploring
            ideas anytime.
          </p>
        </div>
      </div>
    </div>
  );
}
