"use client";
import { Toaster } from "@/components/ui/sonner";

import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Home() {
  return (
    <div>
      <main>
        <Toaster />
        <div className="Navbar ">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Courses</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <NavigationMenuLink>Web dev</NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className=" flex flex-col justify-center items-center ">
          <div className="Hero mt-10 pt-10 text-9xl font-bold mb-10">
            <h1>Join Our Courses.</h1>
          </div>
          <div className="Consult mt-10 mb-10 text-4xl font-semibold">
            <h1>Get a free demo class with our expert trainers.</h1>
          </div>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">Get Demo Lecture</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  After pressing the continue button you will be asked
                  somedetails .
                </AlertDialogTitle>
                <AlertDialogDescription>
                  These details will be reated to some of your personal
                  information, we can call you are your convenient time.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <div className="Section-two mt-20 flex flex-col items-center ">
          <h1 className="text-2xl font-semibold italic">
            Get free counselling with our experts{" "}
          </h1>
          <h2 className="mt-10 font-normal flex ">Enter your name here </h2>
          <div className="flex w-full max-w-sm items-center gap-2 mt-1">
            <Input type="name" placeholder="Name" />
            <Button
              type="submit"
              variant="outline"
              onClick={() => toast.success("Name has been Submitted")}
            >
              Submit
            </Button>
          </div>
          <h2 className="mt-5 font-normal">Enter your email </h2>
          <div className="flex w-full max-w-sm items-center gap-2 mt-1">
            <Input type="email" placeholder="Email" />
            <Button
              type="submit"
              variant="outline"
              onClick={() => toast("Email has been submited")}
            >
              Submit
            </Button>
          </div>
          <h2 className="mt-5 font-normal">Enter your number here </h2>
          <div className="flex w-full max-w-sm items-center gap-2 mt-1">
            <Input type="number" placeholder="Number" />
            <Button
              type="submit"
              variant="outline"
              onClick={() => toast("Phone number has been Submited")}
            >
              Submit
            </Button>
          </div>
        </div>
        <div className="accordian ">
          <h1 className="text-5xl font-semibold mt-10 mb-5 ">FAQ Section</h1>
          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="item-1"
          >
            <AccordionItem value="item-1">
              <AccordionTrigger>Who we are ?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Quisquam consequatur id, sunt eaque sed vero beatae cum, fugit
                  explicabo impedit molestiae amet minus?
                </p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Veritatis a error suscipit! Vitae nostrum voluptatum atque,
                  beatae aliquid ipsum incidunt! Libero illo harum pariatur?
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>who can Entoll in our courses</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ex
                  delectus ipsam nemo, nesciunt magni iste nulla necessitatibus.
                  Vero recusandae fugit rem sunt quas.
                </p>
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Sapiente voluptate repellendus distinctio eius itaque. Ratione
                  quo iste est odit eius eum harum deserunt!
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Why Choose Us?</AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae
                  nobis nisi ullam sunt dolorem, minima voluptas facilis neque
                  assumenda vero impedit debitis corrupti.
                </p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero
                  eveniet perferendis possimus nemo doloribus. Mollitia iusto
                  consequatur nam ipsam ratione rerum adipisci. Recusandae!
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </main>
    </div>
  );
}
