<template>

    <div class="max-w-xl w-screen mx-auto overflow-hidden relative">

        <header-buttons>
            <div class="text-white">
                ждут собеседования
            </div>
        </header-buttons>

        <div class="grid grid-cols-2 mt-4 mx-4 gap-2">
            <candidate-card v-for="i in 5"></candidate-card>
        </div>

    </div>



</template>

<script setup>

import { ref } from 'vue'
import HeaderButtons from '../Header-buttons.vue';
import CandidateCard from '../CandidateCard.vue';



</script>