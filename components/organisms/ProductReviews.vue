<script setup lang="ts">
import type { Product } from "~/types";
const props = defineProps<{ item: Product }>();
const auth = useAuth(),
  q = ref(""),
  rating = ref(""),
  order = ref("Newest"),
  page = ref(1),
  more = ref(false);
const example = props.item.id === "adventure-quencher-travel-tumbler-30-oz";
const photo = ref(0),
  viewer = ref<HTMLDialogElement>(),
  rail = ref<HTMLDivElement>();
// Eight 225px photos within the supplied 2538 x 9666 reference.
function position(i: number) {
  return {
    backgroundPosition:
      ((210 + 243 * i) / (2538 - 225)) * 100 +
      "% " +
      (5329 / (9666 - 225)) * 100 +
      "%",
  };
}
function movePhoto(delta: number) {
  photo.value = (photo.value + delta + 8) % 8;
  rail.value?.children[photo.value]?.scrollIntoView({
    block: "nearest",
    inline: "nearest",
    behavior: "smooth",
  });
}
const samples = example
  ? [
      [
        "Inna D.",
        "Excellent",
        "I am satisfied with the purchase, good quality and beautiful mug. Well packaged.",
        "03/11/26",
      ],
      [
        "Al. R.",
        "Very beautiful color with shimmer",
        "Practical and stylish spill-proof mug, super, keeps water hot for a long time",
        "02/22/26",
      ],
      [
        "K. S.",
        "Great for Gifts",
        "I used this Stanley Cup as a Student City giveaway.",
        "02/06/26",
      ],
      [
        "Nataliia",
        "Perfect for Home, Work, and Car",
        "Great Stanley Cup! Keeps drinks cold for hours, very convenient to use, and doesn’t leak. Stylish and perfect for everyday use.",
        "01/25/26",
      ],
    ].map(([name, title, body, date]) => ({
      name,
      title,
      body,
      date,
      stars: 5,
    }))
  : [];
const reviews = computed(() => {
  const personal = auth.reviews
    .filter((r) => r.id === props.item.id)
    .map((r) => ({ ...r, name: "You", date: "" }));
  const list = [...personal, ...samples].filter(
    (r) =>
      (!rating.value || r.stars === Number(rating.value)) &&
      (r.title + " " + r.body)
        .toLowerCase()
        .includes(q.value.trim().toLowerCase()),
  );
  return order.value === "Oldest"
    ? list.reverse()
    : order.value === "Highest"
      ? list.sort((a, b) => b.stars - a.stars)
      : list;
});
watch([q, rating, order], () => (page.value = 1));
</script>
<template>
  <div class="pd-reviews">
    <h2>Customer Reviews</h2>
    <div class="pd-overview">
      {{ item.rating || 0 }} <ProductStars :score="item.rating || 0" />
    </div>
    <small>Based on {{ item.reviewCount || 0 }} reviews</small>
    <div v-if="example" class="pd-summary">
      <h3>Customers say</h3>
      <small>✨ AI-generated from customer reviews.</small>
      <p>
        Customers appreciate the Quencher 30 OZ for its everyday portability,
        color and quality. The easy-carry handle makes it convenient on the go,
        and reviewers highlight how long their drinks stay cold.
      </p>
      <details>
        <summary>Read summary by topics</summary>
        <p>
          Design — Reviewers like the shimmer finish and comfortable handle.
        </p>
        <p>Temperature — Reviewers describe drinks staying cold for hours.</p>
      </details>
    </div>
    <section
      v-if="example"
      class="review-media"
      aria-label="Reviews with media"
    >
      <h3>Reviews with media</h3>
      <div ref="rail" class="review-strip">
        <button
          v-for="n in 8"
          :key="n"
          :aria-label="'Review photo ' + n"
          :style="position(n - 1)"
          @click="
            photo = n - 1;
            viewer?.showModal();
          "
        ></button>
      </div>
      <button
        class="review-prev"
        aria-label="Previous review image"
        @click="
          movePhoto(-1);
          viewer?.showModal();
        "
      >
        ‹
      </button>
      <button
        class="review-next"
        aria-label="Next review image"
        @click="
          movePhoto(1);
          viewer?.showModal();
        "
      >
        ›
      </button>
      <dialog
        ref="viewer"
        aria-label="Review photo viewer"
        @click.self="viewer?.close()"
        @keydown.left.prevent="movePhoto(-1)"
        @keydown.right.prevent="movePhoto(1)"
      >
        <div
          class="review-enlarged"
          :style="position(photo)"
          role="img"
          :aria-label="'Review photo ' + (photo + 1)"
        ></div>
        <button
          class="review-prev"
          aria-label="Previous"
          @click="movePhoto(-1)"
        >
          ‹
        </button>
        <button class="review-next" aria-label="Next" @click="movePhoto(1)">
          ›
        </button>
        <button
          class="review-close"
          aria-label="Close review photo"
          @click="viewer?.close()"
        >
          ×
        </button>
      </dialog>
    </section>
    <div class="pd-review-controls">
      <input
        type="search"
        placeholder="Search reviews"
        aria-label="Search reviews"
        v-model="q"
      />
      <select aria-label="Rating" v-model="rating">
        <option value="">Rating</option>
        <option v-for="n in 5" :key="n" :value="String(n)">
          {{ n }} stars
        </option>
      </select>
      <label
        >Sort by:
        <select aria-label="Sort reviews" v-model="order">
          <option>Newest</option>
          <option>Oldest</option>
          <option>Highest</option>
        </select></label
      >
    </div>
    <template v-if="example"
      ><h3>Popular topics</h3>
      <div class="pd-topics">
        <button
          v-for="topic in [
            'quality',
            'gifts',
            'color',
            'cold',
            'leak',
            'design',
            'home',
            'work',
            'car',
            'shimmer',
          ].slice(0, more ? 10 : 8)"
          :key="topic"
          :aria-pressed="q === topic"
          @click="q = q === topic ? '' : topic"
        >
          {{ topic }}</button><button class="link" @click="more = !more">
          {{ more ? "Show less" : "Show more" }}
        </button>
      </div></template
    >
    <article
      class="pd-comment"
      v-for="(r, i) in reviews.slice((page - 1) * 4, page * 4)"
      :key="i"
    >
      <div>
        <strong>◉ &nbsp;{{ r.name }}</strong
        ><small v-if="r.date">Verified Buyer</small>
      </div>
      <div>
        <ProductStars :score="r.stars" />
        <h3>{{ r.title }}</h3>
        <p>{{ r.body }}</p>
      </div>
      <strong>{{ r.date }}</strong>
    </article>
    <p v-if="!reviews.length">
      {{
        q || rating
          ? "No matching reviews."
          : "No written reviews saved locally yet."
      }}
    </p>
    <div v-else class="pd-pages">
      <button :disabled="page === 1" @click="page--">‹</button
      ><button
        v-for="n in Math.ceil(reviews.length / 4)"
        :key="n"
        :aria-current="page === n ? 'page' : undefined"
        @click="page = n"
      >
        {{ n }}</button
      ><button :disabled="page * 4 >= reviews.length" @click="page++">›</button>
    </div>
    <details>
      <summary class="link">Write a review</summary>
      <ClientOnly><ReviewPanel :item="item" /></ClientOnly>
    </details>
  </div>
</template>
