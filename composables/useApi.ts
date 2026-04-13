export const useApi = () => {
  const config = useRuntimeConfig();

  const get = async <T>(url: string): Promise<T> => {
    return await $fetch<T>(`${config.public.apiBase}${url}`);
  };

  const post = async <T>(url: string, body: any): Promise<T> => {
    return await $fetch<T>(`${config.public.apiBase}${url}`, {
      method: "POST",
      body,
    });
  };

  return { get, post };
};
