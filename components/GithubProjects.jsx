"use client";
import { useEffect, useState } from "react";
import AnimatedContent from "./AnimatedContent";

const FALLBACK = [
  { name: "AI-Form-Builder", language: "PHP", description: "AI-powered form builder", html_url: "https://github.com/rahul-sharma-alx/AI-Form-Builder", stargazers_count: 0 },
  { name: "BookEasy", language: "PHP", description: "Booking for small local businesses — salons, clinics, gyms", html_url: "https://github.com/rahul-sharma-alx/BookEasy", stargazers_count: 0 },
  { name: "ThumbnailGenie", language: "TypeScript", description: "Make social media thumbnails in a click", html_url: "https://github.com/rahul-sharma-alx/ThumbnailGenie", stargazers_count: 0 },
  { name: "Resize-image", language: "Python", description: "Resize a whole folder of images in one go", html_url: "https://github.com/rahul-sharma-alx/Resize-image", stargazers_count: 0 },
  { name: "Reta", language: null, description: "Room expenses tracker app", html_url: "https://github.com/rahul-sharma-alx/Reta", stargazers_count: 0 },
  { name: "resume-studio", language: "TypeScript", description: "Resume builder studio", html_url: "https://github.com/rahul-sharma-alx/resume-studio", stargazers_count: 0 },
];

export default function GithubProjects() {
  const [repos, setRepos] = useState(FALLBACK);
  useEffect(() => {
    fetch("https://api.github.com/users/rahul-sharma-alx/repos?sort=updated&per_page=30")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => {
        const mine = data.filter((r) => !r.fork && r.name !== "rahul-portfolio-new").slice(0, 6);
        if (mine.length) setRepos(mine);
      })
      .catch(() => {});
  }, []);
  return (
    <div className="cards">
      {repos.map((r, i) => (
        <AnimatedContent key={r.name} variant="tilt" delay={i * 90}>
          <a className="card gh-card" href={r.html_url} target="_blank" rel="noreferrer">
            <p className="card-tag">{r.language || "Code"}{r.stargazers_count ? ` · ★ ${r.stargazers_count}` : ""}</p>
            <h3>{r.name}</h3>
            <p>{r.description || "Open-source project on GitHub."}</p>
            <span className="gh-link">View on GitHub →</span>
          </a>
        </AnimatedContent>
      ))}
    </div>
  );
}
