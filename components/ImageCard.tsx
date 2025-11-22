import Image from "next/image";

export function ImageCard(props: any) {
    return (
        <div className="
            bg-white rounded-lg shadow-md 
            w-[300px] p-5 text-center 
            transition-transform duration-300
            hover:-translate-y-1 hover:shadow-xl">
            <Image src={props.src} alt={props.title} width={300} height={200}
                className="w-full rounded-md mb-3"
            />

            <h3 className="text-[#9932CC] text-xl font-semibold mb-2">
                {props.title}
            </h3>

            <p className="text-gray-700 text-sm mb-2">
                {props.category}
            </p>

            <p className="text-gray-700 text-sm">
                {props.desc}
            </p>
        </div>
    );
}
