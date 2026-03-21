import { Card, CardContent } from "./card"

const Footer = () => {
  return (
    <footer className="">
      <Card>
        <CardContent className="px-5">
          <p className="text-sm text-gray-400">
            {" "}
            © 2026 Copyright <span className="font-bold">Barber</span>
          </p>
        </CardContent>
      </Card>
    </footer>
  )
}

export default Footer
