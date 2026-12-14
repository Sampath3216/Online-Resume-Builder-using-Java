import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  resumes: defineTable({
    userId: v.id("users"),
    title: v.string(),
    personalInfo: v.object({
      fullName: v.string(),
      email: v.string(),
      phone: v.string(),
      address: v.string(),
      website: v.optional(v.string()),
      linkedin: v.optional(v.string()),
      summary: v.optional(v.string()),
    }),
    education: v.array(v.object({
      id: v.string(),
      institution: v.string(),
      degree: v.string(),
      field: v.string(),
      startDate: v.string(),
      endDate: v.string(),
      gpa: v.optional(v.string()),
      description: v.optional(v.string()),
    })),
    experience: v.array(v.object({
      id: v.string(),
      company: v.string(),
      position: v.string(),
      startDate: v.string(),
      endDate: v.string(),
      current: v.boolean(),
      description: v.string(),
      achievements: v.array(v.string()),
    })),
    skills: v.array(v.object({
      id: v.string(),
      category: v.string(),
      items: v.array(v.string()),
    })),
    projects: v.array(v.object({
      id: v.string(),
      name: v.string(),
      description: v.string(),
      technologies: v.array(v.string()),
      url: v.optional(v.string()),
      startDate: v.string(),
      endDate: v.string(),
    })),
    certifications: v.array(v.object({
      id: v.string(),
      name: v.string(),
      issuer: v.string(),
      date: v.string(),
      url: v.optional(v.string()),
    })),
    languages: v.array(v.object({
      id: v.string(),
      language: v.string(),
      proficiency: v.string(),
    })),
  }).index("by_user", ["userId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
