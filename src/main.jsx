import React from 'react';
import ReactDOM from 'react-dom/client';
import {createTheme, MantineProvider} from '@mantine/core';
import { primary, accent, headingColor, alert, secondary } from './color-scheme.ts'
import '@mantine/core/styles.css';
import MainA from "./components/api-component/ApiComponent.jsx";

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);

const theme = createTheme({
    colors: {
        primary: primary,
        accent: accent,
        secondary: secondary,
        headingColor: headingColor,
        alert: alert,
    },
    primaryColor: 'headingColor',
    primaryShade: { light: 4, dark: 5 },
    components: {
        Button: {
            defaultProps: {
                size: 'md',
                radius: 'md',
                variant: 'filled',
            },
        },
        Title: {
            defaultProps: { order: 2 },
        },
        Modal: {
            styles: {
                defaultProps: {
                    centered: true,
                },
                root: {
                    size: '600px',
                    centered: true,
                },
                title: {
                    fontSize: "24px",
                    fontWeight: 700,
                    lineHeight: "30px",
                },
            },
        },
    },
});


root.render(
    <MantineProvider
        theme={theme}
        defaultColorScheme={'light'}
    >
        <MainA />
    </MantineProvider>
);