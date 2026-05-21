<template>
  <div class="bg-black text pt-3" :style="{ height: '100vh' }">
    <h1 class="text-center text-success">ContactOPedia</h1>
    <div class="container">
      <div class="row text-white p-2 mb-2">
        <div class="col-6">Owner Contact : <input v-model="contactOwner" /></div>
        <div class="col-6 text-end">
          Max Lucky Number : <input v-model.number="maxNumber" />
        </div>
      </div>

      <br /><br />
      <AddContact @add-contact="onAddContact"></AddContact>
      <div class="row">
        <div class="col-12" v-for="contact in contacts" :key="contact.name">
          <Contact
            :name="contact.name"
            :phone="contact.phone"
            :owner="contact.owner"
            :email="contact.email"
            :isFavorite="contact.isFavorite"
            @update-favorite="
              contact.isFavorite = onUpdateFavorite($event, contact.phone)
            "
          ></Contact>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { provide, reactive, ref } from "vue";
import ButtonCount from "./components/ButtonCount.vue";
import AddContact from "./components/AddContact.vue";

const message = "hellow wordl";
const contactOwner = ref("76736563248");
const maxNumber = ref(100);
provide("maxLuckyNumber", maxNumber)

const contacts = reactive([
    {
        name: "toby 1",
        phone: 87123479832,
        owner: contactOwner.value,
        email: "toby@gmail.com",
        isFavorite: false,
    },
    {
        name: "toby 2",
        phone: 87123479832,
        owner: contactOwner.value,
        email: "toby@gmail.com",
        isFavorite: true,
    },
    {
        name: "toby 3",
        phone: 87123479832,
        owner: contactOwner.value,
        email: "toby@gmail.com",
        isFavorite: true,
    },
    {
        name: "toby 4",
        phone: 87123479832,
        owner: contactOwner.value,
        email: "toby@gmail.com",
        isFavorite: true,
    },
]);

function onAddContact(contact) {
  contact.owner = contactOwner.value;
  contact.isFavorite = false;
  contacts.push(contact);
}

function onUpdateFavorite(isFavoriteChild){
    return !isFavoriteChild.isFavorite
}
</script>
