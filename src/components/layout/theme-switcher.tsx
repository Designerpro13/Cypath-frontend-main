
"use client";

import * as React from "react";
import { Moon, Sun, Palette, Check } from "lucide-react";
import { useTheme } from "@/context/theme-context";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { themes } from "@/lib/themes";

export function ThemeSwitcher() {
  const { theme, setTheme, mode, setMode } = useTheme();

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    const selectedTheme = themes.find((t) => t.name === newTheme);
    if (!selectedTheme) return;

    if (selectedTheme.modes.length === 1) {
      setMode(selectedTheme.modes[0]);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Palette className="mr-2 h-4 w-4" />
          Theme
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setMode("light")}>
          <Sun className="mr-2 h-4 w-4" />
          <span>Light</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setMode("dark")}>
          <Moon className="mr-2 h-4 w-4" />
          <span>Dark</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {themes.map((t) => (
          <DropdownMenuItem key={t.name} onClick={() => handleThemeChange(t.name)}>
            <div
              className="w-4 h-4 rounded-full mr-2 border"
              style={{
                background:
                  t.modes.length === 2
                    ? `linear-gradient(to right, hsl(${t.colors.light.primary}), hsl(${t.colors.dark.accent}))`
                    : t.modes[0] === 'light'
                    ? `linear-gradient(to right, hsl(${t.colors.light.primary}), hsl(${t.colors.light.accent}))`
                    : `linear-gradient(to right, hsl(${t.colors.dark.primary}), hsl(${t.colors.dark.accent}))`,
              }}
            />
            <span>{t.label}</span>
            {theme === t.name && <Check className="ml-auto h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
