<script setup>
import { ref } from 'vue';
import {
  FlButton,
  FlForm,
  FlSelect,
  FlDatePicker,
  FlCascader,
  FlSlider,
  FlPagination,
  FlSegmented,
  FlMenu,
  FlTabs,
  FlModal,
  FlDrawer,
  FlDropdown,
  FlPopover,
  message,
} from '@lifarn/fangly-ui';

const result = ref([]);
const page = ref(5);
const total = ref(50);
const segment = ref();
const tab = ref();
const menu = ref();
const choices = ref(['First', 'Second']);
const modal = ref(false);
const drawer = ref(false);
const picked = ref('');
</script>
<template>
  <FlForm @submit="(data) => (result = Array.from(data.entries()))">
    <FlSelect name="kind" :options="['A', 'B']" model-value="A" />
    <FlSelect name="many" multiple :options="['A', 'B']" :model-value="['B', 'A']" />
    <FlSelect name="excluded" disabled :options="['B']" model-value="B" />
    <FlDatePicker name="due" model-value="2026-12-01" />
    <FlCascader
      name="path"
      :options="[{ value: 'east', label: 'East', children: [{ value: 'bay', label: 'Bay' }] }]"
      :model-value="['east', 'bay']"
    />
    <FlButton type="submit" name="action" value="save">Submit</FlButton>
  </FlForm>
  <output id="form-result">{{ JSON.stringify(result) }}</output>
  <FlSlider label="Volume" />
  <FlPagination v-model="page" :total="total" />
  <button @click="total = 3">Filter</button>
  <output id="page">{{ page }}</output>
  <FlSegmented v-model="segment" :options="choices" />
  <FlTabs v-model="tab" :options="choices" />
  <FlMenu label="Sections" v-model="menu" :options="choices" />
  <button @click="choices = ['Second']">Remove first</button>
  <output id="selection">{{ [segment, tab, menu].join('/') }}</output>
  <button @click="modal = true">Open modal</button>
  <button @click="drawer = true">Open drawer</button>
  <FlModal v-model="modal" title="Edit">
    <FlPopover label="Actions">
      <FlDropdown label="Nested menu" :options="['Apply']" @select="picked = $event" />
    </FlPopover>
    <button @click="message.success('Saved', { duration: 0 })">Notify</button>
    <form method="dialog"><button>Native close</button></form>
  </FlModal>
  <FlDrawer v-model="drawer" title="Details">
    <FlDropdown label="Drawer menu" :options="['Apply']" @select="picked = $event" />
  </FlDrawer>
  <output id="picked">{{ picked }}</output>
</template>
