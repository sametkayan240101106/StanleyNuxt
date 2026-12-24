<script setup lang="ts">
import navigation from "~/server-api/data/store-navigation.json";
const ui = useUi();
const expanded = ref<string[]>([]);
const email = ref("");
const subscribed = ref(false);
const cookies = ref(false);
const { analytics, advertising, load, save } = useCookiePreferences();
function openCookies() {
  load();
  cookies.value = true;
}
function toggle(title: string) {
  expanded.value = expanded.value.includes(title)
    ? expanded.value.filter((s) => s !== title)
    : [...expanded.value, title];
}
function subscribe() {
  if (email.value.trim()) {
    subscribed.value = true;
    email.value = "";
  }
}
function saveCookies() {
  save();
  cookies.value = false;
}
const socials = [
  {
    title: "TikTok",
    icon: "social-tiktok",
    link: "https://www.tiktok.com/@stanley1913",
  },
  {
    title: "Instagram",
    icon: "social-instagram",
    link: "https://www.instagram.com/stanley1913_brand/",
  },
  {
    title: "Facebook",
    icon: "social-facebook",
    link: "https://www.facebook.com/Stanley1913/",
  },
  {
    title: "YouTube",
    icon: "social-youtube",
    link: "https://www.youtube.com/@Stanley1913",
  },
];
</script>
<template>
  <footer class="stanley-footer">
    <div id="newsletter" class="stanley-footer-news">
      <div>
        <h2>Be the first to know</h2>
        <p>Hear about new arrivals, sales, and other news.</p>
      </div>
      <form class="footer-subscribe" @submit.prevent="subscribe">
        <input
          v-model="email"
          type="email"
          aria-label="Email address"
          placeholder="Email address"
          required
        /><button type="submit">Sign up</button>
      </form>
      <p v-if="subscribed" role="status">
        Thank you! Your demo subscription has been saved.
      </p>
      <div class="footer-sms">
        <h3>
          To receive SMS updates, text <strong>STANLEY1913</strong> to
          <strong>22936</strong>
        </h3>
        <p>
          Msg &amp; data rates may apply. Msg frequency varies. Unsubscribe at
          any time by replying STOP or clicking the unsubscribe link (where
          available). <NuxtLink to="/privacy">Privacy Policy</NuxtLink> &amp;
          <NuxtLink to="/pages/mobile-messaging-terms">Terms</NuxtLink>.
        </p>
      </div>
      <div class="footer-social">
        <a
          v-for="social in socials"
          :key="social.title"
          :href="social.link"
          :aria-label="social.title"
          target="_blank"
          rel="noopener noreferrer"
          ><img :src="'/media/' + social.icon + '.svg'" :alt="social.title"
        /></a>
      </div>
      <img class="footer-bear" src="/media/logo-bear.svg" alt="Stanley" />
    </div>
    <div class="stanley-footer-content">
      <div class="footer-help">
        <h2>Need Help?</h2>
        <div>
          <NuxtLink to="/pages/order-tracking">Track My Order</NuxtLink
          ><NuxtLink to="/returns">Start A Return</NuxtLink
          ><NuxtLink to="/pages/contact">Contact Us</NuxtLink>
        </div>
      </div>
      <div class="footer-menus">
        <section v-for="menu in navigation.footer" :key="menu.title">
          <h3 class="footer-menu-heading">{{ menu.title }}</h3>
          <button
            class="footer-menu-toggle"
            type="button"
            :aria-expanded="expanded.includes(menu.title)"
            @click="toggle(menu.title)"
          >
            {{ menu.title }}
            <span>{{ expanded.includes(menu.title) ? "−" : "+" }}</span>
          </button>
          <div
            class="footer-menu-links"
            :class="{ opened: expanded.includes(menu.title) }"
          >
            <NuxtLink
              v-for="link in menu.links"
              :key="link.title"
              :to="link.to"
              >{{ link.title }}</NuxtLink
            >
            <button
              v-if="menu.title === 'Legal'"
              class="footer-cookie"
              type="button"
              @click="openCookies"
            >
              Cookie Preferences
            </button>
          </div>
        </section>
      </div>
      <div class="footer-bottom">
        <small>© PMI WW Brands, LLC, All Rights Reserved</small
        ><button
          aria-label="Select Location and Language"
          @click="ui.panel = 'region'"
        >
          USA ﹀ <img :src="navigation.flag" alt="United States" />
        </button>
      </div>
    </div>
    <div
      v-if="cookies"
      class="footer-cookie-overlay"
      @click.self="
        load();
        cookies = false;
      "
    >
      <section role="dialog" aria-modal="true" aria-label="Cookie Preferences">
        <h2>Cookie Preferences</h2>
        <p>Choose optional cookies for this local store.</p>
        <label
          ><input type="checkbox" checked disabled /> Essential cookies</label
        ><label
          ><input v-model="analytics" type="checkbox" /> Analytics
          cookies</label
        ><label
          ><input v-model="advertising" type="checkbox" /> Advertising
          cookies</label
        ><button class="action" @click="saveCookies">Save preferences</button
        ><button
          @click="
            load();
            cookies = false;
          "
        >
          Close
        </button>
      </section>
    </div>
  </footer>
</template>
