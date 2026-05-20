<template>
    <div class="bg-info rounded p-2 m-2">
        <h3>name: {{ name }}</h3>
        <p>Email: {{ email }}</p>
        <p>Phone: {{ phone }}</p>
        <p class="float">Owner: {{ owner }}</p>
    </div>
</template>

<script setup>
import { ref, defineProps } from "vue";

const props = defineProps({
    name: String,
    phone: Number,
    owner: Number,
    email: {
        type: String,
        required: false,
        default: "n/a",
    },
});
</script>
