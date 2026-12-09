
import { Navbar35 } from "@/components/navbar35";
import { Hero1 } from "@/components/hero1";
import { Feature73 } from "@/components/feature73";

export default function Home() {
  return (
    <>
      <Navbar35 />
      <Hero1 buttons={{primary:{text:"Get started",url:"/signup"},secondary:{text:"Explore Features",url:"/#features"}}} />
      <div id="features">
        <Feature73 />
      </div>
    </>
  );
}
