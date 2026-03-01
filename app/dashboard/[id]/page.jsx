export default async function DashboardId({ params }) {
  const id = await params.id;
  return (
    <div>
      <h1>Dashboard Id</h1>
      <p>ID: {id}</p>
    </div>
  );
}