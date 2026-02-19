tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#F4C753",
                "background-light": "#f8f7f6",
                "background-dark": "#221d10",
                "foreground-light": "#1c1917",
                "foreground-dark": "#e7e5e4",
                "card-light": "#ffffff",
                "card-dark": "#2d1a1a",
                "input-light": "#f1f5f9",
                "input-dark": "#3d2c2c",
                "subtle-light": "#6b7280",
                "subtle-dark": "#9ca3af"
            },
            fontFamily: {
                display: "Public Sans"
            },
            borderRadius: {
                DEFAULT: "0.25rem",
                lg: "0.5rem",
                xl: "0.75rem",
                full: "9999px"
            }
        }
    }
};