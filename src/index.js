export const project = {
  slug: "task-management-system",
  title: "Task Management System",
  description: "User, project, and task management API.",
  features: [
  "User management",
  "Project management",
  "Task boards",
  "Assignment",
  "Status workflow",
  "API tests"
  ]
};

export function summarizeProject() {
  return `${project.title}: ${project.features.length} planned features`;
}
