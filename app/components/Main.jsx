"use client";
import React from "react";
import Image from "next/image";

const Main = () => {
  return (
    <div className="page-container page-container--center">
      <div className="stagger-item flex flex-col items-center">
        <Image
          src="/images/Headshot.PNG"
          alt="Vivian Qin"
          width={96}
          height={96}
          className="rounded-full object-cover w-24 h-24 shadow-md"
        />
        <h1 className="font-mono text-2xl sm:text-3xl font-semibold text-fg mt-5">
          vivian&apos;s portfolio
        </h1>
        <p className="font-mono text-sm text-accent mt-2">&gt; developer</p>
      </div>

      <div className="stagger-item max-w-xl mt-8 space-y-4 text-left font-mono text-[0.85rem] sm:text-sm leading-7 text-body">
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
  );
};

export default Main;
