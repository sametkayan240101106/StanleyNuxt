export function useRotation(count: number) {
  const index = ref(0),
    paused = ref(false),
    hovering = ref(false);
  function move(n: number) {
    index.value = (index.value + n + count) % count;
  }
  let timer: ReturnType<typeof setInterval>;
  onMounted(() => {
    paused.value = matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer = setInterval(() => {
      if (!paused.value && !hovering.value) move(1);
    }, 3000);
  });
  onUnmounted(() => clearInterval(timer));
  return { paused, index, move, hovering };
}
