import FacebookLogo from "../assets/facebook.png";

export function Header() {
  return (
    <header className="h-14 w-full flex justify-between items-center border-b border-b-slate-200 px-16">
      <img src={FacebookLogo} height={32} width={32} />

      <div className="space-x-4">
        <span>Home</span>
        <span>About</span>
        <span>Contact</span>
      </div>
    </header>
  );
}
