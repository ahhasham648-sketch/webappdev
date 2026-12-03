import { pathToFileURL } from "node:url";
import mongoose from "mongoose";
import config from "../config/config.js";
import User from "./models/user.model.js";
import Project from "./models/project.model.js";
import Qualification from "./models/qualification.model.js";

const owner = {
  firstname: "Ahmad",
  lastname: "Al-Hasham",
  email: "a.h.hasham648@gmail.com",
};

const starterProjects = [
  {
    ...owner,
    title: "Trimly",
    type: "Barber Booking Marketplace",
    completion: new Date("2026-04-30"),
    description:
      "A modern barber booking marketplace built with Next.js, React, TypeScript, Tailwind CSS, and Supabase. It supports shops, barbers, services, booking times, admin tools, and customer notifications.",
    tools: ["Next.js", "React", "TypeScript", "Supabase"],
    image: "/trimlyy.png",
  },
  {
    ...owner,
    title: "React Portfolio Website",
    type: "COMP229 Assignment",
    completion: new Date("2026-12-10"),
    description:
      "A full stack portfolio built with React, Vite, Express and MongoDB, with sign in, user roles and admin tools to manage education, projects and contact messages.",
    tools: ["React", "Express", "MongoDB", "JWT"],
    image: "/project-portfolio.png",
  },
  {
    ...owner,
    title: "Dragon Warrior Rush",
    type: "Unity 2D Game",
    completion: new Date("2025-12-15"),
    description:
      "A 2D action platformer developed in Unity using C#. The player fights ninja enemies, avoids traps, navigates the level and defeats a final boss. Built player movement, enemy behaviour, animations, collisions, physics, combat and level design.",
    tools: ["Unity", "C#", "Game Design", "OOP"],
    image: "/draagonwarrior.png",
  },
];

const starterQualifications = [
  {
    ...owner,
    title: "Game Programming",
    completion: new Date("2027-04-30"),
    description:
      "Developing skills in Unity, C#, object-oriented programming, gameplay systems, animation, physics and game design, plus web development and software engineering.",
  },
  {
    ...owner,
    title: "High School Diploma",
    completion: new Date("2024-06-30"),
    description:
      "Built a strong foundation in communication, mathematics, problem solving, organization and technology before continuing into game programming and software development.",
  },
];

// Creates the hardcoded admin account if it does not exist yet, and makes sure it has the admin role.
export async function ensureAdmin() {
  const existing = await User.findOne({ email: config.adminEmail.toLowerCase() });
  if (existing) {
    if (existing.role !== "admin") {
      existing.role = "admin";
      await existing.save();
    }
    return;
  }
  await User.create({
    name: config.adminName,
    email: config.adminEmail,
    password: config.adminPassword,
    role: "admin",
  });
  console.log("Admin account created: %s", config.adminEmail);
}

// Fills empty collections with the portfolio's starting content.
export async function seedContent() {
  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(starterProjects);
    console.log("Seeded %d projects.", starterProjects.length);
  }
  if ((await Qualification.countDocuments()) === 0) {
    await Qualification.insertMany(starterQualifications);
    console.log("Seeded %d qualifications.", starterQualifications.length);
  }
}

// `npm run seed` runs this file directly.
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    await mongoose.connect(config.mongoUri);
    await ensureAdmin();
    await seedContent();
    console.log("Seeding complete.");
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
