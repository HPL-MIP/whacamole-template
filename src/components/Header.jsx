// import logoImg from '../assets/Logo.png';
// import textImg from "../assets/text.png"
export const Header = ({ className = '' }) => {
  return (
    <header className={`flex flex-col items-center ${className}`}>
      {/* <img src={logoImg} alt="Toss" className="h-8 mb-3" /> */}
      <span>Header LOGO</span>
      <span>SUB-TITLE LOGO</span>
      {/* <img src={textImg} alt="Toss" className="w-[250px] object-contain mb-3" />   */}
    </header>
  );
};