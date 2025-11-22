import { Images } from "@/dummyData/dummyImages";
import Image from "next/image";

interface Props {
    params: { id: string };
}
export default async function View({params}: {params:Promise<Props["params"]>}) {
    const { id } = await params;
    const ViewedImage = Images.find(image => image.id === parseInt(id)) || {id:1, src: "https://cdn.pixabay.com/photo/2025/06/13/00/45/flowers-9657032_960_720.jpg", title: "Dianthus", category: "flower", desc: "The species are mostly herbaceous perennials (a few are annual or biennial), and some are low subshrubs with woody basal stems."};
    
    return (
        <div>
            <Image src = {ViewedImage.src} alt={ViewedImage.title} width={600} height={400}/>
        </div>
    )
}