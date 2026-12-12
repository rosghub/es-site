<script setup lang="ts">
// The header links to Guides only. Reference is reachable from here.
const helpLinks = [
  { text: "Guides", link: "/docs/guide/account-team-access" },
  { text: "Reference", link: "/docs/reference/items" },
];
</script>

<template>
  <footer class="site-footer">
    <nav class="site-footer-help" aria-label="Help">
      <p class="site-footer-heading">Help</p>
      <ul>
        <li v-for="item in helpLinks" :key="item.link">
          <a :href="item.link">{{ item.text }}</a>
        </li>
      </ul>
    </nav>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--vp-c-divider);
  padding: 28px 32px 40px;
  background: var(--vp-c-bg);
}

.site-footer-help {
  max-width: 1224px;
  margin: 0 auto;
}

.site-footer-heading {
  margin: 0 0 10px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.site-footer ul {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.site-footer a {
  color: var(--vp-c-brand-1);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.site-footer a:hover {
  text-decoration: underline;
}

@media (max-width: 600px) {
  .site-footer {
    padding: 24px 20px 32px;
  }
}
</style>
