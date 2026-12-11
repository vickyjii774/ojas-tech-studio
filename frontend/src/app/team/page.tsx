import Link from "next/link";
import Container from "@/components/Container";
import {ArrowLeft,ArrowUpRight,Instagram,Linkedin,Mail,MapPin,Users} from "lucide-react";\nimport { api } from "@/lib/api";

export const metadata={title:"Our Team | Ojas Tech Studio",description:"Meet the people behind Ojas Tech Studio."};

type Member={id:string;name:string;role:string;location?:string;bio:string;photo?:string;linkedin?:string;instagram?:string;email?:string};\n
