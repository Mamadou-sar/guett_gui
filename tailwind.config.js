/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: "#16610E",
                secondary: "#F97A00",
                accent: "#FED16A",
                lightAccent: "#FFF4A4",
                background: "#F3F4F6",
                textPrimary: "#111827",
                textSecondary: "#6B7280",
                light: {
                    100: "#FFFFFF",
                    200: "#F9FAFB",
                    300: "#F3F4F6",
                    400: "#E5E7EB",
                },
                dark: {
                    100: "#1F2937",
                    200: "#374151",
                    300: "#4B5563",
                    400: "#6B7280",
                },
            },
        },
    },
    plugins: [],
}

