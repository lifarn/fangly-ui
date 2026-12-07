<script setup lang="ts">
defineProps<{ disabled?: boolean; novalidate?: boolean }>();
const emit = defineEmits<{ submit: [data: FormData, event: SubmitEvent] }>();
function submit(event: Event) {
  const form = event.currentTarget as HTMLFormElement;
  const submission = event as SubmitEvent;
  emit('submit', new FormData(form, submission.submitter), submission);
}
</script>
<template>
  <form class="fl-form" :novalidate="novalidate" @submit.prevent="submit">
    <fieldset class="fl-form-fields" :disabled="disabled"><slot /></fieldset>
  </form>
</template>
