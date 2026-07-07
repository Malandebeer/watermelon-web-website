"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, MenuIcon } from "lucide-react";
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
      <SheetTrigger render={<button type="button" className="site-header__menu" />}>
        <MenuIcon aria-hidden="true" />
        Menu
      </SheetTrigger>
      <SheetContent className="dark w-[88vw] max-w-md p-0" aria-describedby="mobile-menu-description">
        <SheetHeader className="border-b p-6">
          <SheetTitle className="text-lg">Watermelon Web</SheetTitle>
          <SheetDescription id="mobile-menu-description">Studio navigation</SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col px-6" aria-label="Mobile">
          {siteContent.navigation.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b py-6 text-3xl font-medium tracking-[-0.04em]">
              {item.label}
              <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
            </Link>
          ))}
        </nav>
        <SheetFooter className="p-6">
          <Link href={siteContent.contact.projectStartHref} onClick={() => setOpen(false)} className={cn(buttonVariants({ size: "lg" }), "w-full")}>
            Start a project <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
