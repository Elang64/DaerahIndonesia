
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import imgLogo from "../assets/indonesia.png";
import { Link } from "react-router-dom";

export default function NavbarComp() {
  return (
    <Navbar fluid rounded className="dark:bg-white shadow-xl text-black rounded-full m-5">
      <NavbarBrand >
        <img src={imgLogo} className="mx-3 mr-2 h-6 sm:h-15" alt="Indonesia" />

      </NavbarBrand>
      <div className="flex md:order-2">
        <Dropdown
          arrowIcon={true}
          inline
          label={
            <Avatar alt="User settings" img="https://flowbite.com/docs/images/people/profile-picture-5.jpg" rounded />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">Bonnie Green</span>
            <span className="block truncate text-sm font-medium">name@flowbite.com</span>
          </DropdownHeader>
          <DropdownItem>Dashboard</DropdownItem>
          <DropdownItem>Settings</DropdownItem>
          <DropdownItem>Earnings</DropdownItem>
          <DropdownDivider />
          <DropdownItem>Sign out</DropdownItem>
        </Dropdown>
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        <Link to="/">
          <NavbarLink className="transition-colors hover:!text-red-700">Home</NavbarLink>
        </Link>

        <Link to="/Provinsi">
          <NavbarLink href="#" className="transition-colors hover:!text-red-700">Provinsi</NavbarLink>
        </Link>

        <Link to="/KabKota/:kabkotaId">
          <NavbarLink className="transition-colors hover:!text-red-700">KabKota</NavbarLink>
        </Link>

        <Link to="/KodePos">
          <NavbarLink href="#" className="transition-colors hover:!text-red-700">Kode Pos</NavbarLink>
        </Link>

      </NavbarCollapse>
    </Navbar>
  );
}
