import { getLatestVersion, versions } from "@/lib/src/versions";
import { Version } from "@/types";
import { redirect } from "next/navigation";


export default async function Home() {



  
    const latestVersion = getLatestVersion()
  
    if (latestVersion) {
      redirect(`/${latestVersion.path}`)
    }
  return (
    <>
    </>
  );
}


