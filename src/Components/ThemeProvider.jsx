"use client";

import { ThemeProvider as NextThemesProvider } from "@teispace/next-themes";

const ThemeProvider = ({ children }) => {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      enableColorScheme={false}
      // forcedTheme="light"
    >
      {children}
    </NextThemesProvider>
  );
};

export default ThemeProvider;