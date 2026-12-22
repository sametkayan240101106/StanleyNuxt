export function useDebounced(source: Ref<string>) {
  const result = ref(source.value);
  watch(source, (v, _, clean) => {
    const id = setTimeout(() => (result.value = v), 240);
    clean(() => clearTimeout(id));
  });
  return result;
}
