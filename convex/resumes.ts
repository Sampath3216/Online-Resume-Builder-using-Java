import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getUserResumes = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    return await ctx.db
      .query("resumes")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();
  },
});

export const getResume = query({
  args: { resumeId: v.id("resumes") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const resume = await ctx.db.get(args.resumeId);
    if (!resume || resume.userId !== userId) {
      throw new Error("Resume not found or access denied");
    }

    return resume;
  },
});

export const createResume = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    return await ctx.db.insert("resumes", {
      userId,
      ...args,
    });
  },
});

export const updateResume = mutation({
  args: {
    resumeId: v.id("resumes"),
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
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const resume = await ctx.db.get(args.resumeId);
    if (!resume || resume.userId !== userId) {
      throw new Error("Resume not found or access denied");
    }

    const { resumeId, ...updateData } = args;
    await ctx.db.patch(resumeId, updateData);
  },
});

export const deleteResume = mutation({
  args: { resumeId: v.id("resumes") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const resume = await ctx.db.get(args.resumeId);
    if (!resume || resume.userId !== userId) {
      throw new Error("Resume not found or access denied");
    }

    await ctx.db.delete(args.resumeId);
  },
});
