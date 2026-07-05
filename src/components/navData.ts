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
  { name: "Inserts", href: "/products/inserts/upgrade", hasDropdown: true, dropdownId: "inserts" },
  { name: "Solid Carbide", href: "#", hasDropdown: true, dropdownId: "solidCarbide" },
  { name: "Tool Holder", href: "#", hasDropdown: true, dropdownId: "toolHolder" },
  { name: "HSS Tap", href: "#", hasDropdown: true, dropdownId: "hssTap" },
  { name: "Dealership", href: "/dealership" },
  { name: "About", href: "#" },
];

export const insertsItems: DropdownItem[] = [
  { name: "Turning", description: "Turning inserts for metal machining", href: "/products/inserts/upgrade?category=turning" },
  { name: "Grooving", description: "Parting & grooving solutions", href: "/products/inserts/upgrade?category=grooving" },
  { name: "Threading", description: "Precision threading & profiles", href: "/products/inserts/upgrade?category=threading" },
  { name: "Drilling", description: "Indexable insert drilling", href: "/products/inserts/upgrade?category=drilling" },
  { name: "PCD/PCBN", description: "Super-hard cutting solutions", href: "/products/inserts/upgrade?category=pcd" },
  { name: "Milling Inserts", description: "Indexable milling tool profiles", href: "/products/inserts/upgrade?category=milling" },
  { name: "Carbide Inserts", description: "Carbide cutting tool inserts", href: "/products/inserts/upgrade?category=carbide" },
];

export const solidCarbideItems: DropdownItem[] = [
  { name: "Endmill", description: "High-performance solid endmills", href: "/products/solid-carbide/endmill" },
  { name: "Ball Nose", description: "Ball nose profiling tools", href: "/products/solid-carbide/ball-nose" },
  { name: "Reamer", description: "Precision hole sizing reamers", href: "/products/solid-carbide/custom-tools?type=reamer" },
  { name: "Hole Mill", description: "Industrial bore sizing hole mills", href: "/products/solid-carbide/custom-tools?type=hole-mill" },
  { name: "Drill", description: "Solid carbide drilling tools", href: "/products/solid-carbide/drill" },
];

export const toolHolderItems: DropdownItem[] = [
  { name: "Adapters", description: "Precision tool holder adapters", href: "/products/tool-holder/adapters" },
  { name: "Tool Accessories", description: "Premium machinery tool accessories", href: "/products/tool-holder/accessories" },
];

export const hssTapItems: DropdownItem[] = [
  { name: "Roll Tap", description: "High-speed thread rolling taps", href: "/products/hss-tap/roll-tap" },
  { name: "Hand Tap", description: "General purpose manual thread taps", href: "/products/hss-tap/hand-tap" },
  { name: "Machine Tap", description: "High-efficiency machine threading taps", href: "/products/hss-tap/machine-tap" },
  { name: "Pipe Tap", description: "SLA-compliant pipe thread taps", href: "/products/hss-tap/pipe-tap" },
];
