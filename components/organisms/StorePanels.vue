<script setup lang="ts">
const auth = useAuth(),
  ui = useUi(),
  catalog = useCatalog(),
  route = useRoute();
watch(
  () => route.fullPath,
  () => (ui.panel = ""),
);
const modal = ref<HTMLDialogElement>();
watch(
  () => ui.panel,
  (value) => {
    if (value) modal.value?.showModal();
    else modal.value?.close();
  },
  { flush: "post" },
);
</script>
<template>
  <div>
    <dialog
      ref="modal"
      :class="{
        centered: ['preview', 'address', 'login', 'region'].includes(ui.panel),
      }"
      @cancel="ui.panel = ''"
      @click.self="ui.panel = ''"
    >
      <div v-if="ui.panel" class="drawer" :key="ui.panel">
        <RoundButton class="close" aria-label="Close" @click="ui.panel = ''"
          >×</RoundButton
        ><BagContents v-if="ui.panel === 'cart'" mini /><IdentityForm
          v-else-if="ui.panel === 'login'"
          mode="login"
        /><AddressEditor v-else-if="ui.panel === 'address'" /><SearchPanel
          v-else-if="ui.panel === 'search'"
        />
        <div v-else-if="ui.panel === 'preview' && catalog.preview">
          <PhotoFrame
            :alt="catalog.preview.title"
            :src="catalog.preview.gallery[0]"
          /><ProductBuy :item="catalog.preview" mini />
        </div>
        <div v-else-if="ui.panel === 'region'">
          <h2>United States</h2>
          <p>USD · English · Demo store</p>
        </div>
        <nav v-else class="stack">
          <BrandMark /><NuxtLink to="/search">Shop all</NuxtLink
          ><NuxtLink to="/collections/new-arrivals">Trending</NuxtLink
          ><NuxtLink to="/collections/black">Customize</NuxtLink
          ><NuxtLink to="/sale">Sale</NuxtLink
          ><NuxtLink to="/pages/holiday-gift-guide">Holiday Gift Guide</NuxtLink
          ><NuxtLink to="/explore">Collections & stories</NuxtLink
          ><NuxtLink to="/account/favorites">Favorites</NuxtLink
          ><NuxtLink v-if="auth.profile" to="/account">My account</NuxtLink
          ><button v-else @click="ui.panel = 'login'">Sign in</button>
        </nav>
      </div>
    </dialog>
    <Transition name="drop"
      ><p v-if="ui.toast" class="toast" role="status">
        {{ ui.toast }}
      </p></Transition
    >
  </div>
</template>
