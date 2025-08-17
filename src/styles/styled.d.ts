import 'styled-components';

declare module 'styled-components' {
    export interface DefaultTheme {
        colors: {
            bg: string,
            panel: string,
            panelSoft: string,
            card: string,
            border: string,
            text: string,
            textMuted: string,
            good: string,
            warn: string,
            critical: string,
            accent: string,
            blue: string,
            magenta: string,
        },
        radii: {
            xl: string,
            lg: string,
            md: string,
            sm: string,
        },
        shadow: string,
    }
}