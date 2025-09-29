const fetchy = async <T>(url: string, init?: RequestInit): Promise<T> => {
  const data = await fetch(url, init);
  if (!data.ok) {
    throw new Error("Error");
  }

  const res = data.json();
  return res as Promise<T>;
};

export default fetchy;
