"use client";

import React from "react";

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-border-translucent bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-4">
            <h2 className="text-xs md:text-sm font-bold tracking-widest text-accent-indigo uppercase block mb-1 border-l-2 border-accent-indigo pl-3">
              About
            </h2>
            <h3 className="text-3xl font-bold text-foreground tracking-tight mt-3">Software Developer</h3>
            <div className="h-0.5 w-12 bg-accent-indigo mt-3.5"></div>
          </div>
          <div className="md:col-span-8 space-y-5 text-sm md:text-base leading-relaxed text-muted">
            <p>
              I am a Computer Science Engineering student with practical full-stack development experience building complete MERN stack applications.
            </p>
            <p>
              My backend work includes Node.js and Express.js, REST API development, JWT authentication and authorization, server-side validation, and database operations with MongoDB and Mongoose.
            </p>
            <p>
              I have an understanding of Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, and Computer Networks, along with growing knowledge of Large Language Models, Retrieval-Augmented Generation, and AI Agents.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
