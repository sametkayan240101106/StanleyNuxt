import { defineStore } from "pinia";
import type { Panel } from "~/types";
export const useUi = defineStore("ui", () => {
  const panel = ref<Panel>(""),
    toast = ref(""),
    editing = ref(-1);
  let timer: ReturnType<typeof setTimeout>;
  function notify(s: string) {
    toast.value = s;
    clearTimeout(timer);
    timer = setTimeout(() => (toast.value = ""), 3500);
  }
  return { panel, toast, notify, editing };
});
