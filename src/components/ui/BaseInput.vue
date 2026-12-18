<script setup lang="ts">
import { computed } from 'vue'

let nextInputId = 0

const props = withDefaults(
  defineProps<{
    modelValue: string | number | null;
    label: string;
    type?: string;
    error?: string;
    required?: boolean;
    placeholder?: string;
    ariaLabel?: string;
    id?: string;
    name?: string;
    autocomplete?: string;
    readonly?: boolean;
    disabled?: boolean;
    labelPosition?: 'inside' | 'above';
  }>(),
  {
    type: 'text',
    error: '',
    required: false,
    placeholder: ' ',
    readonly: false,
    disabled: false,
    labelPosition: 'inside',
  },
)

const emit = defineEmits<{
  (event: 'update:modelValue', value: string): void;
}>()

const inputValue = computed({
  get: () => props.modelValue ?? '',
  set: (value: string | number | null) =>
    emit('update:modelValue', String(value ?? '')),
})

const generatedInputId = `base-input-${++nextInputId}`
const inputId = computed(() => props.id || generatedInputId)
const errorId = computed(() => `${inputId.value}-error`)
</script>

<template>
  <div class="space-y-1.5">
    <div v-if="labelPosition === 'above'" class="space-y-1.5">
      <label :for="inputId" class="block text-sm font-medium text-gray-700 mb-1 font-comfortaa">
        {{ label }}<span v-if="required" class="text-red-500">*</span>
      </label>
        <input
         :id="inputId"
         :name="name"
        v-model="inputValue"
        :type="type"
        :placeholder="placeholder"
         :aria-label="ariaLabel"
         :aria-describedby="error ? errorId : undefined"
         :aria-invalid="error ? 'true' : undefined"
         :autocomplete="autocomplete"
        :required="required"
        :readonly="readonly"
        :disabled="disabled"
        class="base-input font-comfortaa"
        :class="error ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''"
      />
    </div>

    <div v-else class="relative">
      <input
        :id="inputId"
        :name="name"
        v-model="inputValue"
        :type="type"
        :placeholder="placeholder"
        :aria-label="ariaLabel"
        :aria-describedby="error ? errorId : undefined"
        :aria-invalid="error ? 'true' : undefined"
        :autocomplete="autocomplete"
        :required="required"
        :readonly="readonly"
        :disabled="disabled"
        class="peer base-input pt-5 font-comfortaa"
        :class="error ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''"
      />
      <label
        :for="inputId"
        class="pointer-events-none absolute left-4 top-3 text-xs font-medium text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-3 peer-focus:text-xs peer-focus:text-primary font-comfortaa"
      >
        {{ label }}<span v-if="required" class="text-red-500">*</span>
      </label>
    </div>

    <p v-if="error" :id="errorId" class="text-xs text-red-500" role="alert">{{ error }}</p>
  </div>
</template>
