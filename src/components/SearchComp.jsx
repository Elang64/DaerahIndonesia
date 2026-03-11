import { Label, TextInput } from "flowbite-react";
import { FaSearchLocation } from "react-icons/fa";
import { Dropdown, DropdownItem } from "flowbite-react";

export default function SearchComp({ updateSearchValue, sortItem }) {
    return (
        <div className="flex mx-10 !text-red-700 !bg-white">

            <div className="w-4xl !text-red-700 !bg-white">
                {/* <Label htmlFor="email4">Your email</Label> */}
                <TextInput className="!text-gray-500 !bg-white" color="grey" background="grey" type="text" icon={FaSearchLocation} placeholder="Cari berdasarkan daerah..."
                   onChange={(e) => updateSearchValue(e.target.value)} />
            </div>


            <Dropdown label="Urutkan Data" color="alternative" dismissOnClick={false} className="ms-3 w-sm">
                <DropdownItem onClick={() => sortItem("alfabet a-z")}>Alfabet A-Z</DropdownItem>
                <DropdownItem onClick={() => sortItem("alfabet z-a")}>Alfabet Z-A</DropdownItem>
            </Dropdown>

        </div>
    );
}