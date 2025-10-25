<template>
    <div class="rounded-3xl overflow-hidden relative">
        <img class="h-[243px] w-full object-cover" src="/images/1.png" alt="photo">

        <div class="absolute bottom-0 backdrop-blur-sm bg-black/74 rounded-t-2xl px-4 py-3 w-full">
            <div class="bg-black/74 rounded-t-3xl -mt-10 w-fit mx-auto backdrop-blur-sm pt-1 px-2">
                <div class="bg-darkcyan w-[105px] text-center text-xs text-white rounded-t-3xl rounded-b-lg py-1 px-2">
                    devOps
                </div>
            </div>
            <div class="text-orange text-xs raleway-extrabold uppercase pt-3">ФРОЛОВА</div>
            <div class="text-white text-xs raleway-semibold">Екатерина Дмитриевна</div>
        </div>
    </div>
</template>

<script setup>

import { ref } from 'vue'

const props = defineProps({
    name: String,
    lastname: String,
    surname: String,
    position: String,
})

</script>