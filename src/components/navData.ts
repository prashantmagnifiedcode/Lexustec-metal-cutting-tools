export interface NavLink {
  name: string;
  href: string;
  hasDropdown?: boolean;
  dropdownId?: string;
}

export interface DropdownItem {
  name: string;
  description: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { name: "Home", href: "/" },
  { name: "Inserts", href: "#", hasDropdown: true, dropdownId: "inserts" },
  { name: "Solid Carbide", href: "#", hasDropdown: true, dropdownId: "solidCarbide" },
  { name: "Tool Holder", href: "#", hasDropdown: true, dropdownId: "toolHolder" },
  { name: "HSS Tap", href: "#", hasDropdown: true, dropdownId: "hssTap" },
  { name: "Dealership", href: "#" },
  { name: "About", href: "#" },
  { name: "Contact", href: "#" },
];

export const insertsItems: DropdownItem[] = [
  { name: "Turning", description: "Turning inserts for metal machining", href: "#" },
  { name: "Grooving", description: "Parting & grooving solutions", href: "#" },
  { name: "Threading", description: "Precision threading & profiles", href: "#" },
  { name: "Drilling", description: "Indexable insert drilling", href: "#" },
  { name: "PCD/PCBN", description: "Super-hard cutting solutions", href: "#" },
  { name: "Milling Inserts", description: "Indexable milling tool profiles", href: "#" },
];

export const solidCarbideItems: DropdownItem[] = [
  { name: "Endmill", description: "Solid carbide endmills", href: "#" },
  { name: "Ballnose", description: "Ballnose profiling endmills", href: "#" },
  { name: "Cutter", description: "Indexable face & shoulder cutters", href: "#" },
];

export const toolHolderItems: DropdownItem[] = [
  { name: "Adaptor", description: "Precision tool holder adaptors", href: "#" },
  { name: "Collets", description: "Premium collets & clamping systems", href: "#" },
];

export const hssTapItems: DropdownItem[] = [
  { name: "Spiral Flute Taps", description: "HSS taps for blind hole threading", href: "#" },
  { name: "Spiral Point Taps", description: "HSS taps for through hole threading", href: "#" },
  { name: "Straight Flute Taps", description: "General purpose hand & machine taps", href: "#" },
  { name: "Forming Taps", description: "High-speed thread rolling without chips", href: "#" },
];

