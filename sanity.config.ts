"use client";

import { defineConfig, defineField, defineType } from "sanity";
import { structureTool } from "sanity/structure";

const newsArticle = defineType({
  name: "newsArticle",
  title: "Noticia",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "URL", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    defineField({ name: "publishedAt", title: "Fecha de publicación", type: "datetime", initialValue: () => new Date().toISOString(), validation: (rule) => rule.required() }),
    defineField({ name: "category", title: "Categoría", type: "string", options: { list: ["Básquet", "Formativas", "Femenino", "El club", "Historia"] }, validation: (rule) => rule.required() }),
    defineField({ name: "excerpt", title: "Resumen", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: "image", title: "Imagen de portada", type: "image", options: { hotspot: true }, validation: (rule) => rule.required() }),
    defineField({ name: "imageAlt", title: "Descripción de la imagen", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "sections", title: "Contenido", type: "array", validation: (rule) => rule.required().min(1),
      of: [{ type: "object", fields: [
        defineField({ name: "heading", title: "Subtítulo", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "paragraphs", title: "Párrafos", type: "array", of: [{ type: "text" }], validation: (rule) => rule.required().min(1) }),
      ] }],
    }),
  ],
  preview: { select: { title: "title", subtitle: "category", media: "image" } },
});

export default defineConfig({
  name: "welcome",
  title: "Welcome · Noticias",
  basePath: "/studio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "aaaaaaaa",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  plugins: [structureTool()],
  schema: { types: [newsArticle] },
});
