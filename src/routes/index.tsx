import { createFileRoute } from "@tanstack/react-router";
import { CredMais } from "../components/credmais";
export const Route = createFileRoute("/")({head:()=>({meta:[{title:"CredMais | Gestão financeira"},{name:"robots",content:"noindex,nofollow"}]}),component:CredMais});