export type FieldRule = (value: string) => string | null

export function useFormValidation() {
  const errors = ref<Record<string, string>>({})

  const rules = {
    required: (label = 'Bu alan'): FieldRule => (value) =>
      value.trim().length > 0 ? null : `${label} zorunludur.`,
    email: (): FieldRule => (value) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        ? null
        : 'Geçerli bir e-posta adresi girin.',
    minLength: (min: number, label = 'Bu alan'): FieldRule => (value) =>
      value.trim().length >= min
        ? null
        : `${label} en az ${min} karakter olmalıdır.`,
    phone: (): FieldRule => (value) =>
      /^(\+90|0)?5\d{9}$/.test(value.replace(/\s+/g, ''))
        ? null
        : 'Geçerli bir cep telefonu numarası girin (05XX...).',
    cardNumber: (): FieldRule => (value) =>
      /^\d{16}$/.test(value.replace(/\s+/g, ''))
        ? null
        : 'Kart numarası 16 haneli olmalıdır.',
    cardExpiry: (): FieldRule => (value) =>
      /^(0[1-9]|1[0-2])\/\d{2}$/.test(value.trim())
        ? null
        : 'Son kullanma tarihini AA/YY biçiminde girin.',
    cvv: (): FieldRule => (value) =>
      /^\d{3,4}$/.test(value.trim())
        ? null
        : 'CVV 3 veya 4 haneli olmalıdır.',
    matches: (target: () => string, message: string): FieldRule => (value) =>
      value === target() ? null : message,
  }

  function validateField(name: string, value: string, fieldRules: FieldRule[]): boolean {
    for (const rule of fieldRules) {
      const error = rule(value)
      if (error) {
        errors.value[name] = error
        return false
      }
    }
    delete errors.value[name]
    return true
  }

  function validateForm(schema: Record<string, { value: string; rules: FieldRule[] }>): boolean {
    let valid = true
    for (const [name, field] of Object.entries(schema)) {
      if (!validateField(name, field.value, field.rules)) {
        valid = false
      }
    }
    return valid
  }

  function clearErrors(): void {
    errors.value = {}
  }

  return {
    errors,
    rules,
    validateField,
    validateForm,
    clearErrors,
  }
}
