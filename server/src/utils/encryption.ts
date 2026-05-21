import CryptoJS from 'crypto-js'
import { config } from '../config/index.js'

export function encrypt(text: string): string {
  return CryptoJS.AES.encrypt(text, config.encryptionKey).toString()
}

export function decrypt(ciphertext: string): string {
  const bytes = CryptoJS.AES.decrypt(ciphertext, config.encryptionKey)
  return bytes.toString(CryptoJS.enc.Utf8)
}

export function hashPhone(phone: string): string {
  return CryptoJS.SHA256(phone + config.encryptionKey).toString().slice(0, 16)
}
