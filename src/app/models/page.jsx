// cache ---> SSG -- Static Site generation
// dynamic ---> SSR ---> Server Side Rendering
// revalidate ---> ISR ---> Incremental(kichu time por por) Site Regeneration

const ModelsPage = async () => {
  const res = await fetch("http://localhost:8000/models", {
    // cache: "no-store",
    next: { revalidate: 10 },
  });
  const models = await res.json();

  console.log(models);
  return (
    <div>
      <h1>Models Page</h1>

      <div className="grid grid-cols-3 gap-5">
        {models.map((model) => (
          <div key={model.id} className="border p-3 rounded-lg">
            <h1 className="font-bold text-2xl">{model.title}</h1>
            <p>{model.description}</p>
            <p className="text-3xl font-bold">${model.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModelsPage;
