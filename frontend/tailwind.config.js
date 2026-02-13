/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--color-bg-base)",
                surface: "var(--color-bg-surface)",
                primary: "var(--color-text-primary)",
                secondary: "var(--color-text-secondary)",
                accent: "var(--color-accent)",
            },
        },
    },
    plugins: [],
}
