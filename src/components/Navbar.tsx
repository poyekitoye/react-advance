import { Button } from "./Button";

export function Navbar() {
  return (
    <div className="flex items-center justify-between p-4 gap-4 bg-gray-200 text-black flex-co md:flex-row">
      <div>
        <a>NextGen</a>
      </div>
      <div className="flex gap-4" >
        <a href="/">Home</a>
        <a href="/service">Service</a>
        <a href="/about">About Us</a>
        <a href="/contact">Contact</a>
      </div>
      <div className=" flex gap-4 " >
        <Button variant="secondary" >Login</Button>
        <Button >Signup</Button>
      </div>
    </div>
  );
}
