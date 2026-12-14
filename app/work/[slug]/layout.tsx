import type React from "react"
import { projects } from "@/app/work/projects-data"

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export default function ProjectSlugLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
