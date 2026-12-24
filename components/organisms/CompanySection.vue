<script setup lang="ts">
import type { CompanyPage, Story } from "~/types";
import navigation from "~/server-api/data/store-navigation.json";
const props = defineProps<{
  content: CompanyPage;
  story: Story;
  articles: Story[];
  pending: boolean;
  failed: boolean;
}>();
defineEmits<{ retry: [] }>();
const path = props.story.path;
const directory = [
  {
    title: "Shop",
    links: [
      { title: "Explore", to: "/explore" },
      { title: "Search products", to: "/search" },
      { title: "My account", to: "/account" },
      { title: "Cart", to: "/cart" },
    ],
  },
  ...navigation.footer,
];
const search = ref(""),
  limit = ref(9);
watch(search, () => (limit.value = 9));
const matches = (text: string) =>
  text.toLowerCase().includes(search.value.trim().toLowerCase());
const articles = computed(() => props.articles.filter((a) => matches(a.title)));
const answers = computed(() =>
  props.content.sections.filter((s) => matches(s.join(" "))),
);
const topics = [
  ["Journal", "/pages/blog"],
  ["Recipes", "/blogs/recipes"],
  ["How-to guides", "/blogs/how-to-guides"],
  ["Outdoor social", "/blogs/outdoor-social"],
  ["Newsroom", "/pages/newsroom"],
];
const topic = ref("Product care"),
  message = ref(""),
  preview = ref(false),
  product = ref("");
const { analytics, advertising, load, save } = useCookiePreferences();
const saved = ref(false);
if (props.content.title === "Your Privacy Choices") onMounted(load);
</script>
<template>
  <article class="wrap corporate">
    <nav class="trail">
      <NuxtLink to="/">Stanley 1913</NuxtLink> / {{ content.title }}
    </nav>
    <header :class="{ split: content.hero && story.images.length }">
      <div>
        <h1>{{ content.title }}</h1>
        <p>{{ content.intro }}</p>
      </div>
      <img
        v-if="content.hero && story.images.length"
        :src="story.images[0]"
        alt=""
      />
    </header>
    <div v-if="path === '/pages/site-map'" class="directory">
      <section v-for="group in directory" :key="group.title">
        <h2>{{ group.title }}</h2>
        <NuxtLink
          v-for="link in group.links.filter((l) => l.to.startsWith('/'))"
          :key="link.to"
          :to="link.to"
          >{{ link.title }}</NuxtLink
        >
      </section>
    </div>
    <section v-else-if="content.feed || /^\/blogs\/[^/]+$/.test(path)">
      <nav class="topics">
        <NuxtLink v-for="[label, url] in topics" :key="url" :to="url">{{
          label
        }}</NuxtLink>
      </nav>
      <input
        type="search"
        v-model="search"
        aria-label="Search articles"
        placeholder="Search articles"
      />
      <p v-if="pending">Loading stories…</p>
      <button v-else-if="failed" class="action" @click="$emit('retry')">
        Retry loading stories
      </button>
      <p v-else-if="!articles.length" role="status">No stories found.</p>
      <div v-else class="cards">
        <NuxtLink
          v-for="a in articles.slice(0, limit)"
          :key="a.path"
          :to="a.path"
        >
          <img v-if="a.images[0]" :src="a.images[0]" alt="" loading="lazy" />
          <h2>{{ a.title }}</h2></NuxtLink
        >
      </div>
      <button v-if="limit < articles.length" class="action" @click="limit += 9">
        Show more
      </button>
    </section>
    <section
      v-else-if="content.title.includes('FAQ') || path === '/pages/faq'"
      class="narrow"
    >
      <input
        type="search"
        v-model="search"
        placeholder="Search questions"
        aria-label="Search questions"
      />
      <p v-if="!answers.length" role="status">No matching questions.</p>
      <details v-for="[title, body, label, url] in answers" :key="title">
        <summary>{{ title }}</summary>
        <p>{{ body }}</p>
        <NuxtLink v-if="url" :to="url">{{ label }}</NuxtLink>
      </details>
    </section>
    <div v-else class="cards">
      <section
        v-for="[title, body, label, url] in content.sections"
        :key="title"
      >
        <h2>{{ title }}</h2>
        <p>{{ body }}</p>
        <NuxtLink v-if="url" :to="url">{{ label }} →</NuxtLink>
      </section>
    </div>
    <form
      v-if="path === '/pages/contact'"
      @submit.prevent="preview = true"
      @input="preview = false"
    >
      <label
        >Topic<select v-model="topic">
          <option>Product care</option>
          <option>Orders</option>
          <option>Returns</option>
          <option>Warranty</option>
        </select></label
      >
      <label
        >Message<textarea
          required
          minlength="10"
          maxlength="1200"
          rows="4"
          v-model.trim="message"
        />
      </label>
      <button class="action" :disabled="message.length < 10">
        Preview request
      </button>
      <div v-if="preview" role="status">
        <strong>{{ topic }} · Demo only, nothing sent</strong>
        <p>{{ message }}</p>
      </div>
    </form>
    <form
      v-if="content.title === 'Your Privacy Choices'"
      @submit.prevent="
        save();
        saved = true;
      "
      @change="saved = false"
    >
      <CheckField v-model="analytics" label="Analytics" />
      <CheckField v-model="advertising" label="Advertising" />
      <button class="action">Save preferences</button
      ><span role="status">{{ saved ? "Preferences saved." : "" }}</span>
    </form>
    <section v-if="path === '/pages/take-back-program'" class="narrow">
      <label
        >Product type<select v-model="product">
          <option value="">Choose a product</option>
          <option>Steel drinkware</option>
          <option>Bags and accessories</option>
        </select></label
      >
      <p v-if="product" role="status">
        {{
          product === "Steel drinkware"
            ? "Separate removable parts and ask your local recycler about stainless steel."
            : "Check local repair or donation options for bags and accessories."
        }}
      </p>
    </section>
  </article>
</template>
<style scoped>
.corporate {
  padding-block: 18px 80px;
  overflow-wrap: anywhere;
}
.trail {
  font-size: 14px;
  margin-bottom: 24px;
}
.corporate a {
  text-decoration: underline;
  text-underline-offset: 4px;
}
header {
  background: #f5f4f0;
  text-align: center;
  margin-bottom: 40px;
}
header div {
  padding: clamp(32px, 5vw, 84px);
}
.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  text-align: left;
}
.split img {
  width: 100%;
  height: 100%;
  max-height: 490px;
  object-fit: cover;
}
h1 {
  font-size: clamp(36px, 4.6vw, 76px);
  letter-spacing: -0.045em;
  line-height: 1;
  margin: 0;
}
p {
  line-height: 1.6;
  margin: 12px 0 20px;
}
header p {
  max-width: 58ch;
  margin: 20px auto 0;
  font-size: 18px;
}
.cards,
.directory {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(310px, 100%), 1fr));
  gap: 32px;
  margin-bottom: 32px;
}
.directory {
  grid-template-columns: repeat(auto-fit, minmax(min(215px, 100%), 1fr));
}
.directory a {
  display: block;
  margin-top: 16px;
}
h2 {
  font-size: 24px;
  line-height: 1.15;
  margin: 0;
}
.cards section,
details {
  border-top: 1px solid #ccc;
  padding: 22px 0;
}
.cards > a {
  text-decoration: none;
}
.cards > a:hover h2 {
  text-decoration: underline;
}
.cards img {
  width: 100%;
  aspect-ratio: 1.6;
  object-fit: cover;
  margin-bottom: 14px;
}
.topics {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 28px;
}
.topics .router-link-active {
  font-weight: bold;
}
.narrow,
form {
  max-width: 760px;
  margin: auto;
}
form {
  display: grid;
  gap: 20px;
  background: #f6f6f6;
  padding: 24px;
}
select,
textarea,
input[type="search"] {
  display: block;
  width: 100%;
  font: inherit;
  padding: 14px;
  border: 1px solid #777;
  border-radius: 5px;
  background: white;
  margin-top: 8px;
}
input[type="search"] {
  margin-bottom: 26px;
  max-width: 530px;
}
summary {
  cursor: pointer;
  font-size: 21px;
  font-weight: bold;
}
@media (max-width: 740px) {
  .split {
    grid-template-columns: 1fr;
  }
  .split img {
    height: 240px;
  }
}
</style>
