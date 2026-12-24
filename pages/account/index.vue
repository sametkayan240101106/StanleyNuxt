<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useMeta(() => "Profile");
const user = useAuth();
const ui = useUi();
const editing = ref(false);
const paymentOpen = ref(false);
const name = ref("");
const email = ref("");
function editContact() {
  if (!user.profile) return;
  name.value = user.profile.name;
  email.value = user.profile.contactEmail || user.profile.email;
  editing.value = true;
}
function saveContact() {
  if (!user.profile || !name.value.trim()) return;
  user.profile = {
    ...user.profile,
    name: name.value.trim(),
    contactEmail: email.value.trim(),
  };
  editing.value = false;
  ui.notify("Contact saved");
}
function addAddress() {
  ui.editing = -1;
  ui.panel = "address";
}
</script>
<template>
  <section v-if="user.profile" class="member-profile" aria-label="Profile">
    <div>
      <div class="member-heading">
        <h1>Contact</h1>
        <button
          class="member-btn"
          @click="editing ? (editing = false) : editContact()"
        >
          {{ editing ? "Cancel" : "Edit" }}
        </button>
      </div>
      <form
        v-if="editing"
        class="member-box stack"
        @submit.prevent="saveContact"
      >
        <FormField label="Display name" v-model="name" />
        <FormField label="Contact email" type="email" v-model="email" />
        <small>Your sign-in email stays the same.</small>
        <button :disabled="!name.trim()" class="member-btn">Save</button>
      </form>
      <div v-else class="member-box member-contact">
        <span>Email</span
        ><span>{{ user.profile.contactEmail || user.profile.email }}</span>
      </div>
    </div>
    <div class="member-box member-reward">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2" y="8" width="20" height="5" rx="2" />
        <path
          d="M4 13v6q0 2 2 2h12q2 0 2-2v-6M12 8v13M12 8C1 8 6 0 10 4l2 4 2-4c4-4 9 4-2 4Z"
        />
      </svg>
      <strong>Earn your new member reward on your first purchase</strong>
      <NuxtLink class="member-btn" to="/collections/all">Shop Now</NuxtLink>
    </div>
    <section>
      <div class="member-heading">
        <h2>Addresses</h2>
        <button class="member-btn" @click="addAddress">Add</button>
      </div>
      <AddressBook v-if="user.addresses.length" embedded />
      <div v-else class="member-box member-empty">
        <span
          ><svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="3" /></svg
        ></span>
        No addresses added
      </div>
    </section>
    <section>
      <div class="member-heading">
        <h2>Payment methods</h2>
        <button class="member-btn" @click="paymentOpen = !paymentOpen">
          {{
            paymentOpen ? "Cancel" : user.profile.demoPayment ? "Edit" : "Add"
          }}
        </button>
      </div>
      <div v-if="paymentOpen" class="member-box stack">
        <strong>Demo payment</strong>
        <p>For simulated orders only. No card details are collected.</p>
        <button
          class="member-btn"
          @click="
            user.profile.demoPayment = !user.profile.demoPayment;
            paymentOpen = false;
          "
        >
          {{
            user.profile.demoPayment
              ? "Remove demo payment"
              : "Add demo payment"
          }}
        </button>
      </div>
      <div v-else class="member-box member-empty">
        <span
          ><svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <path d="M2 10h20M6 15h4" /></svg
        ></span>
        {{
          user.profile.demoPayment ? "Demo payment" : "No payment methods added"
        }}
      </div>
    </section>
    <div class="member-extra">
      <NuxtLink to="/account/favorites">Favorites</NuxtLink
      ><NuxtLink to="/account/reviews">Reviews</NuxtLink>
    </div>
  </section>
</template>
