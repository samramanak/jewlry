"use client";
import Image from "next/image";
import React from "react";

export default function Page() {
  return (
    <main className="text-white scroll-smooth">
      {/* 🔮 Background Video */}
      <video
        autoPlay
        loop
        muted
        className="fixed top-0 left-0 w-full h-full object-cover -z-10 opacity-70"
      >
        <source src="/bg.mp4" type="video/mp4" />
      </video>

      {/* ✨ Navbar */}
      <nav className="bg-purple-800/70 backdrop-blur-md py-4 px-8 flex justify-between items-center fixed w-full z-10 shadow-lg">
        <h1 className="text-3xl font-extrabold text-yellow-300 tracking-wide">
          Jewelry Sparkle
        </h1>
        <ul className="flex gap-6 text-lg font-medium">
          <li><a href="#home" className="hover:text-yellow-300">Home</a></li>
          <li><a href="#about" className="hover:text-yellow-300">About</a></li>
          <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
          <li><a href="#order" className="hover:text-yellow-300">Order Now</a></li>
        </ul>
      </nav>

      {/* 💜 Home Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-purple-900/50 to-purple-700/40"
      >
        <h2 className="text-5xl font-extrabold mb-4 text-yellow-300 drop-shadow-lg">
          Welcome to Jewelry Sparkle
        </h2>
        <h3 className="text-2xl mb-6">By <span className="text-pink-300">Samra Manak</span></h3>
        <p className="max-w-2xl mb-6 text-lg">
          Discover luxury, shine, and elegance — where every piece of jewelry
          tells a story of beauty and grace.
        </p>
        <Image
          src="/home.jpg"
          alt="Jewelry Home"
          width={600}
          height={400}
          className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500"
        />
      </section>

      {/* 💫 About Section */}
      <section
        id="about"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-t from-purple-900/50 to-purple-600/40"
      >
        <h2 className="text-4xl font-bold mb-4 text-yellow-300 drop-shadow-md">
          About Our Craft
        </h2>
        <p className="max-w-3xl mb-6 text-lg">
          At <span className="text-yellow-300 font-semibold">Jewelry Sparkle</span>, 
          each design is made with love and precision. Our artisans create
          timeless pieces that combine elegance and brilliance, perfect for every occasion.
        </p>
        <Image
          src="/about.jpg"
          alt="Jewelry About"
          width={600}
          height={400}
          className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-500"
        />
      </section>

      {/* 💎 Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-purple-900/50 to-purple-700/40"
      >
        <h2 className="text-4xl font-bold mb-4 text-yellow-300">Contact Us</h2>
        <p className="max-w-2xl mb-6 text-lg">
          Want to know more about our collections? Get in touch and let your sparkle begin!
        </p>
        <Image
          src="/cont.jpg"
          alt="Jewelry Contact"
          width={550}
          height={350}
          className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500 mb-6"
        />
        <div className="bg-purple-800/60 backdrop-blur-md p-6 rounded-xl shadow-lg w-full max-w-md">
          <p>Email: <span className="text-yellow-300">info@jewelrysparkle.com</span></p>
          <p>Phone: <span className="text-yellow-300">+92 300 1234567</span></p>
        </div>
      </section>

      {/* 💍 Order Section */}
      <section
        id="order"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-t from-purple-900/50 to-purple-700/40"
      >
        <h2 className="text-4xl font-bold mb-4 text-yellow-300">Order Now</h2>
        <p className="max-w-2xl mb-6 text-lg">
          Choose your favorite jewelry and make it yours today — beauty that lasts forever.
        </p>
        <Image
          src="/oder.jpg"
          alt="Order Jewelry"
          width={600}
          height={400}
          className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500 mb-6"
        />

        <form className="bg-purple-800/60 backdrop-blur-md p-8 rounded-2xl shadow-lg w-full max-w-md">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full mb-4 p-3 rounded-lg text-black"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full mb-4 p-3 rounded-lg text-black"
          />
          <input
            type="text"
            placeholder="Product Name"
            className="w-full mb-4 p-3 rounded-lg text-black"
          />
          <button className="bg-yellow-400 text-purple-900 w-full py-3 rounded-lg font-bold hover:bg-yellow-300 transition">
            Place Order
          </button>
        </form>
      </section>

      {/* 🌙 Footer */}
      <footer className="bg-purple-900/80 text-center py-4 text-yellow-200">
        © {new Date().getFullYear()} Jewelry Sparkle | Designed by Samra Manak
      </footer>
    </main>
  );
}
