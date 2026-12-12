import { Navbar } from "@/components/navbar"
import { DocumentAnalyzer } from "@/components/document-analyzer"
import { BriefAnalyzer } from "@/components/brief-analyzer"
import { Footer } from "@/components/footer"
export default function WorkspacePage() { return <><Navbar/><main className="min-h-screen bg-background pt-16"><DocumentAnalyzer/><div className="border-t border-border/50"><BriefAnalyzer/></div></main><Footer/></> }
