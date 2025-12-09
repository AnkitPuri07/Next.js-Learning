export default async function ProjectDetails({ params }) {
  const { projectId } = params;

  return (
    <div>
      <h1>Project Number: {projectId}</h1>
    </div>
  );
}
