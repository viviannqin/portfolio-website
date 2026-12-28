"use client";
import React from "react";
import Image from "next/image";

const Main = () => {
  return (
    <div className="page-container">
      <div className="max-w-2xl stagger-item">
        <div className="flex items-center gap-5 mb-3">
          <Image
            src="/images/Headshot.PNG"
            alt="Vivian Qin"
            width={64}
            height={64}
            className="rounded-full object-cover w-16 h-16 shrink-0"
          />
          <h1 className="font-serif-display text-4xl sm:text-5xl font-light italic text-fg leading-tight">
            vivian&apos;s portfolio
          </h1>
        </div>
        <p className="font-nav text-xs text-muted mb-10 tracking-widest">
          Developer
        </p>

        <div className="space-y-5 text-body text-base sm:text-lg leading-relaxed font-serif-display stagger-item">
          <p>
            Hi! My name is Vivian, and I am a fourth-year Business and Computer Science 
            student at the University of British Columbia. I&apos;m passionate about software 
            engineering, solving challenging problems, and building meaningful products 
            that have an impact. I am currently focusing on backend and full-stack 
            development but am interested in exploring new technologies and finding ways to 
            integrate AI into software development to improve how I learn, build, and solve 
            problems.
          </p>
          <p>
            I want to combine technical knowledge with a business perspective to approach 
            problems from different angles. I&apos;m always excited to take on new challenges, 
            learn from others, and explore emerging technologies and new ways of building 
            better software.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
