"use client";

import React from "react";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 border-t border-b border-border-translucent bg-[#f8f9fc]/50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-xs md:text-sm font-bold tracking-widest text-accent-indigo uppercase block mb-1 border-l-2 border-accent-indigo pl-3">
            Education
          </h2>
          <h3 className="text-3xl font-bold text-foreground tracking-tight mt-3">Academic Background</h3>
          <div className="h-0.5 w-12 bg-accent-indigo mt-3.5"></div>
        </div>
        <div className="rounded-2xl border border-border-translucent bg-white p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl border border-blue-200 bg-blue-50 text-blue-600 shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-foreground">Bachelor of Engineering in Computer Science</h4>
              <p className="text-sm text-muted mt-1">Bangalore Institute of Technology, Bengaluru</p>
            </div>
          </div>
          <div className="flex gap-8 md:text-right">
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-slate-500">Graduation</span>
              <span className="text-sm font-bold text-foreground">2027</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-slate-500">CGPA</span>
              <span className="text-sm font-bold text-foreground">8.25/10</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
