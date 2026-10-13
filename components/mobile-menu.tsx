"use client";

import Link from "next/link";
import { useState } from "react";
import ArrowRightIcon from "lucide-react/dist/esm/icons/arrow-right.mjs";
import MenuIcon from "lucide-react/dist/esm/icons/menu.mjs";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteContent } from "@/data/site";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <button
            type="button"
            className="site-header__menu"
            aria-controls="primary-menu"
            aria-label="Open navigation"
          />
        }
      >
        <MenuIcon aria-hidden="true" />
        Menu
      </SheetTrigger>
      <SheetContent
        id="primary-menu"
        className="w-[88vw] max-w-md border-l border-white/10 bg-[#071912] p-0 text-white"
        aria-describedby="mobile-menu-description"
      >
        <SheetHeader className="border-b border-white/10 p-6 text-left">
          <SheetTitle className="text-lg text-white">Watermelon Web</SheetTitle>
          <SheetDescription id="mobile-menu-description" className="text-white/50">
            Studio navigation
          </SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col px-6" aria-label="Mobile">
          {siteContent.navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-white/10 py-6 text-3xl font-medium tracking-tight text-white"
            >
              {item.label}
              <span className="font-mono text-xs text-white/40">
                {String(index + 1).padStart(2, "0")}
              </span>
            </Link>
          ))}
        </nav>
        <SheetFooter className="gap-3 p-6">
          <Link
            href={siteContent.contact.buyNowHref}
            onClick={() => setOpen(false)}
            className={cn(buttonVariants({ size: "lg" }), "w-full rounded-full")}
          >
            {siteContent.contact.buyNowLabel}{" "}
            <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
          </Link>
          <a
            href={siteContent.contact.emailHref}
            onClick={() => setOpen(false)}
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white/15 text-sm font-medium text-white/80 transition hover:bg-white/5"
          >
            {siteContent.contact.emailLabel}
          </a>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
