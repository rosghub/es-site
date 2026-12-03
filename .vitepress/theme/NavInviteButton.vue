<script setup lang="ts">
// The beta invite link in the top navigation, styled as the landing page's
// amber invite button. VitePress renders it in the header bar, and again in
// the phone menu with screenMenu set.
defineProps<{
  text: string;
  // Shown instead of text on tablets, where the header bar is crowded.
  shortText: string;
  link: string;
  screenMenu?: boolean;
}>();
</script>

<template>
  <!-- target="_self" loads the landing page in full, since the web app
       serves it on the live site. -->
  <a
    :class="['nav-invite-button', { 'nav-invite-button--screen': screenMenu }]"
    :href="link"
    :aria-label="text"
    target="_self"
  >
    <span class="nav-invite-button__long">{{ text }}</span>
    <span class="nav-invite-button__short">{{ shortText }}</span>
    <span class="nav-invite-button__arrow" aria-hidden="true">&nbsp;→</span>
  </a>
</template>

<style scoped>
/* Matches the landing page's amber and navy invite button. */
.nav-invite-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  align-self: center;
  margin-left: 12px;
  padding: 9px 22px;
  border-radius: 10px;
  background: #f5a623;
  color: #1e2d4a;
  font-size: 14px;
  font-weight: 800;
  line-height: 1.2;
  white-space: nowrap;
  text-decoration: none;
  box-shadow: 0 4px 16px rgba(245, 166, 35, 0.35);
  transition: background-color 0.18s, transform 0.18s;
}

.nav-invite-button__short {
  display: none;
}

.nav-invite-button:hover {
  background: #e09510;
  transform: translateY(-1px);
}

.nav-invite-button:focus-visible {
  outline: 2px solid #1e2d4a;
  outline-offset: 2px;
}

/* The header bar is crowded on tablets, so the button gets smaller there. */
@media (min-width: 768px) and (max-width: 1023px) {
  .nav-invite-button {
    margin-left: 8px;
    padding: 7px 12px;
    font-size: 13px;
  }

  .nav-invite-button__arrow {
    display: none;
  }
}

@media (min-width: 768px) and (max-width: 959px) {
  .nav-invite-button__long {
    display: none;
  }

  .nav-invite-button__short {
    display: inline;
  }
}

.nav-invite-button--screen {
  display: flex;
  margin: 24px 0 0;
  padding: 12px 22px;
  font-size: 16px;
}

.nav-invite-button--screen .nav-invite-button__long,
.nav-invite-button--screen .nav-invite-button__arrow {
  display: inline;
}

.nav-invite-button--screen .nav-invite-button__short {
  display: none;
}
</style>
