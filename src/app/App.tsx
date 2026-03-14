import { RouterProvider } from "react-router";
import { router } from "./routes";
import { useEffect } from "react";
import { seedSampleMessages } from "./utils/seedData";
import { ThemeProvider } from "next-themes";

export default function App() {
  useEffect(() => {
    // Initialize sample messages for demo
    seedSampleMessages();
  }, []);
  
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}