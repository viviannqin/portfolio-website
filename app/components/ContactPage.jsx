"use client";
import React from "react";
import Link from "next/link";

const contactLinks = [
  {
    label: "email",
    value: "vivianq0420@gmail.com",
    href: "mailto:vivianq0420@gmail.com",
  },
  {
    label: "linkedin",
    value: "in/vivian-qin",
    href: "https://www.linkedin.com/in/vivian-qin-2b09b0222/",
  },
  {
    label: "github",
    value: "viviannqin",
    href: "https://github.com/viviannqin",
  },
];

const ContactPage = () => {
  return (
    <div className="page-container page-container--center">
      <div className="stagger-item">
        <span className="page-title">contact/</span>
        <h1 className="font-mono text-2xl sm:text-3xl font-semibold text-fg mt-3">
          say hello
        </h1>
        <p className="font-mono text-sm leading-7 text-body max-w-md mx-auto mt-4">
          Feel free to reach out if you&apos;d like to collaborate or just want
          to say hello.
        </p>
      </div>

      <div className="stagger-item w-full max-w-md mt-10">
        {contactLinks.map((link, index) => (
          <div key={link.label}>
            {index > 0 && <hr className="divider" />}
            <Link
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              className="contact-link group flex w-full items-baseline justify-between gap-6 py-4 font-mono"
            >
              <span className="text-xs text-muted">{link.label}</span>
              <span className="text-sm sm:text-base text-fg group-hover:text-accent transition-colors duration-500">
                {link.value} ↗
              </span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactPage;
