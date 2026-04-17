import { VscBellDot } from "react-icons/vsc";

const Header = () => {
  return (
    <div className="flex justify-between pb-10 pt-4">
      <h1 className="font-bold text-xl">FamilyFriends</h1>
      <VscBellDot size={24} className="*:last:fill-[#F2968F]" />
    </div>
  );
};

export default Header;
