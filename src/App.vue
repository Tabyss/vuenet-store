<template>
    <div class="bg-info">{{ message }}</div>
    <ButtonCount />
    <div class="row">
        <div class="col-12" v-for="contact in contacts" :key="contact.name">
            <Contact :name="contact.name" :phone="contact.phone" :owner="contact.owner" :email="contact.email" />
        </div>
    </div>
    <Contact
        name="abi"
        :phone="7124652347637"
        :owner="contactOwner"
        email="toby@gmail.com"
    />
</template>

<script setup>
import { reactive, ref } from "vue";
import ButtonCount from "./components/ButtonCount.vue";

const message = "hellow wordl";
const contactOwner = ref("76736563248");

const contacts = reactive([
    {
        name: "toby 1",
        phone: 87123479832,
        owner: contactOwner.value,
        email: "toby@gmail.com",
    },
    {
        name: "toby 2",
        phone: 87123479832,
        owner: contactOwner.value,
        email: "toby@gmail.com",
    },
    {
        name: "toby 3",
        phone: 87123479832,
        owner: contactOwner.value,
        email: "toby@gmail.com",
    },
    {
        name: "toby 4",
        phone: 87123479832,
        owner: contactOwner.value,
        email: "toby@gmail.com",
    },
]);
</script>
