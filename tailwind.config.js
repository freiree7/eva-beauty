/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: "class",
    content: ["./*.html"],
    theme: {
        extend: {
            colors: {
                surface: "#FDFBF7",
                "on-surface": "#1A1A1A",
                primary: "#1A1A1A",
                "on-primary": "#FDFBF7",
                "surface-variant": "#E6D5C3",
                "on-surface-variant": "#5a4c41ff",
                "surface-container": "#F4ECE4",
                "surface-container-low": "#FAEDDF",
                "outline-variant": "#A39E9A",
            },
            borderRadius: {
                DEFAULT: "0.25rem",
                lg: "0.5rem",
                xl: "0.75rem",
                full: "9999px",
            },
            spacing: {
                "section-gap": "80px",
                "stack-lg": "48px",
                "stack-md": "16px",
                "stack-sm": "8px",
                gutter: "24px",
                "margin-safe": "32px",
            },
            fontFamily: {
                "body-lg": ["Manrope"],
                "headline-xl": ["Playfair Display"],
                "label-sm": ["Manrope"],
                "headline-lg-mobile": ["Playfair Display"],
                "body-md": ["Manrope"],
                "headline-lg": ["Playfair Display"],
            },
            fontSize: {
                "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
                "headline-xl": [
                    "48px",
                    {
                        lineHeight: "56px",
                        letterSpacing: "-0.02em",
                        fontWeight: "600",
                    },
                ],
                "label-sm": [
                    "12px",
                    {
                        lineHeight: "16px",
                        letterSpacing: "0.1em",
                        fontWeight: "600",
                    },
                ],
                "headline-lg-mobile": [
                    "28px",
                    { lineHeight: "36px", fontWeight: "500" },
                ],
                "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
                "headline-lg": [
                    "32px",
                    { lineHeight: "40px", fontWeight: "500" },
                ],
            },
        },
    },
    plugins: [
        require("@tailwindcss/forms"),
        require("@tailwindcss/container-queries"),
    ],
};
