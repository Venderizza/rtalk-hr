<template>
    <div class="max-w-xl w-screen mx-auto overflow-hidden relative">

        <header-buttons>
            <div class="text-white">
                осталось заявок: <span class="text-orange">23</span>
            </div>
        </header-buttons>

    </div>

    <div class="rounded-3xl overflow-hidden mt-4 mx-4">
        <img class="scale-130 object-top object-cover h-[670px] max-h-[70vh]" src="/images/1.png" alt="">
    </div>

    <div class="bg-black/74 px-4 py-5 w-full backdrop-blur-sm fixed bottom-0 rounded-t-3xl max-w-xl transition-all duration-300"
        :class="{ 'h-[265px]': isShowInfo === false, 'h-[80%]': isShowInfo === true }">

        <div class="bg-black/74 rounded-t-3xl -mt-12 w-fit mx-auto backdrop-blur-sm pt-1 px-2">
            <button @click="toggleInfo" class="bg-darkcyan rounded-t-3xl rounded-b-lg py-2 px-5">
                <svg ref="svgArrow" class="transition-all duration-400"
                    :class="{ '': isShowInfo === false, 'scale-y-[-1]': isShowInfo === true }" width="14" height="9"
                    viewBox="0 0 14 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.4 8.4L0 7L7 0L14 7L12.6 8.4L7 2.825L1.4 8.4Z" fill="white" />
                </svg>
            </button>
        </div>

        <div class="mt-5 flex justify-between">
            <div>
                <div class="text-orange text-xl raleway-extrabold uppercase">ФРОЛОВА</div>
                <div class="text-white text-xl raleway-semibold">Екатерина Дмитриевна</div>
            </div>

            <div class="font-bold text-white bg-lightgray rounded-2xl px-6 py-2 h-fit text-xs">
                <span class="text-green">80</span> / 100
            </div>
        </div>

        <div v-if="!isShowInfo" class="line-clamp-3 raleway-medium text-gray-300 mt-5">
            Обладает развитыми навыками взаимодействия: от конструктивной обратной связи до решения конфликтов.
        </div>

        <div v-if="isShowInfo" class="raleway-medium text-gray-300 mt-5 fade-in-opacity">

            <a href="" class="flex gap-3 items-center bg-lightorange rounded-3xl px-5 py-1 w-fit">
                <div class="text-white text-sm">
                    посмотреть <span class="text-green raleway-bold">резюме</span>
                </div>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.05 9.75L8.25 2.55V9H9.75V0H0.75V1.5H7.2L0 8.7L1.05 9.75Z" fill="white" />
                </svg>
            </a>


            <div class="mt-8">
                <div class="font-bold text-green bg-lightgray rounded-2xl px-5 py-1 h-fit w-fit text-sm">
                    сильные стороны:
                </div>
                <p class="mt-3 text-sm overflow-y-scroll max-h-[180px]">
                    Исключительные коммуникативные навыки, структурированное мышление, уверенный лидер. Легко
                    устанавливает контакт, умеет ясно доносить сложные идеи. Продемонстрировала высокий эмоциональный
                    интеллект, высокий аналитический склад ума, любознательна, быстрая обучаемость. Задавала глубокие
                    вопросы по бизнес-процессам. Идеальные навыки работы с клиентами: эмпатия, обаяние, умение слышать
                    потребности.

                    Исключительные коммуникативные навыки, структурированное мышление, уверенный лидер. Легко
                    устанавливает контакт, умеет ясно доносить сложные идеи. Продемонстрировала высокий эмоциональный
                    интеллект, высокий аналитический склад ума, любознательна, быстрая обучаемость. Задавала глубокие
                    вопросы по бизнес-процессам. Идеальные навыки работы с клиентами: эмпатия, обаяние, умение слышать
                    потребности.

                    Исключительные коммуникативные навыки, структурированное мышление, уверенный лидер. Легко
                    устанавливает контакт, умеет ясно доносить сложные идеи. Продемонстрировала высокий эмоциональный
                    интеллект, высокий аналитический склад ума, любознательна, быстрая обучаемость. Задавала глубокие
                    вопросы по бизнес-процессам. Идеальные навыки работы с клиентами: эмпатия, обаяние, умение слышать
                    потребности.
                </p>

            </div>

            <div class="mt-8">
                <div class="font-bold text-orange bg-lightgray rounded-2xl px-5 py-1 h-fit w-fit text-sm">
                    стоит развивать:
                </div>
                <p class="mt-3 text-sm overflow-y-scroll max-h-[180px]">
                    Склонна к микроменеджменту. В ходе кейса стремилась контролировать все мелкие детали в
                    гипотетической команде, что может замедлять процессы и демотивировать опытных сотрудников

                    Склонна к микроменеджменту. В ходе кейса стремилась контролировать все мелкие детали в
                    гипотетической команде, что может замедлять процессы и демотивировать опытных сотрудников
                    Склонна к микроменеджменту. В ходе кейса стремилась контролировать все мелкие детали в
                    гипотетической команде, что может замедлять процессы и демотивировать опытных сотрудников

                </p>
            </div>

        </div>

        <div class="flex justify-between mt-5 fixed left-4 right-4 bottom-6 h-fit">
            <button class="bg-gray py-3 px-8 rounded-3xl text-orange flex gap-5 justify-center items-center">
                Отказать
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M1.45833 14.5833L0 13.125L5.83333 7.29167L0 1.45833L1.45833 0L7.29167 5.83333L13.125 0L14.5833 1.45833L8.75 7.29167L14.5833 13.125L13.125 14.5833L7.29167 8.75L1.45833 14.5833Z"
                        fill="#FF8761" />
                </svg>
            </button>

            <button class="bg-grayblue py-3 px-8 rounded-3xl text-cyan flex gap-5 justify-center items-center">
                Принять
                <svg width="17" height="13" viewBox="0 0 17 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M5.9375 12.526L0 6.58854L1.48438 5.10417L5.9375 9.55729L15.4948 0L16.9792 1.48438L5.9375 12.526Z"
                        fill="#99DEE2" />
                </svg>
            </button>
        </div>

        <div class="grad-bottom opacity-30 isolate -z-1"></div>

    </div>
</template>

<script setup>

import { ref } from 'vue'
import HeaderButtons from '../Header-buttons.vue';

const infoBlock = ref();
const isShowInfo = ref(false);
const svgArrow = ref();

function toggleInfo() {
    isShowInfo.value = !isShowInfo.value
}

</script>