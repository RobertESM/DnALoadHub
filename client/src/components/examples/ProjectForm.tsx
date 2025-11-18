import { ProjectForm } from "../project-form";

export default function ProjectFormExample() {
  return (
    <div className="max-w-2xl p-8">
      <h3 className="text-xl font-light mb-8">Create New Project</h3>
      <ProjectForm
        onSubmit={(values) => console.log("Form submitted:", values)}
        onCancel={() => console.log("Form cancelled")}
      />
    </div>
  );
}
