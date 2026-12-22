<script setup lang="ts">
import type { Product } from "~/types";
const props = defineProps<{ item: Product }>();
const auth = useAuth(),
  ui = useUi(),
  stars = ref("5"),
  body = ref("");
function save() {
  if (!auth.profile) {
    ui.panel = "login";
    return;
  }
  auth.reviews.unshift({
    id: props.item.id,
    title: props.item.title,
    body: body.value,
    stars: Number(stars.value),
  });
  body.value = "";
  ui.notify("Review saved");
}
</script>
<template>
  <section>
    <SectionTitle>Your reviews</SectionTitle
    ><ReviewTile
      v-for="(r, i) in auth.reviews.filter((x) => x.id === item.id)"
      :review="r"
      :key="i"
    />
    <form class="stack" @submit.prevent="save">
      <ChoiceBox
        v-model="stars"
        aria-label="Rating"
        :options="['5', '4', '3', '2', '1']"
      /><FormField label="Your experience" v-model="body" /><ActionButton
        >Submit review</ActionButton
      >
    </form>
  </section>
</template>
