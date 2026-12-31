import noelImg from "../assets/noel.jpg";
import gambelaImg from "../assets/jonathan.jpg";

interface Initiative {
    id: number;
    title: string;
    description: string;
    image: string;
}

const initiative: Initiative[] = [
    {
        id: 1,
        title: "Noël solidarité 2026",
        description: "-jeudi 3 decembre 2026: distribution de vêtements et denrées alimentaires, -jeudi 24 décembre 2026: distribution des jouets aux enfants",
        image: noelImg
    },
    {
        id: 2,
        title: "Concert de Jonathan Gambela",
        description: "Yesphire organise en Avril 2027 un concert à Bangui avec l'artiste gospel Jonathan Gambela",
        image: gambelaImg
    }
]
export default initiative