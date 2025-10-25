<template>
    <div class="px-4 pt-18">
        <div class="flex justify-between">
            <a class="rounded-xl bg-darkblue px-6 py-2">
                <svg width="9" height="14" viewBox="0 0 9 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.4 12.6L7 14L-3.0598e-07 7L7 -5.14596e-07L8.4 1.4L2.825 7L8.4 12.6Z" fill="#99DEE2" />
                </svg>
            </a>

            <slot></slot>

            <a class="rounded-xl bg-darkblue px-6 py-2">
                <svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M0 11.5V9.58333H17.25V11.5H0ZM0 6.70833V4.79167H17.25V6.70833H0ZM0 1.91667V0H17.25V1.91667H0Z"
                        fill="#99DEE2" />
                </svg>
            </a>
        </div>
    </div>
</template>

<script setup>

</script>
