import { Button } from "./button";

export function Hero() {
  return (
    <section className="flex flex-col  px-16 items-center gap-8 justify-center w-full  h-[calc(100svh-56px)]">
      <h1 className="text-6xl font-bold text-center">
        Explore the things you love
      </h1>
      <p className="text-xl text-slate-500 text-center">
        Facebook helps you connect and share with the people in your life.
      </p>

      <div className="space-x-4 ">
        <Button className={"absolute bg-red-500 top-0"}>Learn more</Button>
        <Button>Get started</Button>
      </div>
    </section>
  );
}
