<script setup lang="ts">
import type { CatalogFilters, FilterKey } from "~/types";
import {
  choices,
  groups,
  matchesFilters,
  parseFilters,
  swatches,
} from "~/lib/catalogFilters";
const props = defineProps<{ rows: CatalogFilters[] }>();
const emit = defineEmits<{ close: []; apply: [filters: CatalogFilters] }>();
const route = useRoute();
const draft = ref(parseFilters(route.query));
const modal = ref<HTMLDialogElement>();
const expanded = ref<FilterKey[]>([]);
const sections = computed(() =>
  groups.map((group) => {
    const options = choices(props.rows, draft.value, group.key);
    const full = expanded.value.includes(group.key);
    const more = group.key === "size" && options.length > 10;
    return {
      ...group,
      full,
      more,
      options: full || !more ? options : options.slice(0, 10),
    };
  }),
);
const total = computed(
  () => props.rows.filter((row) => matchesFilters(row, draft.value)).length,
);
const active = computed(() =>
  groups.some(({ key }) => draft.value[key].length),
);
function toggle(key: FilterKey) {
  expanded.value = expanded.value.includes(key)
    ? expanded.value.filter((k) => k !== key)
    : [...expanded.value, key];
}
onMounted(() => modal.value?.showModal());
onBeforeUnmount(() => modal.value?.close());
</script>
<template>
  <Teleport to="body">
    <dialog
      ref="modal"
      aria-label="Filter"
      class="filter-panel"
      @cancel.prevent="emit('close')"
      @click.self="emit('close')"
    >
      <div class="filter-inner">
        <div class="filter-heading">
          Filter
          <button v-if="active" class="clear" @click="draft = parseFilters({})">
            Clear all
          </button>
          <button aria-label="Close filters" @click="emit('close')">
            <svg width="16" height="16" viewBox="0 0 16 16">
              <path
                d="M1 1L15 15M15 1L1 15"
                stroke="currentColor"
                stroke-width="1.5"
              />
            </svg>
          </button>
        </div>
        <div class="filter-list">
          <details v-for="section in sections" :key="section.key" open>
            <summary>
              {{ section.title
              }}<svg width="16" height="16" viewBox="0 0 16 16">
                <path
                  d="M1 11L8 4L15 11"
                  stroke="currentColor"
                  stroke-width="1.5"
                  fill="none"
                />
              </svg>
            </summary>
            <label v-for="option in section.options" :key="option.label">
              <input
                type="checkbox"
                v-model="draft[section.key]"
                :value="option.label"
                :disabled="
                  !option.count && !draft[section.key].includes(option.label)
                "
              />
              <i
                v-if="section.key === 'color'"
                :style="{ background: swatches[option.label] }"
              ></i>
              {{ option.label }} <span>({{ option.count }})</span>
            </label>
            <button
              class="more-options"
              v-if="section.more"
              :aria-expanded="section.full"
              @click="toggle(section.key)"
            >
              <span aria-hidden="true">{{ section.full ? "−" : "+" }}</span
              ><u>Show {{ section.full ? "less" : "more" }}</u>
            </button>
          </details>
        </div>
        <div class="filter-bottom">
          <button
            :disabled="!total && active"
            aria-live="polite"
            @click="emit('apply', draft)"
          >
            View {{ total }} {{ total === 1 ? "product" : "products" }}
          </button>
        </div>
      </div>
    </dialog>
  </Teleport>
</template>
<style scoped>
.filter-panel {
  width: min(463px, 100%);
  overflow-y: scroll;
  overscroll-behavior: contain;
  color: #000;
  background: white;
}
.filter-inner {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}
.filter-heading,
summary,
label,
.more-options,
.filter-heading button {
  display: flex;
  align-items: center;
  gap: 8px;
}
.filter-heading {
  background: #101010;
  color: white;
  padding: 0 16px;
  height: 46px;
  font-size: 20px;
}
.filter-heading button:last-child {
  height: 100%;
  padding-left: 8px;
  margin-left: auto;
}
.filter-heading .clear {
  margin-left: auto;
  font-size: 14px;
  text-decoration: underline;
}
.filter-heading .clear + button {
  margin-left: 8px;
}
.filter-list {
  padding: 16px 16px 32px;
  flex: 1;
}
details {
  border-top: 0;
  padding-top: 0;
  border-bottom: 1px solid #b0b0b0;
  padding-bottom: 8px;
}
details:not([open]) {
  padding-bottom: 0;
}
summary {
  font-weight: 400;
  margin: 0;
  font-size: 20px;
  justify-content: space-between;
  height: 54px;
  list-style: none;
}
summary::-webkit-details-marker {
  display: none;
}
summary svg {
  transition: transform 0.2s;
}
details:not([open]) svg {
  transform: rotate(180deg);
}
label {
  cursor: pointer;
  min-height: 38.4px;
  font-size: 15px;
}
label:has(i) {
  min-height: 40px;
}
label:has(:disabled) {
  opacity: 0.45;
  cursor: default;
}
label span {
  margin-left: auto;
}
input {
  appearance: auto;
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: #101010;
  cursor: inherit;
}
i {
  height: 24px;
  width: 24px;
  border-radius: 4px;
  border: 1px solid #111;
}
.more-options {
  font-size: 14px;
  height: 36px;
}
.more-options span {
  display: inline-block;
  width: 16px;
  font-size: 22px;
}
.filter-bottom {
  position: sticky;
  bottom: 0;
  background: white;
  border-top: 2px solid #101010;
  padding: 16px;
}
.filter-bottom button {
  border-radius: 4px;
  background: #101010;
  color: #fff;
  width: 100%;
  height: 48px;
  font-size: 15px;
  font-weight: 700;
}
.filter-bottom button:hover {
  background: #333;
}
</style>
