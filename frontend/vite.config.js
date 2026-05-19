// controllers/userController.js
export const getUsers = (req, res) => {
   res.json(["Sam", "Juan"]);
};
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})