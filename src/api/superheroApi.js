const API_URL =
  "https://superhero-api.innovixmatrixsystem.com/api/collections/superheros/records";

export async function fetchSuperheroes({
  page = 1,
  perPage = 12,
  filter = "",
  sort = "name",
}) {
  let url = `${API_URL}?page=${page}&perPage=${perPage}&sort=${sort}`;
  if (filter) url += `&filter=name~'${filter}'`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch superheroes");
  return await res.json();
}

export async function fetchSuperheroById(id) {
  const url = `${API_URL}/${id}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch superhero details");
  return await res.json();
}
