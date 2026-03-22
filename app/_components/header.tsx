"use client"

import Image from "next/image"
import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button"
import { MenuIcon } from "lucide-react"
import { Sheet, SheetTrigger } from "./ui/sheet"
import SidebarSheet from "./ui/sidebar-sheet"

const Header = () => {
  return (
    <Card>
      <CardContent className="flex items-center justify-between px-5">
        <Image src="/logo.png" alt="Barber" height={18} width={120} />
        <Sheet>
          <SheetTrigger>
            <Button variant="outline" size="icon">
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SidebarSheet />
        </Sheet>
      </CardContent>
    </Card>
  )
}

export default Header
