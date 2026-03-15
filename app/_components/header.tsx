"use client"

import Image from "next/image"
import { Card, CardContent } from "./ui/card"
import { Button } from "./ui/button"
import { MenuIcon } from "lucide-react"

const Header = () => {
  return (
    <Card>
      <CardContent className="flex items-center justify-between px-5">
        <Image src="/logo.png" alt="Barber" height={18} width={120} />
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <MenuIcon />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default Header
