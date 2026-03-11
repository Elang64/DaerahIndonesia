import { Card } from "flowbite-react";
import { Label, TextInput } from "flowbite-react";
import { FaSearchLocation } from "react-icons/fa";

export default function SearchResultComp({ updateSearchValue, data }) {
    return (
        <>
            <div className="flex justify-center mx-10 !text-red-700 !bg-white">

                <div className="w-4xl !text-red-700 !bg-white">
                    {/* <Label htmlFor="email4">Your email</Label> */}
                    <TextInput className="!text-gray-500 !bg-white" color="grey" background="grey" type="text" icon={FaSearchLocation} placeholder="Cari berdasarkan daerah..."
                        onChange={(e) => updateSearchValue(e.target.value)} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-5 mx-3">

                {data.map((item, index) => (
                    <Card
                        key={item.id}
                        className="hover:shadow-md transition-shadow duration-200 !bg-red-600"
                    >
                        <div className="space-y-1.5">
                            {/* Kecamatan & Desa/Kel sebagai judul */}
                            <div className="font-semibold text-white pb-1 border-b border-white">
                                {item.kecamatan} - {item.desakel}
                            </div>

                            {/* Informasi dalam format sederhana */}
                            <div className="text-sm text-white space-y-0.5">
                                <div>Kab/Kota: {item.kabkota}</div>
                                <div>Provinsi: {item.provinsi}</div>
                                <div className="text-white text-xs">{item.negara}</div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </>
    );
}