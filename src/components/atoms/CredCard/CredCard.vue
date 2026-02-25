<template>
  <div
    class="flex gap-4 items-start text-[0.85rem] text-muted border-t border-white/10 pt-4"
  >
    <span class="text-accent text-base shrink-0 mt-0.5">◈</span>
    <div>
      <strong class="block text-content font-medium text-[0.9rem]">{{
        institution
      }}</strong>
      <slot />
    </div>
  </div>
</template>

<script src="./CredCard.js"></script>
