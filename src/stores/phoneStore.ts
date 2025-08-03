import { defineStore } from 'pinia'
import { ref } from 'vue'

interface PhoneStore {
  operator: string
  hour: string
  battery: number
  signal: {
    level: number
    show: boolean
    velocity: string
  }
  contact: {
    name: string
    status: string
  }
  messages: {
    id: string
    text: string
    status: string
    sender: boolean
    time: string
  }[]
  footer: {
    message: string
  }
}

export const usePhoneStore = defineStore('phone', () => {
  const phone = ref<PhoneStore>({
    operator: 'Movistar',
    hour: '12:00',
    battery: 85,
    signal: {
      level: 3,
      show: true,
      velocity: '4G',
    },
    contact: {
      name: 'John Doe',
      status: 'online',
    },
    messages: [
      { id: '1', text: 'Hello!', status: 'sent', sender: false, time: '12:00 p. m' },
      { id: '2', text: 'Hi there!', status: 'read', sender: true, time: '12:01 p. m' },
      { id: '3', text: 'How are you?', status: 'sent', sender: false, time: '12:02 p. m' },
    ],
    footer: {
      message: 'Message...',
    },
  })

  const deleteMessage = (messageId: string) => {
    phone.value.messages = phone.value.messages.filter((message) => message.id !== messageId)
  }

  return { phone, deleteMessage }
})
